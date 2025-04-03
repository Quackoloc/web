<script setup lang="ts">
  import { useAuthStore } from '../../core/stores/auth.store.ts';
  import PageName from '../../shared/components/PageName.vue';
  import ColocationLayout from '../../shared/components/ColocationLayout.vue';
  import ProtectedLayout from '../../shared/components/ProtectedLayout.vue';

  const { connectedUser } = useAuthStore();
</script>

<template>
  <div class="h-screen w-screen flex flex-col dark:bg-neutral-950">
    <PageName :page-name="connectedUser?.colocation?.title" />
    <div class="h-full w-full flex">
      <ProtectedLayout />
      <div
        class="w-full h-full rounded-tl-xl border-l border-t border-neutral-300 flex dark:border-neutral-800"
      >
        <ColocationLayout />
        <div class="w-full p-2 bg-neutral-50 dark:bg-neutral-900">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
