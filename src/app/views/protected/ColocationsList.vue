<script setup lang="ts">
  import { useAuthStore } from '../../core/stores/auth.store.ts';
  import { useRouter } from 'vue-router';
  import { effect } from 'vue';
  import { useColocationStore } from '../../core/stores/colocation.store.ts';

  const { connectedUser } = useAuthStore();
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
  <div>
    <button
      class="bg-primary-500"
      v-for="colocation in colocationStore.colocations"
      @click="setSelectedColocation(colocation.id)"
    >
      {{ colocation.title }}
    </button>
  </div>
</template>

<style scoped></style>
