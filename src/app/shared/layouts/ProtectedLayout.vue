<script setup lang="ts">
  import { useColocationStore } from '../../core/stores/colocation.store.ts';
  import {
    Bars3Icon,
    ChevronUpDownIcon,
    Cog6ToothIcon,
    FolderIcon,
    HomeIcon,
  } from '@heroicons/vue/24/outline';
  import { useRouter } from 'vue-router';
  import { useAuthStore } from '../../core/stores/auth.store.ts';
  import { computed } from 'vue';
  import LogoAppName from '../components/LogoAppName.vue';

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

  const activeTab = computed(() => {
    if (router.currentRoute.value.name === 'overview') {
      return 'overview';
    } else if (router.currentRoute.value.name === 'documents') {
      return 'documents';
    } else if (router.currentRoute.value.name === 'settings') {
      return 'settings';
    }
  });
</script>

<template>
  <div class="drawer lg:drawer-open">
    <input id="my-drawer" type="checkbox" class="drawer-toggle" />
    <div class="drawer-content">
      <!-- Page content here -->
      <div class="navbar bg-base-100 shadow-sm lg:hidden">
        <div class="navbar-start">
          <label for="my-drawer" class="btn btn-ghost btn-circle lg:hidden">
            <Bars3Icon class="h-6 w-6" />
          </label>
        </div>
        <div class="navbar-center">
          <LogoAppName />
        </div>
        <div class="navbar-end"></div>
      </div>
      <router-view />
    </div>
    <div class="drawer-side">
      <label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
      <div
        class="menu bg-base-100 text-base-content min-h-full w-80 px-2 flex flex-col border-r border-r-base-300"
      >
        <div class="hidden lg:block">
          <LogoAppName />
          <hr class="text-base-300 my-2" />
        </div>
        <button
          class="flex items-center gap-2 px-2 py-2 rounded-xl hover:bg-base-200 cursor-pointer mb-3"
        >
          <img
            class="w-8 h-8 rounded-md"
            :src="colocationStore.selectedColocation?.backgroundImage"
            alt="Colocation Background"
          />
          <p class="font-medium">{{ colocationStore.selectedColocation?.title }}</p>
          <ChevronUpDownIcon class="ml-auto w-6 h-6" />
        </button>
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
            <router-link
              :to="`/colocations/${colocationStore.selectedColocation?.id}`"
              :class="{ 'bg-base-200': activeTab === 'overview' }"
            >
              <HomeIcon class="h-6 w-6" />
              <p>Vue d'ensemble</p>
            </router-link>
          </li>
          <li>
            <router-link
              :to="`/colocations/${colocationStore.selectedColocation?.id}/documents`"
              :class="{ 'bg-base-200': activeTab === 'documents' }"
            >
              <FolderIcon class="h-6 w-6" />
              <p>Documents</p>
            </router-link>
          </li>
          <li>
            <router-link
              :to="`/colocations/${colocationStore.selectedColocation?.id}/settings`"
              :class="{ 'bg-base-200': activeTab === 'settings' }"
            >
              <Cog6ToothIcon class="h-6 w-6" />
              <p>Paramètres</p>
            </router-link>
          </li>
        </ul>
        <button class="btn mt-auto" @click="logout">Se déconnecter</button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
