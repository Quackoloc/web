<script setup lang="ts">
  defineProps<{
    description: string;
  }>();
</script>

<template>
  <div class="bg-base-200 p-4 rounded-xl flex flex-col gap-2">
    <p>Description de la tâche</p>
    <p class="text-description text-sm">{{ description }}</p>
  </div>
</template>

<style scoped></style>
