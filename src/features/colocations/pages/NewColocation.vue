<script setup lang="ts">
  import { colocationGateway } from '../../../config/gateways.config.ts';
  import { ref } from 'vue';
  import { useColocationStore } from '../stores/colocation.store.ts';
  import { router } from '../../../config/router.config.ts';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';
  import AppInput from '../../../components/ui/AppInput.vue';

  const { translate } = useTranslate();
  const colocationStore = useColocationStore();

  const code = ref<string>('');
  const colocationTitle = ref<string>('');
  const colocationAddress = ref<string>('');

  const createColocation = ref<boolean>(false);

  const onSubmit = () => {
    colocationGateway.join(code.value).then(() => {
      colocationGateway.get().then((colocations) => {
        colocationStore.setColocations(colocations);
        colocationStore.setSelectedColocation(colocationStore.colocations[0].id);
        void router.push(`/colocations/${colocationStore.selectedColocation?.id}`);
      });
    });
  };

  const onCreateColocation = async () => {
    await colocationGateway.create({
      title: colocationTitle.value,
      address: colocationAddress.value,
    });

    colocationGateway.get().then((colocations) => {
      colocationStore.setColocations(colocations);
      colocationStore.setSelectedColocation(colocationStore.colocations[0].id);
      void router.push(`/colocations/${colocationStore.selectedColocation?.id}`);
    });
  };
</script>

<template>
  <div class="h-screen w-screen flex">
    <div class="mx-auto my-auto p-4 w-full max-w-sm">
      <div class="flex flex-col w-full">
        <form
          v-if="!createColocation"
          class="flex flex-col gap-2 bg-base-200 p-3 rounded-xl"
          @submit.prevent="onSubmit"
        >
          <h1 class="self-center text-lg font-semibold">
            {{ translate('colocation.create.join-with-code') }}
          </h1>
          <div class="flex flex-col">
            <label for="code" class="label">{{
              translate('colocation.create.invitation-link')
            }}</label>
            <input
              id="code"
              v-model="code"
              class="input max-w-96 w-full bg-white"
              placeholder="https://app.quackoloc.fr?code=QUACK3"
            />
          </div>
          <button class="btn btn-primary">{{ translate('colocation.create.join') }}</button>
        </form>
        <form
          v-if="createColocation"
          class="flex flex-col gap-2 bg-base-200 p-3 rounded-xl"
          @submit.prevent="onCreateColocation"
        >
          <h1 class="self-center text-lg font-semibold">
            {{ translate('colocation.create.new') }}
          </h1>
          <div class="flex flex-col">
            <label for="code" class="label">
              {{ translate('colocation.create.invitation-link') }}
            </label>

            <AppInput
              :label="translate('colocation.create.title')"
              type="text"
              v-model="colocationTitle"
              required
              class="w-full"
            />

            <AppInput
              :label="translate('colocation.create.address')"
              type="text"
              v-model="colocationAddress"
              required
              class="w-full"
            />
          </div>
          <button class="btn btn-primary">{{ translate('colocation.create.action') }}</button>
        </form>
        <div class="divider">{{ translate('colocation.create.divider') }}</div>
        <button class="btn backdrop-blur" @click="createColocation = !createColocation">
          {{
            createColocation
              ? translate('colocation.join.action')
              : translate('colocation.create.action')
          }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
