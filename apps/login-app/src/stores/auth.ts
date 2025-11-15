import { defineStore } from 'pinia';
import { authService } from '@login/app/providers/api';
import { appConfig } from '@login/app/config';

type AuthStatus = 'idle' | 'pending' | 'success' | 'error';

interface AuthState {
  status: AuthStatus;
  error?: string;
}

const validCredentials = {
  email: 'agent@esprit.io',
  password: '123456'
} as const;

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({ status: 'idle', error: undefined }),
  actions: {
    setStatus(status: AuthStatus) {
      this.status = status;
    },
    clearError() {
      this.error = undefined;
    },
    async login(email: string, password: string) {
      this.setStatus('pending');
      this.clearError();
      try {
        if (email !== validCredentials.email || password !== validCredentials.password) {
          throw new Error('Неверный email или пароль');
        }
        await authService.login({ email, password });
        this.setStatus('success');
      } catch (error) {
        this.setStatus('error');
        this.error = error instanceof Error ? error.message : 'Не удалось выполнить вход';
        throw error;
      }
    },
    redirectAfterLogin() {
      const redirect = new URLSearchParams(window.location.search).get('redirect');
      window.location.href = redirect ?? appConfig.supportAppUrl;
    }
  }
});
