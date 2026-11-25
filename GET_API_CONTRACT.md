# GET API Contract

Base URL (local): `http://localhost:4000`

Этот контракт описывает только `GET` эндпоинты и их ответы, чтобы фронтенд мог безопасно читать данные и рендерить лендинг.

## 1) GET `/api/content/published` (для лендинга)

- Auth: не требуется
- Назначение: получить опубликованный контент лендинга

### Response `200`

```json
{
  "content": {
    "header": {
      "logo": "string",
      "logoText": { "ru": "string", "uz": "string", "en": "string" },
      "navItems": [
        {
          "id": "string",
          "label": { "ru": "string", "uz": "string", "en": "string" },
          "href": "string (optional)"
        }
      ],
      "utilityLinks": [],
      "loginButtonText": { "ru": "string", "uz": "string", "en": "string" },
      "language": "string",
      "secondaryNav": [],
      "menuButtonText": { "ru": "string", "uz": "string", "en": "string" }
    },
    "hero": {
      "title": { "ru": "string", "uz": "string", "en": "string" },
      "highlightText": { "ru": "string", "uz": "string", "en": "string" },
      "backgroundColor": "string",
      "image": "string",
      "buttonText": { "ru": "string", "uz": "string", "en": "string" },
      "buttonHref": "string (optional)"
    },
    "productTabs": {
      "title": { "ru": "string", "uz": "string", "en": "string" },
      "tabs": []
    },
    "promoCarousel": {
      "title": { "ru": "string", "uz": "string", "en": "string" },
      "slides": []
    },
    "calculatorTabs": {
      "title": { "ru": "string", "uz": "string", "en": "string" },
      "tabs": []
    },
    "depositSteps": {
      "title": { "ru": "string", "uz": "string", "en": "string" },
      "steps": []
    },
    "depositCalculator": {
      "offerBannerText": { "ru": "string", "uz": "string", "en": "string" },
      "offerBannerButtonText": { "ru": "string", "uz": "string", "en": "string" },
      "title": { "ru": "string", "uz": "string", "en": "string" },
      "currencyLabel": { "ru": "string", "uz": "string", "en": "string" },
      "currencyOptions": [],
      "termLabel": { "ru": "string", "uz": "string", "en": "string" },
      "amountLabel": { "ru": "string", "uz": "string", "en": "string" },
      "replenishableLabel": { "ru": "string", "uz": "string", "en": "string" },
      "rateBoxColor": "string",
      "rateLabel": { "ru": "string", "uz": "string", "en": "string" },
      "yieldLabel": { "ru": "string", "uz": "string", "en": "string" },
      "endAmountLabel": { "ru": "string", "uz": "string", "en": "string" },
      "legalText": { "ru": "string", "uz": "string", "en": "string" },
      "resultLabel": { "ru": "string", "uz": "string", "en": "string" },
      "resultNote": { "ru": "string", "uz": "string", "en": "string" },
      "ctaText": { "ru": "string", "uz": "string", "en": "string" }
    },
    "services": {
      "title": { "ru": "string", "uz": "string", "en": "string" },
      "ratesTitle": { "ru": "string", "uz": "string", "en": "string" },
      "ratesDropdownLabel": { "ru": "string", "uz": "string", "en": "string" },
      "moreCurrenciesText": { "ru": "string", "uz": "string", "en": "string" },
      "ratesDisclaimer": { "ru": "string", "uz": "string", "en": "string" },
      "currencies": [],
      "cards": []
    },
    "instantCard": {
      "title": { "ru": "string", "uz": "string", "en": "string" },
      "subtitle": { "ru": "string", "uz": "string", "en": "string" },
      "image": "string",
      "features": []
    },
    "mobileApp": {
      "title": { "ru": "string", "uz": "string", "en": "string" },
      "promoText": { "ru": "string", "uz": "string", "en": "string" },
      "icon": "string",
      "backgroundColor": "string",
      "androidButtonText": { "ru": "string", "uz": "string", "en": "string" },
      "iosButtonText": { "ru": "string", "uz": "string", "en": "string" },
      "androidHref": "string (optional)",
      "iosHref": "string (optional)",
      "mockups": ["string"]
    }
  },
  "meta": {
    "updatedAt": "2026-07-27T09:00:00.000Z",
    "updatedBy": "superadmin@trastbank.local"
  }
}
```

### Response `404`

```json
{
  "statusCode": 404,
  "message": "Content kind \"published\" not found",
  "error": "Not Found"
}
```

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
