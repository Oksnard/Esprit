export const appConfig = {
  apiBaseUrl: import.meta.env.VITE_AUTH_API_URL ?? 'https://mock.auth',
  useMockApi: (import.meta.env.VITE_AUTH_USE_MOCKS ?? 'true') !== 'false',
  supportAppUrl: import.meta.env.VITE_SUPPORT_APP_URL ?? 'http://localhost:5173'
};
