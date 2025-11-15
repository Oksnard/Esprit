<template>
  <AuthLayout title="Восстановление доступа" subtitle="Безопасность аккаунта">
    <p class="text-sm text-slate-500">
      Мы отправим ссылку для сброса на указанный email. Она будет активна в течение 15 минут.
    </p>
    <form class="mt-6 space-y-4" @submit.prevent="submit">
      <Input v-model="email" type="email" label="Email" autocomplete="email" required />
      <Button class="w-full" type="submit">Отправить</Button>
      <RouterLink class="block text-center text-sm text-slate-500" to="/">Назад</RouterLink>
    </form>
    <Modal v-model="successModal" title="Письмо отправлено">
      <p class="text-sm text-slate-600">
        Проверьте почтовый ящик {{ email }} и следуйте инструкции. Если письмо не пришло, попробуйте ещё раз.
      </p>
      <template #footer>
        <Button class="w-full" variant="secondary" @click="successModal = false">Вернуться</Button>
      </template>
    </Modal>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { Button, Input, Modal } from '@esprit/ui';
import AuthLayout from '../components/AuthLayout.vue';

const email = ref('agent@esprit.io');
const successModal = ref(false);

const submit = () => {
  successModal.value = true;
};
</script>
