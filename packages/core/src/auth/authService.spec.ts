import { describe, it, expect, vi } from 'vitest';
import { AuthService } from './authService';
import type { HttpClient } from '../http/httpClient';
import type { TokenManager } from './tokenManager';

const createService = () => {
  const postMock = vi.fn();
  const client = { post: postMock } as unknown as HttpClient;
  const tokens = {
    setToken: vi.fn(),
    clear: vi.fn(),
    getToken: vi.fn().mockReturnValue('cached-token')
  } as unknown as TokenManager;

  return { service: new AuthService(client, tokens), client, tokens, postMock };
};

describe('AuthService', () => {
  it('stores token on login', async () => {
    const { service, tokens, postMock } = createService();
    postMock.mockResolvedValue({ accessToken: 'abc', expiresIn: 3600 });

    const result = await service.login({ email: 'agent@esprit.io', password: '123456' });

    expect(result.accessToken).toBe('abc');
    expect(tokens.setToken).toHaveBeenCalledWith({ accessToken: 'abc', expiresIn: 3600 });
  });

  it('refreshes token and returns new access token', async () => {
    const { service, tokens, postMock } = createService();
    postMock.mockResolvedValue({ accessToken: 'fresh', expiresIn: 3600 });

    const token = await service.refresh();

    expect(token).toBe('fresh');
    expect(tokens.setToken).toHaveBeenCalledWith({ accessToken: 'fresh', expiresIn: 3600 });
  });

  it('clears token on logout', async () => {
    const { service, client, tokens, postMock } = createService();
    postMock.mockResolvedValue(undefined);

    await service.logout();

    expect(client.post).toHaveBeenCalledWith('/auth/logout');
    expect(tokens.clear).toHaveBeenCalled();
  });

  it('exposes cached token', () => {
    const { service, tokens } = createService();
    expect(service.getToken()).toBe('cached-token');
    expect(tokens.getToken).toHaveBeenCalled();
  });

  it('validates responses via schema', async () => {
    const { service, postMock } = createService();
    postMock.mockResolvedValue({ accessToken: 'abc' });

    await expect(service.login({ email: 'agent@esprit.io', password: '123' })).rejects.toThrow();
  });
});
