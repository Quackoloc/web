<script setup lang="ts">
  import { useColocationStore } from '../../core/stores/colocation.store.ts';
  import {
    BanknotesIcon,
    Bars3Icon,
    ChevronUpDownIcon,
    Cog6ToothIcon,
    FolderIcon,
    HomeIcon,
    RectangleStackIcon,
  } from '@heroicons/vue/24/outline';
  import { useRouter } from 'vue-router';
  import { useAuthStore } from '../../core/stores/auth.store.ts';
  import { computed } from 'vue';
  import LogoAppName from '../components/LogoAppName.vue';

  const router = useRouter();

  const colocationStore = useColocationStore();
  const authStore = useAuthStore();

  const logout = async () => {
    await authStore.logout();
    void router.push('/login');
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
    <div class="drawer-side border-r border-base-300">
      <label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
      <div class="menu bg-base-200 text-base-content min-h-full w-80 px-4 flex flex-col">
        <button
          class="flex items-center gap-2 px-2 py-2 rounded-xl hover:bg-base-200 cursor-pointer mb-3 border border-base-200"
        >
          <img
            class="w-9 h-9 rounded-md"
            :src="colocationStore.selectedColocation?.backgroundImage"
            alt="Colocation Background"
          />
          <p class="font-medium">{{ colocationStore.selectedColocation?.title }}</p>
          <ChevronUpDownIcon class="ml-auto w-6 h-6" />
        </button>
        <ul v-if="colocationStore.selectedColocation" class="flex flex-col gap-1">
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
              :to="`/colocations/${colocationStore.selectedColocation?.id}/tasks`"
              :class="{ 'bg-base-200': activeTab === 'overview' }"
            >
              <RectangleStackIcon class="h-6 w-6" />
              <p>Tâches</p>
            </router-link>
          </li>
          <li>
            <router-link
              :to="`/colocations/${colocationStore.selectedColocation?.id}`"
              :class="{ 'bg-base-200': activeTab === 'overview' }"
            >
              <BanknotesIcon class="h-6 w-6" />
              <p>Dépenses communes</p>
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
