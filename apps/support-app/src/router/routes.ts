import type { RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('../views/DashboardView.vue')
  },
  {
    path: '/tickets/:id',
    name: 'ticket-details',
    component: () => import('../views/TicketDetailsView.vue'),
    props: true
  }
];
