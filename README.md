# Esprit Monorepo

Монорепозиторий для продуктовой команды Esprit. Содержит:

- `apps/support-app` — операционное приложение для саппорта
- `apps/login-app` — кастомный стораж входа
- `packages/ui` — UI-библиотека с Tailwind, Storybook и VitePress
- `packages/core` — typed API client и слой аутентификации

## Технологическая карта

- Vue 3 + `<script setup>` + строгий TypeScript
- Vite для dev/build, Vitest + Testing Library для unit-тестов
- Pinia, Vue Router, Suspense, Teleport, Provide/Inject
- Tailwind дизайн-система, Storybook 8, VitePress документация
- pnpm workspaces + Turborepo pipeline, Husky, lint-staged, ESLint/Prettier/Stylelint, Commitlint

## Быстрый старт

```bash
pnpm install
pnpm dev             # support-app (порт 8081)
pnpm dev:login       # login-app (порт 8080)
pnpm dev:all         # Storybook + оба приложения (через turbo/pnpm)
```

Полезные команды:

- `pnpm lint`, `pnpm lint:fix` — Turborepo прогоняет ESLint/Stylelint/Prettier по всем пакетам
- `pnpm test` — Vitest во всех рабочих пространствах (UI/Core/Apps)
- `pnpm build` — каскадная сборка (core → ui → apps)
- `pnpm storybook` — Storybook UI-библиотеки (порт 6006)
- `pnpm docs` — VitePress документация дизайн-системы
- `pnpm ci` — lint + test + build (используется в GitHub Actions)

### Переменные окружения

- `VITE_SUPPORT_API_URL`, `VITE_SUPPORT_USE_MOCKS`
- `VITE_AUTH_API_URL`, `VITE_AUTH_USE_MOCKS`
- `VITE_LOGIN_APP_URL`, `VITE_SUPPORT_APP_URL` — URL для взаимных редиректов guard'ов
- `VITE_DEFAULT_LOCALE` — базовая локаль (`en`), переопределяется доменом (`.ru` → `ru`)
- `VITE_AUTH_PORTAL_URL`, `VITE_AUTH_PORTAL_URL_GAME`, `VITE_ONE_TIME_CODE_PARAM` — конфигурация one-time-code флоу

## Архитектура

- **Apps**:
  - `support-app` — модульная структура (`src/modules/tickets/*`), DI-провайдер `installApiClient`, стор `session` с защитой роутов через `installAuthGuard`, `vue-i18n` с автоопределением языка по домену (`.ru`/`.com`), роуты `/tickets`, `/tickets/:id`, `/tickets/create`, `/tickets/success`, стек модалок для резолва тикетов и общий UI из `@esprit/ui`.
  - `login-app` — one-time-code композиции (`useOneTimeCode`, `useAuthRedirect`) поверх `AuthService.exchangeCode`, стор `auth`, редирект к защищённым Flask-порталам (`site`/`game`), гостевой guard, `AuthLayout` и re-usable Input/Button/Modal из UI-пакета.
- **Packages**:
  - `@esprit/ui` — Vite library mode, Tailwind дизайн-токены, Storybook 8 и VitePress документация, Vitest покрытие компонентов и composables.
  - `@esprit/core` — `HttpClient` с интерсепторами + `AuthService`, `TokenManager`, mock fetcher’ы (`createAuthMockFetcher`, `createSupportMockFetcher`) и тесты.
- **Инфраструктура**: Turborepo (`turbo.json`) orchestrates dev/lint/test/build, pnpm workspaces, глобальные алиасы (`tsconfig.base.json`), Husky + lint-staged, Commitlint.
- **Документация**: README (архитектура), DEVELOPMENT (процесс), API (спеки REST), Storybook/VitePress (UI), а также stories/tests в каждом пакете.

## CI/CD

GitHub Actions (`.github/workflows/ci.yml`) выполняет install → lint → test → build при каждом push/PR.
