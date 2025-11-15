import { describe, it, expect, vi } from 'vitest';
import { HttpClient } from './httpClient';
import { ApiError } from '../types';

const jsonResponse = (data: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
    ...init
  });

describe('HttpClient', () => {
  it('applies request interceptors before fetch call', async () => {
    const fetcher = vi.fn().mockResolvedValue(jsonResponse({ ok: true }));

    const client = new HttpClient({
      baseUrl: 'https://example.test',
      fetcher,
      getAccessToken: () => null
    });

    client.useRequest(async (options) => ({
      ...options,
      headers: { ...(options.headers || {}), 'x-test': 'intercepted' }
    }));

    await client.get('/status');

    expect(fetcher).toHaveBeenCalledWith(
      'https://example.test/status',
      expect.objectContaining({
        headers: expect.objectContaining({ 'x-test': 'intercepted' })
      })
    );
  });

  it('runs response interceptors after fetch', async () => {
    const fetcher = vi.fn().mockResolvedValue(jsonResponse({ ok: true }));
    const interceptor = vi.fn((response: Response) => response);

    const client = new HttpClient({
      baseUrl: 'https://example.test',
      fetcher,
      getAccessToken: () => null
    });

    client.useResponse(interceptor);

    await client.get('/status');

    expect(interceptor).toHaveBeenCalledTimes(1);
  });

  it('refreshes token when first response is 401', async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 401 }))
      .mockResolvedValueOnce(jsonResponse({ ok: true }));

    const refreshToken = vi.fn().mockResolvedValue('new-token');

    const client = new HttpClient({
      baseUrl: 'https://example.test',
      fetcher,
      getAccessToken: () => 'initial-token',
      refreshToken
    });

    await client.get('/tickets');

    expect(refreshToken).toHaveBeenCalledTimes(1);
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(fetcher.mock.calls[1][1]?.headers).toMatchObject({ Authorization: 'Bearer new-token' });
  });

  it('invokes onUnauthorized when refresh fails', async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(null, { status: 401 }));
    const refreshToken = vi.fn().mockResolvedValue(null);
    const onUnauthorized = vi.fn();

    const client = new HttpClient({
      baseUrl: 'https://example.test',
      fetcher,
      getAccessToken: () => null,
      refreshToken,
      onUnauthorized
    });

    await expect(client.get('/secure')).rejects.toBeInstanceOf(ApiError);
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });

  it('returns undefined for 204 responses', async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));

    const client = new HttpClient({
      baseUrl: 'https://example.test',
      fetcher,
      getAccessToken: () => null
    });

    await expect(client.post('/auth/logout')).resolves.toBeUndefined();
  });

  it('throws ApiError when response is not ok', async () => {
    const fetcher = vi.fn().mockResolvedValue(
      new Response('boom', {
        status: 500,
        statusText: 'Server Error'
      })
    );

    const client = new HttpClient({
      baseUrl: 'https://example.test',
      fetcher,
      getAccessToken: () => null
    });

    await expect(client.get('/broken')).rejects.toBeInstanceOf(ApiError);
  });
});
