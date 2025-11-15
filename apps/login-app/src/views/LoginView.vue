<template>
  <AuthLayout title="Вход в службу поддержки">
    <form class="space-y-4" @submit.prevent="handleSubmit">
      <Input
        v-model="email"
        label="Email"
        type="email"
        autocomplete="email"
        placeholder="agent@esprit.io"
        required
      />
      <Input
        v-model="password"
        label="Пароль"
        type="password"
        autocomplete="current-password"
        required
        :error="error"
      />
      <div class="flex items-center justify-between text-sm">
        <label class="flex items-center gap-2 text-slate-500">
          <input v-model="rememberMe" type="checkbox" class="rounded border-slate-300 text-brand-500 focus:ring-brand-500" />
          Запомнить меня
        </label>
        <Button
          variant="secondary"
          size="sm"
          type="button"
          class="h-auto bg-transparent px-0 py-0 text-brand-500 hover:bg-transparent hover:text-brand-600 focus-visible:outline-brand-500"
          @click="openForgotModal"
        >
          Забыли пароль?
        </Button>
      </div>
      <Button class="w-full" :is-loading="isPending" type="submit">
        Войти
      </Button>
    </form>

    <Alert v-if="error" class="mt-4" variant="error" dismissible @close="clearError">
      {{ error }}
    </Alert>

    <Modal v-model="forgotModalState" title="Восстановление доступа">
      <p class="text-sm text-slate-600">
        Мы отправили ссылку на {{ email }}. Проверьте почту и следуйте инструкции для смены пароля.
      </p>
      <template #footer>
        <Button class="w-full" variant="secondary" @click="forgotModal.close()">Понятно</Button>
      </template>
    </Modal>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Alert, Button, Input, Modal, useModalState } from '@esprit/ui';
import AuthLayout from '../components/AuthLayout.vue';
import { tokenManager } from '@login/app/providers/api';
import { useAuthRedirect } from '../composables/useAuthRedirect';
import { useLoginForm } from '../composables/useLoginForm';

const { email, password, error, isPending, submit, clearError } = useLoginForm();
const rememberMe = ref(false);
const forgotModal = useModalState();
const forgotModalState = forgotModal.isOpen;
const openForgotModal = () => forgotModal.open();
const { go: redirectToSupport } = useAuthRedirect();

const handleSubmit = async () => {
  await submit();
  if (rememberMe.value) {
    localStorage.setItem('esprit::remember', email.value);
  } else {
    localStorage.removeItem('esprit::remember');
  }
};

onMounted(() => {
  const savedEmail = localStorage.getItem('esprit::remember');
  if (savedEmail) {
    email.value = savedEmail;
    rememberMe.value = true;
  }
  if (tokenManager.getToken()) {
    redirectToSupport();
  }
});
</script>
