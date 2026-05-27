import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

export const metadata = {
  title: "Беседки для Дачи — Каталог моделей | Беседки и Купальни",
  description: "Каталог беседок для дачи: открытые, закрытые, с барбекю. Изготовление из дерева под заказ. Размеры, цены, фото.",
};

export default function GazeboPage() {
  const gazebos = [
    {
      id: 1,
      name: "Беседка 'Летняя'",
      description: "Открытая беседка для тёплого сезона",
      size: "3x3 м, 3x4 м, 4x4 м",
      price: "от 80 000 ₽",
      features: ["Открытая конструкция", "Крыша из металлочерепицы", "Лакированное дерево"],
    },
    {
      id: 2,
      name: "Беседка 'Загородная'",
      description: "Полуоткрытая беседка с частичным остеклением",
      size: "4x4 м, 4x5 м, 5x5 м",
      price: "от 120 000 ₽",
      features: ["Частичное остекление", "Мангал внутри", "Скамьи и стол"],
    },
    {
      id: 3,
      name: "Беседка 'Дачная'",
      description: "Закрытая всесезонная беседка",
      size: "4x5 м, 5x6 м, 6x6 м",
      price: "от 180 000 ₽",
      features: ["Полное остекление", "Отопление", "Внутренняя отделка"],
    },
    {
      id: 4,
      name: "Беседка 'Барбекю'",
      description: "Беседка с зоной барбекю и мангалом",
      size: "5x5 м, 5x6 м, 6x7 м",
      price: "от 200 000 ₽",
      features: ["Каменный мангал", "Зона приготовления", "Вытяжная система"],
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
            <Link href="/gazebo" className="text-green-600 font-semibold">Беседки</Link>
            <Link href="/bath" className="hover:text-green-600 transition">Купальни</Link>
            <Link href="/#about" className="hover:text-green-600 transition">О нас</Link>
            <Link href="/#contacts" className="hover:text-green-600 transition">Контакты</Link>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-green-600 hover:text-green-700 mb-8">
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          На главную
        </Link>

        <h1 className="text-4xl font-bold mb-4">Беседки для Дачи</h1>
        <p className="text-gray-600 text-lg mb-12 max-w-3xl">
          Широкий выбор беседок для дачного участка. Открытые, закрытые, с барбекю — подберём идеальный вариант под ваш бюджет и размеры участка.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {gazebos.map((gazebo) => (
            <article key={gazebo.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-56 bg-green-100 flex items-center justify-center">
                <span className="text-6xl">🏠</span>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-2">{gazebo.name}</h2>
                <p className="text-gray-600 mb-4">{gazebo.description}</p>
                <div className="space-y-2 mb-4">
                  <p><strong>Размеры:</strong> {gazebo.size}</p>
                  <p className="text-green-600 text-xl font-bold">{gazebo.price}</p>
                  <ul className="text-gray-600 mt-3">
                    {gazebo.features.map((feature, index) => (
                      <li key={index}>✓ {feature}</li>
                    ))}
                  </ul>
                </div>
                <Link href="/#contacts" className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition w-full text-center">
                  Заказать расчёт
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section className="bg-gray-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4">Как выбрать беседку?</h2>
          <div className="space-y-4 text-gray-700">
            <p><strong>Открытые беседки</strong> — идеальны для тёплого времени года. Отличная вентиляция, максимальное единение с природой.</p>
            <p><strong>Полуоткрытые беседки</strong> — с частичным остеклением или шторками. Защищают от ветра и лёгкого дождя.</p>
            <p><strong>Закрытые беседки</strong> — всесезонные решения. Можно использовать круглый год, особенно с отоплением.</p>
            <p><strong>Беседки с барбекю</strong> — отдельная зона для приготовления пищи. Отличный выбор для семейных встреч и праздников.</p>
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
