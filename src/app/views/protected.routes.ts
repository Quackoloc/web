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

async function checkIfColocationStoreHasBeenInitialized() {
  const colocationStore = useColocationStore();
  if (!colocationStore.colocationLoaded) {
    const colocations = await colocationGateway.get();
    colocationStore.setColocations([colocations]);
    colocationStore.setColocationLoaded(true);
  }
  return true;
}

export const protectedRoutes: Readonly<RouteRecordRaw[]> = [
  {
    path: '/colocations',
    component: () => import('../shared/layouts/ProtectedLayout.vue'),
    meta: { requiresAuth: true },
    beforeEnter: [checkIfColocationStoreHasBeenInitialized, checkIfUserHasColocation],
    children: [
      {
        path: '',
        component: () => import('./protected/Colocations.vue'),
      },
      {
        path: ':colocationId',
        component: () => import('./protected/Colocation.vue'),
        beforeEnter: [checkIfColocationStoreHasBeenInitialized, checkIfUserHasColocation],
        meta: { requiresAuth: true },
        children: [
          {
            path: '',
            component: () => import('./protected/ColocationOverview.vue'),
            meta: { requiresAuth: true },
          },
          {
            path: 'documents',
            component: () => import('./protected/ColocationDocuments.vue'),
            meta: { requiresAuth: true },
          },
          {
            path: 'settings',
            component: () => import('./protected/ColocationSettings.vue'),
            meta: { requiresAuth: true },
          },
        ],
      },
    ],
  },
];
