# Frontend Landing — Портфолио разработчика

Современный лендинг-портфолио на Next.js 16 с тёмной темой, GSAP-анимациями и интеграцией AI-powered backend API.

## 🚀 Быстрый старт

### 1. Установка

```bash
cd frontend-landing

# Если npm не работает из-за SSL:
npm config set strict-ssl false

npm install --legacy-peer-deps
```

### 2. Запуск dev-сервера

```bash
npm run dev
```

Откроется на `http://localhost:3000`

### 3. Backend должен быть запущен

```bash
cd ../backend-landing-api
python run.py
```

Фронтенд проксирует `/api/*` на `http://127.0.0.1:8000` через `next.config.ts`.

---

## 🏗️ Стек технологий

| Компонент | Технология |
|-----------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5.4 |
| Styling | Tailwind CSS 3.4 + SCSS |
| Animations | GSAP 3.15 + ScrollTrigger |
| State Management | Redux Toolkit 2.12 |
| Data Fetching | TanStack Query (React Query) 5.101 |
| Validation | Zod 4.4 |
| HTTP Client | Axios 1.18 |
| Fonts | Inter + JetBrains Mono (Google Fonts) |

---

## 📁 Структура проекта

```
frontend-landing/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Корневой layout (шрифты, metadata)
│   │   ├── page.tsx            # Главная страница (секции)
│   │   └── providers.tsx       # React Query + Redux провайдеры
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Header.tsx      # Фиксированная навигация
│   │   │   └── Footer.tsx      # Подвал
│   │   └── sections/
│   │       ├── HeroSection.tsx      # Первый экран + код
│   │       ├── SkillsSection.tsx    # Навыки с прогресс-барами
│   │       ├── ProjectsSection.tsx  # Карточки проектов
│   │       └── ContactSection.tsx   # Форма + AI-результат
│   ├── hooks/
│   │   └── useContactForm.ts   # Логика формы (Zod + TanStack Query)
│   ├── lib/
│   │   ├── api.ts              # Axios клиент с интерцепторами
│   │   └── utils.ts            # Утилиты (цвета тональности, форматирование)
│   ├── store/
│   │   └── index.ts            # Redux store (заготовка)
│   ├── styles/
│   │   └── globals.scss        # Глобальные стили + CSS-компоненты
│   └── types/
│       └── index.ts            # TypeScript интерфейсы
├── next.config.ts              # Конфиг с прокси на backend
├── tailwind.config.ts          # Тема с кастомными цветами
├── postcss.config.mjs          # PostCSS
├── tsconfig.json               # TypeScript конфиг
└── package.json                # Зависимости
```

---

## 🎨 Дизайн-система

### Цвета

| Токен | Значение | Использование |
|-------|----------|---------------|
| `--bg-primary` | `#0a0a0f` | Фон страницы |
| `--bg-card` | `#13131f` | Фон карточек |
| `--bg-elevated` | `#1a1a2e` | Поднятые элементы |
| `--border-subtle` | `#1e1e2e` | Границы |
| `--text-primary` | `#f1f5f9` | Основной текст |
| `--text-secondary` | `#94a3b8` | Вторичный текст |
| `--accent` | `#0ea5e9` | Акцентный цвет |

### Компоненты SCSS

| Класс | Описание |
|-------|----------|
| `.glass-card` | Стеклянная карточка с blur |
| `.gradient-text` | Текст с градиентом |
| `.glow-button` | Кнопка с glow-эффектом |
| `.input-field` | Поле ввода с фокус-эффектом |
| `.tag` | Метка/бейдж |
| `.code-block` | Блок кода с подсветкой |
| `.status-badge` | Бейдж статуса (online/offline) |

---

## 📡 API Интеграция

### Прокси

В `next.config.ts` настроен rewrite:

```ts
async rewrites() {
  return [
    {
      source: "/api/:path*",
      destination: "http://127.0.0.1:8000/api/:path*",
    },
  ];
}
```

Все запросы на `/api/*` автоматически проксируются на backend.

### Эндпоинты

| Метод | Эндпоинт | Описание |
|-------|----------|----------|
| POST | `/api/contact` | Отправка формы |
| GET | `/api/health` | Проверка статуса |
| GET | `/api/metrics` | Статистика |

### Axios Interceptors

```ts
// Request: логирование
[API] POST /api/contact

// Response: обработка ошибок
[API Error 429] { message: "Слишком много запросов" }
```

---

## 🧩 Секции

### HeroSection
- Анимированный заголовок с GSAP timeline
- Блок кода с синтаксической подсветкой
- Статистика (опыт, проекты, дедлайны)
- CTA-кнопки с glow-эффектом

### SkillsSection
- Прогресс-бары с анимацией при скролле (ScrollTrigger)
- Категории навыков (Backend, Frontend, Database, DevOps, AI)
- Hover-эффекты на карточках

### ProjectsSection
- Карточки проектов с градиентными линиями
- Теги технологий
- Анимация появления при скролле

### ContactSection
- Форма с Zod-валидацией (клиентская + серверная)
- Отображение AI-анализа тональности
- Отображение AI-автоответа
- Информационные блоки (процесс, контакты, статус API)

---

## 🔄 Форма обратной связи

### Валидация (Zod)

```ts
const contactSchema = z.object({
  name: z.string().min(2).max(100),
  phone: z.string().min(5).regex(/^[\d\+\-\(\)\s]+$/),
  email: z.string().email(),
  comment: z.string().min(1).max(2000),
});
```

### Отправка (TanStack Query)

```ts
const mutation = useMutation({
  mutationFn: contactApi.send,
  onSuccess: (data) => {
    // Очистка формы, показ результата
  },
});
```

### Отображение результата

```
✅ Успешно:
   Сообщение: "Ваше сообщение успешно отправлено!"
   AI-анализ: [Позитивная] [Нейтральная] [Негативная]
   AI-ответ: "Здравствуйте, Иван! Благодарим..."

❌ Ошибка:
   Сообщение: "Слишком много запросов. Лимит: 5 в час."
```

---

## 🎭 Анимации

| Элемент | Технология | Триггер |
|---------|-----------|---------|
| Hero заголовок | GSAP timeline | Mount |
| Навигация | GSAP stagger | Mount |
| Прогресс-бары | GSAP + ScrollTrigger | Scroll |
| Карточки проектов | GSAP + ScrollTrigger | Scroll |
| Форма | GSAP + ScrollTrigger | Scroll |
| Результат формы | CSS animation | State change |

---

## 🌐 Деплой

### Vercel (рекомендуется)

1. Залей на GitHub
2. Подключи репозиторий на [vercel.com](https://vercel.com)
3. Добавь Environment Variable:
   - `NEXT_PUBLIC_API_URL` — URL backend (если деплоишь backend отдельно)
4. Deploy

### Самостоятельно

```bash
npm run build
npm start
```

---

## 🤝 Взаимодействие с Backend

```
Frontend (Next.js 3000)
    ↓ POST /api/contact
    ↓ rewrite → http://127.0.0.1:8000/api/contact
Backend (FastAPI 8000)
    ↓ Валидация (Pydantic)
    ↓ Rate limiting
    ↓ AI-анализ (OpenAI)
    ↓ Email (SMTP)
    ↓ JSON Response
Frontend
    ↓ Отображение результата + AI-анализ
```

---

## 📄 Лицензия

MIT
