<script setup lang="ts">
  import { useTranslate } from '../../../composables/use-translate.composable.ts';

  defineProps<{
    description: string;
  }>();

  const { translate } = useTranslate();
</script>

<template>
  <div class="bg-base-200 p-4 rounded-xl flex flex-col gap-2">
    <p>{{ translate('tasks.description.label') }}</p>
    <p class="text-description text-sm">{{ description }}</p>
  </div>
</template>

<style scoped></style>
