import { publicRoutes } from '../views/public/public.routes.ts';
import { protectedRoutes } from '../views/protected/protected.routes.ts';
import { createRouter, createWebHistory } from 'vue-router';

const routes = [...publicRoutes, ...protectedRoutes];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
