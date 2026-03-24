# Неманская искра MVP

Простой full-stack MVP для дипломного проекта:
«Веб-приложение для подбора и оценки эффективности профессионального косметологического и медицинского оборудования ООО "Неманская искра"».

## Структура проекта

```text
nemanskaya-iskra/
  backend/
    cmd/server/main.go
    internal/
      config/
      handlers/
      middleware/
      models/
      repositories/
      services/
      utils/
    migrations/
      001_init.sql
      002_seed.sql
    Dockerfile
    go.mod
  frontend/
    src/
      api/
      components/
      pages/
        admin/
      styles/
    Dockerfile
    index.html
    package.json
    vite.config.js
  docker-compose.yml
  .env.example
  README.md
```

## Что реализовано

- Публичная часть:
  - главная страница
  - каталог оборудования
  - страница продукта
  - подбор оборудования по 3 вопросам
  - калькулятор окупаемости
  - форма отправки заявки
- Административная часть:
  - вход администратора по JWT
  - просмотр списка продуктов
  - создание, редактирование и удаление продукта
  - просмотр списка заявок
  - изменение статуса заявки

## Стек

- Frontend: React + Vite
- Backend: Go + chi
- Database: PostgreSQL
- API: REST
- Локальный запуск: Docker Compose

## Быстрый запуск через Docker Compose

```bash
docker compose up --build
```

После запуска:

- frontend: `http://localhost:5173`
- backend: `http://localhost:8080`
- healthcheck: `http://localhost:8080/health`

## Локальный запуск без Docker

### 1. PostgreSQL

Создайте базу `neman_db`.

Пример переменных окружения:

```env
APP_PORT=8080
DATABASE_URL=postgres://postgres:postgres@localhost:5432/neman_db?sslmode=disable
JWT_SECRET=change_me_secret
CORS_ALLOWED_ORIGIN=http://localhost:5173
VITE_API_URL=http://localhost:8080/api
```

### 2. Backend

```bash
cd backend
go mod tidy
go run ./cmd/server
```

Backend при старте автоматически применяет SQL-файлы из `backend/migrations`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

## Seed-данные

В проект добавлены:

- 8 тестовых продуктов
- 8 правил подбора
- 1 admin user
- 3 тестовые заявки

Данные администратора:

- login: `admin`
- password: `admin123`

## REST API

### Публичные маршруты

- `GET /api/products`
- `GET /api/products/{id}`
- `POST /api/quiz/recommend`
- `POST /api/payback/calculate`
- `POST /api/requests`

### Административные маршруты

- `POST /api/admin/login`
- `GET /api/admin/products`
- `POST /api/admin/products`
- `PUT /api/admin/products/{id}`
- `DELETE /api/admin/products/{id}`
- `GET /api/admin/requests`
- `PATCH /api/admin/requests/{id}/status`

## Примеры API-запросов

### Получить список продуктов

```bash
curl http://localhost:8080/api/products
```

### Получить продукт по id

```bash
curl http://localhost:8080/api/products/1
```

### Получить рекомендацию

```bash
curl -X POST http://localhost:8080/api/quiz/recommend \
  -H "Content-Type: application/json" \
  -d "{\"business_type\":\"beauty_salon\",\"goal\":\"body_shaping\",\"budget_level\":\"medium\"}"
```

### Рассчитать окупаемость

```bash
curl -X POST http://localhost:8080/api/payback/calculate \
  -H "Content-Type: application/json" \
  -d "{\"product_id\":1,\"average_check\":120,\"clients_per_day\":5,\"work_days_per_month\":22}"
```

### Отправить заявку

```bash
curl -X POST http://localhost:8080/api/requests \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Иван\",\"company_name\":\"Beauty Lab\",\"phone\":\"+375291234567\",\"email\":\"ivan@example.com\",\"comment\":\"Нужна консультация\",\"product_id\":1}"
```

### Войти как администратор

```bash
curl -X POST http://localhost:8080/api/admin/login \
  -H "Content-Type: application/json" \
  -d "{\"login\":\"admin\",\"password\":\"admin123\"}"
```

### Создать продукт в админке

```bash
curl -X POST http://localhost:8080/api/admin/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"name\":\"New Device\",\"category\":\"Аппарат\",\"short_description\":\"Кратко\",\"full_description\":\"Подробно\",\"technology\":\"RF\",\"application_area\":\"Лицо\",\"price_segment\":\"medium\",\"price\":12000,\"image_url\":\"https://example.com/image.jpg\",\"is_active\":true}"
```

### Изменить статус заявки

```bash
curl -X PATCH http://localhost:8080/api/admin/requests/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"status\":\"processed\"}"
```

## Примечания

- Архитектура специально упрощена под дипломный MVP.
- Нет лишних сущностей, корзины, оплаты, CRM-модулей и личного кабинета.
- Подбор реализован на основе таблицы `rules` с fallback-поиском по наиболее близкому правилу.
- Калькулятор использует формулу:
  - `monthly_revenue = average_check * clients_per_day * work_days_per_month`
  - `payback_months = product.price / monthly_revenue`
