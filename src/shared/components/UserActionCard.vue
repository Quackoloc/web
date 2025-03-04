<script setup lang="ts">
  import { useAuthStore } from '../../core/store/auth.store.ts';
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
  <div class="dropdown dropdown-right dropdown-end">
    <div tabindex="0" role="button">
      <img
        :src="connectedUser?.avatar"
        alt="avatar"
        class="w-full aspect-square rounded-full border border-neutral-300"
      />
    </div>
    <ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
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
    </ul>
  </div>
</template>

<style scoped></style>
