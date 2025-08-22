import type { RouteRecordRaw } from 'vue-router';
import { router } from '../../config/router.config.ts';
import { useColocationStore } from '../../features/colocations/stores/colocation.store.ts';
import { colocationGateway } from '../../config/gateways.config.ts';
import { toRaw } from 'vue';
import { AppRouteNamesEnum } from '../../enums/app-route-names.enum.ts';
import { useColocationTasksStore } from '../../features/tasks/stores/colocation-tasks.store.ts';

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

async function checkIfColocationTasksStoreHasBeenInitialized() {
  const colocationStore = useColocationStore();
  const colocationTasksStore = useColocationTasksStore();

  if (colocationStore.selectedColocation?.id) {
    colocationTasksStore.setSelectedColocationId(colocationStore.selectedColocation.id);
    await colocationTasksStore.fetchTasks();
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
    name: AppRouteNamesEnum.COLOCATION,
    beforeEnter: [checkIfColocationStoreHasBeenInitialized, checkIfUserHasColocation],
    children: [
      {
        path: '',
        component: () => import('../../features/colocations/pages/ColocationPage.vue'),
        name: 'colocation-page',
        beforeEnter: [redirectToFirstColocation],
      },
      {
        path: ':colocationId',
        component: () => import('../../components/layout/ColocationLayout.vue'),
        beforeEnter: [checkIfColocationStoreHasBeenInitialized, checkIfUserHasColocation],
        name: 'colocation-layout',
        meta: { requiresAuth: true },
        children: [
          {
            path: '',
            component: () => import('../../features/colocations/pages/ColocationPage.vue'),
            name: AppRouteNamesEnum.OVERVIEW,
            meta: { requiresAuth: true },
          },
          {
            path: 'tasks',
            component: () => import('../../features/tasks/pages/ColocationTasks.vue'),
            name: AppRouteNamesEnum.TASKS,
            meta: { requiresAuth: true },
          },
          {
            path: 'settings',
            component: () => import('../../features/settings/pages/ColocationSettings.vue'),
            name: AppRouteNamesEnum.SETTINGS,
            meta: { requiresAuth: true },
            children: [
              {
                path: 'members',
                component: () => import('../../features/settings/components/MembersSettings.vue'),
                name: AppRouteNamesEnum.SETTINGS_MEMBERS,
                meta: { requiresAuth: true },
              },
              {
                path: 'tasks',
                component: () => import('../../features/settings/components/TasksSettings.vue'),
                name: AppRouteNamesEnum.SETTINGS_TASKS,
                meta: { requiresAuth: true },
                beforeEnter: [checkIfColocationTasksStoreHasBeenInitialized],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: '/settings',
    component: () => import('../../features/profile/pages/UserSettings.vue'),
    name: AppRouteNamesEnum.USER_SETTINGS,
    meta: { requiresAuth: true },
  },
  {
    path: '/new-colocation',
    component: () => import('../../features/colocations/pages/NewColocation.vue'),
    meta: { requiresAuth: true },
  },
];
