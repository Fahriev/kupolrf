import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

export const metadata = {
  title: "Купальни для Бань — Каталог моделей | Беседки и Купальни",
  description: "Деревянные купальни и чаны для бань. Внутренние и наружные купели. Из лиственницы, кедра. Установка под ключ.",
};

export default function BathPage() {
  const baths = [
    {
      id: 1,
      name: "Купальня 'Классика'",
      description: "Внутренняя деревянная купель для бани",
      size: "Диаметр 1.5м, 1.8м, 2м",
      price: "от 45 000 ₽",
      features: ["Лиственница", "Внутренний монтаж", "Гидроизоляция"],
    },
    {
      id: 2,
      name: "Купальня 'Холодная'",
      description: "Купель для контрастных процедур",
      size: "Диаметр 1.5м, 1.8м, 2м, 2.2м",
      price: "от 55 000 ₽",
      features: ["Кедр", "Система охлаждения", "Ледогенератор (опция)"],
    },
    {
      id: 3,
      name: "Чан 'Сибирский'",
      description: "Наружный горячий чан с подогревом",
      size: "Диаметр 2м, 2.2м, 2.5м",
      price: "от 150 000 ₽",
      features: ["Кедр", "Дровяной подогрев", "Для улицы"],
    },
    {
      id: 4,
      name: "Чан 'SPA-Релакс'",
      description: "Горячий чан с гидромассажем",
      size: "Диаметр 2м, 2.2м, 2.5м",
      price: "от 220 000 ₽",
      features: ["Кедр высшего сорта", "Гидромассаж", "Подсветка LED"],
    },
  ];

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-green-700">
            Беседки и Купальни
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="/gazebo" className="hover:text-green-600 transition">Беседки</Link>
            <Link href="/bath" className="text-green-600 font-semibold">Купальни</Link>
            <Link href="/#about" className="hover:text-green-600 transition">О нас</Link>
            <Link href="/#contacts" className="hover:text-green-600 transition">Контакты</Link>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8">
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          На главную
        </Link>

        <h1 className="text-4xl font-bold mb-4">Купальни для Бань</h1>
        <p className="text-gray-600 text-lg mb-12 max-w-3xl">
          Деревянные купальни и чаны для банных комплексов. Создайте настоящий спа-салон у себя на участке.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {baths.map((bath) => (
            <article key={bath.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-56 bg-blue-100 flex items-center justify-center">
                <span className="text-6xl">🛁</span>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-2">{bath.name}</h2>
                <p className="text-gray-600 mb-4">{bath.description}</p>
                <div className="space-y-2 mb-4">
                  <p><strong>Размеры:</strong> {bath.size}</p>
                  <p className="text-blue-600 text-xl font-bold">{bath.price}</p>
                  <ul className="text-gray-600 mt-3">
                    {bath.features.map((feature, index) => (
                      <li key={index}>✓ {feature}</li>
                    ))}
                  </ul>
                </div>
                <Link href="/#contacts" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition w-full text-center">
                  Заказать расчёт
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section className="bg-blue-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4 text-blue-900">Преимущества деревянных купален</h2>
          <div className="space-y-4 text-gray-700">
            <p><strong>Натуральное дерево</strong> — кедр и лиственница обладают антибактериальными свойствами и приятным ароматом.</p>
            <p><strong>Контрастные процедуры</strong> — чередование горячего пара и холодной воды укрепляет иммунитет и улучшает самочувствие.</p>
            <p><strong>Горячие чаны</strong> — можно использовать в любое время года. Дровяной подогрев создаёт особую атмосферу.</p>
            <p><strong>Индивидуальный дизайн</strong> — подберём размер, форму и комплектацию под ваши потребности.</p>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p>© {new Date().getFullYear()} Беседки и Купальни. Все права защищены.</p>
          <p className="mt-2 text-sm">Изготовление и установка беседок и купален под ключ</p>
        </div>
      </footer>
    </div>
  );
}
