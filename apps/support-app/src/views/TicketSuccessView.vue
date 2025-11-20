<template>
  <div class="mx-auto max-w-xl space-y-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-8 text-center shadow-sm">
    <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-emerald-500 shadow" aria-hidden="true">
      ✓
    </div>
    <div class="space-y-2">
      <h1 class="text-2xl font-semibold text-slate-900">{{ t('tickets.creation.successTitle') }}</h1>
      <p class="text-sm text-slate-600">{{ t('tickets.creation.successDescription') }}</p>
      <p v-if="ticketId" class="text-xs uppercase text-slate-500">#{{ ticketId }}</p>
    </div>
    <div class="flex flex-col gap-3 sm:flex-row sm:justify-center">
      <Button variant="secondary" class="w-full sm:w-auto" @click="startNewTicket">
        {{ t('tickets.actions.createTicket') }}
      </Button>
      <Button class="w-full sm:w-auto" @click="goToTickets">
        {{ t('tickets.creation.successCta') }}
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Button } from '@esprit/ui';
import { useI18n } from 'vue-i18n';

const route = useRoute();
const router = useRouter();
const { t } = useI18n();

const ticketId = computed(() => {
  const raw = route.query.ticketId;
  return typeof raw === 'string' ? raw : null;
});

const goToTickets = () => router.push('/tickets');
const startNewTicket = () => router.push('/tickets/create');
</script>

