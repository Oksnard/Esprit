import { getCurrentInstance, onMounted, ref } from 'vue';
import type { Ticket } from '../services/ticketService';
import { useTicketService } from '../services/ticketService';

interface UseTicketsOptions {
  immediate?: boolean;
}

export const useTickets = (options: UseTicketsOptions = {}) => {
  const { immediate = true } = options;
  const tickets = ref<Ticket[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const { list } = useTicketService();

  const fetchTickets = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      tickets.value = await list();
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Не удалось загрузить заявки';
    } finally {
      isLoading.value = false;
    }
  };

  if (immediate) {
    fetchTickets();
  } else if (getCurrentInstance()) {
    onMounted(fetchTickets);
  }

  return {
    tickets,
    isLoading,
    error,
    fetchTickets
  };
};
