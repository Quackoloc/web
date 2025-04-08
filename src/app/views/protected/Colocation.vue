<script setup lang="ts">
  import ProtectedLayout from '../../shared/components/ProtectedLayout.vue';
  import { useAuthStore } from '../../core/stores/auth.store.ts';

  const { connectedUser } = useAuthStore();
</script>

<template>
  <div class="md:flex">
    <ProtectedLayout />
    <div class="p-3">
      <router-view />
    </div>
  </div>
</template>

<style scoped></style>
