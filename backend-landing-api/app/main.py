"""Главный файл приложения FastAPI."""
from fastapi import FastAPI

from app.api.middleware import setup_middleware
from app.api.contact import router as contact_router

# Создаём приложение
app = FastAPI(
    title="Landing API",
    description="Backend-сервис для лендинг-презентации разработчика",
    version="1.0.0",
    docs_url="/docs",      # Swagger UI
    redoc_url="/redoc",    # ReDoc
    openapi_url="/openapi.json",
)

# Подключаем middleware (CORS + логирование)
setup_middleware(app)

# Подключаем роутеры
app.include_router(contact_router)

# Корневой эндпоинт
@app.get("/", tags=["root"])
async def root():
    return {
        "message": "Landing API",
        "docs": "/docs",
        "health": "/api/health",
    }
