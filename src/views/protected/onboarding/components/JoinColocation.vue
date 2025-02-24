<script setup lang="ts">
  import { useTranslate } from '../../../../shared/composables/use-translate.composable.ts';
  import AppTextInput from '../../../../shared/components/AppTextInput.vue';
  import { ref } from 'vue';
  import { useRouter } from 'vue-router';

  const { translate } = useTranslate();
  const router = useRouter();

  const invitationLink = ref('');
</script>

<template>
  <div class="app-padding flex flex-col gap-4">
    <div class="flex flex-col gap-2">
      <h1>{{ translate('onboarding.join-step.title') }}</h1>
      <p class="description">{{ translate('onboarding.join-step.description') }}</p>
    </div>
    <app-text-input
      v-model="invitationLink"
      :placeholder="translate('onboarding.join-step.link.placeholder')"
      :label="translate('onboarding.join-step.link.label')"
    />
  </div>
</template>

<style scoped></style>
