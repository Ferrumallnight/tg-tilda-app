const { Telegraf, Markup } = require('telegraf');

// токен бота
const bot = new Telegraf('8367448431:AAHncavmS8SoAn7V_Kq9z5ClKKsHNAY6ERw');

// ссылка на тильдовскую страницу (можно с путём)
const APP_URL = 'https://online.synchronize.ru/experiment_telegram'; // твой URL

bot.start((ctx) => {
  ctx.reply(
    'Привет! Жми кнопку, чтобы открыть мини-приложение 👇',
    Markup.inlineKeyboard([
      Markup.button.webApp('Открыть приложение', APP_URL)
    ])
  );
});

bot.on('text', (ctx) => {
  ctx.reply(
    'Жми кнопку, чтобы открыть мини-приложение 👇',
    Markup.inlineKeyboard([
      Markup.button.webApp('Открыть приложение', APP_URL)
    ])
  );
});

bot.launch()
  .then(() => console.log('Bot started'))
  .catch((err) => console.error('Bot launch error:', err));