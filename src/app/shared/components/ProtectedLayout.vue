<script setup lang="ts">
  import UserCard from './UserCard.vue';
  import { useColorMode } from '@vueuse/core';

  const mode = useColorMode();
</script>

<template>
  <div class="flex flex-col-reverse p-3">
    <UserCard />
  </div>
</template>

<style scoped></style>
