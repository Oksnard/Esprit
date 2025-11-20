<template>
  <div class="mx-auto max-w-2xl space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
    <header class="space-y-2">
      <p class="text-sm text-slate-500">{{ t('tickets.creation.subtitle') }}</p>
      <h1 class="text-2xl font-semibold text-slate-900">{{ t('tickets.creation.title') }}</h1>
    </header>

    <form class="space-y-5" @submit.prevent="handleSubmit">
      <Input
        v-model="subject"
        :label="t('tickets.creation.subjectLabel')"
        autocomplete="off"
        required
      />

      <label class="flex flex-col gap-2 text-sm font-medium text-slate-700">
        <span class="text-xs uppercase tracking-wide text-slate-500">
          {{ t('tickets.creation.priorityLabel') }}
        </span>
        <select
          v-model="priority"
          class="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
        >
          <option v-for="option in priorityOptions" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </label>

      <label class="flex flex-col gap-2 text-sm font-medium text-slate-700">
        <span class="text-xs uppercase tracking-wide text-slate-500">
          {{ t('tickets.creation.messageLabel') }}
        </span>
        <textarea
          v-model="message"
          rows="5"
          class="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          :placeholder="t('tickets.creation.messageLabel')"
          required
        />
      </label>

      <Alert
        v-if="error"
        variant="error"
        dismissible
        @close="error = null"
      >
        {{ error }}
      </Alert>

      <div class="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" type="button" class="w-full sm:w-auto" @click="goBack">
          {{ t('tickets.creation.cancel') }}
        </Button>
        <Button class="w-full sm:w-auto" type="submit" :is-loading="isSubmitting">
          {{ t('tickets.creation.submit') }}
        </Button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { Alert, Button, Input } from '@esprit/ui';
import { useI18n } from 'vue-i18n';
import { useTicketService, type Ticket } from '@support/modules/tickets';

const router = useRouter();
const { t } = useI18n();
const { create } = useTicketService();

const subject = ref('');
const priority = ref<Ticket['priority']>('medium');
const message = ref('');
const isSubmitting = ref(false);
const error = ref<string | null>(null);

const priorityOptions = computed(() => ([
  { value: 'high', label: t('priorities.high') },
  { value: 'medium', label: t('priorities.medium') },
  { value: 'low', label: t('priorities.low') }
]));

const goBack = () => {
  router.push('/tickets');
};

const handleSubmit = async () => {
  if (!subject.value.trim() || !message.value.trim()) {
    return;
  }
  isSubmitting.value = true;
  error.value = null;
  try {
    const ticket = await create({
      subject: subject.value.trim(),
      priority: priority.value,
      message: message.value.trim()
    });
    router.push({ path: '/tickets/success', query: { ticketId: ticket.id } });
  } catch (err) {
    error.value = err instanceof Error ? err.message : t('tickets.alerts.error');
  } finally {
    isSubmitting.value = false;
  }
};
</script>

