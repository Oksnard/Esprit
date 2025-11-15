import type { Router, RouteLocationNormalizedLoaded } from 'vue-router';
import { tokenManager } from '@login/app/providers/api';
import { appConfig } from '@login/app/config';

const resolveRedirect = (route: RouteLocationNormalizedLoaded) => {
  const redirectParam = route.query.redirect;
  if (typeof redirectParam === 'string' && redirectParam.length > 0) {
    return redirectParam;
  }
  return appConfig.supportAppUrl;
};

export const installGuestGuard = (router: Router) => {
  router.beforeEach((to, _from, next) => {
    if (!to.meta.requiresGuest) {
      next();
      return;
    }

    const token = tokenManager.getToken();
    if (!token) {
      next();
      return;
    }

    const target = resolveRedirect(to);
    window.location.href = target;
    next(false);
  });
};
