<template>
  <div class="flex min-h-screen">
    <aside class="flex w-64 flex-col border-r border-slate-200 bg-white p-6">
      <h1 class="text-xl font-semibold text-slate-900">Esprit Support</h1>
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
        <p class="text-xs uppercase text-slate-400">Оператор</p>
        <p class="text-sm font-semibold text-slate-900">{{ user.email }}</p>
        <p class="text-xs text-slate-500">{{ user.role === 'admin' ? 'Администратор' : 'Агент' }}</p>
      </div>

      <Button class="mt-auto" block variant="secondary" @click="session.logout()">
        Выйти
      </Button>
    </aside>
    <main class="flex-1 bg-slate-50">
      <header class="flex flex-col gap-3 border-b border-slate-200 bg-white px-8 py-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p class="text-sm text-slate-500">Служба поддержки</p>
          <h2 class="text-xl font-semibold text-slate-900">{{ greeting }}</h2>
        </div>
        <Button variant="primary" size="sm" :is-loading="isRefreshing" loading-label="Обновляем" @click="refresh">
          Обновить данные
        </Button>
      </header>
      <section class="space-y-4 p-8">
        <Alert
          v-if="session.status === 'error'"
          variant="warning"
          dismissible
          @close="session.clear()"
        >
          Не удалось загрузить данные. Попробуйте обновить страницу или повторить позже.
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
import { useSessionStore } from '@/stores/session';
import { useTickets } from '@/modules/tickets';
import { Alert, Button } from '@esprit/ui';

const session = useSessionStore();
const { user } = storeToRefs(session);
const { fetchTickets } = useTickets({ immediate: false });

const navItems = [{ label: 'Дашборд', to: '/' as const }];
const isRefreshing = ref(false);

const greeting = computed(() =>
  user.value ? `Привет, ${user.value.email}` : 'Добро пожаловать в центр поддержки'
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
