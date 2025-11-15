<template>
  <div class="space-y-8">
    <TicketList
      :tickets="tickets"
      :is-loading="isLoading"
      :error="error"
      @refresh="fetchTickets"
      @select="openTicket"
    />
    <Button @click="macroModal.open">Создать макро</Button>
    <Modal v-model="macroModalState" title="Новый макро">
      <p class="text-slate-600">Эта заглушка демонстрирует повторное использование UI-библиотеки.</p>
      <template #footer>
        <Button variant="secondary" @click="macroModal.close()">Отмена</Button>
        <Button @click="macroModal.close()">Сохранить</Button>
      </template>
    </Modal>
    <TicketDetailsModal
      v-model:is-open="detailsModalState"
      :ticket="selectedTicket"
      @close="closeDetails"
      @resolve-request="handleResolveRequest"
    />
    <Modal v-model="confirmModalState" title="Закрыть заявку?">
      <p class="text-sm text-slate-600">
        Подтвердите закрытие заявки {{ ticketToResolve?.subject }}. Действие необратимо.
      </p>
      <template #footer>
        <Button variant="secondary" @click="confirmModal.close()">Отмена</Button>
        <Button @click="confirmTicket">Закрыть</Button>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { TicketList, TicketDetailsModal, useTickets, type Ticket } from '@support/modules/tickets';
import { Button, Modal, useModalState } from '@esprit/ui';

const { tickets, isLoading, error, fetchTickets } = useTickets();
const macroModal = useModalState();
const macroModalState = macroModal.isOpen;
const detailsModal = useModalState();
const detailsModalState = detailsModal.isOpen;
const confirmModal = useModalState();
const confirmModalState = confirmModal.isOpen;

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

const confirmTicket = () => {
  if (ticketToResolve.value) {
    ticketToResolve.value.status = 'closed';
  }
  confirmModal.close();
  closeDetails();
  ticketToResolve.value = null;
};
</script>
