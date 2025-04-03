<script setup lang="ts">
  import { ref } from 'vue';
  import AppTextInput from '../../shared/components/AppTextInput.vue';
  import { useTranslate } from '../../shared/composables/use-translate.composable.ts';
  import AppButton from '../../shared/components/AppButton.vue';
  import { colocationGateway } from '../../../config/gateways.config.ts';
  import type { CreateColocationDto } from '../../core/dtos/create-colocation.dto.ts';

  const { translate } = useTranslate();

  const title = ref('');
  const address = ref('');

  const submit = async () => {
    const colocationDto: CreateColocationDto = {
      title: title.value,
      address: address.value,
    };

    const createdColocation = await colocationGateway.create(colocationDto);
    console.log(createdColocation);
  };
</script>

<template>
  <form @submit.prevent="submit">
    <app-text-input
      :label="translate('onboarding.create.form.title-label')"
      :placeholder="translate('onboarding.create.form.title-placeholder')"
      v-model="title"
    />
    <app-text-input
      :label="translate('onboarding.create.form.address-label')"
      :placeholder="translate('onboarding.create.form.address-placeholder')"
      v-model="address"
    />
    <app-button>{{ translate('onboarding.create.form.submit') }}</app-button>
  </form>
</template>

<style scoped></style>
