import type { RouteRecordRaw } from 'vue-router';

export const protectedRoutes: Readonly<RouteRecordRaw[]> = [
  {
    path: '/app',
    component: () => import('./Dashboard.vue'),
    meta: {
      requiresAuth: true,
    },
  },
];
