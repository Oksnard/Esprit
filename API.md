# API Documentation

## Authentication

| Endpoint              | Method | Description                                                                                           |
| --------------------- | ------ | ----------------------------------------------------------------------------------------------------- |
| `/auth/login`         | POST   | Принимает `{ email, password }`, возвращает `{ accessToken, expiresIn }` (используется только моками) |
| `/auth/code-exchange` | POST   | Обменивает `one_time_code` + `channel` (`site`/`game`) на `{ accessToken, expiresIn }`                |
| `/auth/refresh`       | POST   | Обновляет access token, используется автоматически `HttpClient`                                       |
| `/auth/logout`        | POST   | Инвалидирует сессию                                                                                   |

> Продакшен-флоу: фронтенд редиректит пользователя на Flask-портал (`VITE_AUTH_PORTAL_URL` или `VITE_AUTH_PORTAL_URL_GAME`). После успешной авторизации портал возвращает на `login-app` с GET-параметром `one_time_code`. Компонент `useOneTimeCode` вызывает `AuthService.exchangeCode`, который бэкенд обменивает код на JWT.

> В dev режиме ответы эмулируются `createAuthMockFetcher`/`createSupportMockFetcher` из `@esprit/core/mocks`. В проде передайте реальный `fetcher` или отключите моки переменными окружения.

## Tickets

| Endpoint                    | Method | Description                                    |
| --------------------------- | ------ | ---------------------------------------------- |
| `/tickets`                  | GET    | Возвращает список тикетов                      |
| `/tickets`                  | POST   | Создаёт тикет `{ subject, priority, message }` |
| `/tickets/:id`              | GET    | Возвращает детали тикета                       |
| `/tickets/:id/conversation` | GET    | Возвращает сообщения диалога                   |
| `/tickets/:id/conversation` | POST   | Добавляет сообщение `{ body, author }`         |

### HttpClient usage

```ts
import { HttpClient } from '@esprit/core'
import { createSupportMockFetcher } from '@esprit/core/mocks'

const client = new HttpClient({
  baseUrl: 'https://api.esprit.io',
  fetcher: createSupportMockFetcher({ tickets }),
  getAccessToken: () => tokenManager.getToken(),
  refreshToken: () => authService.refresh(),
})
```

### Error handling

`HttpClient` бросает `ApiError` c `status` и `message`. В UI ошибки обрабатываются в composables/stores (`useTickets`, `useOneTimeCode`, `session` store) и отображаются через `Alert`/модалки. При `401` клиент автоматически вызывает `refreshToken`, а при провале выполняет `onUnauthorized` (очистка токена и редирект).
