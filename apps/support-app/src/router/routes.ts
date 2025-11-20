import type { RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/tickets'
  },
  {
    path: '/tickets',
    name: 'tickets-dashboard',
    component: () => import('../views/DashboardView.vue')
  },
  {
    path: '/tickets/create',
    name: 'ticket-create',
    component: () => import('../views/TicketCreateView.vue')
  },
  {
    path: '/tickets/success',
    name: 'ticket-success',
    component: () => import('../views/TicketSuccessView.vue')
  },
  {
    path: '/tickets/:id',
    name: 'ticket-details',
    component: () => import('../views/TicketDetailsView.vue'),
    props: true
  }
];
