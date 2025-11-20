export const appConfig = {
  // API base URLs
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://misc.game.loc:8080',
  authBaseUrl: import.meta.env.VITE_AUTH_BASE_URL ?? 'https://auth-stage.espritgames.ru',
  useMockApi: (import.meta.env.VITE_USE_MOCKS ?? 'true') !== 'false',
  supportAppUrl: import.meta.env.VITE_SUPPORT_APP_URL ?? 'http://localhost:8081',
  
  // Auth portal URLs (Flask login pages)
  authUrl: import.meta.env.VITE_AUTH_URL ?? '/login',
  
  // Auth API endpoints
  jwtUrl: import.meta.env.VITE_JWT_URL ?? '/exchange/onetime_code',
  refreshUrl: import.meta.env.VITE_REFRESH_URL ?? '/refresh',
  
  // Auth portal parameters
  authTheme: import.meta.env.VITE_AUTH_THEME ?? 'all-form_launcher_v2_248',
  authLocale: import.meta.env.VITE_AUTH_LOCALE ?? 'ru_RU',
  authLocaleEn: import.meta.env.VITE_AUTH_LOCALE_EN ?? 'en_EN',
  authConsumer: import.meta.env.VITE_AUTH_CONSUMER ?? 'freescout-auth',
  
  // Query parameters
  oneTimeCodeParam: import.meta.env.VITE_ONE_TIME_CODE_PARAM ?? 'one_time_code',
  mobileCodeParam: import.meta.env.VITE_MOBILE_CODE_PARAM ?? 'mobile_code'
};
