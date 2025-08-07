import type { RouteRecordRaw } from 'vue-router';
import { router } from '../../config/router.config.ts';
import { useColocationStore } from '../../features/colocations/stores/colocation.store.ts';
import { colocationGateway } from '../../config/gateways.config.ts';
import { toRaw } from 'vue';
import { AppRouteNamesEnum } from '../../enums/app-route-names.enum.ts';

function checkIfUserHasColocation() {
  const colocationStore = useColocationStore();
  if (!colocationStore.colocations.length) {
    void router.push('/new-colocation');
  }
}

async function checkIfColocationStoreHasBeenInitialized() {
  const colocationStore = useColocationStore();
  if (!colocationStore.colocationLoaded) {
    const colocations = await colocationGateway.get();
    colocationStore.setColocations(colocations);
    colocationStore.setColocationLoaded(true);

    const rawColocations = toRaw(colocationStore.colocations);

    if (rawColocations.length > 0) {
      colocationStore.setSelectedColocation(colocationStore.colocations[0].id);
    }
  }
  return true;
}

async function redirectToFirstColocation() {
  const colocationStore = useColocationStore();
  if (colocationStore.colocations.length > 0) {
    const firstColocationId = colocationStore.colocations[0].id;
    colocationStore.setSelectedColocation(firstColocationId);

    void router.push(`/colocations/${colocationStore.selectedColocation?.id}/tasks`);
  }
}

export const protectedRoutes: Readonly<RouteRecordRaw[]> = [
  {
    path: '/colocations',
    component: () => import('../../components/layout/ProtectedLayout.vue'),
    meta: { requiresAuth: true },
    beforeEnter: [checkIfColocationStoreHasBeenInitialized, checkIfUserHasColocation],
    children: [
      {
        path: '',
        component: () => import('../../pages/colocations/ColocationPage.vue'),
        beforeEnter: [redirectToFirstColocation],
      },
      {
        path: ':colocationId',
        component: () => import('../../components/layout/ColocationLayout.vue'),
        beforeEnter: [checkIfColocationStoreHasBeenInitialized, checkIfUserHasColocation],
        meta: { requiresAuth: true },
        children: [
          {
            path: '',
            component: () => import('../../pages/colocations/ColocationPage.vue'),
            name: AppRouteNamesEnum.OVERVIEW,
            meta: { requiresAuth: true },
          },
          {
            path: 'tasks',
            component: () => import('../../pages/tasks/ColocationTasks.vue'),
            name: AppRouteNamesEnum.TASKS,
            meta: { requiresAuth: true },
          },
          {
            path: 'documents',
            component: () => import('../../pages/documents/ColocationDocuments.vue'),
            name: AppRouteNamesEnum.DOCUMENTS,
            meta: { requiresAuth: true },
          },
          {
            path: 'settings',
            component: () => import('../../pages/settings/ColocationSettings.vue'),
            name: AppRouteNamesEnum.SETTINGS,
            meta: { requiresAuth: true },
            children: [
              {
                path: 'members',
                component: () => import('../../features/settings/components/MembersSettings.vue'),
                name: AppRouteNamesEnum.SETTINGS_MEMBERS,
                meta: { requiresAuth: true },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: '/settings',
    component: () => import('../../pages/profile/UserSettings.vue'),
    name: AppRouteNamesEnum.USER_SETTINGS,
    meta: { requiresAuth: true },
  },
  {
    path: '/new-colocation',
    component: () => import('../../pages/colocations/NewColocation.vue'),
    meta: { requiresAuth: true },
  },
];
