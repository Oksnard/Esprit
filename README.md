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
pnpm dev             # support-app (порт 5173)
pnpm dev:login       # login-app (порт 5174)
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

## Архитектура

- **Apps**:
  - `support-app` — модульная структура (`src/modules/tickets/*`), DI-провайдер `installApiClient`, стор `session` с защитой роутов через `installAuthGuard`, UI из `@esprit/ui`.
  - `login-app` — композиции (`useLoginForm`, `useAuthRedirect`), стор `auth`, гостевой guard, единый `AuthLayout` и re-usable Input/Button/Modal из UI-пакета.
- **Packages**:
  - `@esprit/ui` — Vite library mode, Tailwind дизайн-токены, Storybook 8 и VitePress документация, Vitest покрытие компонентов и composables.
  - `@esprit/core` — `HttpClient` с интерсепторами + `AuthService`, `TokenManager`, mock fetcher’ы (`createAuthMockFetcher`, `createSupportMockFetcher`) и тесты.
- **Инфраструктура**: Turborepo (`turbo.json`) orchestrates dev/lint/test/build, pnpm workspaces, глобальные алиасы (`tsconfig.base.json`), Husky + lint-staged, Commitlint.
- **Документация**: README (архитектура), DEVELOPMENT (процесс), API (спеки REST), Storybook/VitePress (UI), а также stories/tests в каждом пакете.

## CI/CD

GitHub Actions (`.github/workflows/ci.yml`) выполняет install → lint → test → build при каждом push/PR.
