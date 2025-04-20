<script setup lang="ts">
  import { useAuthStore } from '../../core/stores/auth.store.ts';
  import UserButton from '../components/UserButton.vue';

  const { connectedUser } = useAuthStore();
</script>

<template>
  <div class="h-screen w-screen">
    <div class="w-full text- flex justify-between flex-row-reverse py-2 px-3">
      <UserButton />
    </div>
    <router-view />
  </div>
</template>

<style scoped></style>
