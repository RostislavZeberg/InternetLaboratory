"""Файловое хранилище для логов, метрик и rate limiting.

Все данные хранятся в JSON-файлах в папке data/.
Это простая замена БД для тестового задания.
"""
import json
import os
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

DATA_DIR = Path("data")
DATA_DIR.mkdir(exist_ok=True)

# Файлы данных
METRICS_FILE = DATA_DIR / "metrics.json"
RATE_LIMIT_FILE = DATA_DIR / "rate_limits.json"


def _load_json(filepath: Path, default: Any = None) -> Any:
    """Загружает JSON из файла или возвращает default."""
    if not filepath.exists():
        return default
    try:
        with open(filepath, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, OSError):
        return default


def _save_json(filepath: Path, data: Any) -> None:
    """Сохраняет данные в JSON-файл."""
    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


# === Rate Limiting ===

def check_rate_limit(client_ip: str, max_requests: int, window_seconds: int) -> bool:
    """
    Проверяет, не превышен ли лимит запросов для IP.
    Возвращает True если лимит НЕ превышен (запрос разрешён).
    """
    data = _load_json(RATE_LIMIT_FILE, {})
    now = datetime.now(timezone.utc).timestamp()
    window_start = now - window_seconds

    # Получаем историю запросов для IP
    requests = data.get(client_ip, [])
    # Оставляем только запросы внутри окна
    requests = [ts for ts in requests if ts > window_start]

    if len(requests) >= max_requests:
        return False  # Лимит превышен

    # Добавляем текущий запрос
    requests.append(now)
    data[client_ip] = requests
    _save_json(RATE_LIMIT_FILE, data)
    return True


def get_rate_limit_remaining(client_ip: str, max_requests: int, window_seconds: int) -> int:
    """Сколько запросов осталось для IP."""
    data = _load_json(RATE_LIMIT_FILE, {})
    now = datetime.now(timezone.utc).timestamp()
    window_start = now - window_seconds
    requests = [ts for ts in data.get(client_ip, []) if ts > window_start]
    return max(0, max_requests - len(requests))


# === Metrics ===

def get_metrics() -> dict:
    """Возвращает текущие метрики."""
    default = {
        "total_requests": 0,
        "today_requests": 0,
        "last_request_date": None,
        "unique_ips": [],
        "last_request_at": None,
        "ai_requests": 0,
        "ai_failures": 0,
    }
    return _load_json(METRICS_FILE, default)


def record_request(client_ip: str) -> None:
    """Записывает факт обращения."""
    metrics = get_metrics()
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    metrics["total_requests"] += 1
    if metrics.get("last_request_date") != today:
        metrics["today_requests"] = 1
        metrics["last_request_date"] = today
    else:
        metrics["today_requests"] += 1

    # Уникальные IP
    unique_ips = set(metrics.get("unique_ips", []))
    unique_ips.add(client_ip)
    metrics["unique_ips"] = list(unique_ips)

    metrics["last_request_at"] = datetime.now(timezone.utc).isoformat()
    _save_json(METRICS_FILE, metrics)


def record_ai_request(success: bool) -> None:
    """Записывает результат AI-запроса."""
    metrics = get_metrics()
    metrics["ai_requests"] = metrics.get("ai_requests", 0) + 1
    if not success:
        metrics["ai_failures"] = metrics.get("ai_failures", 0) + 1
    _save_json(METRICS_FILE, metrics)
