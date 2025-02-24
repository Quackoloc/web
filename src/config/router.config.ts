import { publicRoutes } from '../views/public/public.routes.ts';
import { protectedRoutes } from '../views/protected/protected.routes.ts';
import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../core/store/auth.store.ts';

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
    next('/app');
  } else {
    next();
  }
});
