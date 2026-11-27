# Trastbank CMS Backend (NestJS + MongoDB)

Отдельный API для дашборда контента и публичного лендинга.

## Структура

```
src/
  common/          # guards, decorators, enums, config helpers
  modules/
    auth/          # JWT login, смена пароля, сид super_admin
    users/         # управление админами (только super_admin)
    content/       # draft/published CMS (controller → service → repository)
    media/         # upload изображений/видео в Mongo GridFS, отдача по URL
    audit/         # журнал действий (только super_admin)
    health/        # healthcheck + список эндпоинтов на GET /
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

**Swagger UI:** http://localhost:4000/api/docs (OpenAPI JSON: `/api/docs-json`).
Для защищённых эндпоинтов: `POST /api/auth/login` → кнопка **Authorize** → вставить `accessToken`.
Отключить: `SWAGGER_ENABLED=false`.

## Роли

| Роль | Может |
|------|-------|
| `admin` | читать и сохранять черновик, загружать медиа |
| `super_admin` | всё, что admin + публиковать / сбрасывать черновик, управлять пользователями, читать аудит |

## Auth (JWT)

```http
POST /api/auth/login
{ "email": "superadmin@trastbank.local", "password": "..." }
→ { "accessToken": "...", "user": { "id", "email", "role", "mustChangePassword" } }
```

Дальше: `Authorization: Bearer <accessToken>`.

### Сид

При первом запуске создаётся один `super_admin` из `SEED_SUPER_ADMIN_EMAIL` /
`SEED_SUPER_ADMIN_PASSWORD`. Если пароль не задан, используется встроенный
`SuperAdmin123!`, и у пользователя выставляется `mustChangePassword: true`.

Админов создаёт super_admin через `POST /api/users`; им всегда выставляется
`mustChangePassword: true`.

### Временный пароль

Пока у пользователя `mustChangePassword: true`, все защищённые эндпоинты,
кроме `POST /api/auth/change-password`, отвечают:

```json
403 { "statusCode": 403, "code": "PASSWORD_CHANGE_REQUIRED", "message": "..." }
```

### Смена пароля

```http
POST /api/auth/change-password
{ "newPassword": "..." }   // мин. 8 символов, буква + цифра
→ { "id", "email", "role", "mustChangePassword": false, "accessToken": "..." }
```

После смены пароля **все ранее выданные токены перестают работать** (в том
числе тот, с которым был сделан запрос). Клиент должен сохранить новый
`accessToken` из ответа.

### Защита входа

- 5 неверных паролей подряд → блокировка на 15 мин (`MAX_FAILED_LOGIN_ATTEMPTS`, `LOGIN_LOCKOUT_MINUTES`)
- rate limit: глобально 60 запросов / 60 с на IP, логин — 5 / 60 с

## Endpoints

| Method | Path | Auth | Описание |
|--------|------|------|----------|
| GET | `/` | — | Список эндпоинтов |
| GET | `/api/health` | — | Healthcheck |
| POST | `/api/auth/login` | — | JWT |
| POST | `/api/auth/change-password` | Bearer | Смена пароля, возвращает новый токен |
| GET | `/api/users` | super_admin | Список пользователей |
| POST | `/api/users` | super_admin | Создать admin |
| DELETE | `/api/users/:id` | super_admin | Удалить пользователя (не себя и не последнего super_admin) |
| GET | `/api/audit` | super_admin | Журнал действий (фильтры см. `ListAuditQueryDto`) |
| GET | `/api/content/draft` | Bearer | Черновик + статус публикации |
| PUT | `/api/content/draft` | admin / super_admin | Сохранить черновик |
| POST | `/api/content/publish` | super_admin | draft → published |
| POST | `/api/content/reject` | super_admin | Сбросить draft к published |
| GET | `/api/content/published` | — | Главная страница лендинга |
| GET | `/api/content/published/deposits` | — | Вклады |
| GET | `/api/content/published/deposits/:id` | — | Вклад |
| GET | `/api/content/published/cards` | — | Карты |
| GET | `/api/content/published/cards/:id` | — | Карта |
| GET | `/api/content/published/credits` | — | Кредиты |
| GET | `/api/content/published/credits/:id` | — | Кредит |
| GET | `/api/content/published/tariffs` | — | Тарифы |
| GET | `/api/content/published/transfers` | — | Переводы |
| GET | `/api/content/published/offices` | — | Офисы |
| GET | `/api/content/published/app-banner` | — | Баннер приложения |
| POST | `/api/calculator/deposit` | — | Калькулятор вклада |
| POST | `/api/media/upload` | Bearer | multipart `file` → `{ id, url, mimeType, size }` |
| GET | `/api/media/:id` | — | Отдать файл (поддерживает Range) |
| GET | `/api/media/file/:filename` | — | Старый формат URL |

Подробные схемы ответов GET — в [GET_API_CONTRACT.md](GET_API_CONTRACT.md).

## Калькуляторы

Публичные, без токена, лимит 300 запросов/мин на IP (на фронте делайте debounce
слайдеров ~300 мс). Ставки, лимиты и диапазоны фронт берёт из CMS
(`/api/content/published/...`) и передаёт в запрос. Полные схемы — в Swagger.

### Вклад — `POST /api/calculator/deposit`

```json
{ "amount": 1000000, "termMonths": 13, "rate": 20, "capitalization": true, "currency": "UZS", "openDate": "2022-01-27" }
```

- Проценты начисляются со дня после открытия; дата выплаты — то же число
  следующих месяцев (открыт 27.01 → 28.02, 28.03…; открыт в последний день
  месяца → 1-е число).
- Проценты за месяц = остаток × ставка / 100 / 365 × дни месяца.
- Без капитализации доход = сумма × ставка / 100 / 365 × все дни.
- С капитализацией проценты каждый месяц прибавляются к остатку.
- Расчёт ведётся без промежуточных округлений, в ответе всё округлено до тийина.
  Совпадает с примером банка: 216 986,30 / 240 102,42 (с капитализацией), 396 дней.
- `openDate` необязателен (по умолчанию сегодня, Asia/Tashkent).

### Кредит

Калькулятора кредита пока нет: ждём от банка документ с формулой и примером
расчёта (как для вклада).

## Медиа

1. `POST /api/media/upload` (поле `file`, до 20 МБ; jpeg, png, webp, gif, svg, mp4, webm)
2. В draft в полях `image` / `flag` / `icon` сохраняете **url** из ответа
3. Бинарник лежит в Mongo GridFS (bucket `media`), не на диске

Файлы отдаются потоком из GridFS: на Range-запрос (видео) читаются только
запрошенные байты. Все файлы отдаются с `Content-Security-Policy: sandbox` и
`X-Content-Type-Options: nosniff`, поэтому скрипты внутри SVG не выполняются.

`PUBLIC_API_URL` должен совпадать с публичным адресом API (в проде — ваш домен).

## Env

См. `.env.example`. Главное:

| Переменная | Описание |
|------------|----------|
| `MONGODB_URI` | Строка подключения к MongoDB |
| `JWT_SECRET` | **Обязателен при `NODE_ENV=production`** — без него сервер не стартует |
| `JWT_EXPIRES_IN` | Срок жизни токена, по умолчанию `7d` |
| `CORS_ORIGINS` | Разрешённые origin через запятую |
| `PUBLIC_API_URL` | Публичный адрес API (для URL медиа) |
| `TRUST_PROXY` | Каким прокси доверять `X-Forwarded-For`. По умолчанию `loopback,linklocal,uniquelocal` (приватные сети: Docker, nginx в LAN) |
| `BODY_LIMIT` | Лимит тела запроса, по умолчанию `25mb` |
| `SEED_SUPER_ADMIN_EMAIL` / `SEED_SUPER_ADMIN_PASSWORD` | Первый super_admin |
| `THROTTLE_TTL_MS` / `THROTTLE_LIMIT` | Глобальный rate limit |

## Тесты

```bash
npm test          # unit
npm run test:e2e  # e2e (нужен MongoDB из MONGODB_URI)
```

## Деплой

GitLab CI (`.gitlab-ci.yml`): push в `dev` → сборка образа → Harbor → SSH на
сервер → `docker compose up` → проверка `/api/health` → автооткат при ошибке.
