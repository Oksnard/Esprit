import type { App, InjectionKey } from 'vue';
import { inject } from 'vue';
import { AuthService, HttpClient, TokenManager } from '@esprit/core';
import { createSupportMockFetcher } from '@esprit/core/mocks';
import { appConfig } from '../config';

const apiClientKey: InjectionKey<HttpClient> = Symbol('support-api-client');

export const tokenManager = new TokenManager();

const httpClient = new HttpClient({
  baseUrl: appConfig.apiBaseUrl,
  fetcher: appConfig.useMockApi ? createSupportMockFetcher() : undefined,
  getAccessToken: () => tokenManager.getToken(),
  refreshToken: () => authService.refresh(),
  onUnauthorized: () => tokenManager.clear()
});

export const authService = new AuthService(httpClient, tokenManager);

httpClient.useRequest((options) => ({
  ...options,
  headers: {
    'x-esprit-client': 'support-app',
    ...options.headers
  }
}));

httpClient.useResponse(async (response) => {
  if (response.status >= 500) {
    console.error('API failure', response.status);
  }
  return response;
});

export const installApiClient = (app: App) => {
  app.provide(apiClientKey, httpClient);
};

export const useApiClient = () => {
  const client = inject(apiClientKey);
  if (!client) {
    throw new Error('API client is not available in current context');
  }
  return client;
};
