<script setup lang="ts">
  import { useTranslate } from '../../../../shared/composables/use-translate.composable.ts';
  import AppTextInput from '../../../../shared/components/AppTextInput.vue';
  import { ref } from 'vue';
  import AppButton from '../../../../shared/components/AppButton.vue';
  import { ArrowRightIcon } from '@heroicons/vue/16/solid';
  import { useOnboardingStore } from '../../../../core/store/onboarding.store.ts';
  import type { ColocationDto } from '../../../../core/dtos/colocation.dto.ts';
  import { router } from '../../../../config/router.config.ts';

  const onboardingStore = useOnboardingStore();
  const { translate } = useTranslate();

  const colocationName = ref('');
  const colocationAddress = ref('');

  const submit = async () => {
    const colocationDto: ColocationDto = {
      title: colocationName.value,
      address: colocationAddress.value,
    };
    const createdColocation = await onboardingStore.createColocation(colocationDto);
    console.log(createdColocation);
    void router.push(`/app/colocation/${createdColocation.id}`);
  };
</script>

<template>
  <div class="app-padding flex flex-col gap-4">
    <h1>{{ translate('onboarding.set-informations-step.title') }}</h1>
    <form class="flex flex-col gap-2">
      <app-text-input
        required
        v-model="colocationName"
        :label="translate('onboarding.set-informations-step.colocation-title.label')"
        :placeholder="translate('onboarding.set-informations-step.colocation-title.placeholder')"
      />
      <app-text-input
        required
        v-model="colocationAddress"
        :label="translate('onboarding.set-informations-step.colocation-address.label')"
        :placeholder="translate('onboarding.set-informations-step.colocation-address.placeholder')"
      />
    </form>
    <app-button @click.prevent="submit">
      {{ translate('onboarding.actions.create') }}
      <ArrowRightIcon class="h-4 w-4" />
    </app-button>
  </div>
</template>

<style scoped></style>
