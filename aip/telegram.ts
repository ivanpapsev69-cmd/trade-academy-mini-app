
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).send("Method not allowed");
  }

  const BOT = process.env.BOT_TOKEN;
  const ADMIN = process.env.ADMIN_TELEGRAM_ID;
  const DB = process.env.SUPABASE_URL;
  const KEY = process.env.SUPABASE_SECRET_KEY;
  const SECRET = process.env.TELEGRAM_WEBHOOK_SECRET;

  if (!BOT || !ADMIN || !DB || !KEY || !SECRET) {
    return res.status(500).send("Missing environment variables");
  }

  if (
    req.headers["x-telegram-bot-api-secret-token"] !== SECRET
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

  try {
    const message = req.body?.message;

    if (!message?.chat?.id) {
      return res.status(200).send("OK");
    }

    const chatId = String(message.chat.id);
    const senderId = String(message.from?.id || "");
    const text = message.text || message.caption || "";
    const isAdmin =
      senderId === ADMIN && message.chat.type === "private";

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
          "Обучение Forex, криптовалютам и акциям.\n\n" +
          "Чтобы отключить уведомления, отправьте /stop.",
      });

      return res.status(200).send("OK");
    }

    if (text.startsWith("/stop")) {
      await db(
        `subscribers?chat_id=eq.${encodeURIComponent(chatId)}`,
        {
          method: "PATCH",
          body: JSON.stringify({ is_active: false }),
        }
      );

      await telegram("sendMessage", {
        chat_id: chatId,
        text: "Вы отписались от рассылки TRADE ACADEMY.",
      });

      return res.status(200).send("OK");
    }

    if (isAdmin && text === "/help") {
      await telegram("sendMessage", {
        chat_id: chatId,
        text:
          "Панель TRADE ACADEMY\n\n" +
          "/broadcast Текст сообщения — рассылка\n" +
          "/stop — отписка",
      });

      return res.status(200).send("OK");
    }

    if (isAdmin && text.startsWith("/broadcast")) {
      const content = text
        .replace(/^\/broadcast(@\w+)?\s*/, "")
        .trim();

      if (!content && !message.photo) {
        await telegram("sendMessage", {
          chat_id: chatId,
          text:
            "Напишите /broadcast и текст сообщения.\n" +
            "Для фото добавьте /broadcast в подпись.",
        });

        return res.status(200).send("OK");
      }

      if (content.length > (message.photo ? 900 : 4000)) {
        await telegram("sendMessage", {
          chat_id: chatId,
          text: "Сообщение слишком длинное.",
        });

        return res.status(200).send("OK");
      }

      const result = await db(
        "subscribers?is_active=eq.true&select=chat_id&order=id.asc"
      );

      if (!result.ok) {
        throw new Error("Could not load subscribers");
      }

      const users = await result.json();
      let sent = 0;
      let failed = 0;

      // За один запуск обрабатываем не более 20 подписчиков.
      for (const user of users.slice(0, 20)) {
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
      }

      await telegram("sendMessage", {
        chat_id: chatId,
        text:
          "TRADE ACADEMY — результат\n\n" +
          `Отправлено: ${sent}\n` +
          `Ошибок: ${failed}\n` +
          `Активных подписчиков: ${users.length}\n` +
          (users.length > 20
            ? "Остальные подписчики пока не обработаны."
            : ""),
      });

      return res.status(200).send("OK");
    }

    return res.status(200).send("OK");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Server error");
  }
}
