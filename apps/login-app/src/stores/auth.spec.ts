import { describe, it, expect, beforeEach, afterAll, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useAuthStore } from './auth';

const { exchangeMock } = vi.hoisted(() => ({
  exchangeMock: vi.fn().mockResolvedValue({ accessToken: 'token', expiresIn: 3600 })
}));

vi.mock('@login/app/providers/api', () => ({
  authService: {
    exchangeCode: exchangeMock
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

  it('exchanges code and moves to success state', async () => {
    const store = useAuthStore();
    await store.exchangeCode('otp', 'site');
    expect(store.status).toBe('success');
    expect(exchangeMock).toHaveBeenCalledWith({ code: 'otp', channel: 'site' });
  });

  it('sets error when exchange fails', async () => {
    exchangeMock.mockRejectedValueOnce(new Error('invalid code'));
    const store = useAuthStore();
    await expect(store.exchangeCode('bad', 'site')).rejects.toThrow('invalid code');
    expect(store.status).toBe('error');
    expect(store.error).toBe('invalid code');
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
