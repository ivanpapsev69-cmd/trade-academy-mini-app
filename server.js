import express from "express";
import { Telegraf, Markup } from "telegraf";
import fs from "node:fs/promises";
import path from "node:path";

const PORT = Number(process.env.PORT || 3000);
const BOT_TOKEN = process.env.BOT_TOKEN;
const OWNER_ID = String(process.env.OWNER_ID || "").trim();
const DATA_DIR = process.env.DATA_DIR || (process.env.PERSISTENT_DISK_PATH || "/data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

if (!BOT_TOKEN) {
  console.error("Missing BOT_TOKEN environment variable.");
  process.exit(1);
}
if (!/^\d+$/.test(OWNER_ID)) {
  console.error("Missing or invalid OWNER_ID environment variable.");
  process.exit(1);
}

await fs.mkdir(DATA_DIR, { recursive: true });

async function readUsers() {
  try {
    const data = JSON.parse(await fs.readFile(USERS_FILE, "utf8"));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    if (error.code === "ENOENT") return [];
    console.error("Could not read users database:", error);
    return [];
  }
}

let users = await readUsers();
const saveUsers = async () => {
  const tempFile = `${USERS_FILE}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(users, null, 2), "utf8");
  await fs.rename(tempFile, USERS_FILE);
};

const app = express();
app.get("/", (_req, res) => res.status(200).send("Trading Academy server is running."));
app.get("/health", (_req, res) => res.json({ ok: true, service: "trading-academy" }));
app.use(express.static(path.resolve("dist")));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) return res.status(404).json({ error: "Not found" });
  res.sendFile(path.resolve("dist/index.html"), (error) => error && next(error));
});

const bot = new Telegraf(BOT_TOKEN);
const adminDrafts = new Map();

function isOwner(ctx) {
  return String(ctx.from?.id || "") === OWNER_ID;
}

function adminMenu() {
  return Markup.inlineKeyboard([
    [Markup.button.callback("📢 Создать рассылку", "admin:broadcast")],
    [Markup.button.callback("👥 Статистика пользователей", "admin:stats")],
    [Markup.button.callback("❌ Закрыть", "admin:close")]
  ]);
}

bot.start(async (ctx) => {
  const id = String(ctx.from.id);
  const existing = users.find((user) => user.id === id);
  const record = {
    id,
    firstName: ctx.from.first_name || "",
    username: ctx.from.username || "",
    active: true,
    startedAt: existing?.startedAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  if (existing) Object.assign(existing, record);
  else users.push(record);
  await saveUsers();

  await ctx.reply(
    "Добро пожаловать в TRADE ACADEMY!\n\nЗдесь вы будете получать обучающие материалы и новости о Forex, криптовалютах и акциях.\n\nЧтобы отключить уведомления, отправьте /stop."
  );
});

bot.command("stop", async (ctx) => {
  const user = users.find((item) => item.id === String(ctx.from.id));
  if (user) {
    user.active = false;
    user.updatedAt = new Date().toISOString();
    await saveUsers();
  }
  await ctx.reply("Уведомления отключены. Чтобы снова получать сообщения, отправьте /start.");
});

bot.command("admin", async (ctx) => {
  if (!isOwner(ctx)) return ctx.reply("⛔ Эта команда доступна только администратору.");
  await ctx.reply("⚙️ Панель администратора Trading Academy", adminMenu());
});

bot.command("cancel", async (ctx) => {
  if (!isOwner(ctx)) return;
  adminDrafts.delete(String(ctx.from.id));
  await ctx.reply("Действие отменено.", adminMenu());
});

bot.action("admin:stats", async (ctx) => {
  if (!isOwner(ctx)) return ctx.answerCbQuery("Нет доступа.");
  const active = users.filter((user) => user.active).length;
  await ctx.answerCbQuery();
  await ctx.reply(
    `👥 Статистика Trading Academy\n\nВсего пользователей: ${users.length}\nАктивных получателей: ${active}\nОтключили уведомления: ${users.length - active}`,
    adminMenu()
  );
});

bot.action("admin:broadcast", async (ctx) => {
  if (!isOwner(ctx)) return ctx.answerCbQuery("Нет доступа.");
  adminDrafts.set(String(ctx.from.id), { step: "message" });
  await ctx.answerCbQuery();
  await ctx.reply("✍️ Отправь следующим сообщением текст рассылки.\n\nДля отмены отправь /cancel.");
});

bot.action("admin:close", async (ctx) => {
  if (!isOwner(ctx)) return ctx.answerCbQuery("Нет доступа.");
  adminDrafts.delete(String(ctx.from.id));
  await ctx.answerCbQuery("Панель закрыта.");
  await ctx.deleteMessage().catch(() => undefined);
});

bot.action("broadcast:confirm", async (ctx) => {
  if (!isOwner(ctx)) return ctx.answerCbQuery("Нет доступа.");
  const draft = adminDrafts.get(String(ctx.from.id));
  if (!draft || draft.step !== "confirm" || !draft.text) {
    await ctx.answerCbQuery("Черновик не найден.");
    return;
  }
  await ctx.answerCbQuery("Рассылка запущена.");
  await ctx.editMessageReplyMarkup(undefined).catch(() => undefined);

  const recipients = users.filter((user) => user.active);
  let sent = 0;
  let failed = 0;

  for (const user of recipients) {
    try {
      await ctx.telegram.sendMessage(user.id, draft.text);
      sent += 1;
    } catch (error) {
      failed += 1;
      if ([403, 400].includes(error.response?.error_code)) {
        const record = users.find((item) => item.id === user.id);
        if (record) record.active = false;
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 40));
  }

  adminDrafts.delete(String(ctx.from.id));
  await saveUsers();
  await ctx.reply(
    `✅ Рассылка завершена.\n\nОтправлено: ${sent}\nНе доставлено: ${failed}`,
    adminMenu()
  );
});

bot.action("broadcast:cancel", async (ctx) => {
  if (!isOwner(ctx)) return ctx.answerCbQuery("Нет доступа.");
  adminDrafts.delete(String(ctx.from.id));
  await ctx.answerCbQuery("Рассылка отменена.");
  await ctx.editMessageReplyMarkup(undefined).catch(() => undefined);
  await ctx.reply("Рассылка отменена.", adminMenu());
});

bot.on("text", async (ctx) => {
  if (!isOwner(ctx)) return;
  const draft = adminDrafts.get(String(ctx.from.id));
  if (!draft || draft.step !== "message") return;

  const message = ctx.message.text.trim();
  if (!message || message.startsWith("/")) {
    await ctx.reply("Пришли обычный текст сообщения или отправь /cancel для отмены.");
    return;
  }
  if (message.length > 4000) {
    await ctx.reply("Сообщение слишком длинное. Максимум — 4000 символов. Отправь более короткий текст.");
    return;
  }

  adminDrafts.set(String(ctx.from.id), { step: "confirm", text: message });
  await ctx.reply(
    `👀 Предпросмотр рассылки:\n\n${message}\n\nПолучателей: ${users.filter((user) => user.active).length}\n\nОтправить всем активным пользователям?`,
    Markup.inlineKeyboard([
      [Markup.button.callback("✅ Отправить всем", "broadcast:confirm")],
      [Markup.button.callback("Отмена", "broadcast:cancel")]
    ])
  );
});

bot.catch((error) => console.error("Telegram bot error:", error));

const server = app.listen(PORT, () => {
  console.log(`Trading Academy server listening on port ${PORT}`);
});

try {
  await bot.launch();
  console.log("Trading Academy Telegram bot started.");
} catch (error) {
  console.error("Could not start Telegram bot. Check BOT_TOKEN and ensure no other instance is polling with this token:", error);
  server.close(() => process.exit(1));
}

const shutdown = (signal) => {
  console.log(`${signal} received, shutting down.`);
  bot.stop(signal);
  server.close(() => process.exit(0));
};
process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
