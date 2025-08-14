<script setup lang="ts">
  import { Cog6ToothIcon, RectangleStackIcon } from '@heroicons/vue/24/outline';
  import { computed } from 'vue';
  import { useRouter } from 'vue-router';
  import { useColocationStore } from '../../features/colocations/stores/colocation.store.ts';
  import { AppRouteNamesEnum } from '../../enums/app-route-names.enum.ts';

  const colocationStore = useColocationStore();
  const router = useRouter();

  const activeTab = computed(() => {
    if (router.currentRoute.value.name === 'documents') {
      return 'documents';
    } else if (router.currentRoute.value.name === 'tasks') {
      return 'tasks';
    } else if (router.currentRoute.value.name === 'settings') {
      return 'settings';
    }
    return 'overview';
  });
</script>

<template>
  <div class="dock dock-xl lg:hidden">
    <!--    <router-link-->
    <!--      :to="`/colocations/${colocationStore.selectedColocation?.id}`"-->
    <!--      :class="{ 'dock-active': activeTab === 'overview' }"-->
    <!--    >-->
    <!--      <HomeIcon class="h-6 w-6" />-->
    <!--    </router-link>-->

    <router-link
      :to="`/colocations/${colocationStore.selectedColocation?.id}/tasks`"
      :class="{ 'dock-active': activeTab === 'tasks' }"
    >
      <RectangleStackIcon class="h-6 w-6" />
    </router-link>

    <router-link
      :to="{ name: AppRouteNamesEnum.TASKS }"
      :class="{ 'dock-active': activeTab === 'tasks' }"
    >
      <RectangleStackIcon class="h-6 w-6" />
    </router-link>

    <!--    <router-link-->
    <!--      :to="`/colocations/${colocationStore.selectedColocation?.id}/documents`"-->
    <!--      :class="{ 'dock-active': activeTab === 'documents' }"-->
    <!--    >-->
    <!--      <FolderIcon class="h-6 w-6" />-->
    <!--    </router-link>-->

    <router-link
      :to="{ name: AppRouteNamesEnum.SETTINGS }"
      :class="{ 'dock-active': activeTab === 'settings' }"
    >
      <Cog6ToothIcon class="h-6 w-6" />
    </router-link>
  </div>
</template>

<style scoped></style>
