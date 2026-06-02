"use client";

import { useState, useEffect } from "react";
import { useCart } from "../cart/context";
import Link from "next/link";

export default function Header({ data }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalCount } = useCart();
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(totalCount);
  }, [totalCount]);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <svg className="w-12 h-12" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="45" stroke="#005BFF" strokeWidth="3"/>
              <path d="M50 5 C25 5 5 25 5 50 C5 75 25 95 50 95 C75 95 95 75 95 50 C95 25 75 5 50 5" stroke="#005BFF" strokeWidth="2"/>
              <path d="M50 5 V95 M5 50 H95 M20 20 L80 80 M80 20 L20 80" stroke="#005BFF" strokeWidth="1"/>
            </svg>
            <div>
              <p className="text-xl font-bold text-[#001A34]">КУПОЛ РФ</p>
              <p className="text-sm text-gray-500">ОТ ПРОИЗВОДИТЕЛЯ</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#about" className="text-base text-[#001A34] hover:text-[#005BFF] transition font-medium">О нас</a>
            
            {/* Catalog Dropdown */}
            <div className="relative group">
              <a href="#catalog" className="text-base text-[#001A34] hover:text-[#005BFF] transition font-medium flex items-center">
                Каталог
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                </svg>
              </a>
              
              <div className="absolute top-full left-0 mt-2 w-[650px] bg-white rounded-xl shadow-xl p-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-gray-100">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <a href="#catalog" className="flex items-start space-x-3 hover:bg-gray-50 p-3 rounded-lg transition">
                      <span className="text-4xl">⛺</span>
                      <div>
                        <p className="font-bold text-[#001A34] text-base">Купольные беседки</p>
                        <p className="text-sm text-gray-500">Круглые, с дверью, овальные</p>
                      </div>
                    </a>
                    <a href="#catalog" className="flex items-start space-x-3 hover:bg-gray-50 p-3 rounded-lg transition">
                      <span className="text-4xl">🔥</span>
                      <div>
                        <p className="font-bold text-[#001A34] text-base">Гриль-беседки</p>
                        <p className="text-sm text-gray-500">С зоной для мангала</p>
                      </div>
                    </a>
                    <a href="#catalog" className="flex items-start space-x-3 hover:bg-gray-50 p-3 rounded-lg transition">
                      <span className="text-4xl">🏊</span>
                      <div>
                        <p className="font-bold text-[#001A34] text-base">Павильоны для бассейна</p>
                        <p className="text-sm text-gray-500">Круглые и овальные</p>
                      </div>
                    </a>
                  </div>
                  <div className="space-y-3">
                    <a href="#catalog" className="flex items-start space-x-3 hover:bg-gray-50 p-3 rounded-lg transition">
                      <span className="text-4xl">🏨</span>
                      <div>
                        <p className="font-bold text-[#001A34] text-base">Беседки для глэмпинга</p>
                        <p className="text-sm text-gray-500">Премиум комплектация</p>
                      </div>
                    </a>
                    <a href="#catalog" className="flex items-start space-x-3 hover:bg-gray-50 p-3 rounded-lg transition">
                      <span className="text-4xl">🌱</span>
                      <div>
                        <p className="font-bold text-[#001A34] text-base">Теплицы</p>
                        <p className="text-sm text-gray-500">Купольные и овальные</p>
                      </div>
                    </a>
                    <a href="#types" className="flex items-start space-x-3 hover:bg-gray-50 p-3 rounded-lg transition">
                      <span className="text-4xl">📋</span>
                      <div>
                        <p className="font-bold text-[#001A34] text-base">Все виды</p>
                        <p className="text-sm text-gray-500">Смотреть весь каталог</p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <a href="#gallery" className="text-base text-[#001A34] hover:text-[#005BFF] transition font-medium">Фотогалерея</a>
            <a href="#production" className="text-base text-[#001A34] hover:text-[#005BFF] transition font-medium">Производство</a>
            <a href="#contacts" className="text-base text-[#001A34] hover:text-[#005BFF] transition font-medium">Контакты</a>
          </nav>
          
          {/* Phone & Cart */}
          <div className="hidden xl:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-base font-bold text-[#001A34]">{data.site.phone}</p>
              <p className="text-sm text-gray-500">{data.site.workTime}</p>
            </div>
            <a href={`tel:${data.site.phone.replace(/[^0-9+]/g, "")}`} 
              className="bg-[#005BFF] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#004ecc] transition text-base">
              Позвонить
            </a>
            <Link href="/cart" className="relative p-2 text-[#001A34] hover:text-[#005BFF] transition">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-6 h-6 bg-[#005BFF] text-white text-sm rounded-full flex items-center justify-center font-bold">
                  {count}
                </span>
              )}
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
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
        
        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100 mt-4">
            <nav className="flex flex-col space-y-3">
              <a href="#about" onClick={() => setMenuOpen(false)} className="text-base text-[#001A34] hover:text-[#005BFF] transition font-medium">О нас</a>
              <a href="#catalog" onClick={() => setMenuOpen(false)} className="text-base text-[#001A34] hover:text-[#005BFF] transition font-medium">Каталог</a>
              <a href="#gallery" onClick={() => setMenuOpen(false)} className="text-base text-[#001A34] hover:text-[#005BFF] transition font-medium">Фотогалерея</a>
              <a href="#production" onClick={() => setMenuOpen(false)} className="text-base text-[#001A34] hover:text-[#005BFF] transition font-medium">Производство</a>
              <a href="#contacts" onClick={() => setMenuOpen(false)} className="text-base text-[#001A34] hover:text-[#005BFF] transition font-medium">Контакты</a>
              <div className="pt-3 border-t border-gray-100">
                <p className="text-base font-bold text-[#001A34]">{data.site.phone}</p>
                <p className="text-sm text-gray-500">{data.site.workTime}</p>
                <a href={`tel:${data.site.phone.replace(/[^0-9+]/g, "")}`} className="inline-block mt-3 bg-[#005BFF] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#004ecc] transition text-base">Позвонить</a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
