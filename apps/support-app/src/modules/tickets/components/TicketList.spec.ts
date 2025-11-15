import { render, fireEvent } from '@testing-library/vue';
import { describe, it, expect } from 'vitest';
import TicketList from './TicketList.vue';
import type { Ticket } from '../services/ticketService';

const ticket: Ticket = {
  id: '1',
  subject: 'Смена пароля',
  priority: 'high',
  assignee: 'Марина',
  status: 'open'
};

describe('TicketList', () => {
  it('emits select when ticket clicked', async () => {
    const { getByText, emitted } = render(TicketList, {
      props: {
        tickets: [ticket]
      }
    });

    await fireEvent.click(getByText('Смена пароля'));
    expect(emitted().select?.[0]).toEqual([ticket]);
  });

  it('emits refresh when alert closed', async () => {
    const { getByText, emitted } = render(TicketList, {
      props: {
        error: 'Ошибка'
      },
      global: {
        stubs: {
          Alert: {
            template: '<button data-testid="alert" @click="$emit(\'close\')"><slot /></button>'
          }
        }
      }
    });

    await fireEvent.click(getByText('Ошибка'));
    expect(emitted().refresh).toBeTruthy();
  });
});
