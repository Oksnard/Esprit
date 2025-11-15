import { describe, it, expect, beforeEach, vi } from 'vitest';

const getMock = vi.fn();

vi.mock('@/app/providers/api', () => ({
  useApiClient: () => ({
    get: getMock
  })
}));

describe('useTicketService', () => {
  beforeEach(() => {
    getMock.mockReset();
  });

  it('fetches ticket list', async () => {
    const tickets = [{ id: '1' }];
    getMock.mockResolvedValue({ tickets });
    const { useTicketService } = await import('./ticketService');
    const service = useTicketService();
    const result = await service.list();
    expect(getMock).toHaveBeenCalledWith('/tickets');
    expect(result).toEqual(tickets);
  });

  it('fetches ticket by id', async () => {
    const ticket = { id: '42' };
    getMock.mockResolvedValue(ticket);
    const { useTicketService } = await import('./ticketService');
    const service = useTicketService();
    const result = await service.get('42');
    expect(getMock).toHaveBeenCalledWith('/tickets/42');
    expect(result).toEqual(ticket);
  });
});
