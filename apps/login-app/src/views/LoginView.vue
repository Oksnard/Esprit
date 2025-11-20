<template>
  <AuthLayout title="Безопасный вход">
    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white/70 p-6">
      <p class="text-sm text-slate-600">
        {{ description }}
      </p>
      <Button class="w-full" :is-loading="isPending" @click="startAuth">
        {{ cta }}
      </Button>
      <Alert v-if="error" variant="error" dismissible @close="clearError">
        {{ error }}
      </Alert>
    </section>
  </AuthLayout>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { Alert, Button } from '@esprit/ui';
import AuthLayout from '../components/AuthLayout.vue';
import { useAuthRedirect } from '../composables/useAuthRedirect';
import { useOneTimeCode } from '../composables/useOneTimeCode';
import { useAuthCheck } from '../composables/useAuthCheck';

const { go: redirectToSupport } = useAuthRedirect();
const { error, isPending, startAuth, exchangeIfPresent, clearError, channel } = useOneTimeCode();
const { check, isGuest } = useAuthCheck();

const description = computed(() => {
  if (isGuest.value) {
    return 'Вы вошли как гость. Для полного доступа требуется авторизация.';
  }
  return channel.value === 'game'
    ? 'Для входа через мобильную игру мы откроем защищённый портал авторизации.'
    : 'Мы перенаправим вас на корпоративный портал для подтверждения личности.';
});

const cta = computed(() =>
  channel.value === 'game' ? 'Войти через портал игры' : 'Перейти к авторизации'
);

onMounted(async () => {
  const authCheck = check();
  
  // If already authenticated, redirect
  if (authCheck.authenticated) {
    redirectToSupport();
    return;
  }
  
  // If guest mode, show message but don't redirect
  if (authCheck.isGuest) {
    return;
  }
  
  // Try to exchange one-time code if present
  try {
    await exchangeIfPresent();
  } catch {
    // store already populated error
  }
});
</script>
