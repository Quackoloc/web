<script setup lang="ts">
  import { useRoute } from 'vue-router';
  import { computed } from 'vue';
  import { AppRouteNamesEnum } from '../../enums/app-route-names.enum.ts';

  const route = useRoute();

  const routeName = computed(() => {
    switch (route.name) {
      case AppRouteNamesEnum.DOCUMENTS:
        return 'Documents';
      case AppRouteNamesEnum.TASKS:
        return 'Tâches ménagères';
      case AppRouteNamesEnum.SHARED_EXPENSES:
        return 'Dépenses communes';
      case AppRouteNamesEnum.SETTINGS:
        return 'Paramètres';
      default:
        return "Vue d'ensemble";
    }
  });
</script>

<template>
  <div class="h-[calc(100vh-7.5rem)] overflow-y-auto">
    <router-view />
  </div>
</template>

<style scoped></style>
