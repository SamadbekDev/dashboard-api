# Trastbank CMS Backend (NestJS + MongoDB)

API для дашборда контента (CMS) и публичного лендинга.

## Структура

```
src/
  config/          # валидация env (fail-fast), типизированные геттеры
  common/          # guards, decorators, pipes, filters, throttling, validation
  modules/
    auth/          # JWT login, смена пароля, lockout, seed super admin
    users/         # управление админами (только super_admin)
    content/       # draft/published CMS + публичные страницы (с кэшем)
    media/         # загрузка/отдача файлов (GridFS), Range, ETag
    audit/         # журнал действий (только super_admin)
    health/        # healthcheck (+ проверка MongoDB)
  app.module.ts
  app.setup.ts     # общая настройка (helmet, CORS, body limits, pipes) — для main.ts и e2e
  main.ts
test/              # e2e-тесты (нужна MongoDB)
```

## Запуск

Нужны Node 20+ и MongoDB.

```bash
docker run -d --name trastbank-mongo -p 27017:27017 mongo:7   # если нет своей MongoDB
npm install
cp .env.example .env     # затем поправьте значения для локальной работы (см. комментарии в файле)
npm run start:dev
```

Сервер: http://localhost:4000 · проверка: `curl http://localhost:4000/api/health`

> В `production` приложение **не стартует** с пустым/слабым `JWT_SECRET`, без `MONGODB_URI` /
> `PUBLIC_API_URL` или с некорректным значением env — причина печатается в логе.

### Первый вход

Если в базе нет ни одного `super_admin`, при старте создаётся `SEED_SUPER_ADMIN_EMAIL`
(по умолчанию `superadmin@trastbank.local`) с паролем `SEED_SUPER_ADMIN_PASSWORD`.
В `development` без пароля используется `ChangeMe123!`; в `production` пароль обязателен.
Seed-пароль **нужно сменить при первом входе** (см. ниже).

## Роли

| Роль | Что может |
|------|-----------|
| `super_admin` | всё: пользователи, журнал, publish / reject |
| `admin` | читать и сохранять черновик, загружать медиа |

Роль и флаги читаются из базы при **каждом** запросе: удалённый пользователь теряет доступ сразу,
а не по истечении токена.

## Аутентификация

```http
POST /api/auth/login
{ "email": "...", "password": "..." }
→ { "accessToken": "...", "user": { "id", "email", "role", "mustChangePassword" } }
```

Дальше: `Authorization: Bearer <accessToken>`.

- **Временный пароль.** Если `mustChangePassword: true`, сервер отвечает `403` с кодом
  `PASSWORD_CHANGE_REQUIRED` на **все** эндпоинты, кроме `POST /api/auth/change-password`.
- **Смена пароля** `POST /api/auth/change-password` `{ "newPassword", "currentPassword?" }`:
  `currentPassword` обязателен для обычной смены и не нужен при первой смене временного пароля.
  Новый пароль: 8–72 байта, буква + цифра, не совпадает с текущим.
- **Блокировка.** После `MAX_FAILED_LOGIN_ATTEMPTS` неверных паролей подряд аккаунт блокируется на
  `LOGIN_LOCKOUT_MINUTES` (счётчик атомарный — параллельный перебор его не обходит).
- **Rate limit** входа: 20/мин на IP и 5/мин на email (см. `.env.example`).

## Endpoints

| Method | Path | Auth | Описание |
|--------|------|------|----------|
| GET | `/api/health` | — | liveness + доступность MongoDB (`503`, если БД недоступна) |
| POST | `/api/auth/login` | — | JWT |
| POST | `/api/auth/change-password` | Bearer | смена пароля |
| GET | `/api/users` | super_admin | список пользователей |
| POST | `/api/users` | super_admin | создать админа (с временным паролем) |
| DELETE | `/api/users/:id` | super_admin | удалить пользователя |
| GET | `/api/audit` | super_admin | журнал действий (`page`, `limit`, `action`, `actor`, `from`, `to`) |
| GET | `/api/content/draft` | Bearer | черновик + статус |
| PUT | `/api/content/draft` | admin / super_admin | сохранить черновик |
| POST | `/api/content/publish` | super_admin | draft → published |
| POST | `/api/content/reject` | super_admin | сбросить draft к published |
| GET | `/api/content/published` | — | опубликованный контент для лендинга |
| GET | `/api/content/published/{deposits,cards,credits,offices,tariffs,transfers,app-banner}` | — | страницы |
| GET | `/api/content/published/{deposits,cards,credits}/:id` | — | детальные страницы |
| POST | `/api/media/upload` | Bearer | multipart `file` → `{ id, url, mimeType, size }` |
| GET | `/api/media/:id` | — | файл (поток, `Range`, `ETag`, кэш 1 год) |

Подробный контракт чтения: [GET_API_CONTRACT.md](GET_API_CONTRACT.md).

## Контент

- Публичные `published/*` отдаются из in-memory кэша; `publish` сбрасывает его сразу
  (`PUBLISHED_CACHE_TTL_MS` важен только при нескольких инстансах).
- `PUT /api/content/draft` до 15 МБ (`BODY_LIMIT`); остальные маршруты принимают тело до 256 КБ.
- Сохранение отклоняет ссылки `javascript:` / `vbscript:` / `data:text/html`, ключи `$…`
  и `__proto__` — опубликованный JSON рендерится на публичном сайте.

## Картинки и видео

1. `POST /api/media/upload` (поле `file`, до 20 МБ) → `{ id, url, mimeType, size }`
2. В draft в полях `image` / `flag` / `icon` / `video` сохраняете **url**
3. Бинарник лежит в MongoDB (GridFS), не на диске

Тип файла определяется **по содержимому** (jpeg, png, webp, gif, svg, mp4, webm), а не по заголовку
клиента. SVG со скриптами/обработчиками событий отклоняется. `PUBLIC_API_URL` должен совпадать с
публичным адресом API.

## Reverse proxy / IP клиента

За nginx задайте `TRUST_PROXY=1` — иначе rate limit и журнал аудита видят IP прокси, а
`X-Forwarded-For` можно подделать. Если CMS ходит в API через серверный BFF, BFF должен
пробрасывать `X-Forwarded-For` реального клиента.

## Тесты и проверки

```bash
npm test             # unit-тесты (без БД)
npm run test:e2e     # e2e: нужна MongoDB (E2E_MONGODB_URL, по умолчанию localhost:27017)
npm run lint:check   # ESLint без автоправок
npm run typecheck
npm run build
```

e2e создаёт отдельную временную базу на каждый файл и удаляет её, рабочая база не затрагивается.
Скрипт запускает Jest с `--experimental-vm-modules`: драйвер MongoDB 7.9 загружает `os` через
динамический `import()`, который в CommonJS-песочнице Jest без этого флага не работает.

## Деплой

`dev` → GitLab CI собирает образ, пушит в Harbor и выкатывает на тест-сервер с проверкой
`/api/health` и автоматическим откатом (см. `.gitlab-ci.yml`). Перед выкаткой убедитесь, что в
серверном `.env` заданы валидный `JWT_SECRET` (≥ 32 символов), `MONGODB_URI`, `PUBLIC_API_URL`
и `TRUST_PROXY`.
