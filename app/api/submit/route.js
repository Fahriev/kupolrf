import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request) {
  try {
    const formData = await request.json();
    
    // Проверяем обязательные поля
    if (!formData.name || !formData.phone) {
      return NextResponse.json(
        { error: 'Имя и телефон обязательны' },
        { status: 400 }
      );
    }

    // Создаём папку для заявок
    const submissionsDir = path.join(process.cwd(), 'data', 'submissions');
    if (!fs.existsSync(submissionsDir)) {
      fs.mkdirSync(submissionsDir, { recursive: true });
    }

    // Создаём файл заявки
    const submission = {
      id: Date.now(),
      date: new Date().toISOString(),
      name: formData.name,
      phone: formData.phone,
      email: formData.email || '',
      message: formData.message || '',
    };

    // Сохраняем заявку
    const filePath = path.join(submissionsDir, `submission-${submission.id}.json`);
    fs.writeFileSync(filePath, JSON.stringify(submission, null, 2), 'utf-8');

    console.log('Новая заявка:', submission);

    // Отправляем уведомление в Telegram
    try {
      const telegramUrl = 'https://api.telegram.org/bot' + 
        process.env.TELEGRAM_BOT_TOKEN + 
        '/sendMessage';
      
      const message = `
🔔 <b>Новая заявка с сайта!</b>

👤 <b>Имя:</b> ${formData.name}
📱 <b>Телефон:</b> ${formData.phone}
📧 <b>Email:</b> ${formData.email || 'Не указан'}
💬 <b>Сообщение:</b> ${formData.message || 'Нет сообщения'}

📅 <b>Дата:</b> ${new Date().toLocaleString('ru-RU')}
      `.trim();

      await fetch(telegramUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'HTML',
        }),
      });
      
      console.log('Уведомление отправлено в Telegram');
    } catch (telegramError) {
      console.error('Telegram notification error:', telegramError);
      // Продолжаем работу даже если Telegram не работает
    }

    return NextResponse.json({
      success: true,
      message: 'Заявка успешно отправлена!'
    });
  } catch (error) {
    console.error('Error saving submission:', error);
    return NextResponse.json(
      { error: 'Ошибка при сохранении заявки' },
      { status: 500 }
    );
  }
}
