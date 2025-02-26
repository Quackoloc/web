import type { RouteRecordRaw } from 'vue-router';
import { router } from '../../config/router.config.ts';
import { colocationStore } from '../../core/store/colocation.store.ts';

function checkIfUserHasColocation() {
  if (!colocationStore.colocation) {
    void router.push('/onboarding');
  }
}

function checkIfUserHasNoColocation() {
  console.log(colocationStore.colocation);
  if (colocationStore.colocation) {
    void router.push('/app');
  }
}

export const protectedRoutes: Readonly<RouteRecordRaw[]> = [
  {
    path: '/app',
    component: () => import('./Board.vue'),
    meta: { requiresAuth: true },
    beforeEnter: checkIfUserHasColocation,
    children: [
      {
        path: 'tasks',
        component: () => import('./Tasks.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'shared-expenses',
        component: () => import('./SharedExpenses.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'settings',
        component: () => import('./ColocationSettings.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'members',
        component: () => import('./ColocationMembers.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'documents',
        component: () => import('./ColocationDocuments.vue'),
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: '/onboarding',
    component: () => import('./Onboarding.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: 'create',
        component: () => import('./CreateColocation.vue'),
        meta: { requiresAuth: true },
        beforeEnter: checkIfUserHasNoColocation,
      },
      {
        path: 'join',
        component: () => import('./JoinColocation.vue'),
        meta: { requiresAuth: true },
        beforeEnter: checkIfUserHasNoColocation,
      },
    ],
  },
];
