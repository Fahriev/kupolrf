import { NextResponse } from 'next/server';

// Токен бота и chat_id настраиваются в окружении
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

export async function POST(request) {
  try {
    const formData = await request.json();
    
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      console.warn('Telegram credentials not configured');
      return NextResponse.json({
        success: true,
        message: 'Заявка сохранена (Telegram не настроен)'
      });
    }

    // Формируем сообщение для Telegram
    const message = `
🔔 <b>Новая заявка с сайта!</b>

👤 <b>Имя:</b> ${formData.name}
📱 <b>Телефон:</b> ${formData.phone}
📧 <b>Email:</b> ${formData.email || 'Не указан'}
💬 <b>Сообщение:</b> ${formData.message || 'Нет сообщения'}

📅 <b>Дата:</b> ${new Date().toLocaleString('ru-RU')}
    `.trim();

    // Отправляем в Telegram
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Telegram API error:', error);
      throw new Error('Failed to send Telegram message');
    }

    return NextResponse.json({
      success: true,
      message: 'Заявка отправлена в Telegram!'
    });
  } catch (error) {
    console.error('Telegram error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Ошибка отправки в Telegram: ' + error.message 
      },
      { status: 500 }
    );
  }
}
