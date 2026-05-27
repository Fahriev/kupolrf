# 🏠 Беседки и Купальни — Next.js Сайт

Готовый SEO-оптимизированный сайт для компании по изготовлению беседок и купален.

## 🚀 Быстрый Старт

### Установка зависимостей
```bash
cd my-site
npm install
```

### Локальная разработка
```bash
npm run dev
```
Откройте http://localhost:3000

### Сборка для продакшена
```bash
npm run build
npm start
```

## 🌐 Деплой на Домен

### Вариант 1: Vercel (Рекомендуется)

1. Установите Vercel CLI:
```bash
npm i -g vercel
```

2. Войдите в аккаунт:
```bash
vercel login
```

3. Деплой:
```bash
vercel
```

4. Для продакшена:
```bash
vercel --prod
```

5. Подключите домен в панели Vercel:
   - Перейдите в проект на https://vercel.com/dashboard
   - Settings → Domains → Добавьте ваш домен

### Вариант 2: Vercel через GitHub

1. Загрузите код в GitHub репозиторий
2. В Vercel выберите "Import Project" → ваш репозиторий
3. Vercel автоматически настроит деплой
4. В настройках проекта добавьте домен

### Вариант 3: Свой сервер

1. Соберите проект:
```bash
npm run build
```

2. Загрузите папку `.next` и `package.json` на сервер
3. Установите зависимости и запустите:
```bash
npm install
npm start
```

## 🔧 Настройка Домена

### В панели хостинга/Vercel:
1. Добавьте домен в проект
2. Настройте DNS записи:
   - A запись: указывает на IP сервера
   - CNAME: указывает на vercel.app (для Vercel)

### SSL Сертификат:
- Vercel автоматически выдаёт SSL
- Для своего сервера используйте Let's Encrypt

## 🤖 SEO Настройка

### 1. Обновите metadata в `app/layout.js`:
- `title` — название сайта
- `description` — описание для поисковиков
- `canonical` — canonical URL вашего домена

### 2. Верификация в поисковиках:

**Google Search Console:**
```javascript
verification: {
  google: 'ваш-код-из-search-console',
}
```

**Яндекс.Вебмастер:**
```javascript
verification: {
  yandex: 'ваш-код-из-вебмастера',
}
```

### 3. Проверьте файлы:
- `app/sitemap.js` — карта сайта для роботов
- `app/robots.js` — правила для поисковых роботов

### 4. После деплоя:
1. Добавьте sitemap в Google Search Console
2. Добавьте sitemap в Яндекс.Вебмастер
3. Отправьте URL на индексацию

## 📱 Структура Сайта

```
my-site/
├── app/
│   ├── layout.js        # Основной макет + SEO metadata
│   ├── page.js          # Главная страница
│   ├── sitemap.js       # Карта сайта
│   ├── robots.js        # Правила для роботов
│   └── globals.css      # Стили
├── public/              # Статические файлы
├── package.json
└── vercel.json          # Конфиг Vercel
```

## 🛠️ Команды

```bash
npm run dev      # Разработка
npm run build    # Сборка
npm start        # Запуск продакшена
npm run lint     # Проверка кода
```

## 📞 Контакты

Замените в `app/page.js`:
- Телефон: `+7 (999) 000-00-00`
- Email: `info@gazebos-baths.ru`

## ✅ Чеклист перед запуском

- [ ] Обновлены все контакты в `app/page.js`
- [ ] Указан canonical URL в `app/layout.js`
- [ ] Настроены metadata (title, description)
- [ ] Добавлены верификации Google/Yandex
- [ ] Проверен sitemap и robots
- [ ] Настроен домен в хостинге
- [ ] Проверен SSL сертификат
- [ ] Добавлен сайт в Search Console и Вебмастер

## 📄 Лицензия

Можно использовать для коммерческих проектов.
