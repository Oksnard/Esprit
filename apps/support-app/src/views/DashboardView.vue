<template>
  <div class="space-y-8">
    <header class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-sm text-slate-500">{{ t('tickets.queueLabel') }}</p>
        <h2 class="text-2xl font-semibold text-slate-900">{{ t('tickets.queueTitle') }}</h2>
      </div>
      <RouterLink to="/tickets/create" class="inline-flex">
        <Button type="button">
          {{ t('tickets.actions.createTicket') }}
        </Button>
      </RouterLink>
    </header>
    <TicketList
      :tickets="tickets"
      :is-loading="isLoading"
      :error="error"
      @refresh="fetchTickets"
      @select="openTicket"
    />
    <TicketDetailsModal
      v-model:is-open="detailsModalState"
      :ticket="selectedTicket"
      @close="closeDetails"
      @resolve-request="handleResolveRequest"
      @open-conversation="goToConversation"
    />
    <Modal v-model="confirmModalState" :title="t('tickets.confirmClose.title')">
      <p class="text-sm text-slate-600">
        {{ t('tickets.confirmClose.body', { subject: ticketToResolve?.subject ?? '—' }) }}
      </p>
      <template #footer>
        <Button variant="secondary" @click="confirmModal.close()">
          {{ t('tickets.confirmClose.cancel') }}
        </Button>
        <Button @click="confirmTicket">
          {{ t('tickets.confirmClose.submit') }}
        </Button>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { TicketList, TicketDetailsModal, useTickets, type Ticket } from '@support/modules/tickets';
import { Button, Modal, useModalState } from '@esprit/ui';
import { RouterLink, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';

const router = useRouter();
const { tickets, isLoading, error, fetchTickets } = useTickets();
const detailsModal = useModalState();
const detailsModalState = detailsModal.isOpen;
const confirmModal = useModalState();
const confirmModalState = confirmModal.isOpen;
const { t } = useI18n();

const selectedTicket = ref<Ticket | null>(null);
const ticketToResolve = ref<Ticket | null>(null);

const openTicket = (ticket: Ticket) => {
  selectedTicket.value = ticket;
  detailsModal.open();
};

const closeDetails = () => {
  detailsModal.close();
  selectedTicket.value = null;
};

const handleResolveRequest = (ticket: Ticket | null) => {
  ticketToResolve.value = ticket;
  confirmModal.open();
};

const goToConversation = (ticket: Ticket) => {
  detailsModal.close();
  router.push({ name: 'ticket-details', params: { id: ticket.id } });
};

const confirmTicket = () => {
  if (ticketToResolve.value) {
    ticketToResolve.value.status = 'closed';
  }
  confirmModal.close();
  closeDetails();
  ticketToResolve.value = null;
};
</script>
