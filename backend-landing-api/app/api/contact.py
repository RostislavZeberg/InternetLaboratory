"""API-эндпоинты для формы обратной связи."""
import time
from fastapi import APIRouter, Request, status
from fastapi.responses import JSONResponse

from app.core.config import get_settings
from app.core.exceptions import AppException
from app.core.logger import log_request, log_info, log_error
from app.models.contact import (
    ContactRequest,
    ContactResponse,
    HealthResponse,
    MetricsResponse,
)
from app.repositories.file_storage import (
    check_rate_limit,
    get_rate_limit_remaining,
    record_request,
    get_metrics,
)
from app.services.email_service import send_contact_email
from app.services.ai_service import analyze_sentiment, generate_auto_reply

router = APIRouter(prefix="/api")
settings = get_settings()


@router.post(
    "/contact",
    response_model=ContactResponse,
    status_code=status.HTTP_200_OK,
    summary="Отправка формы обратной связи",
    description="Принимает данные формы, валидирует, анализирует AI, отправляет email.",
)
async def contact(
    request: Request,
    data: ContactRequest,
) -> ContactResponse:
    """
    Основной эндпоинт формы обратной связи.

    Полный цикл:
    1. Rate limiting (проверка лимита запросов)
    2. Валидация данных (Pydantic)
    3. AI-анализ тональности комментария
    4. AI-генерация автоответа
    5. Отправка email (владельцу + пользователю)
    6. Логирование и метрики
    """
    start_time = time.time()
    client_ip = request.client.host if request.client else "unknown"

    # 1. Rate limiting
    allowed = check_rate_limit(
        client_ip,
        settings.RATE_LIMIT_REQUESTS,
        settings.RATE_LIMIT_WINDOW,
    )
    if not allowed:
        remaining = get_rate_limit_remaining(
            client_ip,
            settings.RATE_LIMIT_REQUESTS,
            settings.RATE_LIMIT_WINDOW,
        )
        log_request(
            "POST", "/api/contact", client_ip,
            429, (time.time() - start_time) * 1000,
            error="Rate limit exceeded",
        )
        return JSONResponse(
            status_code=429,
            content={
                "success": False,
                "message": f"Слишком много запросов. Лимит: {settings.RATE_LIMIT_REQUESTS} в час.",
                "ai_analysis": None,
                "ai_reply": None,
            },
        )

    try:
        # 2. Валидация — уже выполнена Pydantic
        log_info("Получено обращение", {
            "name": data.name,
            "email": data.email,
            "ip": client_ip,
        })

        # 3. AI: анализ тональности
        sentiment = await analyze_sentiment(data.comment)

        # 4. AI: генерация автоответа
        ai_reply = await generate_auto_reply(data.comment, sentiment, data.name)

        # 5. Отправка email
        send_contact_email(
            name=data.name,
            phone=data.phone,
            email=data.email,
            comment=data.comment,
            ai_analysis=sentiment,
        )

        # 6. Метрики и логи
        record_request(client_ip)
        duration_ms = (time.time() - start_time) * 1000
        log_request("POST", "/api/contact", client_ip, 200, duration_ms)

        return ContactResponse(
            success=True,
            message="Ваше сообщение успешно отправлено!",
            ai_analysis=sentiment,
            ai_reply=ai_reply,
        )

    except AppException as e:
        duration_ms = (time.time() - start_time) * 1000
        log_request(
            "POST", "/api/contact", client_ip,
            e.status_code, duration_ms,
            error=e.message,
        )
        return JSONResponse(
            status_code=e.status_code,
            content={
                "success": False,
                "message": e.message,
                "ai_analysis": None,
                "ai_reply": None,
            },
        )
    except Exception as e:
        duration_ms = (time.time() - start_time) * 1000
        log_error("Неожиданная ошибка", {"error": str(e)})
        log_request(
            "POST", "/api/contact", client_ip,
            500, duration_ms,
            error=str(e),
        )
        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "message": "Внутренняя ошибка сервера. Попробуйте позже.",
                "ai_analysis": None,
                "ai_reply": None,
            },
        )


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Проверка здоровья сервиса",
)
async def health() -> HealthResponse:
    """Проверяет, что сервис работает."""
    from datetime import datetime, timezone
    return HealthResponse(
        status="ok",
        timestamp=datetime.now(timezone.utc).isoformat(),
    )


@router.get(
    "/metrics",
    response_model=MetricsResponse,
    summary="Статистика обращений",
)
async def metrics() -> MetricsResponse:
    """Возвращает статистику по обращениям."""
    data = get_metrics()
    return MetricsResponse(
        total_requests=data.get("total_requests", 0),
        today_requests=data.get("today_requests", 0),
        unique_ips=len(data.get("unique_ips", [])),
        last_request_at=data.get("last_request_at"),
        ai_requests=data.get("ai_requests", 0),
        ai_failures=data.get("ai_failures", 0),
    )
