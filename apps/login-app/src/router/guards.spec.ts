import { describe, it, expect, beforeEach, afterAll, vi } from 'vitest';
import { installGuestGuard } from './guards';
import { appConfig } from '@login/app/config';

const { getTokenMock, nextMock, locationSetter } = vi.hoisted(() => ({
  getTokenMock: vi.fn(),
  nextMock: vi.fn(),
  locationSetter: vi.fn()
}));
const routerStub = () => {
  let guard: ((to: any, from: any, next: (value?: boolean) => void) => void) | null = null;
  return {
    beforeEach: (cb: typeof guard) => {
      guard = cb;
    },
    trigger: (to: any) => guard?.(to, {}, nextMock)
  };
};

vi.mock('@login/app/providers/api', () => ({
  tokenManager: {
    getToken: getTokenMock
  }
}));

describe('installGuestGuard', () => {
  const originalLocation = window.location;

  beforeEach(() => {
    getTokenMock.mockReset();
    nextMock.mockReset();
    locationSetter.mockReset();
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

  it('allows navigation for guests', () => {
    getTokenMock.mockReturnValue(null);
    const router = routerStub();
    installGuestGuard(router as any);
    router.trigger({ meta: { requiresGuest: true }, query: {} });
    expect(nextMock).toHaveBeenCalledWith();
    expect(locationSetter).not.toHaveBeenCalled();
  });

  it('redirects authenticated users to support app', () => {
    getTokenMock.mockReturnValue('token');
    const router = routerStub();
    installGuestGuard(router as any);
    router.trigger({ meta: { requiresGuest: true }, query: {} });
    expect(locationSetter).toHaveBeenCalledWith(appConfig.supportAppUrl);
    expect(nextMock).toHaveBeenCalledWith(false);
  });

  it('prefers redirect query param', () => {
    getTokenMock.mockReturnValue('token');
    const router = routerStub();
    installGuestGuard(router as any);
    router.trigger({ meta: { requiresGuest: true }, query: { redirect: 'https://custom' } });
    expect(locationSetter).toHaveBeenCalledWith('https://custom');
  });
});
