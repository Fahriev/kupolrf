import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, items, total } = body;

    if (!name || !phone || !items) {
      return NextResponse.json(
        { error: "Все поля обязательны" },
        { status: 400 }
      );
    }

    // Read existing orders
    const ordersPath = path.join(process.cwd(), "data", "orders.json");
    let orders = [];

    try {
      const existing = await fs.readFile(ordersPath, "utf-8");
      orders = JSON.parse(existing);
    } catch {
      // File doesn't exist yet
    }

    // Create new order
    const newOrder = {
      id: Date.now(),
      date: new Date().toISOString(),
      name,
      phone,
      items,
      total,
      status: "new" // new, processing, completed, cancelled
    };

    // Add to orders array
    orders.unshift(newOrder);

    // Save to file
    await fs.writeFile(ordersPath, JSON.stringify(orders, null, 2), "utf-8");

    // Send to Telegram
    try {
      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      if (botToken && chatId && botToken !== "your_bot_token_here") {
        const message = `
🛒 **НОВЫЙ ЗАКАЗ**

👤 **Имя:** ${name}
📞 **Телефон:** ${phone}

📦 **Товары:**
${items.map((item, i) => `${i + 1}. ${item.title} - ${item.price.toLocaleString()} ₽ × ${item.qty} шт.`).join("\n")}

💰 **Итого:** ${total.toLocaleString()} ₽

📅 **Дата:** ${new Date().toLocaleString("ru-RU")}
        `.trim();

        await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: "Markdown"
          })
        });
      }
    } catch (telegramError) {
      console.log("Telegram notification error:", telegramError.message);
    }

    return NextResponse.json({ success: true, orderId: newOrder.id });
  } catch (error) {
    console.error("Order API error:", error);
    return NextResponse.json(
      { error: "Ошибка сервера" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const ordersPath = path.join(process.cwd(), "data", "orders.json");
    let orders = [];

    try {
      const existing = await fs.readFile(ordersPath, "utf-8");
      orders = JSON.parse(existing);
    } catch {
      // File doesn't exist yet
    }

    return NextResponse.json(orders);
  } catch (error) {
    console.error("Orders GET error:", error);
    return NextResponse.json(
      { error: "Ошибка сервера" },
      { status: 500 }
    );
  }
}

// Update order status
export async function PUT(request) {
  try {
    const { id, status } = await request.json();

    const ordersPath = path.join(process.cwd(), "data", "orders.json");
    const existing = await fs.readFile(ordersPath, "utf-8");
    let orders = JSON.parse(existing);

    const orderIndex = orders.findIndex(o => o.id === Number(id));
    if (orderIndex === -1) {
      return NextResponse.json({ error: "Заказ не найден" }, { status: 404 });
    }

    orders[orderIndex].status = status;
    await fs.writeFile(ordersPath, JSON.stringify(orders, null, 2), "utf-8");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Order PUT error:", error);
    return NextResponse.json(
      { error: "Ошибка сервера" },
      { status: 500 }
    );
  }
}
