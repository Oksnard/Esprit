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
  const refreshToken = `${token}-refresh`;

  return async (input: RequestInfo | URL, init?: RequestInit) => {
    const normalized = typeof input === 'string' || input instanceof URL ? input.toString() : input.url;
    const url = new URL(normalized, baseUrl);
    const pathname = url.pathname.replace(/\/$/, '') || '/';
    const method = (init?.method ?? (input instanceof Request ? input.method : 'GET')).toUpperCase();

    if (pathname === '/auth/login' && method === 'POST') {
      return json({ access_token: token, refresh_token: refreshToken, expires_in: 3600 });
    }

    if (pathname === '/refresh' && method === 'POST') {
      const authHeader = init?.headers instanceof Headers 
        ? init.headers.get('Authorization')
        : (init?.headers as Record<string, string>)?.['Authorization'];
      
      if (authHeader?.startsWith('Bearer ')) {
        return json({ access_token: token, refresh_token: refreshToken, expires_in: 3600 });
      }
      return json({ message: 'Unauthorized' }, { status: 401 });
    }

    if (pathname === '/exchange/onetime_code' && method === 'POST') {
      let body: { one_time_code?: string } = {};
      if (init?.body) {
        if (typeof init.body === 'string') {
          body = JSON.parse(init.body);
        } else if (init.body instanceof Request) {
          const cloned = init.body.clone();
          body = await cloned.json();
        }
      }
      
      if (body.one_time_code) {
        return json({ access_token: token, refresh_token: refreshToken, expires_in: 3600 });
      }
      return json({ message: 'Invalid code' }, { status: 400 });
    }
    if (pathname === '/auth/refresh' && method === 'POST') {
      return json({ access_token: token, refresh_token: refreshToken, expires_in: 3600 });
    }

    if (pathname === '/auth/code-exchange' && method === 'POST') {
      return json({ access_token: token, refresh_token: refreshToken, expires_in: 3600 });
    }

    if (pathname === '/auth/logout' && method === 'POST') {
      return new Response(null, { status: 204 });
    }

    return json({ message: 'not found' }, { status: 404 });
  };
};
