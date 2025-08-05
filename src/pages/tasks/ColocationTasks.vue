<script setup lang="ts">
  import { computed, onMounted, ref } from 'vue';
  import { useColocationStore } from '../../features/colocations/stores/colocation.store.ts';
  import { useRoute, useRouter } from 'vue-router';
  import type { Nullable } from '../../types/nullable.type.ts';
  import { useColocationTasksStore } from '../../features/tasks/stores/colocation-tasks.store.ts';
  import ColocationTask from '../../features/tasks/components/ColocationTask.vue';
  import CreateColocationTask from '../../features/tasks/components/CreateColocationTask.vue';
  import ColocationTasksProgress from '../../features/tasks/components/ColocationTasksProgress.vue';
  import { ColocationTaskStatusEnum } from '../../features/tasks/enums/colocation-task-status.enum.ts';
  import { useTranslate } from '../../composables/use-translate.composable.ts';

  const { translate } = useTranslate();
  const route = useRoute();
  const router = useRouter();
  const colocationStore = useColocationStore();
  const colocationTasksStore = useColocationTasksStore();

  const taskIdToOpen = ref<number>();
  const showAll = ref<boolean>(false);
  const showDoneTasks = ref<boolean>(false);

  const myTasks = computed(() => colocationTasksStore.myTasks);
  const allTasks = computed(() => colocationTasksStore.allTasks);

  const tasksToShow = computed(() => {
    const source = showAll.value ? allTasks.value : myTasks.value;
    const status = showDoneTasks.value
      ? ColocationTaskStatusEnum.DONE
      : ColocationTaskStatusEnum.TODO;
    return source.filter((task) => task.status === status);
  });

  onMounted(async () => {
    if (colocationStore.selectedColocation?.id) {
      colocationTasksStore.setSelectedColocationId(colocationStore.selectedColocation.id);
      await colocationTasksStore.fetchTasks();
    }

    const { taskId } = route.query;

    if (typeof taskId === 'string') {
      const parsedId = parseInt(taskId, 10);
      if (!isNaN(parsedId)) {
        taskIdToOpen.value = parsedId;
      }
    }
  });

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
  <ColocationTasksProgress
    v-if="colocationStore.selectedColocation?.nextRotationDate"
    :next-rotation-date="colocationStore.selectedColocation?.nextRotationDate"
    :total-tasks="colocationTasksStore.tasks.length"
    :total-done-tasks="colocationTasksStore.totalDoneTasks"
  />
  <div class="mx-3 flex gap-2 items-center">
    <p class="text-sm">{{ translate('tasks.weekly-tasks') }}</p>
    <div class="badge">{{ myTasks.length }}</div>
    <button class="ml-auto btn btn-xs" @click="showAll = !showAll">
      {{ showAll ? translate('tasks.show.mine') : translate('tasks.show.all') }}
    </button>
  </div>

  <div role="tablist" class="tabs tabs-border mb-4 mx-2">
    <button
      role="tab"
      class="tab"
      :class="{ 'tab-active': !showDoneTasks }"
      @click="showDoneTasks = false"
    >
      {{ translate('tasks.status.todo') }}
    </button>
    <button
      role="tab"
      class="tab"
      :class="{ 'tab-active': showDoneTasks }"
      @click="showDoneTasks = true"
    >
      {{ translate('tasks.status.done') }}
    </button>
  </div>

  <div class="m-3 flex flex-col gap-2 overflow-y-scroll pb-16">
    <p v-if="tasksToShow.length === 0" class="text-description text-center py-10">
      {{ translate('tasks.empty') }}
    </p>
    <ColocationTask
      v-for="task in tasksToShow"
      :key="task.id"
      :task="task"
      :opened="taskIdToOpen === task.id"
      @open="onClickTask"
      @close="onClickTask"
    />
  </div>
  <CreateColocationTask />
</template>

<style scoped></style>
