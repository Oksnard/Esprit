import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { installAuthGuard } from './authGuard';
import { appConfig } from '../config';

const { getTokenMock, bootstrapMock } = vi.hoisted(() => ({
  getTokenMock: vi.fn(),
  bootstrapMock: vi.fn()
}));

vi.mock('../providers/api', () => ({
  tokenManager: {
    getToken: getTokenMock
  }
}));

vi.mock('@/stores/session', () => ({
  useSessionStore: () => ({
    bootstrap: bootstrapMock
  })
}));

const createRouterStub = () => {
  let guard: ((...args: any[]) => any) | undefined;
  return {
    beforeEach: (hook: typeof guard) => {
      guard = hook;
    },
    trigger: () => guard?.({}, {}, nextMock)
  };
};

const nextMock = vi.fn();
const locationSetter = vi.fn();

const originalLocation = window.location;

describe('installAuthGuard', () => {
  beforeEach(() => {
    getTokenMock.mockReset();
    bootstrapMock.mockReset();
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

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: originalLocation
    });
  });

  it('redirects to login app when there is no token', () => {
    getTokenMock.mockReturnValue(null);
    const router = createRouterStub();
    installAuthGuard(router as any);
    router.trigger();
    const expected = new URL(appConfig.loginAppUrl);
    expected.searchParams.set('redirect', originalLocation.href);
    expected.searchParams.set('channel', 'site');
    expect(locationSetter).toHaveBeenCalledWith(expected.toString());
    expect(nextMock).not.toHaveBeenCalled();
    expect(bootstrapMock).not.toHaveBeenCalled();
  });

  it('bootstraps session and proceeds when token exists', () => {
    getTokenMock.mockReturnValue('token');
    const router = createRouterStub();
    installAuthGuard(router as any);
    router.trigger();
    expect(bootstrapMock).toHaveBeenCalled();
    expect(nextMock).toHaveBeenCalled();
    expect(locationSetter).not.toHaveBeenCalled();
  });
});
