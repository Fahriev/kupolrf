"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [content, setContent] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const galleryImages = [
    "/uploads/111.jpg",
    "/uploads/111.jpg",
    "/uploads/111.jpg",
    "/uploads/111.jpg",
    "/uploads/111.jpg",
    "/uploads/111.jpg",
    "/uploads/111.jpg",
    "/uploads/111.jpg",
    "/uploads/111.jpg",
    "/uploads/111.jpg"
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  useEffect(() => {
    fetch("/api/content")
      .then(res => res.json())
      .then(data => {
        if (data && data.site) setContent(data);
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
      email: "info@cupolrf.ru",
      address: "Пролетарская 53Б, Нижнекамск",
      workTime: "Пн-Вс 8:00 - 18:00"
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

  const data = content || defaultData;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <svg className="w-12 h-12" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="45" stroke="#3D3D3D" strokeWidth="3"/>
                <path d="M50 5 C25 5 5 25 5 50 C5 75 25 95 50 95 C75 95 95 75 95 50 C95 25 75 5 50 5" stroke="#3D3D3D" strokeWidth="2"/>
                <path d="M50 5 V95 M5 50 H95 M20 20 L80 80 M80 20 L20 80" stroke="#3D3D3D" strokeWidth="1"/>
              </svg>
              <div>
                <p className="text-xl font-bold text-[#3D3D3D]">КУПОЛ РФ</p>
              </div>
            </div>
            
            <nav className="hidden lg:flex items-center space-x-6">
              <a href="#about" className="text-[#3D3D3D] hover:text-[#8B7355] transition">О нас</a>
              
              {/* Catalog Dropdown */}
              <div className="relative group">
                <a href="#types" className="text-[#3D3D3D] hover:text-[#8B7355] transition flex items-center">
                  Виды купольных беседок
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                  </svg>
                </a>
                
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[700px] bg-white rounded-2xl shadow-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="grid grid-cols-2 gap-6">
                    {/* Column 1 */}
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <img src="/uploads/111.jpg" alt="Купольные беседки" className="w-16 h-16 rounded-lg object-cover"/>
                        <div>
                          <h4 className="font-bold text-[#3D3D3D] mb-1">Купольные беседки</h4>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Круглая беседка с 1/2</a>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Круглая беседка с дверью 2,25м</a>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Овальная беседка</a>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <img src="/uploads/111.jpg" alt="Купольные павильоны для бассейна" className="w-16 h-16 rounded-lg object-cover"/>
                        <div>
                          <h4 className="font-bold text-[#3D3D3D] mb-1">Купольные павильоны для бассейна</h4>
                          <a href="/kruglyj-pavilon-dlya-bassejna" className="block text-sm text-gray-600 hover:text-[#8B7355]">Круглый павильон для бассейна с 1/2</a>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Круглый павильон для бассейна с дверью 2,25м</a>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Овальный павильон для бассейна</a>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <img src="/uploads/111.jpg" alt="Купольные теплицы" className="w-16 h-16 rounded-lg object-cover"/>
                        <div>
                          <h4 className="font-bold text-[#3D3D3D] mb-1">Купольные теплицы</h4>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Овальные купольные теплицы</a>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Купольные теплицы</a>
                        </div>
                      </div>
                    </div>
                    
                    {/* Column 2 */}
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <img src="/uploads/111.jpg" alt="Купольные гриль-беседки" className="w-16 h-16 rounded-lg object-cover"/>
                        <div>
                          <h4 className="font-bold text-[#3D3D3D] mb-1">Купольные гриль-беседки</h4>
                          <a href="/grill-besedki" className="block text-sm text-gray-600 hover:text-[#8B7355]">Круглая гриль-беседка с 1/2</a>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Круглая гриль-беседка с 1,5 м</a>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <img src="/uploads/111.jpg" alt="Бескаркасные купольные беседки" className="w-16 h-16 rounded-lg object-cover"/>
                        <div>
                          <h4 className="font-bold text-[#3D3D3D] mb-1">Бескаркасные купольные беседки</h4>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Бескаркасная круглая беседка с 1,5 м</a>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Бескаркасные купольные беседки с полов...</a>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <img src="/uploads/111.jpg" alt="Фундаменты" className="w-16 h-16 rounded-lg object-cover"/>
                        <div>
                          <h4 className="font-bold text-[#3D3D3D] mb-1">Фундаменты</h4>
                          <a href="#contacts" className="block text-sm text-gray-600 hover:text-[#8B7355]">Фундамент для купола</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <a href="#prices" className="text-[#3D3D3D] hover:text-[#8B7355] transition">Прайс</a>
              <a href="#gallery" className="text-[#3D3D3D] hover:text-[#8B7355] transition">Фотогалерея</a>
              <a href="#production" className="text-[#3D3D3D] hover:text-[#8B7355] transition">Производство</a>
            </nav>
            
            <div className="hidden xl:block text-right">
              <p className="text-sm text-[#3D3D3D]">{data.site.address}</p>
              <p className="text-sm text-gray-500">{data.site.workTime}</p>
              <p className="text-lg font-bold text-[#3D3D3D]">{data.site.phone}</p>
            </div>
            
            <a href="tel:{data.site.phone.replace(/[^0-9+]/g, '')}" className="hidden md:block bg-[#3D3D3D] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#5A4A3A] transition">
              Позвонить
            </a>
            
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{backgroundImage: "url('/uploads/111.jpg')"}}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4">КУПОЛ НК</h1>
            <p className="text-2xl sm:text-3xl mb-8">КУПОЛЬНЫЕ БЕСЕДКИ ОТ ПРОИЗВОДИТЕЛЯ</p>
            
            <div className="space-y-3 mb-8">
              <p className="text-lg">Из монолитного поликарбоната</p>
              <p className="text-lg">Срок службы до {data.site.lifespan}</p>
              <p className="text-lg">Срок изготовления {data.site.productionTime}</p>
              <p className="text-lg">Гарантия на изделия {data.site.warranty}</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contacts" className="bg-[#3D3D3D] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#5A4A3A] transition text-center">
                ЗАКАЗАТЬ
              </a>
              <a href={`tel:${data.site.phone.replace(/[^0-9+]/g, '')}`} className="bg-[#3D3D3D] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#5A4A3A] transition text-center">
                {data.site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-[#3D3D3D]">О нас</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-gray-700">
                  Занимаемся производством и монтажом купольных беседок!
                </p>
                <p className="text-lg text-gray-700">
                  У нас происходит полный цикл от резки монолитного поликарбоната, профильной трубы и заканчивая порошковой покраской, благодаря этому у нас низкие цены и отличное качество.
                </p>
                <p className="text-lg text-gray-700">
                  Отправляем по всей России.
                </p>
                <p className="text-lg text-gray-700">
                  Оставьте заявку и мы вам перезвоним.
                </p>
                
                <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 mt-8">
                  <h3 className="text-xl font-bold mb-4 text-[#3D3D3D]">Перезвоните мне</h3>
                  <form className="space-y-4">
                    <input type="text" placeholder="Ваше имя" className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#8B7355] text-base" required />
                    <div className="flex items-center border border-gray-300 rounded-full overflow-hidden">
                      <div className="bg-gray-100 px-3 py-3 flex items-center space-x-1">
                        <span>🇷🇺</span>
                        <span className="text-gray-500">+7</span>
                      </div>
                      <input type="tel" placeholder="(000) 000-00-00" className="flex-1 px-4 py-3 focus:outline-none text-base" required />
                    </div>
                    <button type="submit" className="w-full bg-[#3D3D3D] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#5A4A3A] transition text-lg">
                      Перезвоните мне
                    </button>
                  </form>
                </div>
              </div>
              
              <div className="flex justify-center">
                <img 
                  src="/uploads/112.png" 
                  alt="Купольная беседка" 
                  className="max-w-full h-auto rounded-xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Types Section */}
      <section id="types" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#3D3D3D]">Виды купольных беседок</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: "КУПОЛЬНЫЕ ГРИЛЬ БЕСЕДКИ", img: "/uploads/111.jpg", link: "/grill-besedki" },
              { title: "КУПОЛЬНЫЕ БЕСЕДКИ С ДВЕРЬЮ", img: "/uploads/111.jpg", link: null },
              { title: "КУПОЛЬНАЯ БЕСЕДКА С ПОЛОВИНОЙ ОТКРЫВАНИЯ", img: "/uploads/111.jpg", link: "/kupolnaya-besedka-polnaya-otkryvanie" },
              { title: "КРУГЛЫЙ ПАВИЛЬОН ДЛЯ БАССЕЙНА", img: "/uploads/111.jpg", link: "/kruglyj-pavilon-dlya-bassejna" },
              { title: "ОВАЛЬНЫЙ ПАВИЛЬОН ДЛЯ БАССЕЙНА", img: "/uploads/111.jpg", link: null }
            ].map((item, index) => (
              <div 
                key={index} 
                onClick={() => item.link && window.location.assign(item.link)}
                className={`text-center ${item.link ? 'cursor-pointer' : ''}`}
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-64 object-cover rounded-2xl mb-4 shadow-lg"
                />
                <h3 className="text-sm font-bold text-[#3D3D3D]">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section id="gallery" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#3D3D3D]">Фотогалерея</h2>
          
          <div className="max-w-4xl mx-auto relative">
            <div className="relative">
              <img 
                src={galleryImages[currentSlide]} 
                alt={`Купольная беседка ${currentSlide + 1}`} 
                className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
              />
              
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition"
              >
                <svg className="w-6 h-6 text-[#3D3D3D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
                </svg>
              </button>
              
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition"
              >
                <svg className="w-6 h-6 text-[#3D3D3D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </button>
              
              <div className="flex justify-center mt-6 space-x-2">
                {galleryImages.map((_, index) => (
                  <button 
                    key={index} 
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition ${index === currentSlide ? 'bg-[#8B7355] scale-125' : 'bg-gray-300 hover:bg-gray-400'}`}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Glamping Section */}
      <section id="glamping" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8 text-[#3D3D3D]">Купольные беседки для глэмпинга</h2>
            
            <p className="text-lg text-center mb-12 text-[#3D3D3D]">
              РОСКОШНЫЙ ГЛЭМПИНГ В КУПОЛЬНОЙ БЕСЕДКЕ: НОВАЯ ФОРМА ОТДЫХА!
            </p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <p className="text-gray-700">
                  Устали от однообразных отелей и скучных кемпингов? Мечтаете о необычном отдыхе, который запомнится навсегда?
                </p>
                <p className="text-gray-700">
                  Представляем вашему вниманию эксклюзивные купольные беседки для глэмпинга – идеальное сочетание комфорта и природной роскоши!
                </p>
                
                <div className="mt-8">
                  <h3 className="text-xl font-bold mb-4 text-[#3D3D3D]">Почему наши купольные беседки – это выбор успешных людей:</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="mr-2">✓</span>
                      <span>Изящный дизайн, вдохновленный архитектурой древних храмов</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">✓</span>
                      <span>Прочная конструкция из современных материалов</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">✓</span>
                      <span>Максимальная защита от непогоды при минималистичном весе</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">✓</span>
                      <span>Уникальная система вентиляции для идеального микроклимата</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">✓</span>
                      <span>Возможность установки в любом живописном месте</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 mt-8">
                  <h3 className="text-xl font-bold mb-4 text-[#3D3D3D]">Оставьте заявку и наш менеджер проконсультирует вас</h3>
                  <form className="space-y-4">
                    <input type="text" placeholder="Ваше имя" className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#8B7355] text-base" required />
                    <div className="flex items-center border border-gray-300 rounded-full overflow-hidden">
                      <div className="bg-gray-100 px-3 py-3 flex items-center space-x-1">
                        <span>🇷🇺</span>
                        <span className="text-gray-500">+7</span>
                      </div>
                      <input type="tel" placeholder="(000) 000-00-00" className="flex-1 px-4 py-3 focus:outline-none text-base" required />
                    </div>
                    <button type="submit" className="w-full bg-[#3D3D3D] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#5A4A3A] transition text-lg">
                      Перезвоните мне
                    </button>
                  </form>
                </div>
              </div>
              
              <div className="flex justify-center">
                <video 
                  src="/uploads/video1.mp4" 
                  controls 
                  className="w-full max-w-lg rounded-3xl shadow-2xl"
                  poster="/uploads/111.jpg"
                >
                  Ваш браузер не поддерживает видео.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#3D3D3D]">Отзывы</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden shadow-lg bg-gray-900">
                <video 
                  src="/uploads/video1.mp4" 
                  controls 
                  className="w-full h-96 object-cover"
                  poster="/uploads/111.jpg"
                >
                  Ваш браузер не поддерживает видео.
                </video>
                <div className="absolute top-4 left-1/2 -translate-x-1/2">
                  <svg className="w-16 h-16 text-white/50" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2"/>
                    <path d="M50 5 C25 5 5 25 5 50 C5 75 25 95 50 95 C75 95 95 75 95 50 C95 25 75 5 50 5" stroke="currentColor" strokeWidth="1"/>
                    <path d="M50 5 V95 M5 50 H95 M20 20 L80 80 M80 20 L20 80" stroke="currentColor" strokeWidth="1"/>
                  </svg>
                </div>
                <div className="absolute bottom-4 left-0 right-0 text-center">
                  <p className="text-white text-lg font-bold">89173903666</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Section */}
      <section id="production" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-[#3D3D3D]">Наше производство</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-4">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Надёжная конструкция</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Каркас из холоднокатаной стальной профильной трубы 50х25х2, покрыт порошковой краской</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Прозрачная оболочка выполнена из монолитного высокопрочного морозостойкого поликарбоната с УФ защитой (в 200 раз крепче стекла). Сохраняется комфортная температура в любую погоду, обеспечена циркуляция свежего воздуха благодаря идеальной конструкции.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Срок службы беседок до 15 лет</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Выдерживают любые снеговые и ветровые условия</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Только цельно листовой поликарбонат, поэтому полностью герметичны</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Только негорючие материалы</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Купол имеет вид стеклянной прозрачной вытянутой полусферы.</span>
                  </li>
                </ul>
              </div>
              
              <div className="flex justify-center">
                <img 
                  src="/uploads/111.jpg" 
                  alt="Наше производство" 
                  className="max-w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalog" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-[#3D3D3D]">Каталог купольных конструкций</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.products.map((product) => (
                <div 
                  key={product.id} 
                  onClick={() => {
                    if (product.id === 2) {
                      window.location.assign('/grill-besedki');
                    } else if (product.id === 3) {
                      window.location.assign('/kruglyj-pavilon-dlya-bassejna');
                    } else {
                      window.location.hash = 'contacts';
                    }
                  }}
                  style={{cursor: 'pointer'}}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition group border border-gray-200 h-full"
                >
                  <div className="h-64 bg-gradient-to-br from-[#8B7355] to-[#5A4A3A] flex items-center justify-center pointer-events-none">
                    <span className="text-7xl">{product.icon}</span>
                  </div>
                  <div className="p-6 pointer-events-none">
                    <h3 className="text-xl font-bold mb-3 text-[#3D3D3D] group-hover:text-[#8B7355] transition">{product.title}</h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <ul className="text-gray-500 text-sm space-y-2 mb-4">
                      {product.features?.slice(0, 3).map((feature, index) => (
                        <li key={index}>✓ {feature}</li>
                      ))}
                    </ul>
                    <p className="text-[#8B7355] font-bold text-2xl">от {product.price.toLocaleString()} ₽</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* Contact Section */}
      <section id="contacts" className="py-16 bg-[#8B7355] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Оставьте заявку</h2>
            <p className="text-xl mb-8">Мы вам перезвоним и проконсультируем по всем вопросам</p>
            <div className="bg-white text-gray-900 rounded-xl p-8 shadow-2xl">
              <form className="space-y-4">
                <input type="text" placeholder="Ваше имя" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B7355] text-base" required />
                <input type="tel" placeholder="Ваш телефон" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B7355] text-base" required />
                <button type="submit" className="w-full bg-[#8B7355] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#5A4A3A] transition text-lg">
                  Отправить заявку
                </button>
              </form>
            </div>
            <div className="mt-8 space-y-2 text-lg">
              <p>📞 Телефон: {data.site.phone}</p>
              <p>✉️ Email: {data.site.email}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3D3D3D] text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-white">Наши контакты</h3>
                <div className="space-y-3">
                  <p className="text-lg">📞 <a href={`tel:+79173903666`} className="hover:text-[#8B7355] transition">+7 9173903666</a></p>
                  <p className="text-lg">✉️ <a href={`mailto:kamskiepechi@yandex.ru`} className="hover:text-[#8B7355] transition">kamskiepechi@yandex.ru</a></p>
                  <p className="text-lg">📍 Пролетарская 53Б, Нижнекамск</p>
                </div>
                <div className="flex space-x-4 mt-6">
                  <a href="https://vk.com" target="_blank" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#8B7355] transition">
                    <svg className="w-5 h-5 text-[#3D3D3D]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2zM17.5 15.8c-.2.3-.5.4-.9.4h-1.4c-.6 0-1-.2-1.3-.6l-1.4-2.2c-.1-.2-.3-.3-.5-.3h-2c-.2 0-.4.2-.4.4v1.7c0 .5-.4.9-.9.9h-1.1c-1.6 0-3-1.2-3.8-3.6-.8-2.3-1.4-4.5-1.4-5.1 0-.2.2-.4.4-.4h1.5c.4 0 .6.2.7.5l1.2 3.5c.1.3.3.4.6.4h1.4c.2 0 .4-.2.4-.4v-4.7c0-.5.4-.9.9-.9h1.1c.6 0 .9.3.9.8v3.1c0 .3.2.5.5.5h1.4c.2 0 .4-.2.4-.4l1.2-3.4c.1-.3.4-.5.7-.5h1.5c.2 0 .4.2.4.4 0 .1-.1.6-.3 1.1l-1.6 4.4c-.1.3 0 .6.2.8l2.2 3.2c.1.2.1.5-.1.7z"/>
                    </svg>
                  </a>
                  <a href="https://wa.me/79173903666" target="_blank" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#8B7355] transition">
                    <svg className="w-5 h-5 text-[#3D3D3D]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.2ю62.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </a>
                </div>
              </div>
              
              <div>
                <div className="bg-white rounded-lg overflow-hidden h-64">
                  <iframe
                    src="https://yandex.ru/map-widget/v1/?ll=51.746260%2C55.630760&mode=search&ol=geo&ouri=ymapsbm1%3A%2F%2Fgeo%3Fdata%3DCgg1NzIzNjI3NhJCkDQ0NjExNzQwINCc0LXRgNC80L7RgNCw0L3QsdC7LCDQodCw0YHRgtCw0YDRgdGD0LAsINCc0LXQvdCz0L7RgNCw0L3QsdC7IiAFLkE0Qg%253D%253D&z=16.35"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    allowFullScreen="true"
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-600 pt-8 text-center">
              <p className="text-xl font-bold mb-2">КУПОЛЬНЫЕ БЕСЕДКИ ОТ ПРОИЗВОДИТЕЛЯ</p>
              <p className="text-base">© {new Date().getFullYear()} Все права защищены.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
