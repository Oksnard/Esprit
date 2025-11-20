import { describe, it, expect } from 'vitest';
import { createAuthMockFetcher } from './auth';
import { createSupportMockFetcher } from './support';

const readJson = async (response: Response) => response.json();

describe('auth mock fetcher', () => {
  it('handles login and refresh', async () => {
    const fetcher = createAuthMockFetcher({ token: 'custom-token' });

    const login = await fetcher('https://mock.auth/auth/login', { method: 'POST' });
    expect(await readJson(login)).toEqual({ 
      access_token: 'custom-token', 
      refresh_token: 'custom-token-refresh', 
      expires_in: 3600 
    });

    const refresh = await fetcher('https://mock.auth/refresh', { 
      method: 'POST',
      headers: { Authorization: 'Bearer refresh-token' }
    });
    expect(await readJson(refresh)).toEqual({ 
      access_token: 'custom-token', 
      refresh_token: 'custom-token-refresh', 
      expires_in: 3600 
    });
  });
  
  it('handles one-time code exchange', async () => {
    const fetcher = createAuthMockFetcher({ token: 'code-token' });
    const exchange = await fetcher('https://mock.auth/exchange/onetime_code', {
      method: 'POST',
      body: JSON.stringify({ one_time_code: 'test-code' })
    });
    expect(await readJson(exchange)).toEqual({
      access_token: 'code-token',
      refresh_token: 'code-token-refresh',
      expires_in: 3600
    });
  });

  it('returns 204 on logout', async () => {
    const fetcher = createAuthMockFetcher();
    const logout = await fetcher('https://mock.auth/auth/logout', { method: 'POST' });
    expect(logout.status).toBe(204);
  });
});

describe('support mock fetcher', () => {
  it('returns tickets list and details', async () => {
    const fetcher = createSupportMockFetcher({
      tickets: [{ id: 'T-1', subject: 'Test', priority: 'low', assignee: 'Ops', status: 'open' }]
    });

    const list = await fetcher('https://mock.api/tickets');
    expect(await readJson(list)).toEqual({
      tickets: [{ id: 'T-1', subject: 'Test', priority: 'low', assignee: 'Ops', status: 'open' }]
    });

    const detail = await fetcher('https://mock.api/tickets/T-1');
    expect(await readJson(detail)).toEqual({ id: 'T-1', subject: 'Test', priority: 'low', assignee: 'Ops', status: 'open' });
  });

  it('responds 404 for unknown ticket', async () => {
    const fetcher = createSupportMockFetcher();
    const detail = await fetcher('https://mock.api/tickets/UNKNOWN');
    expect(detail.status).toBe(404);
  });
});
