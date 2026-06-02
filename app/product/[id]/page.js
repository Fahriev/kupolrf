"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCart } from "../../cart/context";
import Header from "../../components/Header";

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState(null);
  const [data, setData] = useState(null);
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
          setData(data);
          const found = data.products.find(p => p.id === Number(params.id));
          if (found) {
            setProduct(found);
            setSelectedWidth(found.minWidth || 3);
            setSelectedLength(found.minLength || 4);
          }
        }
      });
  }, [params.id]);

  if (!product || !data) {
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
      <Header data={data} />

      {/* Product Detail */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Back Button */}
            <div className="mb-6">
              <a href="/#catalog" className="inline-flex items-center text-[#005BFF] hover:text-[#004ecc] transition font-medium">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
                </svg>
                Назад в каталог
              </a>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-[#001A34]">{product.title}</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left - Images */}
              <div>
                <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
                  <img 
                    src={galleryImages[currentImage]} 
                    alt={product.title}
                    className="w-full h-[500px] object-cover rounded-lg"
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