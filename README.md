# Trastbank CMS Backend (NestJS + MongoDB)

Отдельный API для дашборда контента.

## Запуск

```bash
cd dashboard-backend
npm install
npm run start:dev
```

Сервер: http://localhost:4000

## Endpoints

| Method | Path | Описание |
|--------|------|----------|
| GET | `/api/health` | Healthcheck |
| GET | `/api/content/draft` | Черновик |
| PUT | `/api/content/draft` | Сохранить draft (`header` всегда из static JSON) |
| GET | `/api/content/published` | Published-контент для лендинга |
| POST | `/api/content/publish` | draft → published |

Для publish нужен заголовок:

```
x-user-role: publisher
```

Опционально: `x-user-email`.

## Env

См. `.env.example`.
