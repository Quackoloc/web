<script setup lang="ts">
  import UserActionCard from './UserActionCard.vue';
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
  import UserButton from './UserButton.vue';

  const { colocation } = colocationStore;

  const navigateTo = (path: string) => {
    router.push(path);
  };
</script>

<template>
  <div class="w-20 h-full p-4 border-r flex flex-col justify-between">
    <div>
      <ColocationImageButton
        :image-url="colocation.backgroundImage"
        :colocation-name="colocation.title"
      />
      <div class="h-px w-full bg-neutral-200 my-4"></div>
      <UserButton v-for="member in colocation.members" :user="member" />
    </div>

    <UserActionCard />
  </div>
  <div class="min-w-64 h-full py-4 flex flex-col">
    <div class="px-4 mb-4">
      <p class="font-bold">{{ colocation.title }}</p>
    </div>

    <ul class="px-2 menu rounded-box w-full p-0">
      <li @click="navigateTo('/app/tasks')">
        <a class="p-2 text-neutral-600">
          <HomeIcon class="h-5 w-5" />
          Répartitions des tâches
        </a>
      </li>
      <li @click="navigateTo('/app/shared-expenses')">
        <a class="p-2 text-neutral-600">
          <BanknotesIcon class="h-5 w-5" />
          Dépenses partagées
        </a>
      </li>
    </ul>
    <div class="h-px w-full bg-neutral-200 my-4"></div>
    <ul class="px-2 menu rounded-box w-full p-0">
      <li @click="navigateTo('/app/members')">
        <a class="p-2 text-neutral-600">
          <UserIcon class="h-5 w-5" />
          Membres
        </a>
      </li>
      <li @click="navigateTo('/app/documents')">
        <a class="p-2 text-neutral-600">
          <DocumentIcon class="h-5 w-5" />
          Documents
        </a>
      </li>
      <li @click="navigateTo('/app/settings')">
        <a class="p-2 text-neutral-600">
          <Cog6ToothIcon class="h-5 w-5" />
          Paramètres
        </a>
      </li>
    </ul>
    <div class="h-px w-full bg-neutral-200 my-4"></div>
  </div>
</template>

<style scoped></style>
