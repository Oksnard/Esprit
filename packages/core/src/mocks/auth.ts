const json = (data: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
    ...init
  });

export interface AuthMockOptions {
  baseUrl?: string;
  token?: string;
}

export const createAuthMockFetcher = (options: AuthMockOptions = {}): typeof fetch => {
  const baseUrl = options.baseUrl ?? 'https://mock.auth';
  const token = options.token ?? 'mock-token';

  return async (input: RequestInfo | URL, init?: RequestInit) => {
    const normalized = typeof input === 'string' || input instanceof URL ? input.toString() : input.url;
    const url = new URL(normalized, baseUrl);
    const pathname = url.pathname.replace(/\/$/, '') || '/';
    const method = (init?.method ?? (input instanceof Request ? input.method : 'GET')).toUpperCase();

    if (pathname === '/auth/login' && method === 'POST') {
      return json({ accessToken: token, expiresIn: 3600 });
    }

    if (pathname === '/auth/refresh' && method === 'POST') {
      return json({ accessToken: token, expiresIn: 3600 });
    }

    if (pathname === '/auth/logout' && method === 'POST') {
      return new Response(null, { status: 204 });
    }

    return json({ message: 'not found' }, { status: 404 });
  };
};
