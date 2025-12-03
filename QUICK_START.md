# Быстрый старт (SQLite)

Это самый простой способ запустить проект без установки Docker или PostgreSQL.

## Шаги

1. **Установите зависимости:**
   ```bash
   npm install
   ```

2. **Переключите Prisma на SQLite:**
   
   Замените содержимое файла `prisma/schema.prisma` на содержимое `prisma/schema.sqlite.prisma`.
   
   Или выполните команду (Windows PowerShell):
   ```powershell
   Copy-Item prisma\schema.sqlite.prisma prisma\schema.prisma -Force
   ```
   
   Или вручную скопируйте файл.

3. **Создайте файл `.env`:**
   
   Скопируйте `.env.sqlite.example` в `.env`:
   ```powershell
   Copy-Item .env.sqlite.example .env
   ```
   
   Или создайте `.env` со следующим содержимым:
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="your-secret-key-change-in-production"
   JWT_EXPIRES_IN="7d"
   PORT=3000
   NODE_ENV=development
   ```

4. **Настройте Prisma:**
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

5. **Запустите приложение:**
   ```bash
   npm run dev
   ```

Готово! Сервер запустится на `http://localhost:3000`

База данных будет создана автоматически в файле `prisma/dev.db`.

## Что дальше?

- Откройте `http://localhost:3000/health` для проверки работоспособности
- Используйте примеры из `API_EXAMPLES.md` для тестирования API
- Запустите `npm run prisma:studio` для просмотра базы данных в браузере

## Возврат к PostgreSQL

Если хотите вернуться к PostgreSQL:

1. Восстановите оригинальную схему:
   ```powershell
   git checkout prisma/schema.prisma
   ```
   Или скопируйте из резервной копии

2. Обновите `DATABASE_URL` в `.env` на строку подключения PostgreSQL

3. Выполните:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

