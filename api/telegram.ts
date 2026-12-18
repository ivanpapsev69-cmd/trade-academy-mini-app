export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).send("Method not allowed");
  }

  const BOT = process.env.BOT_TOKEN;
  const ADMIN = process.env.ADMIN_TELEGRAM_ID;
  const DB = process.env.SUPABASE_URL;
  const KEY = process.env.SUPABASE_SECRET_KEY;

  if (!BOT || !ADMIN || !DB || !KEY) {
    return res.status(500).send("Missing environment variables");
  }

  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (
    secret &&
    req.headers["x-telegram-bot-api-secret-token"] !== secret
  ) {
    return res.status(401).send("Unauthorized");
  }

  const telegram = async (method: string, data: any) => {
    const response = await fetch(
      `https://api.telegram.org/bot${BOT}/${method}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }
    );
    return response.json();
  };

  const db = async (path: string, options: any = {}) => {
    return fetch(`${DB}/rest/v1/${path}`, {
      ...options,
      headers: {
        apikey: KEY,
        Authorization: `Bearer ${KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
        ...options.headers,
      },
    });
  };

  const adminKeyboard = {
    inline_keyboard: [
      [{ text: "📨 Создать рассылку", callback_data: "admin_broadcast" }],
      [
        { text: "👥 Подписчики", callback_data: "admin_subscribers" },
        { text: "📊 Статистика", callback_data: "admin_stats" },
      ],
      [{ text: "🔄 Обновить панель", callback_data: "admin_home" }],
    ],
  };

  const sendAdminPanel = async (chatId: string) => {
    await telegram("sendMessage", {
      chat_id: chatId,
      text:
        "👑 ПАНЕЛЬ ВЛАДЕЛЬЦА\n" +
        "TRADE ACADEMY\n\n" +
        "Выбери нужное действие:",
      reply_markup: adminKeyboard,
    });
  };

  try {
    // Обработка нажатий на кнопки панели владельца.
    const callback = req.body?.callback_query;
    if (callback?.message?.chat?.id) {
      const callbackChatId = String(callback.message.chat.id);
      if (callbackChatId !== ADMIN || String(callback.from?.id) !== ADMIN) {
        await telegram("answerCallbackQuery", {
          callback_query_id: callback.id,
          text: "Доступ запрещён",
          show_alert: true,
        });
        return res.status(200).send("OK");
      }

      const action = callback.data;
      await telegram("answerCallbackQuery", {
        callback_query_id: callback.id,
      });

      if (action === "admin_home") {
        await sendAdminPanel(callbackChatId);
      } else if (action === "admin_broadcast") {
        await telegram("sendMessage", {
          chat_id: callbackChatId,
          text:
            "📨 СОЗДАНИЕ РАССЫЛКИ\n\n" +
            "Отправь следующим сообщением:\n" +
            "/broadcast Текст сообщения\n\n" +
            "Чтобы отправить фотографию, добавь команду /broadcast в подпись к фото.",
        });
      } else if (action === "admin_subscribers" || action === "admin_stats") {
        const result = await db("subscribers?select=chat_id,is_active");
        if (!result.ok) {
          await telegram("sendMessage", {
            chat_id: callbackChatId,
            text: "Не удалось получить данные подписчиков. Проверь подключение Supabase.",
            reply_markup: adminKeyboard,
          });
        } else {
          const users = await result.json();
          const active = users.filter((user: any) => user.is_active === true).length;
          const inactive = users.length - active;
          await telegram("sendMessage", {
            chat_id: callbackChatId,
            text:
              (action === "admin_subscribers" ? "👥 ПОДПИСЧИКИ" : "📊 СТАТИСТИКА") +
              "\n\nВсего записей: " + users.length +
              "\nАктивных: " + active +
              "\nОтключили уведомления: " + inactive,
            reply_markup: adminKeyboard,
          });
        }
      }

      return res.status(200).send("OK");
    }

    const message = req.body?.message;
    if (!message?.chat?.id) {
      return res.status(200).send("OK");
    }

    const chatId = String(message.chat.id);
    const text = message.text || message.caption || "";
    const isAdmin = chatId === ADMIN;

    if (text.startsWith("/start")) {
      await db("subscribers?on_conflict=chat_id", {
        method: "POST",
        headers: {
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify({
          chat_id: chatId,
          username: message.from?.username || null,
          first_name: message.from?.first_name || null,
          is_active: true,
        }),
      });

      await telegram("sendMessage", {
        chat_id: chatId,
        text:
          "Добро пожаловать в TRADE ACADEMY!\n\n" +
          "Здесь вы будете получать обучающие материалы и новости о Forex, криптовалютах и акциях.\n\n" +
          "Чтобы отключить уведомления, отправьте /stop.",
      });

      return res.status(200).send("OK");
    }

    if (text.startsWith("/stop")) {
      await db(
        `subscribers?chat_id=eq.${encodeURIComponent(chatId)}`,
        { method: "PATCH", body: JSON.stringify({ is_active: false }) }
      );

      await telegram("sendMessage", {
        chat_id: chatId,
        text: "Вы отписались от рассылки TRADE ACADEMY.",
      });

      return res.status(200).send("OK");
    }

    if (text.startsWith("/admin")) {
      if (!isAdmin) {
        await telegram("sendMessage", {
          chat_id: chatId,
          text: "⛔ Доступ к панели владельца запрещён.",
        });
      } else {
        await sendAdminPanel(chatId);
      }
      return res.status(200).send("OK");
    }

    if (isAdmin && text.startsWith("/broadcast")) {
      const content = text.replace(/^\/broadcast(@\w+)?\s*/, "").trim();

      if (!content && !message.photo) {
        await telegram("sendMessage", {
          chat_id: chatId,
          text:
            "Для рассылки отправь:\n" +
            "/broadcast Текст сообщения\n\n" +
            "Для фото добавь /broadcast в подпись к фотографии.",
        });
        return res.status(200).send("OK");
      }

      // Не используем order=id.asc: столбец id может отсутствовать в таблице.
      const result = await db(
        "subscribers?is_active=eq.true&select=chat_id"
      );

      if (!result.ok) {
        throw new Error("Could not load subscribers");
      }

      const users = await result.json();
      let sent = 0;
      let failed = 0;

      for (const user of users.slice(0, 100)) {
        const target = String(user.chat_id);
        const response = message.photo
          ? await telegram("sendPhoto", {
              chat_id: target,
              photo: message.photo[message.photo.length - 1].file_id,
              caption: content || undefined,
            })
          : await telegram("sendMessage", {
              chat_id: target,
              text: content,
            });

        if (response.ok) {
          sent++;
        } else {
          failed++;
          if (response.error_code === 403) {
            await db(
              `subscribers?chat_id=eq.${encodeURIComponent(target)}`,
              {
                method: "PATCH",
                body: JSON.stringify({ is_active: false }),
              }
            );
          }
        }

        await new Promise(resolve => setTimeout(resolve, 40));
      }

      await telegram("sendMessage", {
        chat_id: chatId,
        text:
          `TRADE ACADEMY — результат рассылки\n\n` +
          `Отправлено: ${sent}\nОшибок: ${failed}\n` +
          `Всего активных подписчиков: ${users.length}\n` +
          (users.length > 100
            ? "Обработаны только первые 100 подписчиков. Для остальных нужен следующий запуск."
            : ""),
        reply_markup: adminKeyboard,
      });

      return res.status(200).send("OK");
    }

    if (isAdmin && text === "/help") {
      await telegram("sendMessage", {
        chat_id: chatId,
        text:
          "Панель TRADE ACADEMY\n\n" +
          "/admin — открыть панель владельца\n" +
          "/broadcast Текст — отправить рассылку\n" +
          "/stop — отписаться от рассылки",
        reply_markup: adminKeyboard,
      });
    }

    return res.status(200).send("OK");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Server error");
  }
}
