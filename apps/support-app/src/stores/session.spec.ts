import { setActivePinia, createPinia } from 'pinia';
import { describe, it, expect, beforeEach, afterAll, vi } from 'vitest';
import { appConfig } from '../app/config';

const logoutMock = vi.fn().mockResolvedValue(undefined);

vi.mock('@support/app/providers/api', () => ({
  authService: {
    logout: logoutMock
  }
}));

const originalLocation = window.location;
const locationSetter = vi.fn();

describe('session store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    logoutMock.mockClear();
    locationSetter.mockClear();
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: {
        ...originalLocation,
        set href(value: string) {
          locationSetter(value);
        },
        get href() {
          return originalLocation.href;
        }
      }
    });
  });

  afterAll(() => {
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: originalLocation
    });
  });

  it('bootstraps user when token is present', async () => {
    const { useSessionStore } = await import('./session');
    const store = useSessionStore();
    store.bootstrap({ email: 'test', role: 'agent' });
    expect(store.user?.email).toBe('test');
    expect(store.status).toBe('authenticated');
  });

  it('clears state and redirects on logout', async () => {
    const { useSessionStore } = await import('./session');
    const store = useSessionStore();
    store.bootstrap();
    await store.logout();
    expect(store.user).toBeNull();
    expect(store.status).toBe('idle');
    expect(locationSetter).toHaveBeenCalledWith(appConfig.loginAppUrl);
  });
});
