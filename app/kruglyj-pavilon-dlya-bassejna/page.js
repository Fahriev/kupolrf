"use client";

import Link from "next/link";

export default function KruglyjPavilonDlyaBassejna() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <svg className="w-12 h-12" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="45" stroke="#3D3D3D" strokeWidth="3"/>
                <path d="M50 5 C25 5 5 25 5 50 C5 75 25 95 50 95 C75 95 95 75 95 50 C95 25 75 5 50 5" stroke="#3D3D3D" strokeWidth="2"/>
                <path d="M50 5 V95 M5 50 H95 M20 20 L80 80 M80 20 L20 80" stroke="#3D3D3D" strokeWidth="1"/>
              </svg>
              <span className="text-xl font-bold text-[#3D3D3D]">КУПОЛ РФ</span>
            </Link>
            <Link href="/" className="text-[#3D3D3D] hover:text-[#8B7355] transition">
              ← На главную
            </Link>
          </div>
        </div>
      </header>

      {/* Product Detail */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-center mb-12 text-[#3D3D3D]">КРУГЛЫЙ ПАВИЛЬОН ДЛЯ БАССЕЙНА</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
              <div className="space-y-6">
                <p className="text-lg text-gray-700">
                  Мы изготавливаем два вида куполов для бассейнов: круглые и овальные.
                </p>
                <p className="text-gray-700">
                  Купольная беседка для вашего бассейна – воплощение роскоши и комфорта!
                </p>
                <p className="text-gray-700">
                  Представьте: кристально чистый бассейн под надежным куполом, где каждый ваш гидромассаж и оздоровительный сеанс станет особенным.
                </p>
                <p className="text-gray-700">
                  Наши купольные беседки – это не просто строение, это ваш персональный уголок блаженства.
                </p>
                <p className="text-gray-700">
                  Почему выбирают именно наши беседки:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Прочная конструкция из современных материалов</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Идеальная защита от осадков и солнца</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Стильный дизайн, гармонично сочетающийся с любым ландшафтом</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Просторное зона отдыха с панорамным остеклением</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Возможность установки в любом месте участка</span>
                  </li>
                </ul>
                <p className="text-gray-700">
                  Создайте свой собственный райский уголок прямо сейчас!
                </p>
                <p className="text-gray-700">
                  Закажите купольную беседку для бассейна и превратите обычные выходные в особенные праздники жизни.
                </p>
                <p className="text-gray-700">
                  Специальное предложение: при заказе сейчас – монтаж в подарок!
                </p>
                <p className="text-gray-700">
                  Превратите обычный бассейн в место, где время становится бесценным!
                </p>
              </div>
              
              <div className="space-y-4">
                <img 
                  src="/uploads/111.jpg" 
                  alt="Круглый павильон для бассейна" 
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>
            </div>
            
            {/* Large Photo */}
            <div className="mb-12">
              <img 
                src="/uploads/111.jpg" 
                alt="Круглый павильон для бассейна" 
                className="w-full max-w-3xl h-auto rounded-3xl shadow-2xl mx-auto"
              />
            </div>
            
            {/* Price Card */}
            <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold mb-2 text-[#3D3D3D]">КРУГЛЫЙ ПАВИЛЬОН ДЛЯ БАССЕЙНА</h3>
              <p className="text-3xl font-bold text-[#8B7355] mb-6">295 000 ₽</p>
              
              <p className="text-sm text-gray-500 mb-4">Размер (Диаметр х Высота)</p>
              <div className="grid grid-cols-5 gap-2 mb-6">
                {['5x2,5', '5x2,7', '5x2,7', '6x2,7', '6x3'].map((size) => (
                  <button key={size} className="border border-gray-300 rounded-lg py-2 text-sm hover:border-[#8B7355] hover:text-[#8B7355] transition">
                    {size}
                  </button>
                ))}
              </div>
              
              <a href="/" className="block w-full bg-[#3D3D3D] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#5A4A3A] transition text-center">
                Купить
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3D3D3D] text-gray-300 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl font-bold mb-2">КУПОЛЬНЫЕ БЕСЕДКИ ОТ ПРОИЗВОДИТЕЛЯ</p>
          <p className="text-base">© {new Date().getFullYear()} Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}
