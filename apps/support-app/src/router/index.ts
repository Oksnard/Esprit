import { createRouter, createWebHistory } from 'vue-router';
import { routes } from './routes';
import { installAuthGuard } from '@support/app/guards/authGuard';

const router = createRouter({
  history: createWebHistory(),
  routes
});

installAuthGuard(router);

export default router;
