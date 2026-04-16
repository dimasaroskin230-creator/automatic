const TelegramBot = require("node-telegram-bot-api");

// TOKENni shu yerga qo'y
const token = "8766897475:AAGPsEY_0VtLDBkD7bOCSZBWg3auMD4wfbg";

const bot = new TelegramBot(token, { polling: true });

// /start komandasi
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;

  const text = `
👋 Assalomu alaykum!

🤖 Botga xush kelibsiz.

📜 Qoidalar:
- Botdan to‘g‘ri foydalaning
- Spam qilmang
- Hurmat saqlang

👇 Pastdagi tugmadan foydalanishingiz mumkin
`;

  bot.sendMessage(chatId, text, {
    reply_markup: {
      keyboard: [
        [{ text: "🕒 Hozirgi vaqt" }]
      ],
      resize_keyboard: true
    }
  });
});

// /my-id komandasi
bot.onText(/\/my-id/, (msg) => {
  const chatId = msg.chat.id;

  bot.sendMessage(chatId, `🆔 Sizning Telegram ID: ${chatId}`);
});

// Tugma bosilganda
bot.on("message", (msg) => {
  const chatId = msg.chat.id;

  if (msg.text === "🕒 Hozirgi vaqt") {
    const now = new Date();

    const time = now.toLocaleString("uz-UZ", {
      timeZone: "Asia/Tashkent"
    });

    bot.sendMessage(chatId, `⏰ Hozirgi vaqt:\n${time}`);
  }
});
