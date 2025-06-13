import { publicRoutes } from '../app/views/public.routes.ts';
import { protectedRoutes } from '../app/views/protected.routes.ts';
import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../app/core/stores/auth.store.ts';
import { useColocationStore } from '../app/core/stores/colocation.store.ts';

const routes = [...publicRoutes, ...protectedRoutes];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _, next) => {
  const authStore = useAuthStore();
  const colocationStore = useColocationStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next('/login');
  }

  if (to.meta.requiresColocation && colocationStore.colocations.length === 0) {
    return next('/onboarding');
  }

  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    return next('/colocations');
  }
  next();
});
