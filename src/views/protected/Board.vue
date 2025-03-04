<script setup lang="ts">
  import LayoutProtected from '../../shared/components/LayoutProtected.vue';
</script>

<template>
  <div class="flex h-[100vh] w-[100-vw] bg-neutral-100">
    <LayoutProtected />
    <div class="m-4 p-2 rounded-lg w-full bg-white border border-neutral-300">
      <router-view />
    </div>
  </div>
</template>

<style scoped></style>
