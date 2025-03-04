<script setup lang="ts">
  import { useAuthStore } from '../../core/store/auth.store.ts';
  import AppDropdown from './AppDropdown.vue';
  import { useTranslate } from '../composables/use-translate.composable.ts';
  import { ArrowLeftStartOnRectangleIcon, Cog6ToothIcon } from '@heroicons/vue/24/outline';

  const authStore = useAuthStore();
  const { translate } = useTranslate();

  const { connectedUser } = authStore;

  const logout = () => {
    authStore.logout();
  };
</script>

<template>
  <AppDropdown positionX="dropdown-right" positionY="dropdown-end">
    <template #button>
      <img
        :src="connectedUser?.avatar"
        alt="avatar"
        class="w-full aspect-square rounded-full border"
      />
    </template>
    <div class="flex items-center gap-2 pb-2">
      <img :src="connectedUser?.avatar" alt="avatar" class="w-10 aspect-square rounded-full" />
      <div class="flex flex-col">
        <p class="font-medium">{{ connectedUser?.firstname }} {{ connectedUser?.lastname }}</p>
        <p class="text-xs text-neutral-500">{{ connectedUser?.email }}</p>
      </div>
    </div>
    <li>
      <a>
        <Cog6ToothIcon class="h-5 w-5" />
        {{ translate('usercard.settings') }}</a
      >
    </li>
    <li @click="logout">
      <a>
        <ArrowLeftStartOnRectangleIcon class="h-5 w-5" />
        {{ translate('usercard.logout') }}
      </a>
    </li>
  </AppDropdown>
</template>

<style scoped></style>
