"use client";

import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="container mx-auto px-4 py-3">
          <Link href="/" className="flex items-center space-x-3">
            <svg className="w-12 h-12" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="45" stroke="#005BFF" strokeWidth="3"/>
              <path d="M50 5 C25 5 5 25 5 50 C5 75 25 95 50 95 C75 95 95 75 95 50 C95 25 75 5 50 5" stroke="#005BFF" strokeWidth="2"/>
              <path d="M50 5 V95 M5 50 H95 M20 20 L80 80 M80 20 L20 80" stroke="#005BFF" strokeWidth="1"/>
            </svg>
            <div>
              <p className="text-xl font-bold text-[#001A34]">КУПОЛ РФ</p>
              <p className="text-sm text-gray-500">ОТ ПРОИЗВОДИТЕЛЯ</p>
            </div>
          </Link>
        </div>
      </header>

      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm p-8 md:p-12">
            <h1 className="text-3xl md:text-4xl font-bold text-[#001A34] mb-8">
              Согласие на обработку персональных данных
            </h1>

            <div className="prose prose-lg text-gray-700">
              <p className="text-base leading-relaxed mb-6">
                Настоящим, при размещении (вводе) своих персональных данных на Интернет-сайте ООО «КУПОЛ» https://kupolhall.ru/, пользователь дает свое согласие ООО «КУПОЛ» (адрес производства: 603093, г. Нижний Новгород, ул. Яблоневая, д. 20) на обработку своих персональных данных, указанных при подаче заявки, со следующими условиями:
              </p>

              <ol className="space-y-4 list-decimal pl-6">
                <li className="text-base leading-relaxed">
                  <strong className="text-[#001A34]">Согласие дается на обработку персональных данных</strong>, как без использования средств автоматизации, так и с их использованием.
                </li>

                <li className="text-base leading-relaxed">
                  <strong className="text-[#001A34]">Согласие дается на обработку следующих персональных данных:</strong>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Фамилия Имя Отчество;</li>
                    <li>Номера контактных телефонов;</li>
                    <li>Адреса электронной почты;</li>
                  </ul>
                </li>

                <li className="text-base leading-relaxed">
                  Персональные данные не относятся к общедоступным.
                </li>

                <li className="text-base leading-relaxed">
                  <strong className="text-[#001A34]">Целью обработки персональных данных является</strong> – осуществление комплекса действий направленных на достижение цели, в том числе:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>в целях заключения и исполнения Договора на оказание услуг;</li>
                    <li>в целях исполнения требований законодательства РФ.</li>
                  </ul>
                </li>

                <li className="text-base leading-relaxed">
                  <strong className="text-[#001A34]">Основанием для обработки персональных данных является</strong> Ст. 24 Конституции Российской Федерации; ст.6 Федерального закона №152-ФЗ «О персональных данных», иные федеральные законы и нормативно правовые акты.
                </li>

                <li className="text-base leading-relaxed">
                  <strong className="text-[#001A34]">В ходе обработки с персональными данными будут совершены следующие действия:</strong> сбор, запись, систематизация, накопление, хранение, уточнение (обновление, изменение), извлечение, использование, передача (распространение, предоставление, доступ), обезличивание, блокирование, удаление, уничтожение.
                </li>

                <li className="text-base leading-relaxed">
                  Передача персональных данных третьим лицам осуществляется на основании установленного законодательства Российской Федерации, договора с участием Пользователя или с согласия Пользователя. Передача персональных данных третьим лицам не осуществляется.
                </li>

                <li className="text-base leading-relaxed">
                  <strong className="text-[#001A34]">Согласие может быть отозвано Пользователем,</strong> путем направления письменного заявления представителю ООО «КУПОЛ» на электронный адрес kh@kupolhall.ru.
                </li>
              </ol>

              <div className="mt-10 pt-8 border-t border-gray-200">
                <p className="text-base text-gray-500">
                  Последнее обновление: {new Date().toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link href="/" className="inline-flex items-center text-[#005BFF] hover:text-[#004ecc] font-medium transition">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                </svg>
                Вернуться на главную
              </Link>
            </div>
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
