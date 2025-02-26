<script setup lang="ts">
  import LayoutProtected from '../../shared/components/LayoutProtected.vue';
</script>

<template>
  <div class="flex h-[100vh] w-[100-vw]">
    <LayoutProtected />
    <router-view />
  </div>
</template>

<style scoped></style>
