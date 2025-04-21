<script setup lang="ts">
  import { useColocationStore } from '../../core/stores/colocation.store.ts';

  const colocationStore = useColocationStore();
  const selectedColocation = colocationStore.selectedColocation;
</script>

<template>
  <div class="p-2">
    <router-view />
  </div>
</template>

<style scoped></style>
