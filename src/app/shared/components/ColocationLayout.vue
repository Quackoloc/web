<script setup lang="ts">
  import { useTranslate } from '../composables/use-translate.composable.ts';
  import ColocationCard from './ColocationCard.vue';

  const { translate } = useTranslate();
</script>

<template>
  <div
    class="rounded-tl-xl min-w-80 flex flex-col gap-0.5 border-r border-neutral-300 dark:border-0"
  >
    <div class="border-b border-neutral-300 dark:border-neutral-800 p-2">
      <ColocationCard />
    </div>
    <div class="flex flex-col p-2">
      <UButton
        variant="ghost"
        color="neutral"
        icon="i-lucide-house"
        :label="translate('layout.overview')"
        to="/app/tasks"
      />
      <UButton
        variant="ghost"
        color="neutral"
        icon="i-lucide-banknote-arrow-down"
        :label="translate('layout.shared-expenses')"
        to="/app/shared-expenses"
      />
      <UButton
        variant="ghost"
        color="neutral"
        icon="i-lucide-folder-open"
        :label="translate('layout.documents')"
        to="/app/documents"
      />
      <UButton
        variant="ghost"
        color="neutral"
        icon="i-lucide-settings"
        :label="translate('layout.settings')"
        to="/app/settings"
      />
      <UButton
        variant="ghost"
        color="neutral"
        icon="i-lucide-users"
        :label="translate('layout.members')"
        to="/app/settings"
      />
    </div>
  </div>
</template>

<style scoped></style>
