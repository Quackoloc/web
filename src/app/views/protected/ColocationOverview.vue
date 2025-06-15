<script setup lang="ts">
  import ColocationTaskModal from '../../shared/components/ColocationTaskModal.vue';
  import { onMounted, ref } from 'vue';
  import { useColocationStore } from '../../core/stores/colocation.store.ts';
  import { colocationTaskGateway } from '../../../config/gateways.config.ts';
  import type { ColocationTaskDto } from '../../core/dtos/colocation-task.dto.ts';

  const colocationStore = useColocationStore();

  const colocationTasks = ref<ColocationTaskDto[]>([]);

  onMounted(async () => {
    if (colocationStore.selectedColocation && colocationStore.selectedColocation.id) {
      colocationTasks.value = await colocationTaskGateway.get(
        colocationStore.selectedColocation.id
      );
    }
  });
</script>

<template>
  <div v-for="colocationTask in colocationTasks" :key="colocationTask.id">
    <ColocationTaskModal :task="colocationTask" />
  </div>
</template>

<style scoped></style>
