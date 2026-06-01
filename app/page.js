"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "./cart/context";

export default function Home() {
  const [content, setContent] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { addItem, totalCount } = useCart();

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
      { id: 1, title: "Купол Mini", description: "Площадь: 7 м²\nРазмер: h 2,3 x d 3 м.\nВместимость: до 6 чел.", price: 195000, features: ["Панорамное остекление", "Порошковая покраска", "Без фундамента"], color: "green", icon: "⛺", image: "" },
      { id: 2, title: "Купол Mini Plus", description: "Площадь: 9,6 м²\nРазмер: h 2,3 x d 3,5 м.\nВместимость: до 6 чел.", price: 205000, features: ["Огнеупорные материалы", "Система вентиляции", "Зона для мангала"], color: "orange", icon: "🔥", image: "" },
      { id: 3, title: "Купол Normal", description: "Площадь: 12,6 м²\nРазмер: h 2,3 x d 4 м.\nВместимость: до 8 чел.", price: 215000, features: ["Герметичная конструкция", "Вентиляция и осушение", "Раздвижные системы"], color: "cyan", icon: "🏊", image: "" },
      { id: 4, title: "Купол Normal Plus", description: "Площадь: 15 м²\nРазмер: h 2,3 x d 4,5 м.\nВместимость: до 10 чел.", price: 245000, features: ["Индивидуальные размеры", "Любая конфигурация", "Для коммерческих проектов"], color: "purple", icon: "〰️", image: "" },
      { id: 5, title: "Купол Big", description: "Площадь: 19 м²\nРазмер: h 2,3 x d 5 м.\nВместимость: до 12 чел.", price: 295000, features: ["Премиум комплектация", "Панорамное остекление", "Для круглогодичного отдыха"], color: "pink", icon: "🏨", image: "" },
      { id: 6, title: "Купол Big Plus", description: "Площадь: 28 м²\nРазмер: h 2,3 x d 6 м.\nВместимость: до 16 чел.", price: 345000, features: ["Круглогодичное выращивание", "Оптимальный микроклимат", "Защита от заморозков"], color: "yellow", icon: "🌱", image: "" }
    ]
  };

  const data = content || defaultData;

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <svg className="w-10 h-10" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="45" stroke="#005BFF" strokeWidth="3"/>
                <path d="M50 5 C25 5 5 25 5 50 C5 75 25 95 50 95 C75 95 95 75 95 50 C95 25 75 5 50 5" stroke="#005BFF" strokeWidth="2"/>
                <path d="M50 5 V95 M5 50 H95 M20 20 L80 80 M80 20 L20 80" stroke="#005BFF" strokeWidth="1"/>
              </svg>
              <div>
                <p className="text-lg font-bold text-[#001A34]">КУПОЛ РФ</p>
                <p className="text-xs text-gray-400">ОТ ПРОИЗВОДИТЕЛЯ</p>
              </div>
            </div>
            
            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#about" className="text-sm text-[#001A34] hover:text-[#005BFF] transition font-medium">О нас</a>
              <a href="#catalog" className="text-sm text-[#001A34] hover:text-[#005BFF] transition font-medium">Каталог</a>
              <a href="#gallery" className="text-sm text-[#001A34] hover:text-[#005BFF] transition font-medium">Фотогалерея</a>
              <a href="#production" className="text-sm text-[#001A34] hover:text-[#005BFF] transition font-medium">Производство</a>
              <a href="#contacts" className="text-sm text-[#001A34] hover:text-[#005BFF] transition font-medium">Контакты</a>
            </nav>
            
            <div className="hidden xl:flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-bold text-[#001A34]">{data.site.phone}</p>
                <p className="text-xs text-gray-400">{data.site.workTime}</p>
              </div>
              <a href={`tel:${data.site.phone.replace(/[^0-9+]/g, "")}`} 
                className="bg-[#005BFF] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#004ecc] transition text-sm">
                Позвонить
              </a>
              <a href="/cart" className="relative p-2 text-[#001A34] hover:text-[#005BFF] transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                </svg>
                {totalCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#005BFF] text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {totalCount}
                  </span>
                )}
              </a>
            </div>
            
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2">
              <svg className="w-6 h-6 text-[#001A34]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

      {/* Hero */}
      <section className="relative h-[70vh] flex items-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('/uploads/111.jpg')"}}>
          <div className="absolute inset-0 bg-gradient-to-r from-[#001A34]/80 to-[#001A34]/40"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">Купольные беседки</h1>
            <p className="text-xl sm:text-2xl mb-6 text-gray-200">от производителя в Нижнекамске</p>
            <div className="flex flex-wrap gap-3 mb-8 text-sm">
              <span className="bg-white/20 backdrop-blur px-4 py-2 rounded-full">Из монолитного поликарбоната</span>
              <span className="bg-white/20 backdrop-blur px-4 py-2 rounded-full">Срок службы до {data.site.lifespan}</span>
              <span className="bg-white/20 backdrop-blur px-4 py-2 rounded-full">Гарантия {data.site.warranty}</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#catalog" className="bg-[#005BFF] text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-[#004ecc] transition text-center text-sm">Смотреть каталог</a>
              <a href={`tel:${data.site.phone.replace(/[^0-9+]/g, "")}`} className="bg-white text-[#001A34] px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-100 transition text-center text-sm">{data.site.phone}</a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-[#001A34]">О нас</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-5">
                <p className="text-gray-600 leading-relaxed">Занимаемся производством и монтажом купольных беседок! У нас происходит полный цикл от резки монолитного поликарбоната, профильной трубы и заканчивая порошковой покраской.</p>
                <p className="text-gray-600 leading-relaxed">Благодаря этому у нас низкие цены и отличное качество. Отправляем по всей России.</p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="bg-[#F7F7F7] rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#005BFF]">4+</p>
                    <p className="text-sm text-gray-500">года на рынке</p>
                  </div>
                  <div className="bg-[#F7F7F7] rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#005BFF]">73</p>
                    <p className="text-sm text-gray-500">региона РФ</p>
                  </div>
                  <div className="bg-[#F7F7F7] rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#005BFF]">93%</p>
                    <p className="text-sm text-gray-500">рекомендуют</p>
                  </div>
                  <div className="bg-[#F7F7F7] rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-[#005BFF]">7</p>
                    <p className="text-sm text-gray-500">дней производство</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <img src="/uploads/112.png" alt="Купольная беседка" className="max-w-full h-auto rounded-2xl shadow-lg"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="py-16 bg-[#F7F7F7]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#001A34]">Каталог купольных беседок</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {data.products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition flex flex-col">
                <div className="h-64 bg-white flex items-center justify-center relative p-4">
                  {product.image ? (
                    <img src={product.image} alt={product.title} className="w-full h-full object-contain"/>
                  ) : (
                    <div className="text-center">
                      <span className="text-8xl">{product.icon || "📦"}</span>
                    </div>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold mb-2 text-[#001A34]">{product.title}</h3>
                  <p className="text-sm text-gray-500 mb-4 whitespace-pre-line leading-relaxed">{product.description}</p>
                  <div className="mt-auto">
                    <p className="text-2xl font-bold text-[#001A34] mb-4">{product.price.toLocaleString()} ₽</p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => addItem(product)}
                        className="flex-1 bg-[#005BFF] text-white py-2.5 rounded-lg font-semibold hover:bg-[#004ecc] transition text-center text-sm"
                      >
                        В КОРЗИНУ
                      </button>
                      <a href={`/product/${product.id}`} className="flex-1 bg-white text-[#005BFF] py-2.5 rounded-lg font-semibold border border-[#005BFF] hover:bg-[#005BFF]/5 transition text-center text-sm">ПОДРОБНО</a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types */}
      <section id="types" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#001A34]">Виды купольных беседок</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {[
              { title: "КУПОЛЬНЫЕ ГРИЛЬ БЕСЕДКИ", img: "/uploads/111.jpg", id: 2 },
              { title: "КУПОЛЬНЫЕ БЕСЕДКИ С ДВЕРЬЮ", img: "/uploads/111.jpg", id: 1 },
              { title: "КУПОЛЬНАЯ БЕСЕДКА С ПОЛОВИНОЙ ОТКРЫВАНИЯ", img: "/uploads/111.jpg", id: 3 },
              { title: "КРУГЛЫЙ ПАВИЛЬОН ДЛЯ БАССЕЙНА", img: "/uploads/111.jpg", id: 4 },
              { title: "ОВАЛЬНЫЙ ПАВИЛЬОН ДЛЯ БАССЕЙНА", img: "/uploads/111.jpg", id: 5 }
            ].map((item, index) => (
              <div key={index} onClick={() => item.id && window.location.assign(`/product/${item.id}`)} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition cursor-pointer">
                <img src={item.img} alt={item.title} className="w-full h-56 object-cover"/>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[#001A34]">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-16 bg-[#F7F7F7]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#001A34]">Фотогалерея</h2>
          <div className="max-w-4xl mx-auto relative">
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-sm">
              <img src={galleryImages[currentSlide]} alt={`Купольная беседка ${currentSlide + 1}`} className="w-full h-[450px] object-cover"/>
              <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition">
                <svg className="w-5 h-5 text-[#001A34]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
                </svg>
              </button>
              <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition">
                <svg className="w-5 h-5 text-[#001A34]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
            <div className="flex justify-center mt-4 space-x-2">
              {galleryImages.map((_, index) => (
                <button key={index} onClick={() => setCurrentSlide(index)} className={`w-2.5 h-2.5 rounded-full transition ${index === currentSlide ? "bg-[#005BFF]" : "bg-gray-300 hover:bg-gray-400"}`}></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Glamping */}
      <section id="glamping" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8 text-[#001A34]">Купольные беседки для глэмпинга</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-5">
                <p className="text-gray-600 leading-relaxed">Устали от однообразных отелей и скучных кемпингов? Мечтаете о необычном отдыхе, который запомнится навсегда? Представляем вашему вниманию эксклюзивные купольные беседки для глэмпинга.</p>
                <ul className="space-y-3 text-gray-600">
                  {["Изящный дизайн, вдохновленный архитектурой древних храмов", "Прочная конструкция из современных материалов", "Максимальная защита от непогоды", "Уникальная система вентиляции", "Возможность установки в любом месте"].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-[#005BFF] mr-2 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contacts" className="inline-block bg-[#005BFF] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#004ecc] transition text-sm mt-4">Получить консультацию</a>
              </div>
              <div className="flex justify-center">
                <video src="/uploads/video1.mp4" controls className="w-full max-w-lg rounded-xl shadow-sm" poster="/uploads/111.jpg">Ваш браузер не поддерживает видео.</video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-16 bg-[#F7F7F7]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#001A34]">Отзывы</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative rounded-xl overflow-hidden shadow-sm bg-[#001A34]">
                <video src="/uploads/video1.mp4" controls className="w-full h-80 object-cover" poster="/uploads/111.jpg">Ваш браузер не поддерживает видео.</video>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production */}
      <section id="production" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-[#001A34]">Наше производство</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-4">
                {["Надёжная конструкция", "Каркас из холоднокатаной стальной профильной трубы 50х25х2, покрыт порошковой краской", "Прозрачная оболочка из монолитного поликарбоната с УФ защитой (в 200 раз крепче стекла)", "Срок службы беседок до 15 лет", "Выдерживают любые снеговые и ветровые условия", "Только цельно листовой поликарбонат — полностью герметичны", "Только негорючие материалы", "Купол имеет вид стеклянной прозрачной вытянутой полусферы"].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <span className="text-[#005BFF] mr-3 mt-1 text-lg">•</span>
                    <span className="text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-center">
                <img src="/uploads/111.jpg" alt="Наше производство" className="max-w-full h-auto rounded-2xl shadow-sm"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section id="contacts" className="py-16 bg-[#005BFF] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Оставьте заявку</h2>
            <p className="text-white/80 mb-8">Мы перезвоним и проконсультируем по всем вопросам</p>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <form className="space-y-4">
                <input type="text" placeholder="Ваше имя" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005BFF] text-[#001A34] text-sm" required />
                <input type="tel" placeholder="Ваш телефон" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005BFF] text-[#001A34] text-sm" required />
                <button type="submit" className="w-full bg-[#005BFF] text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-[#004ecc] transition text-sm">Отправить заявку</button>
              </form>
            </div>
            <div className="mt-8 space-y-2 text-sm text-white/80">
              <p>📞 {data.site.phone}</p>
              <p>✉️ {data.site.email}</p>
              <p>📍 {data.site.address}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#001A34] text-gray-400 py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <p className="text-white font-bold text-lg mb-2">КУПОЛ РФ</p>
                <p className="text-sm">Купольные беседки от производителя</p>
              </div>
              <div>
                <p className="text-white font-bold mb-2">Контакты</p>
                <p className="text-sm">📞 +7 9173903666</p>
                <p className="text-sm">✉️ kamskiepechi@yandex.ru</p>
                <p className="text-sm">📍 Пролетарская 53Б, Нижнекамск</p>
              </div>
              <div>
                <p className="text-white font-bold mb-2">Мы в соцсетях</p>
                <div className="flex space-x-3">
                  <a href="https://vk.com" target="_blank" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#005BFF] transition">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2z"/></svg>
                  </a>
                  <a href="https://wa.me/79173903666" target="_blank" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#005BFF] transition">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 pt-6 text-center text-sm">
              <p className="text-white">© {new Date().getFullYear()} КУПОЛ РФ. Все права защищены.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
