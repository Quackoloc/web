import type { RouteRecordRaw } from 'vue-router';

export const publicRoutes: Readonly<RouteRecordRaw[]> = [
  {
    path: '',
    redirect: '/login',
  },
  {
    path: '/login',
    component: () => import('../../features/auth/pages/LoginPage.vue'),
    meta: { requiresGuest: true },
  },
  {
    path: '/register',
    redirect: '/login',
    meta: { requiresGuest: true },
  },
  {
    path: '/404',
    name: 'Not found',
    component: () => import('../../pages/404Page.vue'),
  },
];
