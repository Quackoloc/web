<script setup lang="ts">
  import AppDock from '../ui/AppDock.vue';
  import AppNavbar from '../ui/AppNavbar.vue';
  import { AppRouteNamesEnum } from '../../enums/app-route-names.enum.ts';
  import { useColocationStore } from '../../features/colocations/stores/colocation.store.ts';

  const colocationStore = useColocationStore();
</script>

<template>
  <div class="w-screen h-screen flex">
    <div class="bg-base-200 flex-1"></div>
    <div class="flex w-[1100px]">
      <div class="hidden lg:flex bg-base-200 h-full overflow-y-auto pt-10 flex-col gap-2 pr-4">
        <p class="mt-3 text-description pl-1">{{ colocationStore.selectedColocation?.title }}</p>
        <ul class="menu rounded-box ml-auto p-0 gap-1 w-[240px]">
          <li>
            <RouterLink
              :to="{ name: AppRouteNamesEnum.TASKS }"
              :class="{ 'menu-active': $route.name === AppRouteNamesEnum.TASKS }"
              class="font-semibold"
            >
              Tâches ménagères
            </RouterLink>
          </li>
          <li class="menu-disabled"><a class="font-semibold">Liste des courses</a></li>
          <li>
            <RouterLink
              :to="{ name: AppRouteNamesEnum.SETTINGS }"
              :class="{ 'menu-active': $route.name === AppRouteNamesEnum.SETTINGS }"
              class="font-semibold"
              >Paramètres
            </RouterLink>
          </li>
        </ul>
      </div>

      <div class="flex flex-col w-full lg:w-[860px] lg:pt-10 lg:px-10">
        <AppNavbar />
        <div class="flex-1 overflow-y-auto">
          <RouterView />
        </div>
      </div>
    </div>
    <div class="bg-base-100 flex-1"></div>
  </div>

  <AppDock />
</template>

<style scoped></style>
