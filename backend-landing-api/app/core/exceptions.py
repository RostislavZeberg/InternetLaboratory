"""Кастомные исключения приложения."""


class AppException(Exception):
    """Базовое исключение приложения."""
    def __init__(self, message: str, status_code: int = 500):
        self.message = message
        self.status_code = status_code
        super().__init__(self.message)


class ValidationError(AppException):
    """Ошибка валидации входных данных."""
    def __init__(self, message: str):
        super().__init__(message, status_code=400)


class RateLimitExceeded(AppException):
    """Превышен лимит запросов."""
    def __init__(self, message: str = "Слишком много запросов. Попробуйте позже."):
        super().__init__(message, status_code=429)


class EmailSendError(AppException):
    """Ошибка отправки email."""
    def __init__(self, message: str = "Не удалось отправить email."):
        super().__init__(message, status_code=502)


class AIServiceError(AppException):
    """Ошибка AI-сервиса."""
    def __init__(self, message: str = "AI-сервис временно недоступен."):
        super().__init__(message, status_code=503)
