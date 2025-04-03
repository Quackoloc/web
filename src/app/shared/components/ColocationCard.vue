<script setup lang="ts">
  import { useColocationStore } from '../../core/stores/colocation.store.ts';

  const { selectedColocation } = useColocationStore();
</script>

<template>
  <div class="flex flex-col bg-neutral-100 dark:bg-neutral-800 rounded">
    <img
      :src="selectedColocation?.backgroundImage"
      alt="background"
      class="rounded-t object-cover h-28"
    />
    <h1 class="font-semibold p-2">{{ selectedColocation?.title }}</h1>
  </div>
</template>

<style scoped></style>
