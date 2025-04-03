import type { RouteRecordRaw } from 'vue-router';
import { router } from '../../config/router.config.ts';
import { useColocationStore } from '../core/stores/colocation.store.ts';
import { colocationGateway } from '../../config/gateways.config.ts';

function checkIfUserHasColocation() {
  const colocationStore = useColocationStore();
  if (!colocationStore.colocations.length) {
    void router.push('/onboarding');
  }
}

function checkIfUserHasNoColocation() {
  const colocationStore = useColocationStore();
  if (colocationStore.colocations.length) {
    void router.push('/app');
  }
}

async function checkIfColocationStoreHasBeenInitialized() {
  const colocationStore = useColocationStore();
  if (!colocationStore.colocationLoaded) {
    const colocations = await colocationGateway.get();
    colocationStore.setColocations([colocations]);
  }
  return true;
}

export const protectedRoutes: Readonly<RouteRecordRaw[]> = [
  {
    path: '/app',
    component: () => import('./protected/App.vue'),
    meta: { requiresAuth: true },
    beforeEnter: [checkIfColocationStoreHasBeenInitialized, checkIfUserHasColocation],
    children: [
      {
        path: 'tasks',
        component: () => import('./protected/Tasks.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'shared-expenses',
        component: () => import('./protected/SharedExpenses.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'settings',
        component: () => import('./protected/ColocationSettings.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'members',
        component: () => import('./protected/ColocationMembers.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'documents',
        component: () => import('./protected/ColocationDocuments.vue'),
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: '/onboarding',
    component: () => import('./protected/Onboarding.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: 'create',
        component: () => import('./protected/CreateColocation.vue'),
        meta: { requiresAuth: true },
        beforeEnter: checkIfUserHasNoColocation,
      },
      {
        path: 'join',
        component: () => import('./protected/JoinColocation.vue'),
        meta: { requiresAuth: true },
        beforeEnter: checkIfUserHasNoColocation,
      },
    ],
  },
];
