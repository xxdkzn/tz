# Примеры использования API

## Базовая информация

- Base URL: `http://localhost:3000/api`
- Формат аутентификации: Bearer Token в заголовке `Authorization`

## Примеры запросов

### 1. Регистрация пользователя

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Иван",
    "lastName": "Иванов",
    "middleName": "Иванович",
    "dateOfBirth": "1990-01-15",
    "email": "ivan@example.com",
    "password": "password123"
  }'
```

**Ответ:**
```json
{
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "firstName": "Иван",
      "lastName": "Иванов",
      "middleName": "Иванович",
      "dateOfBirth": "1990-01-15T00:00:00.000Z",
      "email": "ivan@example.com",
      "role": "USER",
      "status": "ACTIVE",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "jwt-token-here"
  }
}
```

### 2. Авторизация

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ivan@example.com",
    "password": "password123"
  }'
```

**Ответ:**
```json
{
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "firstName": "Иван",
      "lastName": "Иванов",
      "middleName": "Иванович",
      "dateOfBirth": "1990-01-15T00:00:00.000Z",
      "email": "ivan@example.com",
      "role": "USER",
      "status": "ACTIVE",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "jwt-token-here"
  }
}
```

### 3. Получение пользователя по ID

```bash
curl -X GET http://localhost:3000/api/users/{userId} \
  -H "Authorization: Bearer {token}"
```

**Ответ:**
```json
{
  "message": "User retrieved successfully",
  "data": {
    "id": "uuid",
    "firstName": "Иван",
    "lastName": "Иванов",
    "middleName": "Иванович",
    "dateOfBirth": "1990-01-15T00:00:00.000Z",
    "email": "ivan@example.com",
    "role": "USER",
    "status": "ACTIVE",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Примечание:** Пользователь может получить только свои данные или быть администратором.

### 4. Получение списка всех пользователей (только для администратора)

```bash
curl -X GET http://localhost:3000/api/users \
  -H "Authorization: Bearer {admin-token}"
```

**Ответ:**
```json
{
  "message": "Users retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "firstName": "Иван",
      "lastName": "Иванов",
      "middleName": "Иванович",
      "dateOfBirth": "1990-01-15T00:00:00.000Z",
      "email": "ivan@example.com",
      "role": "USER",
      "status": "ACTIVE",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "count": 1
}
```

### 5. Блокировка/разблокировка пользователя

```bash
curl -X PATCH http://localhost:3000/api/users/{userId}/status \
  -H "Authorization: Bearer {token}"
```

**Ответ:**
```json
{
  "message": "User status updated successfully",
  "data": {
    "id": "uuid",
    "firstName": "Иван",
    "lastName": "Иванов",
    "middleName": "Иванович",
    "dateOfBirth": "1990-01-15T00:00:00.000Z",
    "email": "ivan@example.com",
    "role": "USER",
    "status": "INACTIVE",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Примечание:** Пользователь может изменить свой статус, администратор может изменить статус любого пользователя.

## Коды ошибок

- `400` - Ошибка валидации
- `401` - Не авторизован (отсутствует или неверный токен)
- `403` - Доступ запрещен (недостаточно прав)
- `404` - Ресурс не найден
- `409` - Конфликт (например, email уже используется)
- `500` - Внутренняя ошибка сервера

## Примеры ошибок

### Ошибка валидации

```json
{
  "error": "Validation failed",
  "details": [
    {
      "type": "field",
      "msg": "Email обязателен для заполнения",
      "path": "email",
      "location": "body"
    }
  ]
}
```

### Не авторизован

```json
{
  "error": "Authorization token is required"
}
```

### Доступ запрещен

```json
{
  "error": "Admin access required"
}
```

