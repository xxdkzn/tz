# Сервис работы с пользователями

Сервис для управления пользователями с аутентификацией и авторизацией как указанно в ТЗ.

## Технологии

- **Node.js** с **TypeScript**
- **Express.js** - веб-фреймворк
- **Prisma** - ORM для работы с базой данных
- **PostgreSQL** - база данных
- **JWT** - аутентификация
- **bcrypt** - хэширование паролей
- **express-validator** - валидация данных

## Структура проекта

```
src/
├── config/          # Конфигурация (БД, переменные окружения)
├── controllers/     # Контроллеры (обработка запросов)
├── middleware/      # Middleware (аутентификация, валидация, ошибки)
├── routes/          # Маршруты API
├── services/        # Бизнес-логика
├── types/           # TypeScript типы
├── utils/           # Утилиты (JWT, пароли)
└── validators/      # Валидаторы для входных данных
```

## Установка и запуск

### Вариант 1: SQLite (самый простой, без установки БД) ⚡

**Для быстрого старта, если у вас нет Docker или PostgreSQL.**

#### 1. Установка зависимостей

```bash
npm install
```

#### 2. Переключение на SQLite

Скопируйте альтернативную схему для SQLite:

```bash
copy prisma\schema.sqlite.prisma prisma\schema.prisma
```

Или вручную замените содержимое `prisma/schema.prisma` на содержимое `prisma/schema.sqlite.prisma`.

#### 3. Настройка переменных окружения

Создайте файл `.env` на основе `.env.sqlite.example`:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=3000
NODE_ENV=development
```

#### 4. Настройка Prisma

Сгенерируйте Prisma Client:

```bash
npm run prisma:generate
```

Создайте миграции и примените их:

```bash
npm run prisma:migrate
```

#### 5. Запуск приложения

```bash
npm run dev
```

База данных SQLite будет создана автоматически в файле `prisma/dev.db`.

---

### Вариант 2: С использованием Docker

**Требуется установленный Docker Desktop.**

#### 1. Запуск базы данных PostgreSQL

Для новых версий Docker:
```bash
docker compose up -d
```

Для старых версий Docker:
```bash
docker-compose up -d
```

#### 2. Установка зависимостей

```bash
npm install
```

#### 3. Настройка переменных окружения

Создайте файл `.env` на основе `.env.example`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/user_service?schema=public"
JWT_SECRET="your-secret-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=3000
NODE_ENV=development
```

#### 4. Настройка Prisma

```bash
npm run prisma:generate
npm run prisma:migrate
```

#### 5. Запуск приложения

```bash
npm run dev
```

---

### Вариант 3: Локальный PostgreSQL

**Если у вас уже установлен PostgreSQL локально.**

#### 1. Установка зависимостей

```bash
npm install
```

#### 2. Создание базы данных

Подключитесь к PostgreSQL и создайте базу данных:

```sql
CREATE DATABASE user_service;
```

#### 3. Настройка переменных окружения

Создайте файл `.env`:

```env
DATABASE_URL="postgresql://ваш_пользователь:ваш_пароль@localhost:5432/user_service?schema=public"
JWT_SECRET="your-secret-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=3000
NODE_ENV=development
```

#### 4. Настройка Prisma

```bash
npm run prisma:generate
npm run prisma:migrate
```

#### 5. Запуск приложения

```bash
npm run dev
```

---

### Установка Docker Desktop (опционально)

Если хотите использовать Docker, но он не установлен:

1. **Windows**: Скачайте и установите [Docker Desktop для Windows](https://www.docker.com/products/docker-desktop)
2. После установки перезапустите компьютер
3. Запустите Docker Desktop
4. Следуйте инструкциям из Варианта 2

## API Endpoints

### Аутентификация

#### Регистрация пользователя
```
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "Иван",
  "lastName": "Иванов",
  "middleName": "Иванович",
  "dateOfBirth": "1990-01-01",
  "email": "ivan@example.com",
  "password": "password123"
}
```

#### Авторизация
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "ivan@example.com",
  "password": "password123"
}
```

Ответ содержит токен JWT в заголовке или теле ответа.

### Пользователи

Все запросы к пользователям требуют аутентификации (Bearer Token в заголовке Authorization).

#### Получение пользователя по ID
```
GET /api/users/:id
Authorization: Bearer <token>
```

Доступ: пользователь может получить только свои данные, админ - любые.

#### Получение списка пользователей
```
GET /api/users
Authorization: Bearer <token>
```

Доступ: только для администраторов.

#### Блокировка/разблокировка пользователя
```
PATCH /api/users/:id/status
Authorization: Bearer <token>
```

Доступ: пользователь может изменить свой статус, админ - любого пользователя.

## Модель пользователя

- `id` - UUID
- `firstName` - Имя
- `lastName` - Фамилия
- `middleName` - Отчество (опционально)
- `dateOfBirth` - Дата рождения
- `email` - Email (уникальный)
- `password` - Пароль (хэшированный)
- `role` - Роль (ADMIN или USER)
- `status` - Статус (ACTIVE или INACTIVE)
- `createdAt` - Дата создания
- `updatedAt` - Дата обновления

## Безопасность

- Пароли хэшируются с использованием bcrypt (10 раундов)
- JWT токены для аутентификации
- Middleware для проверки прав доступа
- Валидация всех входных данных
- Пароли не возвращаются в ответах API

## Разработка

### Создание миграции

```bash
npm run prisma:migrate
```

### Просмотр базы данных

```bash
npm run prisma:studio
```

## Лицензия

ISC

