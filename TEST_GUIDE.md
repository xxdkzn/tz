# Руководство по запуску и тестированию

## 🚀 Запуск приложения

### Если сервер не запущен:

```powershell
npm run dev
```

Сервер запустится на `http://localhost:3000`

### Проверка работоспособности:

```powershell
curl http://localhost:3000/health
```

Должен вернуть: `{"status":"ok","timestamp":"..."}`

---

## 🧪 Тестирование API

### Вариант 1: Использование PowerShell с curl (Invoke-WebRequest)

### Вариант 2: Использование готового скрипта

Я создам для вас файл с готовыми командами для тестирования.

---

## Пошаговое тестирование

### Шаг 1: Регистрация пользователя

```powershell
$body = @{
    firstName = "Иван"
    lastName = "Иванов"
    middleName = "Иванович"
    dateOfBirth = "1990-01-15"
    email = "ivan@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" -Method Post -Body $body -ContentType "application/json"
$response | ConvertTo-Json -Depth 10
```

**Сохраните токен из ответа!** Он понадобится для дальнейших запросов.

Пример сохранения токена:
```powershell
$token = $response.data.token
Write-Host "Token saved: $token"
```

### Шаг 2: Авторизация

```powershell
$body = @{
    email = "ivan@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" -Method Post -Body $body -ContentType "application/json"
$response | ConvertTo-Json -Depth 10

# Сохраните токен
$token = $response.data.token
```

### Шаг 3: Получение пользователя по ID

```powershell
# Замените USER_ID на реальный ID пользователя из ответа регистрации
$userId = "ВАШ_ID_ПОЛЬЗОВАТЕЛЯ"
$token = "ВАШ_ТОКЕН"

$headers = @{
    Authorization = "Bearer $token"
}

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/users/$userId" -Method Get -Headers $headers
$response | ConvertTo-Json -Depth 10
```

### Шаг 4: Создание администратора (для теста списка пользователей)

Чтобы создать администратора, можно использовать Prisma Studio или напрямую в базе данных изменить роль пользователя на "ADMIN".

Или используйте SQL:
```powershell
# Откройте базу данных
npm run prisma:studio
```

В Prisma Studio измените поле `role` пользователя на `ADMIN`.

### Шаг 5: Получение списка пользователей (только для админа)

```powershell
$token = "ТОКЕН_АДМИНИСТРАТОРА"

$headers = @{
    Authorization = "Bearer $token"
}

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/users" -Method Get -Headers $headers
$response | ConvertTo-Json -Depth 10
```

### Шаг 6: Блокировка/разблокировка пользователя

```powershell
$userId = "ВАШ_ID_ПОЛЬЗОВАТЕЛЯ"
$token = "ВАШ_ТОКЕН"

$headers = @{
    Authorization = "Bearer $token"
}

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/users/$userId/status" -Method Patch -Headers $headers
$response | ConvertTo-Json -Depth 10
```

---

## Альтернативный способ: Использование готового скрипта

Я создам файл `test-api.ps1` с готовыми функциями для тестирования.

---

## Использование Postman или Insomnia

Если предпочитаете графический интерфейс:

1. **Base URL**: `http://localhost:3000/api`
2. **Авторизация**: Bearer Token в заголовке `Authorization`

### Коллекция для импорта:

- Регистрация: `POST /auth/register`
- Авторизация: `POST /auth/login`
- Получить пользователя: `GET /users/:id` (требует токен)
- Список пользователей: `GET /users` (требует токен админа)
- Изменить статус: `PATCH /users/:id/status` (требует токен)

---

## Просмотр базы данных

```powershell
npm run prisma:studio
```

Откроется браузер с графическим интерфейсом для просмотра и редактирования данных.

---

## Устранение проблем

### Сервер не запускается

1. Проверьте, что порт 3000 свободен
2. Проверьте файл `.env` существует и настроен
3. Проверьте, что база данных создана: `npm run prisma:migrate`

### Ошибка "Invalid token"

- Убедитесь, что токен скопирован полностью
- Проверьте, что в заголовке указан формат: `Bearer <token>`

### Ошибка "Access denied"

- Для получения списка пользователей нужна роль ADMIN
- Для получения пользователя по ID - нужно быть владельцем или админом

