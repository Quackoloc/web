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

    const firstColocationId = colocationStore.colocations[0].id;
    colocationStore.setSelectedColocation(firstColocationId);
  }
  return true;
}

async function redirectToFirstColocation() {
  const colocationStore = useColocationStore();
  if (colocationStore.colocations.length > 0) {
    const firstColocationId = colocationStore.colocations[0].id;
    colocationStore.setSelectedColocation(firstColocationId);
    
    void router.push(`/colocations/${colocationStore.selectedColocation?.id}`);
  }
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
        beforeEnter: [redirectToFirstColocation],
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
            name: 'overview',
            meta: { requiresAuth: true },
          },
          {
            path: 'documents',
            component: () => import('./protected/ColocationDocuments.vue'),
            name: 'documents',
            meta: { requiresAuth: true },
          },
          {
            path: 'settings',
            component: () => import('./protected/ColocationSettings.vue'),
            name: 'settings',
            meta: { requiresAuth: true },
          },
        ],
      },
    ],
  },
];
