<script setup lang="ts">
  import { useColocationTasksStore } from '../../tasks/stores/colocation-tasks.store.ts';
  import { computed, ref } from 'vue';
  import ColocationTask from '../../tasks/components/ColocationTask.vue';
  import type { Nullable } from '../../../types/nullable.type.ts';
  import { useRoute, useRouter } from 'vue-router';

  const colocationTasksStore = useColocationTasksStore();
  const route = useRoute();
  const router = useRouter();

  const recurrentTasks = computed(() => colocationTasksStore.recurrentTasks);

  const taskIdToOpen = ref<number>();

  const onClickTask = (taskId: Nullable<number>) => {
    const query = { ...route.query };

    if (taskId !== null && taskId !== undefined) {
      query.taskId = String(taskId);
      taskIdToOpen.value = taskId;
    } else {
      delete query.taskId;
      taskIdToOpen.value = undefined;
    }

    router.push({ query });
  };
</script>

<template>
  <div class="p-3">
    <h1 class="font-semibold mb-4">Tâches récurrentes</h1>
    <div class="flex flex-wrap gap-3">
      <ColocationTask
        v-for="task in recurrentTasks"
        :key="task.id"
        :task="task"
        :opened="taskIdToOpen === task.id"
        @open="onClickTask"
        @close="onClickTask"
      />
    </div>
  </div>
</template>

<style scoped></style>
