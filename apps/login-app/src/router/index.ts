import { createRouter, createWebHistory } from 'vue-router';
import { routes } from './routes';
import { installGuestGuard } from './guards';

const router = createRouter({
  history: createWebHistory(),
  routes
});

installGuestGuard(router);

export default router;
