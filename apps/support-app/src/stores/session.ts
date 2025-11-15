import { defineStore } from 'pinia';
import { authService } from '../app/providers/api';
import { appConfig } from '../app/config';

type SessionStatus = 'idle' | 'authenticating' | 'authenticated' | 'error';

interface UserProfile {
  email: string;
  role: 'agent' | 'admin';
}

interface SessionState {
  user: UserProfile | null;
  status: SessionStatus;
}

const defaultUser: UserProfile = { email: 'agent@esprit.io', role: 'agent' };

export const useSessionStore = defineStore('session', {
  state: (): SessionState => ({
    user: null,
    status: 'idle'
  }),
  actions: {
    setStatus(status: SessionStatus) {
      this.status = status;
    },
    setUser(user: UserProfile | null) {
      this.user = user;
    },
    clear() {
      this.setUser(null);
      this.setStatus('idle');
    },
    bootstrap(user: UserProfile = defaultUser) {
      if (!this.user) {
        this.setUser(user);
      }
      if (this.status === 'idle') {
        this.setStatus('authenticated');
      }
    },
    async logout() {
      this.setStatus('authenticating');
      try {
        await authService.logout();
      } finally {
        this.clear();
        window.location.href = appConfig.loginAppUrl;
      }
    }
  }
});
