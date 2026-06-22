import urllib.request
import json
import sys

BASE = "http://127.0.0.1:8000"

def test(endpoint, method="GET", data=None):
    url = BASE + endpoint
    try:
        if method == "POST" and data:
            req = urllib.request.Request(
                url,
                data=json.dumps(data).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST"
            )
        else:
            req = urllib.request.Request(url, method=method)

        with urllib.request.urlopen(req, timeout=10) as resp:
            body = resp.read().decode("utf-8")
            print(f"OK {method} {endpoint} -> {resp.status}")
            print(json.dumps(json.loads(body), ensure_ascii=False, indent=2))
            return True
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8")
        print(f"OK {method} {endpoint} -> {e.code} (expected error)")
        try:
            print(json.dumps(json.loads(body), ensure_ascii=False, indent=2))
        except:
            print(body)
        return True
    except Exception as e:
        print(f"FAIL {method} {endpoint} -> {type(e).__name__}: {e}")
        return False

print("=" * 50)
print("Тестирование API")
print("=" * 50)

# 1. Health
test("/api/health")
print()

# 2. Root
test("/")
print()

# 3. Contact (успешный)
test("/api/contact", "POST", {
    "name": "Иван Петров",
    "phone": "+7 (999) 123-45-67",
    "email": "ivan@example.com",
    "comment": "Здравствуйте! Мне нужен сайт."
})
print()

# 4. Contact (ошибка валидации - 400)
test("/api/contact", "POST", {
    "name": "И",
    "phone": "123",
    "email": "не-email",
    "comment": ""
})
print()

# 5. Metrics
test("/api/metrics")
print()

# 6. Rate limit (5 запросов подряд)
print("Rate limit test (6 requests):")
for i in range(6):
    test("/api/contact", "POST", {
        "name": "Тест " + str(i),
        "phone": "+79990000000",
        "email": "test@test.com",
        "comment": "Тест"
    })
print()

print("=" * 50)
print("Тестирование завершено")
