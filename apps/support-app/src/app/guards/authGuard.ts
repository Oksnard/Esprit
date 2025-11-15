import type { Router } from 'vue-router';
import { tokenManager } from '../providers/api';
import { appConfig } from '../config';
import { useSessionStore } from '@/stores/session';

export const installAuthGuard = (router: Router) => {
  router.beforeEach((to, from, next) => {
    const token = tokenManager.getToken();
    if (!token) {
      const redirect = encodeURIComponent(window.location.href);
      window.location.href = `${appConfig.loginAppUrl}?redirect=${redirect}`;
      return false;
    }

    const session = useSessionStore();
    session.bootstrap();

    next();
  });
};
