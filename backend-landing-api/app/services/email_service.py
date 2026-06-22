"""Сервис отправки email через SMTP."""
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from app.core.config import get_settings
from app.core.exceptions import EmailSendError
from app.core.logger import log_info, log_error, log_warning

settings = get_settings()


def send_contact_email(
    name: str,
    phone: str,
    email: str,
    comment: str,
    ai_analysis: str | None = None,
) -> None:
    """
    Отправляет два письма:
    1. Владельцу сайта — уведомление о новом обращении
    2. Пользователю — подтверждение получения
    """
    if not settings.SMTP_USER or not settings.SMTP_PASSWORD:
        log_warning("Email не настроен — письма не отправлены", {"email": email})
        return

    try:
        owner_subject = "Новое обращение от " + name
        owner_body = "Привет!\n\nПолучено новое обращение через форму на сайте.\n\nИмя: " + name + "\nТелефон: " + phone + "\nEmail: " + email + "\nКомментарий:\n" + comment + "\n\n"
        if ai_analysis:
            owner_body += "AI-анализ тональности: " + ai_analysis + "\n\n"
        owner_body += "---\nЭто автоматическое сообщение."

        _send_email(
            to=settings.OWNER_EMAIL,
            subject=owner_subject,
            body=owner_body,
        )
        log_info("Письмо владельцу отправлено", {"to": settings.OWNER_EMAIL})

        user_subject = "Спасибо за ваше обращение!"
        user_body = "Здравствуйте, " + name + "!\n\nМы получили ваше сообщение и скоро свяжемся с вами.\n\nВаше сообщение:\n" + comment + "\n\n---\nС уважением,\nКоманда разработчика"

        _send_email(
            to=email,
            subject=user_subject,
            body=user_body,
        )
        log_info("Письмо пользователю отправлено", {"to": email})

    except Exception as e:
        log_error("Ошибка отправки email", {"error": str(e)})
        raise EmailSendError("Ошибка SMTP: " + str(e))


def _send_email(to: str, subject: str, body: str) -> None:
    """Низкоуровневая отправка одного письма."""
    msg = MIMEMultipart()
    msg["From"] = settings.SMTP_USER
    msg["To"] = to
    msg["Subject"] = subject
    msg.attach(MIMEText(body, "plain", "utf-8"))

    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
        server.starttls()
        server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        server.send_message(msg)
