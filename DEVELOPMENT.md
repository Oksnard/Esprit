# Development Process

## Workflow

1. **Task intake** — заведите issue, определите acceptance criteria
2. **Branching** — `feat/*`, `fix/*`, `chore/*`; base branch `main`
3. **Commits** — conventional commits, валидируются commitlint
4. **Tests** — `pnpm test --filter <package>` перед PR
5. **Code review** — создаём PR, CI должен пройти, ревью минимум от 1 senior

## Tooling

- `pnpm lint` / `pnpm lint:fix` — Turborepo прогоняет линтеры (ESLint 9 flat config, Stylelint, Prettier) во всех пакетах
- `pnpm test` — Vitest по всем пакетам (UI/Core/Apps) + jsdom там, где нужно
- `pnpm build` — каскадная сборка (core → ui → apps) с кэшированием Turborepo
- Husky + lint-staged следят за форматированием, Commitlint — за conventional commits

## Apps

| App         | Port | Описание                                                                                                                                           |
| ----------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| support-app | 8081 | Мультиязычная панель саппорта (`vue-i18n`), модуль тикетов (лист, детальная страница, создание, success), guard `installAuthGuard`, стор `session` |
| login-app   | 8080 | One-time-code вход + восстановление, стор `auth`, композиции `useOneTimeCode`/`useAuthRedirect`, гостевой guard                                    |

Запуск:

```bash
pnpm dev         # support-app
pnpm dev:login   # login-app
pnpm dev:all     # Storybook + оба приложения
```

Структура: `src/modules/*` для бизнес-фич, `src/app/*` для провайдеров/guards/config, алиасы `@support/*` и `@login/*` доступны во всём проекте.

## UI библиотека

- Storybook: `pnpm storybook` (порт 6006), stories обновлены под новые компоненты (Button/Input/Modal/Alert)
- Документация: `pnpm docs` (VitePress) содержит гайды по компонентам/токенам
- Билд: `turbo run build --filter=@esprit/ui`, результат tree-shakeable

## Testing strategy

- UI kit — unit тесты на компоненты и hooks
- Apps — покрытие composables/stores (пример включён)
- В дальнейшем: e2e (Playwright) в отдельном воркспейсе

## API mocking

`@esprit/core` предоставляет `createSupportMockFetcher` и `createAuthMockFetcher`, которые можно пробрасывать в `HttpClient`. Для production-кейса задайте `VITE_*_API_URL` и `VITE_*_USE_MOCKS=false`, тогда `fetcher` переключится на реальный transport.
