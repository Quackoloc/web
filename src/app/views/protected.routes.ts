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
    component: () => import('./protected/Colocations.vue'),
    meta: { requiresAuth: true },
    beforeEnter: [checkIfColocationStoreHasBeenInitialized, checkIfUserHasColocation],
  },
];
