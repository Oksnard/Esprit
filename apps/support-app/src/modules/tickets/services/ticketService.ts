import { useApiClient } from '@/app/providers/api';

export interface Ticket {
  id: string;
  subject: string;
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  status: 'open' | 'investigating' | 'closed';
}

const endpoints = {
  list: () => '/tickets',
  detail: (id: string) => `/tickets/${id}`
};

export const useTicketService = () => {
  const api = useApiClient();

  const list = async (): Promise<Ticket[]> => {
    const { tickets } = await api.get<{ tickets: Ticket[] }>(endpoints.list());
    return tickets;
  };

  const get = (id: string) => api.get<Ticket>(endpoints.detail(id));

  return { list, get };
};
