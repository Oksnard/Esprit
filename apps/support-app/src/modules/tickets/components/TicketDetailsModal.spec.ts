import { render, fireEvent } from '@testing-library/vue';
import { describe, it, expect, vi } from 'vitest';
import { nextTick } from 'vue';
import TicketDetailsModal from './TicketDetailsModal.vue';
import type { Ticket } from '../services/ticketService';

const ticket: Ticket = {
  id: '42',
  subject: 'Проблема авторизации',
  priority: 'medium',
  assignee: 'Иван',
  status: 'investigating'
};

describe('TicketDetailsModal', () => {
  it('emits resolve request when button clicked', async () => {
    const { getByText, emitted } = render(TicketDetailsModal, {
      props: {
        ticket,
        isOpen: true,
        'onUpdate:isOpen': vi.fn()
      }
    });

    await fireEvent.click(getByText('Закрыть заявку'));
    expect(emitted()['resolve-request']?.[0]).toEqual([ticket]);
  });

  it('emits close when hidden', async () => {
    const onUpdate = vi.fn();
    const { getByRole, emitted } = render(TicketDetailsModal, {
      props: {
        ticket,
        isOpen: true,
        'onUpdate:isOpen': onUpdate
      }
    });

    await fireEvent.click(getByRole('button', { name: 'Закрыть' }));
    await nextTick();
    expect(onUpdate).toHaveBeenCalledWith(false);
    expect(emitted().close).toBeTruthy();
  });
});
