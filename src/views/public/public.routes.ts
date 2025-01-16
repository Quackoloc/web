import Landing from './Landing.vue';
import type { RouteRecordRaw } from 'vue-router';

export const publicRoutes: Readonly<RouteRecordRaw[]> = [
  { path: '', component: Landing },
  {
    path: '/login',
    component: () => import('./Login.vue'),
  },
  {
    path: '/register',
    component: () => import('./Register.vue'),
  },
];
