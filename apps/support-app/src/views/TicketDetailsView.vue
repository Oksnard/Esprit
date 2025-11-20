<template>
  <div class="space-y-6">
    <section class="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <header class="flex flex-col gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center md:justify-between">
        <div class="space-y-1">
          <p class="text-xs uppercase text-slate-400">#{{ ticket?.id ?? '—' }}</p>
          <h1 class="text-2xl font-semibold text-slate-900">{{ ticket?.subject ?? t('tickets.conversation.title') }}</h1>
          <p class="text-sm text-slate-500">
            {{ t('tickets.details.priority') }}:
            <span class="font-medium text-slate-900">{{ priorityCopy }}</span>
            ·
            {{ t('tickets.details.status') }}:
            <span class="font-medium text-slate-900">{{ statusCopy }}</span>
          </p>
        </div>
        <div class="flex flex-col gap-3 md:flex-row">
          <Button variant="secondary" class="w-full md:w-auto" @click="back">
            {{ t('tickets.details.close') }}
          </Button>
          <Button class="w-full md:w-auto" @click="openConfirm">
            {{ t('tickets.details.requestClose') }}
          </Button>
        </div>
      </header>

      <Alert v-if="error" class="mt-4" variant="error" dismissible @close="error = null">
        {{ error }}
      </Alert>

      <section class="mt-6 space-y-4">
        <h2 class="text-lg font-semibold text-slate-900">{{ t('tickets.conversation.timeline') }}</h2>
        <ul class="space-y-4">
          <li
            v-for="message in messages"
            :key="message.id"
            class="rounded-2xl border border-slate-100 bg-slate-50 p-4"
          >
            <div class="flex items-center justify-between text-xs uppercase text-slate-400">
              <span>{{ authorLabel(message.author) }}</span>
              <time :datetime="message.createdAt">{{ formatDate(message.createdAt) }}</time>
            </div>
            <p class="mt-2 text-sm text-slate-700">
              {{ message.body }}
            </p>
          </li>
        </ul>
        <p v-if="!messages.length" class="text-sm text-slate-500">
          {{ t('tickets.conversation.systemMessage') }}
        </p>
      </section>

      <form class="mt-8 space-y-3" @submit.prevent="sendMessage">
        <label class="flex flex-col gap-2 text-sm font-medium text-slate-700">
          <span class="text-xs uppercase tracking-wide text-slate-500">
            {{ t('tickets.conversation.addMessageLabel') }}
          </span>
          <textarea
            v-model="draft"
            rows="4"
            class="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            :placeholder="t('tickets.conversation.placeholder')"
          />
        </label>
        <div class="flex justify-end">
          <Button :disabled="!draft.trim()" :is-loading="isSending" type="submit">
            {{ t('tickets.conversation.send') }}
          </Button>
        </div>
      </form>
    </section>

    <Modal v-model="confirmState" :title="t('tickets.confirmClose.title')">
      <p class="text-sm text-slate-600">
        {{ t('tickets.confirmClose.body', { subject: ticket?.subject ?? '—' }) }}
      </p>
      <template #footer>
        <Button variant="secondary" @click="confirmState = false">
          {{ t('tickets.confirmClose.cancel') }}
        </Button>
        <Button @click="confirmClose">
          {{ t('tickets.confirmClose.submit') }}
        </Button>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Alert, Button, Modal } from '@esprit/ui';
import { useI18n } from 'vue-i18n';
import { type Ticket, type TicketMessage, useTicketService } from '@support/modules/tickets';

const route = useRoute();
const router = useRouter();
const { t, locale } = useI18n();
const { get, fetchConversation, postMessage } = useTicketService();

const ticket = ref<Ticket | null>(null);
const messages = ref<TicketMessage[]>([]);
const error = ref<string | null>(null);
const draft = ref('');
const isSending = ref(false);
const confirmState = ref(false);

const currentTicketId = computed(() => route.params.id as string);

const loadTicket = async () => {
  error.value = null;
  try {
    ticket.value = await get(currentTicketId.value);
    messages.value = await fetchConversation(currentTicketId.value);
  } catch (err) {
    error.value = err instanceof Error ? err.message : t('tickets.alerts.error');
  }
};

const formatDate = (value: string) => {
  try {
    return new Intl.DateTimeFormat(locale.value === 'ru' ? 'ru-RU' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: 'short'
    }).format(new Date(value));
  } catch {
    return value;
  }
};

const authorLabel = (author: TicketMessage['author']) =>
  t(`tickets.conversation.authors.${author}`);

const priorityCopy = computed(() =>
  ticket.value ? t(`priorities.${ticket.value.priority}`) : '—'
);
const statusCopy = computed(() =>
  ticket.value ? t(`tickets.statuses.${ticket.value.status}`) : '—'
);

const back = () => router.push('/tickets');
const openConfirm = () => {
  confirmState.value = true;
};
const confirmClose = () => {
  confirmState.value = false;
  router.push('/tickets');
};

const sendMessage = async () => {
  if (!draft.value.trim()) return;
  isSending.value = true;
  try {
    const message = await postMessage(currentTicketId.value, {
      body: draft.value.trim(),
      author: 'agent'
    });
    messages.value = [...messages.value, message];
    draft.value = '';
  } catch (err) {
    error.value = err instanceof Error ? err.message : t('tickets.alerts.error');
  } finally {
    isSending.value = false;
  }
};

onMounted(loadTicket);
watch(() => route.params.id, loadTicket);
</script>
