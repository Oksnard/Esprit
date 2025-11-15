<template>
  <section aria-live="polite" class="space-y-4">
    <header class="flex items-center justify-between">
      <div>
        <p class="text-xs uppercase tracking-wide text-slate-400">Очередь</p>
        <h3 class="text-lg font-semibold text-slate-900">Активные заявки</h3>
      </div>
    </header>

    <Alert v-if="error" variant="error" dismissible @close="refresh">
      {{ error }}
    </Alert>

    <div v-else-if="isLoading" class="text-sm text-slate-500">Загрузка данных…</div>

    <p v-else-if="!hasTickets" class="text-sm text-slate-500">
      Все обращения обработаны. Обновите список, чтобы проверить новые.
    </p>

    <ul v-else class="space-y-3">
      <li
        v-for="ticket in tickets"
        :key="ticket.id"
        class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-200"
      >
        <Button
          variant="secondary"
          size="sm"
          type="button"
          class="flex w-full items-center justify-between bg-transparent p-0 text-left text-slate-900 hover:bg-transparent focus-visible:outline-brand-500"
          @click="select(ticket)"
        >
          <div>
            <p class="text-sm font-semibold text-slate-900">{{ ticket.subject }}</p>
            <p class="text-xs text-slate-500">Назначен: {{ ticket.assignee }}</p>
          </div>
          <span :class="badgeClasses(ticket.status)">{{ statusCopy(ticket.status) }}</span>
        </Button>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Button, Alert } from '@esprit/ui';
import type { Ticket } from '../services/ticketService';

const props = withDefaults(
  defineProps<{
    tickets?: Ticket[];
    isLoading?: boolean;
    error?: string | null;
  }>(),
  {
    tickets: () => [],
    isLoading: false,
    error: null
  }
);

const emit = defineEmits<{ refresh: []; select: [Ticket] }>();

const STATUS_BADGES: Record<Ticket['status'], string> = {
  open: 'bg-emerald-50 text-emerald-700',
  investigating: 'bg-amber-50 text-amber-700',
  closed: 'bg-slate-100 text-slate-600'
};

const STATUS_COPY: Record<Ticket['status'], string> = {
  open: 'В работе',
  investigating: 'Разбираемся',
  closed: 'Закрыта'
};

const hasTickets = computed(() => props.tickets.length > 0);

const refresh = () => emit('refresh');
const select = (ticket: Ticket) => emit('select', ticket);
const badgeClasses = (status: Ticket['status']) =>
  `rounded-full px-3 py-1 text-xs font-semibold uppercase ${STATUS_BADGES[status]}`;
const statusCopy = (status: Ticket['status']) => STATUS_COPY[status];
</script>
