import { computed, ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useAuthRedirect } from './useAuthRedirect';

const extractQueryParam = (key: string) => new URLSearchParams(window.location.search).get(key);

export const useLoginForm = () => {
  const store = useAuthStore();
  const { go: redirect } = useAuthRedirect();

  const email = ref(extractQueryParam('email') ?? 'agent@esprit.io');
  const password = ref('123456');

  const status = computed(() => store.status);
  const error = computed(() => store.error);
  const isPending = computed(() => status.value === 'pending');

  const clearError = () => store.clearError();

  const submit = async () => {
    try {
      await store.login(email.value.trim(), password.value);
      redirect();
    } catch (err) {
      // ошибка уже сохранена в сторах
    }
  };

  return {
    email,
    password,
    status,
    error,
    isPending,
    submit,
    clearError
  };
};
