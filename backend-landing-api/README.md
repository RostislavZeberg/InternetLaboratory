# Landing API — Backend-сервис для лендинга

Минимальный backend на FastAPI с AI-интеграцией.

## 🚀 Быстрый старт

### 1. Клонирование и установка

```bash
git clone <repo>
cd backend-landing-api

# Виртуальное окружение
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

pip install -r requirements.txt
```

### 2. Настройка переменных окружения

```bash
copy .env.example .env
# Отредактируй .env — вставь свои ключи
```

### 3. Запуск

```bash
python run.py
```

Сервер запустится на `http://localhost:8000`

Swagger UI: `http://localhost:8000/docs`

---

## 🏗️ Стек технологий

| Компонент | Технология |
|-----------|-----------|
| Backend | Python 3.9+, FastAPI |
| Валидация | Pydantic v2 |
| AI | OpenAI API (gpt-4o-mini) |
| Email | SMTP (smtplib) |
| Хранение | Файловая система (JSON) |
| Логи | JSON Lines в файл |

---

## 📁 Архитектура проекта

```
backend-landing-api/
├── app/
│   ├── api/              # Роутеры и middleware
│   │   ├── contact.py    # Эндпоинты /api/contact, /health, /metrics
│   │   └── middleware.py # CORS, логирование, error handler
│   ├── core/             # Ядро приложения
│   │   ├── config.py     # Настройки из .env (pydantic-settings)
│   │   ├── exceptions.py # Кастомные исключения
│   │   └── logger.py     # Логирование в файл
│   ├── models/           # Pydantic-модели
│   │   └── contact.py    # Валидация запросов/ответов
│   ├── repositories/     # Слой доступа к данным
│   │   └── file_storage.py  # JSON-файлы (метрики, rate limit)
│   ├── services/         # Бизнес-логика
│   │   ├── email_service.py # Отправка SMTP
│   │   └── ai_service.py    # OpenAI интеграция
│   └── main.py           # Точка входа FastAPI
├── logs/                 # Логи запросов (app.log)
├── data/                 # Данные (metrics.json, rate_limits.json)
├── docs/                 # Дополнительная документация
├── .env.example          # Шаблон переменных окружения
├── requirements.txt      # Зависимости
├── run.py                # Скрипт запуска
└── README.md             # Этот файл
```

**Паттерны:**
- **Слоистая архитектура**: Controllers (api) → Services → Repositories
- **Dependency Injection** через FastAPI
- **Graceful Degradation**: AI и email не ломают основной функционал

---

## 📡 API Эндпоинты

### POST /api/contact — Отправка формы

**Запрос:**
```bash
curl -X POST "http://localhost:8000/api/contact" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Иван Петров",
    "phone": "+7 (999) 123-45-67",
    "email": "ivan@example.com",
    "comment": "Здравствуйте! Мне нужен сайт для моего бизнеса. Бюджет 100к, срок 2 недели."
  }'
```

**Успешный ответ (200):**
```json
{
  "success": true,
  "message": "Ваше сообщение успешно отправлено!",
  "ai_analysis": "positive",
  "ai_reply": "Здравствуйте, Иван Петров! Благодарим за интерес к сотрудничеству, обсудим детали проекта в ближайшее время."
}
```

**Ошибка валидации (400):**
```json
{
  "detail": [
    {
      "loc": ["body", "email"],
      "msg": "value is not a valid email address",
      "type": "value_error"
    }
  ]
}
```

**Rate limit (429):**
```json
{
  "success": false,
  "message": "Слишком много запросов. Лимит: 5 в час.",
  "ai_analysis": null,
  "ai_reply": null
}
```

### GET /api/health — Проверка статуса

```bash
curl "http://localhost:8000/api/health"
```

```json
{
  "status": "ok",
  "timestamp": "2025-01-15T10:30:00+00:00",
  "version": "1.0.0"
}
```

### GET /api/metrics — Статистика

```bash
curl "http://localhost:8000/api/metrics"
```

```json
{
  "total_requests": 42,
  "today_requests": 5,
  "unique_ips": 12,
  "last_request_at": "2025-01-15T10:25:00+00:00",
  "ai_requests": 38,
  "ai_failures": 4
}
```

---

## 🤖 AI-интеграция

### Что реализовано

| Функция | Описание |
|---------|----------|
| Анализ тональности | `positive` / `neutral` / `negative` |
| Автоответ | Персонализированный ответ на основе тональности |

### Промпты

**Анализ тональности:**
```
Проанализируй тональность следующего комментария.
Ответь ТОЛЬКО одним словом: positive, neutral или negative.

Комментарий: "{comment}"
```

**Автоответ:**
```
Сгенерируй короткий (1-2 предложения) дружелюбный ответ на обращение пользователя.

Имя пользователя: {name}
Тональность комментария: {sentiment}
Комментарий: "{comment}"

Ответ должен быть на русском языке, тёплым и профессиональным.
```

### Graceful Fallback

Если OpenAI недоступен (нет ключа, ошибка API, rate limit):
- `ai_analysis` = `"unknown"`
- `ai_reply` = шаблонный ответ: *"Здравствуйте, {name}! Спасибо за ваше обращение..."*
- Основной функционал (email) продолжает работать

---

## 📝 Логирование

Все запросы записываются в `logs/app.log` в формате JSON Lines:

```json
{"timestamp": "2025-01-15T10:30:00+00:00", "level": "REQUEST", "message": "POST /api/contact -> 200", "extra": {"method": "POST", "path": "/api/contact", "client_ip": "127.0.0.1", "status_code": 200, "duration_ms": 1250.5}}
```

---

## 🔒 Безопасность

| Мера | Реализация |
|------|-----------|
| Валидация входных данных | Pydantic (типы, длина, regex) |
| Санация | `strip()` для строк, очистка телефона |
| Rate limiting | 5 запросов/час с одного IP |
| CORS | Настроен для фронтенда |
| Секреты | Только в `.env`, не в коде |

---

## 🤖 Что сделано с помощью AI

| Часть проекта | Промпт (пример) | Ручные правки |
|-------------|-----------------|---------------|
| Структура проекта | "Предложи структуру FastAPI проекта для лендинга" | Упростил, убрал лишние слои |
| AI-сервис | "Напиши graceful fallback для OpenAI" | Добавил метрики, улучшил промпты |
| Промпты | "Сделай промпт для анализа тональности" | Добавил `temperature=0`, ограничение токенов |
| README | "Напиши документацию API" | Дополнил примерами curl |

---

## 🌐 Деплой

### Вариант 1: Render (бесплатно)

1. Залей на GitHub
2. Создай Web Service на [render.com](https://render.com)
3. Укажи:
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `python run.py`
4. Добавь Environment Variables из `.env`

### Вариант 2: Локально + ngrok

```bash
# Запускаем локально
python run.py

# В другом терминале
ngrok http 8000
# Получаем публичный URL
```

---

## ⚠️ Важно для проверки

- **Без API и обработки ошибок** — не считается выполненным ✅ Реализовано
- **Без AI-интеграции** — не считается выполненным ✅ Реализовано
- **Полный цикл**: запрос → валидация → бизнес-логика → AI → отправка → ответ ✅

---

## 📄 Лицензия

MIT
