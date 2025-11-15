# API Documentation

## Authentication

| Endpoint        | Method | Description                                                              |
| --------------- | ------ | ------------------------------------------------------------------------ |
| `/auth/login`   | POST   | Принимает `{ email, password }`, возвращает `{ accessToken, expiresIn }` |
| `/auth/refresh` | POST   | Обновляет access token, используется автоматически `HttpClient`          |
| `/auth/logout`  | POST   | Инвалидирует сессию                                                      |

> В dev режиме ответы эмулируются `createAuthMockFetcher`/`createSupportMockFetcher` из `@esprit/core/mocks`. В проде передайте реальный `fetcher` или отключите моки переменными окружения.

## Tickets

| Endpoint       | Method | Description               |
| -------------- | ------ | ------------------------- |
| `/tickets`     | GET    | Возвращает список тикетов |
| `/tickets/:id` | GET    | Детали тикета             |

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

`HttpClient` бросает `ApiError` c `status` и `message`. В UI ошибки обрабатываются в composables/stores (`useTickets`, `useLoginForm`, `session` store) и отображаются через `Alert`/модалки. При `401` клиент автоматически вызывает `refreshToken`, а при провале выполняет `onUnauthorized` (очистка токена и редирект).
