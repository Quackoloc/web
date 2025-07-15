<script setup lang="ts">
  import { colocationGateway } from '../../config/gateways.config.ts';
  import { ref } from 'vue';
  import { useColocationStore } from '../../features/colocations/stores/colocation.store.ts';
  import { router } from '../../config/router.config.ts';

  const colocationStore = useColocationStore();

  const code = ref<string>('');

  const onSubmit = () => {
    colocationGateway.join(code.value).then(() => {
      colocationGateway.get().then((colocations) => {
        colocationStore.setColocations(colocations);
        colocationStore.setSelectedColocation(colocationStore.colocations[0].id);
        void router.push(`/colocations/${colocationStore.selectedColocation?.id}`);
      });
    });
  };
</script>

<template>
  <div class="h-screen w-screen flex">
    <div class="mx-auto my-auto p-4 w-full max-w-sm">
      <div class="flex flex-col w-full">
        <form class="flex flex-col gap-2 bg-base-200 p-3 rounded-xl" @submit.prevent="onSubmit">
          <h1 class="self-center text-lg font-semibold">Rejoindre avec un code</h1>
          <div class="flex flex-col">
            <label class="label">Lien d'invitation</label>
            <input
              v-model="code"
              class="input max-w-96 w-full bg-white"
              placeholder="https://app.quackoloc.fr?code=QUACK3"
            />
          </div>
          <button class="btn btn-primary">Rejoindre le nid</button>
        </form>
        <div class="divider">ou</div>
        <button class="btn backdrop-blur" disabled>Je créé ma colocation</button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
