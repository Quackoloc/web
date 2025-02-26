<script setup lang="ts">
  import UserCard from './UserCard.vue';
  import { colocationStore } from '../../core/store/colocation.store.ts';
  import ColocationImageButton from './ColocationImageButton.vue';
  import {
    BanknotesIcon,
    Cog6ToothIcon,
    DocumentIcon,
    HomeIcon,
    UserIcon,
  } from '@heroicons/vue/24/outline';
  import { router } from '../../config/router.config.ts';

  const { colocation } = colocationStore;

  const navigateTo = (path: string) => {
    router.push(path);
  };
</script>

<template>
  <div class="w-20 bg-base-100 h-full p-4 border-r flex flex-col justify-between">
    <ColocationImageButton
      :image-url="colocation.backgroundImage"
      :colocation-name="colocation.title"
    />
    <UserCard />
  </div>
  <div class="w-64 bg-base-100 h-full p-4 border-r flex flex-col">
    <p class="font-bold mb-4">{{ colocation.title }}</p>
    <ul class="menu rounded-box w-full p-0">
      <li class="menu-title p-0">Ma colocation</li>
      <li>
        <a @click="navigateTo('/app/tasks')">
          <HomeIcon class="h-5 w-5" />
          Répartitions des tâches
        </a>
      </li>
      <li>
        <a @click="navigateTo('/app/shared-expenses')">
          <BanknotesIcon class="h-5 w-5" />
          Dépenses partagées
        </a>
      </li>
    </ul>
    <div class="h-px w-full bg-neutral-200 my-4"></div>
    <ul class="menu rounded-box w-full p-0">
      <li class="menu-title p-0">Gestion</li>
      <li @click="navigateTo('/app/settings')">
        <a>
          <Cog6ToothIcon class="h-5 w-5" />
          Paramètres
        </a>
      </li>
      <li @click="navigateTo('/app/members')">
        <a>
          <UserIcon class="h-5 w-5" />
          Membres
        </a>
      </li>
      <li @click="navigateTo('/app/documents')">
        <a>
          <DocumentIcon class="h-5 w-5" />
          Documents
        </a>
      </li>
    </ul>
    <div class="h-px w-full bg-neutral-200 my-4"></div>
  </div>
</template>

<style scoped></style>
