# GET API Contract

Base URL (local): `http://localhost:4000`

Этот контракт описывает только `GET` эндпоинты и их ответы, чтобы фронтенд мог безопасно читать данные и рендерить лендинг.

## 1) GET `/api/content/published…` (для лендинга)

- Auth: не требуется; ответ кэшируется на сервере (`PUBLISHED_CACHE_TTL_MS`, по умолчанию 30 с) и поддерживает `ETag`.
- Формат всех ответов: `{ "content": {...}, "meta": { "updatedAt": "ISO", "updatedBy": "string" } }`.
- `L` ниже — локализованная строка `{ "ru": "string", "uz": "string", "en": "string" }` (пустой `uz`/`en` → сайт показывает `ru`).
- Статичные подписи (кнопки, заголовки колонок, ярлыки «Ставка», «Срок», хлебные крошки, меню и колонки подвала) живут в i18n лендинга и в API не приходят.

| Эндпоинт | Что отдаёт |
| --- | --- |
| `/api/content/published` | главная: все секции, кроме тяжёлых каталогов (`deposits`, `cards`, `credits`, `officesPage`), + `officeCount` |
| `/api/content/published/deposits` · `/deposits/:id` | каталог вкладов · страница вклада |
| `/api/content/published/cards` · `/cards/:id` | каталог карт · страница карты |
| `/api/content/published/credits` · `/credits/:id` | каталог кредитов · страница кредита |
| `/api/content/published/offices` | офисы и банкоматы |
| `/api/content/published/tariffs` | тарифы (физлица / юрлица) |
| `/api/content/published/transfers` | международные переводы |
| `/api/content/published/app-banner` | баннер мобильного приложения |

Неизвестный `:id` → `404`; `:id`, не похожий на slug → `400`.

### `/api/content/published` — `content`

```json
{
  "hero": {
    "title": "L", "subtitle": "L", "buttonText": "L", "buttonHref": "string?",
    "sideCards": [{ "id": "string", "title": "L", "subtitle": "L?", "badge": "L?" }],
    "ratingValue": "string? (например «B+/B»)",
    "ratingLabel": "L?"
  },
  "officeCount": 24,
  "products": { "title": "L", "items": [{ "id": "string", "label": "L", "icon": "url", "href": "string?" }] },
  "currency": {
    "title": "L",
    "updatedAt": "19.11.2026 · 09:00",
    "rates": [{ "id": "usd", "code": "USD", "name": "L", "flag": "url | ''", "buy": 11940, "sell": 12040, "cbu": 11980.36 }]
  },
  "offers": { "title": "L", "slides": [{ "id": "string", "tag": "L", "title": "L", "image": "url", "ctaText": "L", "href": "string?" }] },
  "news": { "title": "L", "items": [], "promo": {} },
  "calculator": {
    "disclaimer": "L",
    "deposit":  { "enabled": true, "baseRate": 18.8, "amountMin": 1000000, "amountMax": 5000000000, "amountDefault": 100000000,
                  "termMinMonths": 3, "termMaxMonths": 24, "termDefaultMonths": 3, "topUpBonus": 0.2, "partialPenalty": 0.3 },
    "credit":   { "enabled": true, "baseRate": 22, "...": "диапазоны", "salaryDiscount": 2, "pensionerDiscount": 1 },
    "auto":     { "...": "как credit" },
    "mortgage": { "...": "как credit" }
  },
  "footer": {
    "phones": [{ "id": "string", "number": "string", "note": "L" }],
    "social": [{ "id": "string", "label": "string", "href": "string", "icon": "string?" }],
    "copyright": "L",
    "license": "L",
    "requisites": {
      "callCenter": "1287, +998 78 140-00-88", "helpline": "string", "fax": "string", "email": "string",
      "address": "L", "workHours": "L", "mfo": "00491", "inn": "201055090", "oked": "64190", "swift": "TRSAUZ22"
    }
  },
  "tariffs": {}, "transfers": {}, "appBanner": {}, "vacancies": {}, "documents": {}
}
```

- `officeCount` — число записей `type: "office"` в списке офисов (факт «офисов» в hero).
- `footer.requisites.callCenter` — телефон в шапке сайта; `footer` целиком — подвал и страница `/kontakty`.
- Ставки калькулятора — в % годовых; скидки/бонусы вычитаются/прибавляются к `baseRate`. Режим с `enabled: false` не показывается.

### `/api/content/published/offices` — `content`

```json
{
  "locations": [{
    "id": "string", "type": "office | atm", "name": "L", "address": "L", "city": "L", "hours": "L",
    "lat": 41.3, "lng": 69.2, "phone": "string?", "helpline": "string?", "inn": "string?"
  }],
  "offices": ["…locations с type=office и координатами"],
  "atms": ["…locations с type=atm и координатами"]
}
```

`locations` — полный справочник (`/filialy`, `/kontakty`); без `lat`/`lng` офис есть в списке, но не на карте.

### `/api/content/published/deposits/:id` — `content`

Редактируемые поля (`hero*`, `highlightsTitle`, `highlights`, `benefitsTitle`, `benefits`, `steps*`, `calculator*`, `info*`, `documentsTitle`, `documents`, `faqTitle`, `faq`) — из `deposits.products[].details`, недостающие генерируются из карточки. Всегда вычисляются: `product` (с `href`), `breadcrumbs`, `suggested` (другие вклады), `offers` (с главной), `offices` / `atms` (из общего списка офисов).

### `/api/content/published/cards/:id` — `content`

Поля `heroTitle`, `heroSubtitle`, `heroBullets`, `heroPrimaryCta`, `heroPrimaryHref`, `heroImage`, `highlights`, `stepsTitle`, `steps`, `faqTitle`, `faq` (общие — `cards.detail`, свои — `products[].details`). Вычисляются: `product`, `breadcrumbs`, `suggested` (до 5 других карт), `offices` / `atms`.

### Response `404`

```json
{
  "statusCode": 404,
  "message": "Content kind \"published\" not found",
  "error": "Not Found"
}
```

### Миграция хранимого контента

При старте API (`onModuleInit`) и при каждом сохранении черновика документ приводится к текущей схеме (`src/modules/content/migrate-content.ts`): удаляются секции `header`, `trastpay` и неиспользуемые поля, валюты получают `buy/sell/cbu`, калькулятор — 4 режима, подвал — реквизиты, в список офисов один раз импортируется справочник старого сайта (`migrations: ["offices-directory-v1"]` у документа).

## 2) GET `/api/media/:id` (картинки для лендинга)

- Auth: не требуется
- Назначение: получить бинарник файла (изображение)

### Response `200`

- Body: binary image data
- Headers:
  - `Content-Type`: `image/jpeg | image/png | image/webp | image/gif | image/svg+xml | video/mp4 | video/webm`
  - `Cache-Control`: `public, max-age=31536000, immutable`
  - `Content-Disposition`: `inline; filename="..."`
  - `ETag` (повторный запрос с `If-None-Match` → `304`)
  - `Accept-Ranges: bytes` — поддерживаются `Range`-запросы (`206`, `416`); файл отдаётся потоком из GridFS
  - `Content-Type` определяется по содержимому файла при загрузке, а не по заголовку клиента

### Response `404`

```json
{
  "statusCode": 404,
  "message": "Media not found",
  "error": "Not Found"
}
```

## 3) GET `/api/health`

- Auth: не требуется
- Назначение: healthcheck

### Response `200`

```json
{
  "status": "ok",
  "service": "dashboard-backend",
  "db": "up"
}
```

Если MongoDB недоступна — `503` с `"status": "error", "db": "down"` (по нему CI и Docker HEALTHCHECK считают сервис нездоровым).

## 4) GET `/`

- Auth: не требуется
- Назначение: короткая информация по сервису и роутам

### Response `200`

```json
{
  "service": "dashboard-backend",
  "status": "ok",
  "endpoints": {
    "health": "GET /api/health",
    "login": "POST /api/auth/login",
    "published": "GET /api/content/published",
    "mediaFile": "GET /api/media/:id"
  }
}
```

(в ответе перечислены все публичные и CMS-эндпоинты; здесь показано сокращённо)

## 5) GET `/api/content/draft` (CMS, не лендинг)

- Auth: требуется JWT
- Назначение: получить черновик + статус относительно published

### Response `200`

```json
{
  "content": {},
  "meta": {
    "updatedAt": "2026-07-27T09:00:00.000Z",
    "updatedBy": "admin@example.com",
    "draftUpdatedAt": "2026-07-27T09:00:00.000Z",
    "draftUpdatedBy": "admin@example.com",
    "publishedUpdatedAt": "2026-07-26T09:00:00.000Z",
    "publishedUpdatedBy": "superadmin@trastbank.local",
    "hasUnpublishedChanges": true
  }
}
```

### Response `401`

```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

---

Для лендинга фронтенду обычно достаточно:

1. `GET /api/content/published`
2. Для каждого URL изображения из контента — `GET /api/media/:id` (или обычный URL, если уже абсолютный).
