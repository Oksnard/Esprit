import { defineStore } from 'pinia';
import { authService } from '@login/app/providers/api';
import { appConfig } from '@login/app/config';

type AuthStatus = 'idle' | 'pending' | 'success' | 'error';
type AuthChannel = 'site' | 'game';

interface AuthState {
  status: AuthStatus;
  error?: string;
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({ status: 'idle', error: undefined }),
  actions: {
    setStatus(status: AuthStatus) {
      this.status = status;
    },
    clearError() {
      this.error = undefined;
    },
    async exchangeCode(code: string, channel: AuthChannel) {
      this.setStatus('pending');
      this.clearError();
      try {
        await authService.exchangeCode({ code, channel });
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
