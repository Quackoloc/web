import Landing from './landing.vue';
import type { RouteRecordRaw } from 'vue-router';

export const publicRoutes: Readonly<RouteRecordRaw[]> = [
  { path: '', component: Landing },
  {
    path: '/login',
    component: () => import('./login.vue'),
  },
  {
    path: '/register',
    component: () => import('./register.vue'),
  },
];
