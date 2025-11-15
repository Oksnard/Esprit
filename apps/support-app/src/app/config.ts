export const appConfig = {
  apiBaseUrl: import.meta.env.VITE_SUPPORT_API_URL ?? 'https://mock.api',
  useMockApi: (import.meta.env.VITE_SUPPORT_USE_MOCKS ?? 'true') !== 'false',
  loginAppUrl: import.meta.env.VITE_LOGIN_APP_URL ?? 'http://localhost:5174'
};
