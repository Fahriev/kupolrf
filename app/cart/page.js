"use client";

import { useCart } from "../cart/context";
import Link from "next/link";

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F7F7F7]">
        <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
          <div className="container mx-auto px-4 py-3">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#005BFF] rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div>
                <p className="text-lg font-bold text-[#001A34]">КУПОЛ РФ</p>
                <p className="text-xs text-gray-400">ОТ ПРОИЗВОДИТЕЛЯ</p>
              </div>
            </Link>
          </div>
        </header>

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
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="container mx-auto px-4 py-3">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#005BFF] rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div>
              <p className="text-lg font-bold text-[#001A34]">КУПОЛ РФ</p>
              <p className="text-xs text-gray-400">ОТ ПРОИЗВОДИТЕЛЯ</p>
            </div>
          </Link>
        </div>
      </header>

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
                <Link href="/#catalog" className="flex-1 bg-white text-[#005BFF] py-3.5 rounded-lg font-semibold border border-[#005BFF] hover:bg-[#005BFF]/5 transition text-center text-center">
                  Продолжить покупки
                </Link>
                <a href="#contacts" className="flex-1 bg-[#005BFF] text-white py-3.5 rounded-lg font-semibold hover:bg-[#004ecc] transition text-center text-center" onClick={(e) => {
                  e.preventDefault();
                  const form = document.querySelector("#contacts form");
                  if (form) {
                    form.scrollIntoView({ behavior: "smooth" });
                    setTimeout(() => form.querySelector("input")?.focus(), 500);
                  }
                }}>
                  Оформить заказ
                </a>
                <button onClick={clearCart} className="px-6 py-3.5 text-gray-500 hover:text-red-500 transition font-medium">
                  Очистить
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
