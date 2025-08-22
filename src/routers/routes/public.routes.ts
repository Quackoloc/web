import type { RouteRecordRaw } from 'vue-router';
import { AppRouteNamesEnum } from '../../enums/app-route-names.enum.ts';

export const publicRoutes: Readonly<RouteRecordRaw[]> = [
  {
    path: '',
    redirect: '/login',
  },
  {
    path: '/login',
    component: () => import('../../features/auth/pages/LoginPage.vue'),
    name: AppRouteNamesEnum.LOGIN,
    meta: { requiresGuest: true },
  },
  {
    path: '/register',
    component: () => import('../../features/auth/pages/RegisterPage.vue'),
    name: AppRouteNamesEnum.REGISTER,
    meta: { requiresGuest: true },
  },
  {
    path: '/404',
    name: 'Not found',
    component: () => import('../../pages/404Page.vue'),
  },
];
