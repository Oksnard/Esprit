const json = (data: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
    ...init
  });

export interface SupportTicket {
  id: string;
  subject: string;
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  status: 'open' | 'investigating' | 'closed';
}

export interface SupportMockOptions {
  tickets?: SupportTicket[];
  baseUrl?: string;
}

const defaultTickets: SupportTicket[] = [
  { id: 'TCK-001', subject: 'Не приходит почта', priority: 'high', assignee: 'Ирина', status: 'open' },
  { id: 'TCK-002', subject: 'Сбой авторизации', priority: 'medium', assignee: 'Илья', status: 'investigating' }
];

export const createSupportMockFetcher = (options: SupportMockOptions = {}): typeof fetch => {
  const baseUrl = options.baseUrl ?? 'https://mock.api';
  const tickets = options.tickets ?? defaultTickets;

  return async (input: RequestInfo | URL, init?: RequestInit) => {
    const normalized = typeof input === 'string' || input instanceof URL ? input.toString() : input.url;
    const url = new URL(normalized, baseUrl);
    const pathname = url.pathname.replace(/\/$/, '') || '/';
    const method = (init?.method ?? (input instanceof Request ? input.method : 'GET')).toUpperCase();

    if (pathname === '/tickets' && method === 'GET') {
      return json({ tickets });
    }

    if (pathname.startsWith('/tickets/') && method === 'GET') {
      const ticket = tickets.find((item) => item.id === decodeURIComponent(pathname.split('/').pop() ?? ''));
      return ticket ? json(ticket) : json({ message: 'Not found' }, { status: 404 });
    }

    if (pathname === '/auth/login' && method === 'POST') {
      return json(
        { accessToken: 'mock-token', expiresIn: 3600 },
        { headers: { 'Set-Cookie': 'esprit_access=mock-token' } }
      );
    }

    if (pathname === '/auth/refresh' && method === 'POST') {
      return json({ accessToken: 'mock-token', expiresIn: 3600 });
    }

    if (pathname === '/auth/logout' && method === 'POST') {
      return new Response(null, { status: 204 });
    }

    return json({ message: 'Not found' }, { status: 404 });
  };
};
