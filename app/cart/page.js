"use client";

import { useState, useEffect } from "react";
import { useCart } from "../cart/context";
import Link from "next/link";
import Header from "../components/Header";

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart, totalPrice } = useCart();
  const [data, setData] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  useEffect(() => {
    fetch("/api/content")
      .then(res => res.json())
      .then(setData);
  }, []);

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const phone = formData.get("phone");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          items: items.map(i => ({
            title: i.title,
            price: i.price,
            qty: i.qty,
            width: i.width,
            length: i.length
          })),
          total: totalPrice
        })
      });

      const result = await response.json();

      if (result.success) {
        setOrderSubmitted(true);
        setTimeout(() => {
          setShowOrderModal(false);
          setOrderSubmitted(false);
          clearCart();
        }, 3000);
      } else {
        alert("Ошибка: " + (result.error || "Не удалось оформить заказ"));
      }
    } catch (error) {
      alert("Ошибка сети: " + error.message);
    }
  };

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7F7]">
        <p className="text-xl text-gray-500">Загрузка...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F7F7F7]">
        <Header data={data} />

        <main className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm p-8 text-center">
              <svg className="w-20 h-20 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
              <h1 className="text-2xl font-bold text-[#001A34] mb-4">Корзина пуста</h1>
              <p className="text-gray-500 mb-6">Добавьте товары из каталога, чтобы оформить заказ</p>
              <Link href="/#catalog" className="inline-block bg-[#005BFF] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#004ecc] transition">
                Перейти в каталог
              </Link>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-[#001A34] text-gray-400 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
                <div>
                  <p className="text-white font-bold text-xl mb-3">КУПОЛ РФ</p>
                  <p className="text-base">Купольные беседки от производителя</p>
                </div>
                <div>
                  <p className="text-white font-bold mb-3 text-lg">Контакты</p>
                  <p className="text-base">📞 +7 9173903666</p>
                  <p className="text-base">✉️ kamskiepechi@yandex.ru</p>
                  <p className="text-base">📍 Пролетарская 53Б, Нижнекамск</p>
                </div>
                <div>
                  <p className="text-white font-bold mb-3 text-lg">Мы в соцсетях</p>
                  <div className="flex space-x-3">
                    <a href="https://vk.com" target="_blank" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#005BFF] transition">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2z"/></svg>
                    </a>
                    <a href="https://wa.me/79173903666" target="_blank" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#005BFF] transition">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    </a>
                  </div>
                </div>
              </div>
              <div className="border-t border-white/10 pt-8 text-center text-base">
                <p className="text-white">© {new Date().getFullYear()} КУПОЛ РФ. Все права защищены.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <Header data={data} />

      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-[#001A34] mb-8">Корзина</h1>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 border-b border-gray-100 last:border-0">
                  <div className="w-20 h-20 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0 cursor-pointer" onClick={() => window.location.assign(`/product/${item.productId}`)}>
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover rounded-lg"/>
                    ) : (
                      <span className="text-3xl">{item.icon}</span>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <a href={`/product/${item.productId}`} className="font-bold text-[#001A34] mb-1 hover:text-[#005BFF] transition block">{item.title}</a>
                    {(item.width || item.length) && (
                      <p className="text-sm text-gray-500">
                        {item.width && `${item.width}м шир.`}{item.width && item.length && " | "}{item.length && `${item.length}м дл.`}
                      </p>
                    )}
                    <p className="text-xl font-bold text-[#005BFF] mt-2">{item.price.toLocaleString()} ₽</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-3 py-1 hover:bg-gray-100 transition">−</button>
                      <span className="px-3 py-1 font-bold min-w-[2rem] text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-3 py-1 hover:bg-gray-100 transition">+</button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition p-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Товары ({items.reduce((s, i) => s + i.qty, 0)})</span>
                <span className="text-2xl font-bold text-[#001A34]">{totalPrice.toLocaleString()} ₽</span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/#catalog" className="flex-1 bg-white text-[#005BFF] py-3.5 rounded-lg font-semibold border border-[#005BFF] hover:bg-[#005BFF]/5 transition text-center">
                  Продолжить покупки
                </Link>
                <button 
                  onClick={() => setShowOrderModal(true)}
                  className="flex-1 bg-[#005BFF] text-white py-3.5 rounded-lg font-semibold hover:bg-[#004ecc] transition"
                >
                  Заказать
                </button>
                <button onClick={clearCart} className="px-6 py-3.5 text-gray-500 hover:text-red-500 transition font-medium">
                  Очистить
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Order Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 relative animate-fade-in">
            <button 
              onClick={() => setShowOrderModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>

            {orderSubmitted ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#001A34] mb-2">Заявка отправлена!</h3>
                <p className="text-gray-500">Менеджер свяжется с вами в ближайшее время</p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-[#001A34] mb-2">Заказать</h2>
                <p className="text-gray-500 mb-6">
                  {items.map(i => i.title).join(", ")}
                </p>
                <p className="text-base text-gray-600 mb-6">
                  Отправьте свои имя и телефон для того, чтобы наш менеджер немедленно связался с вами
                </p>

                <form onSubmit={handleOrderSubmit} className="space-y-5">
                  <div>
                    <label className="block text-base text-gray-600 mb-2">Ваше имя* :</label>
                    <input 
                      name="name"
                      type="text" 
                      placeholder="Как к вам обращаться"
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005BFF] text-[#001A34] text-base"
                      required 
                    />
                  </div>

                  <div>
                    <label className="block text-base text-gray-600 mb-2">Ваш телефон* :</label>
                    <input 
                      name="phone"
                      type="tel" 
                      placeholder="+7(000) 000-00-00"
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005BFF] text-[#001A34] text-base"
                      required 
                    />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5 mt-0.5 rounded border-gray-300 text-[#005BFF] focus:ring-[#005BFF]" required />
                    <span className="text-sm text-gray-600">
                      Я согласен на обработку{" "}
                      <Link href="/privacy" target="_blank" className="text-[#005BFF] hover:underline">моих персональных данных</Link>
                    </span>
                  </label>

                  <button 
                    type="submit"
                    className="w-full bg-[#005BFF] text-white py-4 rounded-xl font-semibold hover:bg-[#004ecc] transition text-base"
                  >
                    ОТПРАВИТЬ ЗАЯВКУ
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#001A34] text-gray-400 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
              <div>
                <p className="text-white font-bold text-xl mb-3">КУПОЛ РФ</p>
                <p className="text-base">Купольные беседки от производителя</p>
              </div>
              <div>
                <p className="text-white font-bold mb-3 text-lg">Контакты</p>
                <p className="text-base">📞 +7 9173903666</p>
                <p className="text-base">✉️ kamskiepechi@yandex.ru</p>
                <p className="text-base">📍 Пролетарская 53Б, Нижнекамск</p>
              </div>
              <div>
                <p className="text-white font-bold mb-3 text-lg">Мы в соцсетях</p>
                <div className="flex space-x-3">
                  <a href="https://vk.com" target="_blank" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#005BFF] transition">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2z"/></svg>
                  </a>
                  <a href="https://wa.me/79173903666" target="_blank" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#005BFF] transition">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 pt-8 text-center text-base">
              <p className="text-white">© {new Date().getFullYear()} КУПОЛ РФ. Все права защищены.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
