import { useApiClient } from '@/app/providers/api';

export interface Ticket {
  id: string;
  subject: string;
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  status: 'open' | 'investigating' | 'closed';
}

export interface TicketMessage {
  id: string;
  author: 'agent' | 'customer';
  body: string;
  createdAt: string;
}

export interface CreateTicketPayload {
  subject: string;
  priority: Ticket['priority'];
  message: string;
}

export interface TicketMessagePayload {
  body: string;
  author: 'agent' | 'customer';
}

const endpoints = {
  list: () => '/tickets',
  detail: (id: string) => `/tickets/${id}`,
  conversation: (id: string) => `/tickets/${id}/conversation`
};

export const useTicketService = () => {
  const api = useApiClient();

  const list = async (): Promise<Ticket[]> => {
    const { tickets } = await api.get<{ tickets: Ticket[] }>(endpoints.list());
    return tickets;
  };

  const get = (id: string) => api.get<Ticket>(endpoints.detail(id));

  const create = async (payload: CreateTicketPayload) => {
    const response = await api.post<{ ticket: Ticket }>(endpoints.list(), payload);
    return response.ticket;
  };

  const fetchConversation = async (id: string) => {
    const response = await api.get<{ messages: TicketMessage[] }>(endpoints.conversation(id));
    return response.messages;
  };

  const postMessage = async (id: string, payload: TicketMessagePayload) => {
    const response = await api.post<{ message: TicketMessage }>(endpoints.conversation(id), payload);
    return response.message;
  };

  return { list, get, create, fetchConversation, postMessage };
};
