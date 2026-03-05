const express = require('express');
const { Telegraf } = require('telegraf');
const cors = require('cors');
require('dotenv').config();

const app = express();
const bot = new Telegraf(process.env.BOT_TOKEN);

app.use(cors());
app.use(express.json());

// Имитация базы данных (в идеале использовать MongoDB)
let orders = [];

// API для создания заказа (Escrow)
app.post('/api/create-order', (req, res) => {
    const { buyerId, sellerId, amount, game } = req.body;
    const newOrder = {
        id: Date.now(),
        buyerId,
        sellerId,
        amount: amount * 0.93, // Вычитаем 7% комиссии сразу для инфо
        status: 'pending', // pending -> paid_frozen -> completed
        game
    };
    orders.push(newOrder);
    res.json(newOrder);
});

// Бот: Кнопка открытия магазина
bot.start((ctx) => {
    ctx.reply('💎 Добро пожаловать в Magic Market!', {
        reply_markup: {
            inline_keyboard: [[
                { text: "🎮 Открыть Магазин", web_app: { url: process.env.APP_URL } }
            ]]
        }
    });
});

bot.launch();
app.listen(process.env.PORT || 3000, () => console.log('Server is running!'));

