import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./cart/context";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata = {
  title: "Купольные Беседки от Производителя — Поликарбонат, Гарантия 2 года",
  description: "Производство и монтаж купольных беседок из монолитного поликарбоната. Срок службы до 15 лет. Изготовление от 7 дней. Отправляем по всей России.",
  keywords: "купольные беседки, беседки из поликарбоната, купольные беседки от производителя, гриль беседки, павильон для бассейна, глэмпинг беседки",
  authors: [{ name: "Купол РФ" }],
  openGraph: {
    title: "Купольные Беседки от Производителя — Поликарбонат, Гарантия 2 года",
    description: "Производство и монтаж купольных беседок из монолитного поликарбоната. Срок службы до 15 лет.",
    type: "website",
    locale: "ru_RU",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
        <link rel="canonical" href="https://ваш-домен.ru" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
