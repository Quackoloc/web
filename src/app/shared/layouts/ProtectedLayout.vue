<script setup lang="ts">
  import { useColocationStore } from '../../core/stores/colocation.store.ts';
  import { Bars3Icon, Cog6ToothIcon, FolderIcon, HomeIcon } from '@heroicons/vue/24/outline';
  import { useRouter } from 'vue-router';
  import { useAuthStore } from '../../core/stores/auth.store.ts';

  const router = useRouter();

  const colocationStore = useColocationStore();
  const authStore = useAuthStore();

  const setSelectedColocation = (colocationId: number) => {
    colocationStore.setSelectedColocation(colocationId);
    router.push(`/colocations/${colocationId}`);
  };

  const logout = () => {
    authStore.logout();
    router.push('/login');
  };
</script>

<template>
  <div class="drawer lg:drawer-open">
    <input id="my-drawer" type="checkbox" class="drawer-toggle" />
    <div class="drawer-content">
      <!-- Page content here -->
      <div class="navbar bg-base-100 shadow-sm lg:hidden">
        <div class="flex-none">
          <label for="my-drawer" class="btn btn-ghost btn-circle lg:hidden">
            <Bars3Icon class="h-6 w-6" />
          </label>
        </div>
        <div class="flex-1">
          <a class="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div class="flex-none"></div>
      </div>
      <router-view />
    </div>
    <div class="drawer-side">
      <label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
      <div
        class="menu bg-base-200 text-base-content min-h-full w-80 p-4 flex flex-col justify-between"
      >
        <ul v-if="!colocationStore.selectedColocation">
          <!-- Sidebar content here -->
          <li v-for="colocation in colocationStore.colocations" :key="colocation.id">
            <a @click="setSelectedColocation(colocation.id)">
              {{ colocation.title }}
            </a>
          </li>
        </ul>
        <ul v-if="colocationStore.selectedColocation">
          <!-- Sidebar content here -->
          <li>
            <router-link :to="`/colocations/${colocationStore.selectedColocation?.id}`">
              <HomeIcon class="h-6 w-6" />
              Vue d'ensemble
            </router-link>
          </li>
          <li>
            <router-link :to="`/colocations/${colocationStore.selectedColocation?.id}/documents`">
              <FolderIcon class="h-6 w-6" />
              Documents
            </router-link>
          </li>
          <li>
            <router-link :to="`/colocations/${colocationStore.selectedColocation?.id}/settings`">
              <Cog6ToothIcon class="h-6 w-6" />
              Paramètres
            </router-link>
          </li>
        </ul>
        <button class="btn" @click="logout">Se déconnecter</button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
