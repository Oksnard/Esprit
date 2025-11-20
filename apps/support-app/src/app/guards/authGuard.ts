import type { Router, RouteLocationNormalized } from 'vue-router';
import { tokenManager } from '../providers/api';
import { appConfig } from '../config';
import { useSessionStore } from '@/stores/session';

const resolveChannel = (route: RouteLocationNormalized) => {
  const channel = route.query?.channel;
  return typeof channel === 'string' && channel.length > 0 ? channel : 'site';
};

export const installAuthGuard = (router: Router) => {
  router.beforeEach((to, from, next) => {
    const token = tokenManager.getToken();
    if (!token) {
      const loginUrl = new URL(appConfig.loginAppUrl);
      loginUrl.searchParams.set('redirect', window.location.href);
      loginUrl.searchParams.set('channel', resolveChannel(to));
      window.location.href = loginUrl.toString();
      return false;
    }

    const session = useSessionStore();
    session.bootstrap();

    next();
  });
};
