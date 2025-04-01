<script setup lang="ts">
  import LayoutProtected from '../../shared/components/LayoutProtected.vue';
</script>

<template>
  <div class="flex h-[100vh] w-[100-vw] bg-base-200">
    <LayoutProtected />
    <div class="m-4 p-2 rounded-lg w-full bg-base-100 shadow-sm">
      <router-view />
    </div>
  </div>
</template>

<style scoped></style>
