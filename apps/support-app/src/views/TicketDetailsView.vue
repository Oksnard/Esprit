<template>
  <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <p class="text-sm uppercase text-slate-400">{{ ticket?.id }}</p>
    <h2 class="mt-2 text-2xl font-semibold text-slate-900">{{ ticket?.subject }}</h2>
    <p class="mt-1 text-slate-600">Приоритет: {{ ticket?.priority }}</p>
    <footer class="mt-6 flex gap-3">
      <Button @click="resolve">Закрыть заявку</Button>
      <Button variant="secondary" @click="back">Назад</Button>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { type Ticket, useTicketService } from '@support/modules/tickets';
import { Button } from '@esprit/ui';

const route = useRoute();
const router = useRouter();
const ticket = ref<Ticket | null>(null);
const { get } = useTicketService();

onMounted(async () => {
  ticket.value = await get(route.params.id as string);
});

const resolve = () => {
  alert('Заявка закрыта (имитация)');
  router.push('/');
};

const back = () => router.push('/');
</script>
