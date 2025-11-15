<template>
  <Modal v-model="openState" :title="ticket?.subject ?? 'Заявка'">
    <div v-if="ticket" class="space-y-3 text-sm text-slate-600">
      <div class="flex justify-between">
        <span class="text-slate-500">Приоритет</span>
        <span class="font-semibold text-slate-900">{{ priorityCopy }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-500">Назначен</span>
        <span class="font-semibold text-slate-900">{{ ticket.assignee }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-500">Статус</span>
        <span class="font-semibold text-slate-900">{{ statusCopy }}</span>
      </div>
    </div>
    <p v-else class="text-sm text-slate-500">Выберите заявку, чтобы увидеть детали.</p>

    <template #footer>
      <Button variant="secondary" @click="close">Закрыть</Button>
      <Button :disabled="!ticket" @click="resolve">Закрыть заявку</Button>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';
import { Modal, Button } from '@esprit/ui';
import type { Ticket } from '../services/ticketService';

const props = defineProps<{ ticket: Ticket | null }>();
const openState = defineModel<boolean>('isOpen', { default: false });

const emit = defineEmits<{ close: []; 'resolve-request': [Ticket | null] }>();

const priorityCopy = computed(() => {
  if (!props.ticket) return '—';
  return props.ticket.priority === 'high'
    ? 'Высокий'
    : props.ticket.priority === 'medium'
      ? 'Средний'
      : 'Низкий';
});

const statusCopy = computed(() => {
  if (!props.ticket) return '—';
  return props.ticket.status === 'open'
    ? 'В работе'
    : props.ticket.status === 'investigating'
      ? 'Разбираемся'
      : 'Закрыта';
});

let closingInternally = false;

const close = () => {
  if (!openState.value) return;
  closingInternally = true;
  emit('close');
  openState.value = false;
};

const resolve = () => {
  emit('resolve-request', props.ticket ?? null);
};

watch(openState, (isOpen, prev) => {
  if (!isOpen && prev) {
    if (closingInternally) {
      closingInternally = false;
      return;
    }
    emit('close');
  }
  if (isOpen) {
    closingInternally = false;
  }
});
</script>
