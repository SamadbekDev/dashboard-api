# Trastbank CMS Backend (NestJS + MongoDB)

Отдельный API для дашборда контента и публичного лендинга.

## Структура

```
src/
  common/          # guards, decorators, enums
  modules/
    auth/          # JWT login + seed users
    content/       # draft/published CMS (controller → service → repository)
    media/         # upload изображений в Mongo, отдача по URL
    health/        # healthcheck
  app.module.ts
  main.ts
```

## Запуск

```bash
npm install
cp .env.example .env
npm run start:dev
```

Сервер: http://localhost:4000

## Auth (JWT)

```http
POST /api/auth/login
{ "email": "content_maker@example.com", "password": "ContentMaker123!" }
→ { "accessToken": "...", "user": { "id", "email", "role" } }
```

Дальше: `Authorization: Bearer <accessToken>`.

Сиды при пустой коллекции `users`:

| Email | Password | Role |
|-------|----------|------|
| content_maker@example.com | ContentMaker123! | content_maker |
| publisher@example.com | Publisher123! | publisher |

## Endpoints

| Method | Path | Auth | Описание |
|--------|------|------|----------|
| GET | `/api/health` | — | Healthcheck |
| POST | `/api/auth/login` | — | JWT |
| GET | `/api/content/draft` | Bearer | Черновик |
| PUT | `/api/content/draft` | Bearer + content_maker/publisher | Сохранить draft (`header` из static JSON) |
| GET | `/api/content/published` | — | Published для лендинга |
| POST | `/api/content/publish` | Bearer + publisher | draft → published |
| POST | `/api/media/upload` | Bearer | multipart `file` → `{ url }` (файл в Mongo) |
| GET | `/api/media/:id` | — | Отдать файл по URL |

## Картинки

1. `POST /api/media/upload` (поле `file`) → `{ id, url, mimeType, size }`
2. В draft в полях `image` / `flag` / `icon` сохраняете **url**
3. Бинарник лежит в Mongo (`media`), не на диске

`PUBLIC_API_URL` должен совпадать с публичным адресом API (в проде — ваш домен).

## Env

См. `.env.example`: `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGINS`, `PUBLIC_API_URL`, seed-пользователи.

Тестовые CORS-домены (пока нет прод): `https://cms-test.example.com`, `https://landing-test.example.com`.
