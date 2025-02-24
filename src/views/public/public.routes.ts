import type { RouteRecordRaw } from 'vue-router';

export const publicRoutes: Readonly<RouteRecordRaw[]> = [
  { path: '', redirect: '/login' },
  {
    path: '/login',
    component: () => import('./login/Login.vue'),
    meta: { requiresGuest: true },
  },
  {
    path: '/register',
    redirect: '/login',
    meta: { requiresGuest: true },
  },
];
