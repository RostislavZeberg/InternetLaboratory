"""Логирование всех запросов в файл."""
import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

# Папка для логов
LOG_DIR = Path("logs")
LOG_DIR.mkdir(exist_ok=True)

LOG_FILE = LOG_DIR / "app.log"


def _write_log(level: str, message: str, extra: dict | None = None) -> None:
    """Записывает лог в файл в формате JSON Lines."""
    entry = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "level": level,
        "message": message,
    }
    if extra:
        entry["extra"] = extra

    line = json.dumps(entry, ensure_ascii=False)
    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(line + "\n")


def log_request(
    method: str,
    path: str,
    client_ip: str,
    status_code: int,
    duration_ms: float,
    body: Any = None,
    error: str | None = None,
) -> None:
    """Логирует HTTP-запрос."""
    extra = {
        "method": method,
        "path": path,
        "client_ip": client_ip,
        "status_code": status_code,
        "duration_ms": round(duration_ms, 2),
    }
    if body is not None:
        extra["body"] = body
    if error:
        extra["error"] = error

    msg = method + " " + path + " -> " + str(status_code)
    _write_log("REQUEST", msg, extra)


def log_info(message: str, extra: dict | None = None) -> None:
    """Информационное сообщение."""
    _write_log("INFO", message, extra)


def log_error(message: str, extra: dict | None = None) -> None:
    """Сообщение об ошибке."""
    _write_log("ERROR", message, extra)


def log_warning(message: str, extra: dict | None = None) -> None:
    """Предупреждение."""
    _write_log("WARNING", message, extra)
