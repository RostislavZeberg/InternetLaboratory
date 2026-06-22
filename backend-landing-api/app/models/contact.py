"""Pydantic-модели для формы обратной связи."""
import re
from pydantic import BaseModel, Field, EmailStr, field_validator


class ContactRequest(BaseModel):
    """Модель запроса формы обратной связи."""
    name: str = Field(..., min_length=2, max_length=100, description="Имя отправителя")
    phone: str = Field(..., min_length=5, max_length=20, description="Телефон")
    email: EmailStr = Field(..., description="Email отправителя")
    comment: str = Field(..., min_length=1, max_length=2000, description="Комментарий")

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        """Простая валидация телефона: только цифры, +, -, пробелы, скобки."""
        cleaned = v.strip()
        if not re.match(r"^[\d\+\-\(\)\s]+$", cleaned):
            raise ValueError("Телефон содержит недопустимые символы")
        digits = re.sub(r"\D", "", cleaned)
        if len(digits) < 7:
            raise ValueError("Телефон слишком короткий (минимум 7 цифр)")
        return cleaned

    @field_validator("name")
    @classmethod
    def validate_name(cls, v: str) -> str:
        """Очистка имени от лишних пробелов."""
        return v.strip()

    @field_validator("comment")
    @classmethod
    def validate_comment(cls, v: str) -> str:
        """Очистка комментария."""
        return v.strip()


class ContactResponse(BaseModel):
    """Модель ответа после отправки формы."""
    success: bool = Field(..., description="Успешность операции")
    message: str = Field(..., description="Сообщение пользователю")
    ai_analysis: str | None = Field(None, description="AI-анализ комментария")
    ai_reply: str | None = Field(None, description="AI-автоответ")


class HealthResponse(BaseModel):
    """Модель ответа health-check."""
    status: str
    timestamp: str
    version: str = "1.0.0"


class MetricsResponse(BaseModel):
    """Модель ответа метрик."""
    total_requests: int
    today_requests: int
    unique_ips: int
    last_request_at: str | None
    ai_requests: int
    ai_failures: int
