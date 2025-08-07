<script setup lang="ts">
  import { useRouter } from 'vue-router';
  import { computed } from 'vue';
  import { AppRouteNamesEnum } from '../../enums/app-route-names.enum.ts';
  import SettingsList from '../../features/settings/components/SettingsList.vue';
  import { ChevronLeftIcon } from '@heroicons/vue/24/outline';

  const router = useRouter();

  const hasActiveTab = computed(() => {
    return router.currentRoute.value.name !== AppRouteNamesEnum.SETTINGS;
  });
</script>

<template>
  <template v-if="hasActiveTab">
    <button class="ml-3 btn btn-circle">
      <ChevronLeftIcon class="h-6 w-6" aria-hidden="true" @click="router.back()" />
    </button>
    <RouterView />
  </template>

  <template v-else>
    <SettingsList />
  </template>
</template>

<style scoped></style>
