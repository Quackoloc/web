<script setup lang="ts">
  import OptionCard from './OptionCard.vue';
  import { useTranslate } from '../../../../shared/composables/use-translate.composable.ts';
  import { OnboardingUsages } from '../../../../core/enums/onboarding/usages.enum.ts';
  import { useOnboardingStore } from '../../../../core/store/onboarding.store.ts';
  import { UserGroupIcon, UserPlusIcon } from '@heroicons/vue/24/outline';

  const { translate } = useTranslate();
  const onboardingStore = useOnboardingStore();

  const handleClick = (usage: OnboardingUsages) => onboardingStore.setUsage(usage);
</script>

<template>
  <div class="app-padding flex flex-col gap-4">
    <h1>{{ translate('onboarding.usage-step.title') }}</h1>
    <div class="flex flex-col gap-2">
      <option-card
        @click="handleClick(OnboardingUsages.JOIN_COLOCATION)"
        :selected="onboardingStore.usage === OnboardingUsages.JOIN_COLOCATION"
      >
        <UserGroupIcon class="h-8 w-8 mr-4" />
        {{ translate('onboarding.usage-step.join-colocation') }}
      </option-card>
      <option-card
        @click="handleClick(OnboardingUsages.CREATE_COLOCATION)"
        :selected="onboardingStore.usage === OnboardingUsages.CREATE_COLOCATION"
      >
        <UserPlusIcon class="h-8 w-8 mr-4" />
        {{ translate('onboarding.usage-step.create-colocation') }}
      </option-card>
    </div>
  </div>
</template>

<style scoped></style>
