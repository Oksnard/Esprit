import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useOneTimeCode } from './useOneTimeCode';

const exchangeMock = vi.fn().mockResolvedValue(undefined);
const clearMock = vi.fn();
const goMock = vi.fn();

const originalLocation = window.location;

vi.mock('../stores/auth', () => ({
  useAuthStore: () => ({
    status: 'idle',
    error: undefined,
    exchangeCode: exchangeMock,
    clearError: clearMock
  })
}));

vi.mock('./useAuthRedirect', () => ({
  useAuthRedirect: () => ({
    go: goMock
  })
}));

const setLocation = (search: string) => {
  let currentHref = `http://localhost/login${search}`;
  Object.defineProperty(window, 'location', {
    configurable: true,
    value: {
      ...originalLocation,
      search,
      set href(value: string) {
        currentHref = value;
      },
      get href() {
        return currentHref;
      }
    }
  });
};

describe('useOneTimeCode', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setLocation('?one_time_code=otp&channel=game');
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: originalLocation
    });
  });

  it('exchanges code when param is present', async () => {
    const flow = useOneTimeCode();
    const result = await flow.exchangeIfPresent();
    expect(result).toBe(true);
    expect(exchangeMock).toHaveBeenCalledWith('otp', 'game');
    expect(goMock).toHaveBeenCalled();
  });

  it('navigates to portal on demand', () => {
    setLocation('?channel=site');
    const flow = useOneTimeCode();
    flow.startAuth();
    const href = window.location.href;
    expect(href).toContain('consumer=freescout-auth');
    expect(href).toContain('next=');
    expect(href).toContain('theme=all-form_launcher_v2_248');
    expect(href).toContain('locale=ru_RU');
  });
  
  it('includes mobile_code when present', () => {
    setLocation('?channel=site&mobile_code=mobile123');
    const flow = useOneTimeCode();
    flow.startAuth();
    expect(window.location.href).toContain('mobile_code=mobile123');
  });

  it('returns false when code is absent', async () => {
    setLocation('?channel=site');
    const flow = useOneTimeCode();
    const result = await flow.exchangeIfPresent();
    expect(result).toBe(false);
    expect(exchangeMock).not.toHaveBeenCalled();
  });
});

