<script setup lang="ts">
  import AppButton from '../../../../shared/components/AppButton.vue';
  import { useTranslate } from '../../../../shared/composables/use-translate.composable.ts';
  import { useOnboardingStore } from '../../../../core/store/onboarding.store.ts';
  import { OnboardingSteps } from '../../../../core/enums/onboarding/steps.enum.ts';

  const { translate } = useTranslate();
  const onboardingStore = useOnboardingStore();
</script>

<template>
  <div class="fixed bottom-0 left-0 right-0">
    <div class="app-padding flex justify-between">
      <app-button
        :style="{ visibility: onboardingStore.canGetBackStep ? 'visible' : 'hidden' }"
        variant="ghost"
        @click="onboardingStore.backStep"
      >
        {{ translate('onboarding.actions.back') }}
      </app-button>

      <!-- next step button -->
      <app-button
        v-if="
          onboardingStore.currentStep !== OnboardingSteps.JOIN_COLOCATION &&
          onboardingStore.currentStep !== OnboardingSteps.SET_INFORMATIONS
        "
        :disabled="!onboardingStore.canChangeStep"
        @click="onboardingStore.nextStep"
      >
        {{ translate('onboarding.actions.next') }}
      </app-button>
    </div>
  </div>
</template>

<style scoped></style>
