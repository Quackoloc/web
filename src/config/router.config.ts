import { publicRoutes } from '../app/views/public.routes.ts';
import { protectedRoutes } from '../app/views/protected.routes.ts';
import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../app/core/stores/auth.store.ts';

const routes = [...publicRoutes, ...protectedRoutes];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _, next) => {
  const authStore = useAuthStore();
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login');
  } else if (to.meta.requiresGuest && authStore.isAuthenticated) {
    next('/colocations');
  } else {
    next();
  }
});
