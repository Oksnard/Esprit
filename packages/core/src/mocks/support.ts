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

export interface SupportConversationMessage {
  id: string;
  author: 'agent' | 'customer';
  body: string;
  createdAt: string;
}

export interface SupportMockOptions {
  tickets?: SupportTicket[];
  conversations?: Record<string, SupportConversationMessage[]>;
  baseUrl?: string;
}

const defaultTickets: SupportTicket[] = [
  { id: 'TCK-001', subject: 'Не приходит почта', priority: 'high', assignee: 'Ирина', status: 'open' },
  { id: 'TCK-002', subject: 'Сбой авторизации', priority: 'medium', assignee: 'Илья', status: 'investigating' }
];

const defaultConversations: Record<string, SupportConversationMessage[]> = {
  'TCK-001': [
    {
      id: 'TCK-001-msg-1',
      author: 'customer',
      body: 'Здравствуйте! Не приходят письма от клиентов.',
      createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString()
    },
    {
      id: 'TCK-001-msg-2',
      author: 'agent',
      body: 'Добрый день! Проверяем настройки почтового шлюза.',
      createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString()
    }
  ],
  'TCK-002': [
    {
      id: 'TCK-002-msg-1',
      author: 'customer',
      body: 'Не могу войти после обновления игры.',
      createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString()
    }
  ]
};

export const createSupportMockFetcher = (options: SupportMockOptions = {}): typeof fetch => {
  const baseUrl = options.baseUrl ?? 'https://mock.api';
  const tickets = options.tickets ? [...options.tickets] : [...defaultTickets];
  const conversations = new Map<string, SupportConversationMessage[]>(
    Object.entries({ ...defaultConversations, ...(options.conversations ?? {}) })
  );

  const readJsonBody = async (inputParam: RequestInfo | URL, initParam?: RequestInit) => {
    if (!initParam?.body) {
      if (inputParam instanceof Request && inputParam.method !== 'GET') {
        const cloned = inputParam.clone();
        const text = await cloned.text();
        return text ? JSON.parse(text) : {};
      }
      return {};
    }
    if (typeof initParam.body === 'string') {
      return initParam.body ? JSON.parse(initParam.body) : {};
    }
    if (initParam.body instanceof Blob) {
      const text = await initParam.body.text();
      return text ? JSON.parse(text) : {};
    }
    return {};
  };

  const ensureConversation = (ticketId: string) => {
    if (!conversations.has(ticketId)) {
      conversations.set(ticketId, [
        {
          id: `${ticketId}-msg-1`,
          author: 'customer',
          body: 'Ticket created via mock transport.',
          createdAt: new Date().toISOString()
        }
      ]);
    }
    return conversations.get(ticketId)!;
  };

  return async (input: RequestInfo | URL, init?: RequestInit) => {
    const normalized = typeof input === 'string' || input instanceof URL ? input.toString() : input.url;
    const url = new URL(normalized, baseUrl);
    const pathname = url.pathname.replace(/\/$/, '') || '/';
    const method = (init?.method ?? (input instanceof Request ? input.method : 'GET')).toUpperCase();

    if (pathname === '/tickets' && method === 'GET') {
      return json({ tickets });
    }

    if (pathname === '/tickets' && method === 'POST') {
      const body = (await readJsonBody(input, init)) as Partial<{ subject: string; priority: string; message: string }>;
      const id = `TCK-${(tickets.length + 1).toString().padStart(3, '0')}`;
      const ticket: SupportTicket = {
        id,
        subject: body.subject ?? 'Новая заявка',
        priority: (body.priority as SupportTicket['priority']) ?? 'medium',
        assignee: 'Очередь',
        status: 'open'
      };
      tickets.unshift(ticket);
      conversations.set(id, [
        {
          id: `${id}-msg-1`,
          author: 'customer',
          body: body.message ?? 'Пустое сообщение',
          createdAt: new Date().toISOString()
        }
      ]);
      return json({ ticket }, { status: 201 });
    }

    if (pathname.startsWith('/tickets/') && pathname.endsWith('/conversation') && method === 'GET') {
      const match = pathname.match(/\/tickets\/([^/]+)\/conversation$/);
      const ticketId = match?.[1];
      if (!ticketId) {
        return json({ message: 'Not found' }, { status: 404 });
      }
      const items = ensureConversation(ticketId);
      return json({ messages: items });
    }

    if (pathname.startsWith('/tickets/') && method === 'GET') {
      const ticketId = decodeURIComponent(pathname.split('/').pop() ?? '');
      const ticket = tickets.find((item) => item.id === ticketId);
      return ticket ? json(ticket) : json({ message: 'Not found' }, { status: 404 });
    }

    if (pathname.includes('/conversation') && method === 'POST') {
      const [ticketId] = pathname.match(/\/tickets\/([^/]+)\/conversation/) ?? [];
      if (!ticketId) {
        return json({ message: 'Not found' }, { status: 404 });
      }
      const body = (await readJsonBody(input, init)) as Partial<{ body: string; author: 'agent' | 'customer' }>;
      const collection = ensureConversation(ticketId);
      const message: SupportConversationMessage = {
        id: `${ticketId}-msg-${collection.length + 1}`,
        author: body.author ?? 'agent',
        body: body.body ?? '',
        createdAt: new Date().toISOString()
      };
      collection.push(message);
      return json({ message }, { status: 201 });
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
