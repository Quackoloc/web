<script setup lang="ts">
  import PageTitle from './PageTitle.vue';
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
  <div class="navbar p-3 mb-4">
    <PageTitle :title="routeName" />

    <div class="ml-auto">
      <!-- disable eslint rule because this input is use in another component so it's not an error -->
      <!-- eslint-disable-next-line vuejs-accessibility/label-has-for -->
      <label class="avatar avatar-placeholder" for="my-drawer">
        <div class="bg-neutral text-neutral-content w-8 rounded-full">
          <span class="text-xs">UI</span>
        </div>
      </label>
    </div>
  </div>
</template>

<style scoped></style>
