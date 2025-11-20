<template>
  <div class="flex min-h-screen">
    <aside class="flex w-64 flex-col border-r border-slate-200 bg-white p-6">
      <h1 class="text-xl font-semibold text-slate-900">{{ t('app.title') }}</h1>
      <nav class="mt-8 space-y-2 text-sm font-medium">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          class="block rounded-lg px-3 py-2 transition hover:bg-slate-100"
          :to="item.to"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div v-if="user" class="mt-6 rounded-xl border border-slate-200 p-4">
        <p class="text-xs uppercase text-slate-400">{{ t('app.operator.label') }}</p>
        <p class="text-sm font-semibold text-slate-900">{{ user.email }}</p>
        <p class="text-xs text-slate-500">
          {{
            user.role === 'admin'
              ? t('app.operator.roles.admin')
              : t('app.operator.roles.agent')
          }}
        </p>
      </div>

      <Button class="mt-auto" block variant="secondary" @click="session.logout()">
        {{ t('app.actions.logout') }}
      </Button>
    </aside>
    <main class="flex-1 bg-slate-50">
      <header class="flex flex-col gap-3 border-b border-slate-200 bg-white px-8 py-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p class="text-sm text-slate-500">{{ t('app.header.subtitle') }}</p>
          <h2 class="text-xl font-semibold text-slate-900">{{ greeting }}</h2>
        </div>
        <Button
          variant="primary"
          size="sm"
          :is-loading="isRefreshing"
          :loading-label="t('app.actions.refreshing')"
          @click="refresh"
        >
          {{ t('app.actions.refresh') }}
        </Button>
      </header>
      <section class="space-y-4 p-8">
        <Alert
          v-if="session.status === 'error'"
          variant="warning"
          dismissible
          @close="session.clear()"
        >
          {{ t('app.alerts.sessionError') }}
        </Alert>
        <RouterView v-slot="{ Component }">
          <Suspense>
            <component :is="Component" />
            <template #fallback>
              <div class="text-slate-500">Загрузка...</div>
            </template>
          </Suspense>
        </RouterView>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { RouterLink, RouterView } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import { useSessionStore } from '@/stores/session';
import { useTickets } from '@/modules/tickets';
import { Alert, Button } from '@esprit/ui';

const session = useSessionStore();
const { user } = storeToRefs(session);
const { fetchTickets } = useTickets({ immediate: false });
const { t } = useI18n();
const navItems = computed(() => [
  { label: t('app.nav.tickets'), to: '/tickets' as const },
  { label: t('app.nav.create'), to: '/tickets/create' as const }
]);
const isRefreshing = ref(false);

const greeting = computed(() =>
  user.value ? t('app.header.greeting', { name: user.value.email }) : t('app.header.fallback')
);

const refresh = async () => {
  isRefreshing.value = true;
  try {
    await fetchTickets();
  } finally {
    isRefreshing.value = false;
  }
};
</script>
