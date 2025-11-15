import { describe, it, expect, beforeEach, vi } from 'vitest';
import { nextTick } from 'vue';

const ticketsMock = [{ id: '1', subject: 'Test', priority: 'low', assignee: 'A', status: 'open' }];
const listMock = vi.fn();

vi.mock('../services/ticketService', () => ({
  useTicketService: () => ({
    list: listMock
  })
}));

const flush = async () => {
  await nextTick();
  await Promise.resolve();
};

describe('useTickets', () => {
  beforeEach(() => {
  listMock.mockClear();
  listMock.mockResolvedValue(ticketsMock);
    vi.resetModules();
  });

  it('fetches immediately by default', async () => {
    const { useTickets } = await import('./useTickets');
    const { tickets } = useTickets();
    await flush();
    expect(listMock).toHaveBeenCalled();
    expect(tickets.value).toEqual(ticketsMock);
  });

  it('respects immediate=false', async () => {
    const { useTickets } = await import('./useTickets');
    useTickets({ immediate: false });
    expect(listMock).not.toHaveBeenCalled();
  });
});
