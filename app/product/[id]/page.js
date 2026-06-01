"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCart } from "../../cart/context";

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState(null);
  const [selectedWidth, setSelectedWidth] = useState(3);
  const [selectedLength, setSelectedLength] = useState(4);
  const [currentImage, setCurrentImage] = useState(0);
  const [showPayment, setShowPayment] = useState(false);
  const [showSpecs, setShowSpecs] = useState(true);
  const [added, setAdded] = useState(false);
  const { addItem, totalCount } = useCart();

  useEffect(() => {
    fetch("/api/content")
      .then(res => res.json())
      .then(data => {
        if (data && data.products) {
          const found = data.products.find(p => p.id === Number(params.id));
          if (found) {
            setProduct(found);
            setSelectedWidth(found.minWidth || 3);
            setSelectedLength(found.minLength || 4);
          }
        }
      });
  }, [params.id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7F7]">
        <p className="text-xl text-gray-500">Загрузка...</p>
      </div>
    );
  }

  const minWidth = product.minWidth || 3;
  const maxWidth = product.maxWidth || 8;
  const minLength = product.minLength || 4;
  const maxLength = product.maxLength || 13;
  const basePrice = product.price || 345000;

  const widths = Array.from(
    { length: Math.ceil((maxWidth - minWidth) / 0.5) + 1 },
    (_, i) => minWidth + i * 0.5
  );
  
  const lengths = Array.from(
    { length: Math.ceil((maxLength - minLength) / 0.5) + 1 },
    (_, i) => minLength + i * 0.5
  );

  const pricePerWidth = product.pricePerWidth || 15000;
  const pricePerLength = product.pricePerLength || 10000;
  const totalPrice = basePrice + (selectedWidth - minWidth) * pricePerWidth + (selectedLength - minLength) * pricePerLength;

  const galleryImages = product.gallery && product.gallery.length > 0
    ? [product.image || product.gallery[0], ...product.gallery]
    : [product.image || "/uploads/111.jpg", "/uploads/111.jpg", "/uploads/111.jpg", "/uploads/111.jpg", "/uploads/111.jpg"];

  const handleAdd = () => {
    addItem(product, { price: totalPrice, width: selectedWidth, length: selectedLength });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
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
            <div className="flex items-center space-x-4">
              <Link href="/cart" className="relative p-2 text-[#001A34] hover:text-[#005BFF] transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                </svg>
                {totalCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#005BFF] text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {totalCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Product Detail */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-[#001A34]">{product.title}</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left - Images */}
              <div>
                <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
                  <img 
                    src={galleryImages[currentImage]} 
                    alt={product.title}
                    className="w-full h-[400px] object-cover rounded-lg"
                  />
                </div>
                
                {/* Thumbnails */}
                <div className="flex space-x-2 overflow-x-auto">
                  {galleryImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                        index === currentImage ? "border-[#005BFF]" : "border-transparent"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Right - Options */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                {/* Width */}
                <div className="mb-6">
                  <label className="block text-sm text-gray-500 mb-2">Ширина (м):</label>
                  <div className="flex flex-wrap gap-2">
                    {widths.map(w => (
                      <button
                        key={w}
                        onClick={() => setSelectedWidth(w)}
                        className={`w-12 h-10 rounded-lg border-2 font-medium transition ${
                          selectedWidth === w 
                            ? "border-[#005BFF] bg-[#005BFF] text-white" 
                            : "border-gray-200 hover:border-[#005BFF]"
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Length */}
                <div className="mb-6">
                  <label className="block text-sm text-gray-500 mb-2">Длина (м):</label>
                  <div className="flex flex-wrap gap-2">
                    {lengths.map(l => (
                      <button
                        key={l}
                        onClick={() => setSelectedLength(l)}
                        className={`w-12 h-10 rounded-lg border-2 font-medium transition ${
                          selectedLength === l 
                            ? "border-[#005BFF] bg-[#005BFF] text-white" 
                            : "border-gray-200 hover:border-[#005BFF]"
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Price */}
                <div className="mb-6">
                  <p className="text-4xl font-bold text-[#001A34]">
                    {totalPrice.toLocaleString()} ₽
                  </p>
                </div>
                
                {/* Add to Cart */}
                <button 
                  onClick={handleAdd}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition mb-6 ${
                    added 
                      ? "bg-green-500 text-white" 
                      : "bg-[#005BFF] hover:bg-[#004ecc] text-white"
                  }`}
                >
                  {added ? "✓ Добавлено в корзину" : "В КОРЗИНУ"}
                </button>
                
                {/* Payment Methods */}
                <div className="border-t pt-4">
                  <button 
                    onClick={() => setShowPayment(!showPayment)}
                    className="flex items-center justify-between w-full text-left py-2"
                  >
                    <span className="font-medium text-[#001A34]">Способы оплаты товара</span>
                    <svg 
                      className={`w-5 h-5 text-gray-400 transition ${showPayment ? "rotate-180" : ""}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>
                  {showPayment && (
                    <div className="py-4 text-gray-600 space-y-2">
                      <p>• Наличные при получении</p>
                      <p>• Банковский перевод</p>
                      <p>• Картой онлайн</p>
                      <p>• Рассрочка 0%</p>
                    </div>
                  )}
                </div>
                
                {/* Specifications */}
                <div className="border-t pt-4">
                  <button 
                    onClick={() => setShowSpecs(!showSpecs)}
                    className="flex items-center justify-between w-full text-left py-2"
                  >
                    <span className="font-medium text-[#001A34]">Основные характеристики</span>
                    <svg 
                      className={`w-5 h-5 text-gray-400 transition ${showSpecs ? "rotate-180" : ""}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>
                  {showSpecs && (
                    <div className="py-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Диаметр</span>
                        <span className="font-medium text-[#001A34]">{selectedWidth} м</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Высота</span>
                        <span className="font-medium text-[#001A34]">2.5 м</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Материал каркаса</span>
                        <span className="font-medium text-[#001A34]">Стальная труба 50х25х2</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Покрытие</span>
                        <span className="font-medium text-[#001A34]">Поликарбонат монолитный</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Гарантия</span>
                        <span className="font-medium text-[#001A34]">2 года</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Срок службы</span>
                        <span className="font-medium text-[#001A34]">до 15 лет</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#001A34] text-gray-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl font-bold mb-2 text-white">КУПОЛ РФ</p>
          <p className="text-base">© {new Date().getFullYear()} Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}