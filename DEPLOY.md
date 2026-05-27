# 🚀 Инструкция по Деплою Сайта

## ⚠️ ВАЖНО: Админка на Production

Текущая админка (`/admin.html`) использует API для записи данных в `data/content.json`. **Это не работает на Vercel**, так как:
- Vercel использует бессерверные функции (Serverless Functions)
- Они не могут записывать файлы в файловую систему
- Изменения через админку не сохраняются после перезагрузки

### ✅ Решения:

#### Вариант 1: Редактирование вручную (для старта)
- Отредактируйте `data/content.json` локально
- Закоммитьте изменения в Git
- Vercel автоматически обновит сайт

#### Вариант 2: GitHub + Vercel (рекомендуется)
- Изменения через Git (админка для локального редактирования)
- Сохранение в `data/content.json`
- Автоматический деплой при push в Git

#### Вариант 3: Внешняя CMS (для продакшена)
- Contentful, Sanity.io, Strapi
- Supabase (бесплатная PostgreSQL)
- Vercel Blob Storage

---

## 📋 Шаг 1: Локальная проверка

```bash
cd my-site
npm run dev
```
Откройте:
- http://localhost:3000 — главная
- http://localhost:3000/admin.html — админка

Проверьте все страницы и функционал админки.

---

## 🌐 Шаг 2: Деплой на Vercel (Рекомендуется)

### 2.1 Подготовка кода

```bash
# Инициализируйте Git (если ещё не сделано)
cd my-site
git init
git add .
git commit -m "Initial commit"

# Создайте репозиторий на GitHub
# https://github.com/new

# Привяжите к GitHub
git remote add origin https://github.com/ВАШ_ПОЛЬЗОВАТЕЛЬ/ВАШ_РЕПОЗИТОРИЙ.git
git branch -M main
git push -u origin main
```

### 2.2 Подключение к Vercel

1. Перейдите на https://vercel.com/dashboard
2. Нажмите **"Add New Project"**
3. Выберите **"Import Git Repository"** → ваш репозиторий
4. Настройте:
   - **Framework Preset:** Next.js (автоматически)
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
5. Нажмите **"Deploy"**

Сайт будет доступен по адресу: `ваш-проект.vercel.app`

---

## 🏷️ Шаг 3: Подключение Домена

### В панели Vercel:
1. Откройте проект → **Settings → Domains**
2. Добавьте ваш домен (например: `kupolrf.ru`)
3. Добавьте поддомен (например: `www.kupolrf.ru`)
4. Vercel покажет DNS записи:

```
Для корневого домена (@):
Тип: A
Имя: @
Значение: 76.76.21.21

Для поддомена (www):
Тип: CNAME
Имя: www
Значение: cname.vercel-dns.com
```

### Настройте DNS у вашего регистратора домена:
- Reg.ru, Nic.ru, GoDaddy и др.
- После настройки SSL активируется автоматически (1-24 часа)

---

## 🔧 Шаг 4: Обновление Контента

**После деплоя админка работает только для чтения!**

### Чтобы обновить цены/информацию:

#### Способ 1: Локальная админка
```bash
# Запустите локально
npm run dev
# Откройте http://localhost:3000/admin.html
# Отредактируйте данные
# Нажмите "Сохранить"
# Файл data/content.json обновится
```

#### Способ 2: Прямое редактирование
Откройте `data/content.json` и измените значения:
```json
{
  "products": [
    {
      "price": 99000,  // новая цена
      ...
    }
  ]
}
```

#### Способ 3: Git + автоматический деплой
```bash
# Измените data/content.json
git add data/content.json
git commit -m "Обновление цен"
git push origin main

# Vercel автоматически обновит сайт за 2-3 минуты!
```

---

## 🔐 Шаг 5: Настройка пароля админки

Откройте `public/admin.html` и найдите:
```javascript
const ADMIN_LOGIN = 'admin';
const ADMIN_PASSWORD = 'kupol2024';
```

Замените на свои значения для безопасности!

---

## 🤖 Шаг 6: SEO Настройка

### 6.1 Google Search Console и Яндекс.Вебмастер

Откройте `app/layout.js` и добавьте verification:
```javascript
metadata: {
  title: 'КУПОЛЬНЫЕ БЕСЕДКИ ОТ ПРОИЗВОДИТЕЛЯ',
  description: '...',
  verification: {
    google: 'код-из-google-search-console',
    yandex: 'код-из-яндекс-вебмастера',
  },
}
```

### 6.2 Обновите canonical URL
```javascript
alternates: {
  canonical: 'https://ВАШ-ДОМЕН.ru',
},
```

### 6.3 Добавьте в поисковики
- **Google:** https://search.google.com/search-console
- **Яндекс:** https://webmaster.yandex.ru

Отправьте sitemap: `https://ваш-домен.ru/sitemap.xml`

---

## 📱 Шаг 7: Дополнительные настройки

### Фавикон:
1. Создайте favicon.ico (32x32px)
2. Положите в `public/favicon.ico`

### Open Graph (для соцсетей):
1. Создайте og-image.jpg (1200x630px)
2. Положите в `public/og-image.jpg`
3. Добавьте в `app/layout.js`:
```javascript
openGraph: {
  images: ['/og-image.jpg'],
}
```

---

## 🎯 Финальный Чеклист

Перед запуском проверьте:

- [ ] Сайт открывается и все страницы работают
- [ ] Контакты обновлены на ваши (телефон, email)
- [ ] Все цены актуальны
- [ ] Домен подключён в Vercel
- [ ] DNS записи настроены у регистратора
- [ ] SSL сертификат активен (https://)
- [ ] Canonical URL указан ваш домен
- [ ] Sitemap и robots корректны
- [ ] Добавлен в Google Search Console
- [ ] Добавлен в Яндекс.Вебмастер
- [ ] Отправлен на индексацию
- [ ] Пароль админки изменён (не оставляйте default!)

---

## 🛠️ Полезные команды

```bash
# Локальная разработка
npm run dev

# Сборка для продакшена
npm run build

# Запуск продакшена локально
npm start

# Проверка кода
npm run lint

# Очистка кэша
rm -rf .next node_modules
npm install
```

---

## 📂 Структура проекта

```
my-site/
├── app/
│   ├── layout.js          # Главный макет + SEO
│   ├── page.js            # Главная страница
│   ├── admin/
│   │   ├── page.js        # Next.js админка (не используется)
│   │   └── route.js       # Редирект на admin.html
│   ├── api/
│   │   └── content/
│   │       └── route.js   # API для админки
│   ├── sitemap.js         # Карта сайта
│   ├── robots.js          # Правила для роботов
│   └── globals.css        # Стили
├── public/
│   └── admin.html         # Админ-панель (работает локально)
├── data/
│   └── content.json       # Контент сайта
├── package.json
├── next.config.mjs
├── vercel.json
└── DEPLOY.md
```

---

## 💰 Стоимость Деплоя

### Vercel (Бесплатно):
- ✅ Неограниченные проекты
- ✅ 100 GB трафика/мес
- ✅ Автоматические SSL
- ✅ CDN по всему миру
- ✅ Автоматические деплои из Git

### Vercel Pro ($20/мес):
- 1 TB трафика
- Увеличенные лимиты
- Приоритетная поддержка

### Собственный сервер:
- VPS от $5/мес
- Полный контроль
- Нужна настройка Nginx + SSL

---

## 🐛 Устранение Проблем

### Сайт не загружается:
```bash
# Проверьте сборку локально
npm run build
npm start

# Откройте http://localhost:3000
```

### Ошибка "Cannot find module":
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Админка не сохраняет данные на Vercel:
Это ограничение Serverless функций. Используйте:
- Редактирование `data/content.json` через Git
- Внешнюю CMS (Contentful, Sanity, Supabase)

### Проверьте логи в Vercel:
**Deployments → [deployment] → Logs**

---

## ✨ Что ещё можно добавить

- 📷 Галерею с реальными фото работ
- 💬 Отзывы клиентов
- 📊 Калькулятор стоимости
- 📅 Портфолио выполненных проектов
- 📱 Интеграция с WhatsApp/Telegram
- 🌍 Многоязычность (RU/EN)
- 🔗 CRM система для заявок

---

**Сайт готов к запуску! Удачи с проектом! 🚀**
