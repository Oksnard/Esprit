<template>
  <Modal v-model="openState" :title="ticket?.subject ?? t('tickets.conversation.title')">
    <div v-if="ticket" class="space-y-3 text-sm text-slate-600">
      <div class="flex justify-between">
        <span class="text-slate-500">{{ t('tickets.details.priority') }}</span>
        <span class="font-semibold text-slate-900">{{ priorityCopy }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-500">{{ t('tickets.details.assignee') }}</span>
        <span class="font-semibold text-slate-900">{{ ticket.assignee }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-500">{{ t('tickets.details.status') }}</span>
        <span class="font-semibold text-slate-900">{{ statusCopy }}</span>
      </div>
    </div>
    <p v-else class="text-sm text-slate-500">{{ t('tickets.empty') }}</p>

    <template #footer>
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="ghost" size="sm" :disabled="!ticket" @click="openConversation">
          {{ t('tickets.actions.openConversation') }}
        </Button>
        <div class="flex flex-col gap-2 sm:flex-row sm:gap-3">
          <Button variant="secondary" @click="close">
            {{ t('tickets.details.close') }}
          </Button>
          <Button :disabled="!ticket" @click="resolve">
            {{ t('tickets.details.requestClose') }}
          </Button>
        </div>
      </div>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { Modal, Button } from '@esprit/ui';
import type { Ticket } from '../services/ticketService';

const props = defineProps<{ ticket: Ticket | null }>();
const openState = defineModel<boolean>('isOpen', { default: false });

const emit = defineEmits<{ close: []; 'resolve-request': [Ticket | null]; 'open-conversation': [Ticket] }>();

const { t } = useI18n();

const priorityCopy = computed(() => {
  if (!props.ticket) return '—';
  return t(`priorities.${props.ticket.priority}`);
});

const statusCopy = computed(() => {
  if (!props.ticket) return '—';
  return t(`tickets.statuses.${props.ticket.status}`);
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

const openConversation = () => {
  if (!props.ticket) return;
  emit('open-conversation', props.ticket);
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
