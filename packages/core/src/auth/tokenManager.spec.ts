import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { TokenManager } from './tokenManager';

const installDom = (initialCookie = '') => {
  let cookieStore = initialCookie;

  const doc = {} as Document;
  Object.defineProperty(doc, 'cookie', {
    get: () => cookieStore,
    set: (value: string) => {
      cookieStore = value;
    }
  });

  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: doc
  });

  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { location: { protocol: 'https:' } } as Window & typeof globalThis
  });

  return {
    get cookie() {
      return cookieStore;
    },
    set cookie(value: string) {
      cookieStore = value;
    },
    cleanup: () => {
      Reflect.deleteProperty(globalThis, 'document');
      Reflect.deleteProperty(globalThis, 'window');
    }
  };
};

describe('TokenManager', () => {
  let clock = vi.fn(() => 0);

  beforeEach(() => {
    clock = vi.fn(() => 0);
  });

  afterEach(() => {
    Reflect.deleteProperty(globalThis, 'document');
    Reflect.deleteProperty(globalThis, 'window');
  });

  it('returns cached token before expiry', () => {
    const manager = new TokenManager(clock);
    manager.setToken({ accessToken: 'abc', expiresIn: 60 });
    expect(manager.getToken()).toBe('abc');
    clock.mockReturnValue(30_000);
    expect(manager.getToken()).toBe('abc');
  });

  it('reads token from cookies when cache expired', () => {
    const dom = installDom('esprit_access=from-cookie');
    const manager = new TokenManager(() => Number.MAX_SAFE_INTEGER);
    expect(manager.getToken()).toBe('from-cookie');
    dom.cleanup();
  });

  it('clears token and expires cookie', () => {
    const dom = installDom('esprit_access=old');
    const manager = new TokenManager(clock);
    manager.setToken({ accessToken: 'old', expiresIn: 60 });
    manager.clear();
    expect(dom.cookie).toContain('Max-Age=0');
    expect(manager.getToken()).toBeNull();
    dom.cleanup();
  });
});
