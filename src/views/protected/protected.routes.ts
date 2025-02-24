import type { RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '../../core/store/auth.store.ts';
import { router } from '../../config/router.config.ts';

export function checkIfUserHasColocation() {
  const authStore = useAuthStore();
  const user = authStore.connectedUser;
  if (!user?.colocation) {
    void router.push('/onboarding');
  }
}

export const protectedRoutes: Readonly<RouteRecordRaw[]> = [
  {
    path: '/app',
    component: () => import('./dashboard/index.vue'),
    meta: { requiresAuth: true },
    beforeEnter: checkIfUserHasColocation,
  },
  {
    path: '/onboarding',
    component: () => import('./onboarding/index.vue'),
    meta: { requiresAuth: true },
  },
];
