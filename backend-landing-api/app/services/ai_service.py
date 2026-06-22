"""AI-сервис: анализ тональности комментария и генерация автоответа.

Использует OpenAI API с graceful fallback.
"""
from app.core.config import get_settings
from app.core.logger import log_info, log_error, log_warning
from app.repositories.file_storage import record_ai_request

settings = get_settings()

# Инициализируем клиент только если есть ключ
client = None
if settings.OPENAI_API_KEY and settings.OPENAI_API_KEY.startswith("sk-"):
    try:
        from openai import AsyncOpenAI, APIError, RateLimitError
        client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
    except ImportError:
        log_warning("openai не установлен")
        client = None
else:
    log_warning("OpenAI API ключ не настроен, AI-функции отключены")


async def analyze_sentiment(comment: str) -> str:
    """
    Анализирует тональность комментария.
    Возвращает: "positive", "neutral" или "negative".
    При ошибке AI возвращает "unknown" (graceful fallback).
    """
    if not client:
        record_ai_request(success=False)
        return "unknown"

    from openai import APIError, RateLimitError

    prompt = "Проанализируй тональность следующего комментария.\nОтветь ТОЛЬКО одним словом: positive, neutral или negative.\n\nКомментарий: \"" + comment + "\""

    try:
        response = await client.chat.completions.create(
            model=settings.OPENAI_MODEL,
            messages=[
                {"role": "system", "content": "Ты анализатор тональности. Отвечай только одним словом."},
                {"role": "user", "content": prompt},
            ],
            max_tokens=10,
            temperature=0.0,
        )
        result = response.choices[0].message.content.strip().lower()
        if "positive" in result:
            sentiment = "positive"
        elif "negative" in result:
            sentiment = "negative"
        else:
            sentiment = "neutral"

        log_info("AI анализ тональности выполнен", {"sentiment": sentiment})
        record_ai_request(success=True)
        return sentiment

    except (APIError, RateLimitError) as e:
        log_error("AI сервис недоступен (sentiment)", {"error": str(e)})
        record_ai_request(success=False)
        return "unknown"
    except Exception as e:
        log_error("Неожиданная ошибка AI (sentiment)", {"error": str(e)})
        record_ai_request(success=False)
        return "unknown"


async def generate_auto_reply(comment: str, sentiment: str, name: str) -> str:
    """
    Генерирует персонализированный автоответ на основе тональности.
    При ошибке AI возвращает стандартный шаблонный ответ.
    """
    if not client:
        record_ai_request(success=False)
        return _fallback_reply(name)

    from openai import APIError, RateLimitError

    prompt = "Сгенерируй короткий (1-2 предложения) дружелюбный ответ на обращение пользователя.\n\nИмя пользователя: " + name + "\nТональность комментария: " + sentiment + "\nКомментарий: \"" + comment + "\"\n\nОтвет должен быть на русском языке, тёплым и профессиональным."

    try:
        response = await client.chat.completions.create(
            model=settings.OPENAI_MODEL,
            messages=[
                {"role": "system", "content": "Ты помощник, который пишет дружелюбные ответы клиентам."},
                {"role": "user", "content": prompt},
            ],
            max_tokens=150,
            temperature=0.7,
        )
        reply = response.choices[0].message.content.strip()
        log_info("AI автоответ сгенерирован")
        record_ai_request(success=True)
        return reply

    except (APIError, RateLimitError) as e:
        log_error("AI сервис недоступен (auto_reply)", {"error": str(e)})
        record_ai_request(success=False)
        return _fallback_reply(name)
    except Exception as e:
        log_error("Неожиданная ошибка AI (auto_reply)", {"error": str(e)})
        record_ai_request(success=False)
        return _fallback_reply(name)


def _fallback_reply(name: str) -> str:
    """Шаблонный ответ, если AI недоступен."""
    return "Здравствуйте, " + name + "! Спасибо за ваше обращение. Мы получили ваше сообщение и скоро с вами свяжемся."
