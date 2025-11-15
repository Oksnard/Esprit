import { describe, it, expect, beforeEach, afterAll, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useAuthStore } from './auth';

const { loginMock } = vi.hoisted(() => ({
  loginMock: vi.fn().mockResolvedValue({ accessToken: 'token', expiresIn: 3600 })
}));

vi.mock('@login/app/providers/api', () => ({
  authService: {
    login: loginMock
  }
}));

describe('auth store', () => {
  const originalLocation = window.location;

  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: {
        ...originalLocation,
        search: ''
      }
    });
  });

  afterAll(() => {
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: originalLocation
    });
  });

  it('moves to success state after login', async () => {
    const store = useAuthStore();
    await store.login('agent@esprit.io', '123456');
    expect(store.status).toBe('success');
    expect(loginMock).toHaveBeenCalled();
  });

  it('sets error on invalid credentials', async () => {
    const store = useAuthStore();
    await expect(store.login('wrong', 'creds')).rejects.toThrow('Неверный email или пароль');
    expect(store.status).toBe('error');
    expect(store.error).toBe('Неверный email или пароль');
  });

  it('redirects after login using query param', () => {
    const store = useAuthStore();
    const setter = vi.fn();
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: {
        ...originalLocation,
        search: '?redirect=https://support',
        set href(value: string) {
          setter(value);
        },
        get href() {
          return originalLocation.href;
        }
      }
    });

    store.redirectAfterLogin();
    expect(setter).toHaveBeenCalledWith('https://support');
  });
});
