<script setup lang="ts">
  import Stepper from './components/Stepper.vue';
  import UsageStep from './components/UsageStep.vue';
  import { useOnboardingStore } from '../../../core/store/onboarding.store.ts';
  import { OnboardingSteps } from '../../../core/enums/onboarding/steps.enum.ts';
  import JoinColocation from './components/JoinColocation.vue';
  import SetInformations from './components/SetInformations.vue';

  const onboardingStore = useOnboardingStore();
</script>

<template>
  <usage-step v-if="onboardingStore.currentStep === OnboardingSteps.USAGE" />
  <set-informations v-if="onboardingStore.currentStep === OnboardingSteps.SET_INFORMATIONS" />
  <join-colocation v-if="onboardingStore.currentStep === OnboardingSteps.JOIN_COLOCATION" />
  <stepper />
</template>

<style scoped></style>
