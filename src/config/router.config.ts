import { publicRoutes } from '../routers/routes/public.routes.ts';
import { protectedRoutes } from '../routers/routes/protected.routes.ts';
import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../features/auth/stores/auth.store.ts';
import { useColocationStore } from '../features/colocations/stores/colocation.store.ts';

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
