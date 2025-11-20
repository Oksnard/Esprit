import { render, fireEvent } from '@testing-library/vue';
import { describe, it, expect } from 'vitest';
import { createI18n } from 'vue-i18n';
import TicketList from './TicketList.vue';
import type { Ticket } from '../services/ticketService';
import { ru } from '@support/i18n/locales/ru';

const ticket: Ticket = {
  id: '1',
  subject: 'Смена пароля',
  priority: 'high',
  assignee: 'Марина',
  status: 'open'
};

const createTestingI18n = () =>
  createI18n({
    legacy: false,
    locale: 'ru',
    messages: { ru }
  });

describe('TicketList', () => {
  it('emits select when ticket clicked', async () => {
    const { getByText, emitted } = render(TicketList, {
      props: {
        tickets: [ticket]
      },
      global: {
        plugins: [createTestingI18n()]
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
        },
        plugins: [createTestingI18n()]
      }
    });

    await fireEvent.click(getByText('Ошибка'));
    expect(emitted().refresh).toBeTruthy();
  });
});
