<script setup lang="ts">
  import { useAuthStore } from '../../features/auth/stores/auth.store.ts';
  import AppDock from '../ui/AppDock.vue';
  import { useRouter } from 'vue-router';
  import AppNavbar from '../ui/AppNavbar.vue';

  const authStore = useAuthStore();
  const router = useRouter();

  const logout = async () => {
    await authStore.logout();
    void router.push('/login');
  };
</script>

<template>
  <div class="drawer drawer-end">
    <input id="my-drawer" type="checkbox" class="drawer-toggle" />
    <div class="drawer-content">
      <AppNavbar />
      <div class="overflow-y-auto">
        <RouterView />
      </div>
    </div>
    <div class="drawer-side">
      <!-- disable eslint rule because this input is use in another component so it's not an error -->
      <!-- eslint-disable-next-line vuejs-accessibility/label-has-for -->
      <label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
      <div class="menu bg-base-200 text-base-content min-h-full w-80 px-4 flex flex-col">
        <button class="btn" @click="logout">Se déconnecter</button>
      </div>
    </div>
  </div>

  <AppDock />
</template>

<style scoped></style>
