<script setup lang="ts">
  import { useTranslate } from '../composables/use-translate.composable.ts';
  import ColocationCard from './ColocationCard.vue';
  import { computed } from 'vue';
  import { useRoute } from 'vue-router';

  const { translate } = useTranslate();
  const route = useRoute();

  const colocationId = computed(() => route.params.colocationId);
</script>

<template>
  <div class="flex flex-col gap-2">
    <ColocationCard />
    <div class="flex flex-col">
      <UButton
        variant="ghost"
        color="neutral"
        icon="i-lucide-house"
        :label="translate('layout.overview')"
        to=""
      />
      <UButton
        variant="ghost"
        color="neutral"
        icon="i-lucide-banknote-arrow-down"
        :label="translate('layout.shared-expenses')"
        to="shared-expenses"
      />
      <UButton
        variant="ghost"
        color="neutral"
        icon="i-lucide-users"
        :label="translate('layout.members')"
        to="members"
      />
      <UButton
        variant="ghost"
        color="neutral"
        icon="i-lucide-folder-open"
        :label="translate('layout.documents')"
        to="documents"
      />
      <UButton
        variant="ghost"
        color="neutral"
        icon="i-lucide-settings"
        :label="translate('layout.settings')"
        to="settings"
      />
    </div>
  </div>
</template>

<style scoped></style>
