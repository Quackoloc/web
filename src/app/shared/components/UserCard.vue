<script setup lang="ts">
  import type { DropdownMenuItem } from '@nuxt/ui';
  import { ref } from 'vue';
  import { useAuthStore } from '../../core/stores/auth.store.ts';
  import { useColorMode } from '@vueuse/core';

  const { connectedUser } = useAuthStore();
  const mode = useColorMode();

  const items = ref<DropdownMenuItem[][]>([
    [
      {
        label: connectedUser?.firstname + ' ' + connectedUser?.lastname,
        avatar: {
          src: connectedUser?.avatar,
        },
        type: 'label',
      },
    ],
    [
      {
        label: 'Profile',
        icon: 'i-lucide-user',
      },
      {
        label: mode.value === 'dark' ? 'Light mode' : 'Dark mode',
        icon: mode.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun',
        onSelect() {
          mode.value = mode.value === 'dark' ? 'light' : 'dark';
        },
      },
      {
        label: 'Support',
        icon: 'i-lucide-life-buoy',
        to: '/components/dropdown-menu',
      },
    ],
    [
      {
        label: 'Logout',
        icon: 'i-lucide-log-out',
        kbds: ['shift', 'meta', 'q'],
      },
    ],
  ]);
</script>

<template>
  <UDropdownMenu
    :items="items"
    :ui="{
      content: 'w-48',
    }"
  >
    <button class="w-full flex items-center gap-2 p-1">
      <UAvatar size="xl" :src="connectedUser?.avatar" />
    </button>
  </UDropdownMenu>
</template>
