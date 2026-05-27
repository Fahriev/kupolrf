"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api/content")
      .then(res => res.json())
      .then(content => {
        if (content && content.site) setData(content);
      })
      .catch(err => console.log("Using default content"));
  }, []);

  const defaultData = {
    site: {
      title: "КУПОЛЬНЫЕ БЕСЕДКИ ОТ ПРОИЗВОДИТЕЛЯ",
      subtitle: "Из монолитного поликарбоната",
      warranty: "2 года",
      productionTime: "от 7 дней",
      lifespan: "до 15 лет",
      phone: "+7 (999) 000-00-00",
      email: "info@cupolrf.ru"
    },
    products: [
      { id: 1, title: "КРУГЛЫЕ КУПОЛЬНЫЕ БЕСЕДКИ", description: "Диаметр: 3м, 4м, 5м, 6м, 7м, 8м, 10м, 12м", price: 89000, features: ["Панорамное остекление", "Порошковая покраска", "Без фундамента"], color: "green", icon: "⛺" },
      { id: 2, title: "КУПОЛЬНЫЕ ГРИЛЬ-БЕСЕДКИ", description: "Диаметр: 4м, 5м, 6м, 7м, 8м, 10м", price: 129000, features: ["Огнеупорные материалы", "Система вентиляции", "Зона для мангала"], color: "orange", icon: "🔥" },
      { id: 3, title: "ПАВИЛЬОНЫ ДЛЯ БАССЕЙНА", description: "Круглые: 5м-12м | Овальные: 6м-20м", price: 149000, features: ["Герметичная конструкция", "Вентиляция и осушение", "Раздвижные системы"], color: "cyan", icon: "🏊" },
      { id: 4, title: "ОВАЛЬНЫЕ БЕСЕДКИ", description: "Ширина: 3-12м | Длина: 4-30м", price: 159000, features: ["Индивидуальные размеры", "Любая конфигурация", "Для коммерческих проектов"], color: "purple", icon: "〰️" },
      { id: 5, title: "КУПОЛЬНЫЕ БЕСЕДКИ ДЛЯ ГЛЭМПИНГА", description: "Диаметр: 4м, 5м, 6м, 7м, 8м", price: 199000, features: ["Премиум комплектация", "Панорамное остекление", "Для круглогодичного отдыха"], color: "pink", icon: "🏨" },
      { id: 6, title: "КУПОЛЬНЫЕ ТЕПЛИЦЫ", description: "Диаметр: 3м, 4м, 5м, 6м, 7м, 8м", price: 79000, features: ["Круглогодичное выращивание", "Оптимальный микроклимат", "Защита от заморозков"], color: "yellow", icon: "🌱" }
    ]
  };

  const content = data || defaultData;

  return (
    <div className="min-h-screen">
      <header className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <Link href="/" className="text-xl font-bold text-green-400">КУПОЛ РФ</Link>
        </div>
      </header>

      <section className="bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 text-white py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">{content.site.title}</h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 text-gray-300">{content.site.subtitle}</p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-12">
              <div className="bg-white/10 backdrop-blur px-4 sm:px-6 py-2 sm:py-3 rounded-lg">
                <p className="text-xs sm:text-sm text-gray-400">Срок службы</p>
                <p className="text-xl sm:text-2xl font-bold">{content.site.lifespan}</p>
              </div>
              <div className="bg-white/10 backdrop-blur px-4 sm:px-6 py-2 sm:py-3 rounded-lg">
                <p className="text-xs sm:text-sm text-gray-400">Изготовление</p>
                <p className="text-xl sm:text-2xl font-bold">{content.site.productionTime}</p>
              </div>
              <div className="bg-white/10 backdrop-blur px-4 sm:px-6 py-2 sm:py-3 rounded-lg">
                <p className="text-xs sm:text-sm text-gray-400">Гарантия</p>
                <p className="text-xl sm:text-2xl font-bold">{content.site.warranty}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <a href="#contacts" className="bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-green-700 transition text-base sm:text-lg">Оставить заявку</a>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog" className="py-12 sm:py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-3 sm:mb-4">Каталог купольных конструкций</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12">
            {content.products.map((product) => (
              <Link key={product.id} href="#contacts" className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition group">
                <div className="h-48 sm:h-56 md:h-64 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <span className="text-5xl sm:text-6xl md:text-7xl">{product.icon}</span>
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold mb-2 group-hover:text-green-600 transition">{product.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-3">{product.description}</p>
                  <ul className="text-gray-500 text-xs sm:text-sm space-y-1 mb-3">
                    {product.features?.slice(0, 3).map((feature, index) => (
                      <li key={index}>✓ {feature}</li>
                    ))}
                  </ul>
                  <p className="text-green-600 font-bold text-lg">от {product.price.toLocaleString()} ₽</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="contacts" className="py-12 sm:py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Оставьте заявку</h2>
            <p className="text-lg sm:text-xl mb-6 sm:mb-8">Мы вам перезвоним и проконсультируем по всем вопросам</p>
            <div className="bg-white text-gray-900 rounded-xl p-4 sm:p-6 md:p-8 shadow-2xl">
              <form className="space-y-3 sm:space-y-4">
                <input type="text" placeholder="Ваше имя" className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base" required />
                <input type="tel" placeholder="Ваш телефон" className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base" required />
                <button type="submit" className="w-full bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-green-700 transition text-base sm:text-lg">Отправить заявку</button>
              </form>
            </div>
            <div className="mt-6 sm:mt-8 space-y-2 text-base sm:text-lg">
              <p>📞 Телефон: {content.site.phone}</p>
              <p>✉️ Email: {content.site.email}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-gray-300 py-6 sm:py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg sm:text-xl font-bold mb-2">КУПОЛЬНЫЕ БЕСЕДКИ ОТ ПРОИЗВОДИТЕЛЯ</p>
          <p className="text-sm sm:text-base">© {new Date().getFullYear()} Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}
