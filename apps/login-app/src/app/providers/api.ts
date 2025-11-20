import { AuthService, HttpClient, TokenManager } from '@esprit/core';
import { createAuthMockFetcher } from '@esprit/core/mocks';
import { appConfig } from '../config';

export const tokenManager = new TokenManager();

const httpClient = new HttpClient({
  baseUrl: appConfig.authBaseUrl,
  fetcher: appConfig.useMockApi ? createAuthMockFetcher() : undefined,
  getAccessToken: () => tokenManager.getToken(),
  refreshToken: () => authService.refresh(),
  onUnauthorized: () => tokenManager.clear()
});

httpClient.useRequest((options) => ({
  ...options,
  headers: {
    'x-esprit-client': 'login-app',
    ...options.headers
  }
}));

export const authService = new AuthService(httpClient, tokenManager);
