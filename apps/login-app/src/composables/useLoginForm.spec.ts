import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ref } from 'vue';

const loginMock = vi.fn();
const clearErrorMock = vi.fn();
const statusRef = ref<'idle' | 'pending' | 'success' | 'error'>('idle');
const errorRef = ref<string | undefined>();
const redirectMock = vi.fn();
const originalLocation = window.location;

vi.mock('../stores/auth', () => ({
  useAuthStore: () => ({
    login: loginMock,
    clearError: clearErrorMock,
    get status() {
      return statusRef.value;
    },
    get error() {
      return errorRef.value;
    }
  })
}));

vi.mock('./useAuthRedirect', () => ({
  useAuthRedirect: () => ({
    go: redirectMock
  })
}));

describe('useLoginForm', () => {
  beforeEach(() => {
    loginMock.mockReset();
    clearErrorMock.mockReset();
    redirectMock.mockReset();
    statusRef.value = 'idle';
    errorRef.value = undefined;
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: {
        ...originalLocation,
        search: ''
      }
    });
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: originalLocation
    });
  });

  it('submits credentials and redirects', async () => {
    loginMock.mockResolvedValue(undefined);
    const { useLoginForm } = await import('./useLoginForm');
    const form = useLoginForm();
    await form.submit();
    expect(loginMock).toHaveBeenCalledWith('agent@esprit.io', '123456');
    expect(redirectMock).toHaveBeenCalled();
  });

  it('exposes reactive status and error', async () => {
    const { useLoginForm } = await import('./useLoginForm');
    const form = useLoginForm();
    statusRef.value = 'pending';
    errorRef.value = 'Ошибка';
    expect(form.status.value).toBe('pending');
    expect(form.error.value).toBe('Ошибка');
  });
});
