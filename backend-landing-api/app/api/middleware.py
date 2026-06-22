"""Middleware: CORS, глобальная обработка ошибок и кастомный 422."""
import time
from fastapi import Request
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.middleware.cors import CORSMiddleware

from app.core.logger import log_request, log_error
from app.core.exceptions import AppException


class LoggingMiddleware(BaseHTTPMiddleware):
    """Логирует все HTTP-запросы (время, статус, ошибки)."""
    async def dispatch(self, request: Request, call_next):
        start_time = time.time()
        path = request.url.path

        try:
            response = await call_next(request)
            duration_ms = (time.time() - start_time) * 1000

            if not path.endswith("/health"):
                client_ip = request.client.host if request.client else "unknown"
                log_request(
                    request.method, path, client_ip,
                    response.status_code, duration_ms
                )
            return response

        except AppException as e:
            duration_ms = (time.time() - start_time) * 1000
            client_ip = request.client.host if request.client else "unknown"
            log_request(
                request.method, path, client_ip,
                e.status_code, duration_ms,
                error=e.message
            )
            return JSONResponse(
                status_code=e.status_code,
                content={"detail": e.message}
            )
        except Exception as e:
            duration_ms = (time.time() - start_time) * 1000
            client_ip = request.client.host if request.client else "unknown"
            log_error("Необработанная ошибка", {"error": str(e), "path": path})
            log_request(
                request.method, path, client_ip,
                500, duration_ms,
                error=str(e)
            )
            return JSONResponse(
                status_code=500,
                content={"detail": "Внутренняя ошибка сервера"}
            )


def setup_middleware(app):
    """Настраивает все middleware и exception handlers приложения."""
    # CORS
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    # Логирование
    app.add_middleware(LoggingMiddleware)

    # Кастомный обработчик 422 (Pydantic validation error) -> 400
    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(request: Request, exc: RequestValidationError):
        errors = exc.errors()
        # Формируем читаемое сообщение
        messages = []
        for err in errors:
            field = ".".join(str(x) for x in err.get("loc", []))
            msg = err.get("msg", "")
            messages.append(field + ": " + msg)

        return JSONResponse(
            status_code=400,
            content={
                "success": False,
                "message": "; ".join(messages),
                "ai_analysis": None,
                "ai_reply": None,
            }
        )
