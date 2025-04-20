<script setup lang="ts">
  import { useRouter } from 'vue-router';
  import { effect } from 'vue';
  import { useColocationStore } from '../../core/stores/colocation.store.ts';

  const colocationStore = useColocationStore();
  const router = useRouter();

  effect(() => {
    if (!colocationStore.colocations.length) {
      return router.push('/404');
    }
  });

  const setSelectedColocation = (colocationId: number) => {
    colocationStore.setSelectedColocation(colocationId);
    router.push(`/colocations/${colocationId}`);
  };
</script>

<template>
  <UButton
    v-for="colocation in colocationStore.colocations"
    :key="colocation.id"
    color="neutral"
    icon="i-lucide-house"
    :label="colocation.title"
    @click="setSelectedColocation(colocation.id)"
  />
</template>

<style scoped></style>
