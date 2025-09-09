const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');
require('dotenv').config();

const token = process.env.TELEGRAM_TOKEN;

const bot = new TelegramBot(token, { polling: true });

bot.on('message', async (msg) => { 
    const chatId = msg.chat.id;                             
    const userMessage = msg.text;

    try {
        const response = await axios.post('https://api-inference.huggingface.co/openai/gpt-oss-120b', {
            inputs: userMessage,
        }, {
            headers: {
                'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        const aiResponse = response.data.generated_text.trim();
        bot.sendMessage(chatId, aiResponse, { parse_mode: 'Markdown' });
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
        bot.sendMessage(chatId, 'Maaf, terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi nanti.');
    }
});





