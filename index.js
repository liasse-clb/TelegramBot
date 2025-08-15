const TelegramBot = require("node-telegram-bot-api");

// Coloque aqui o token do BotFather
const token = "8258860743:AAF26q059pDlqrgqNSlxQZYgViZ8NfXHPVE";
const bot = new TelegramBot(token, { polling: true });

// Mensagem inicial
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "Olá! Vou te ajudar a criar um currículo profissional.\n\n" +
    "Digite seu *nome completo*:",
    { parse_mode: "Markdown" }
  );
});

// Variáveis para armazenar dados
const userData = {};

bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  // Se for a primeira vez que o usuário fala
  if (!userData[chatId]) {
    userData[chatId] = { step: 0 };
  }

  const step = userData[chatId].step;

  if (step === 0 && text !== "/start") {
    userData[chatId].nome = text;
    bot.sendMessage(chatId, "Qual seu e-mail?");
    userData[chatId].step++;
  } else if (step === 1) {
    userData[chatId].email = text;
    bot.sendMessage(chatId, "Descreva suas experiências profissionais:");
    userData[chatId].step++;
  } else if (step === 2) {
    userData[chatId].experiencias = text;
    bot.sendMessage(chatId, "Quais cursos ou formações você tem?");
    userData[chatId].step++;
  } else if (step === 3) {
    userData[chatId].formacao = text;

    // Envia para você (seu chat ID)
    const seuChatID = "5688799749";
    bot.sendMessage(
      seuChatID,
      `📄 Novo pedido de currículo:\n\nNome: ${userData[chatId].nome}\nE-mail: ${userData[chatId].email}\nExperiências: ${userData[chatId].experiencias}\nFormação: ${userData[chatId].formacao}`
    );

    bot.sendMessage(chatId, "✅ Recebi suas informações! Vou entrar em contato para continuar o processo.");
    userData[chatId].step = 0;
  }
});
