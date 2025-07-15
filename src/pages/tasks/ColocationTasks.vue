<script setup lang="ts">
  import { computed, onMounted, ref } from 'vue';
  import { useColocationStore } from '../../features/colocations/stores/colocation.store.ts';
  import { useRoute, useRouter } from 'vue-router';
  import ColocationTask from '../../features/tasks/components/ColocationTask.vue';
  import type { Nullable } from '../../types/nullable.type.ts';
  import { useColocationTasksStore } from '../../features/tasks/stores/colocation-tasks.store.ts';
  import { ColocationTaskStatusEnum } from '../../features/tasks/enums/colocation-task-status.enum.ts';
  import CreateColocationTask from '../../features/colocations/components/CreateColocationTask.vue';
  import PageTitle from '../../components/ui/PageTitle.vue';

  const route = useRoute();
  const router = useRouter();
  const colocationStore = useColocationStore();
  const colocationTasksStore = useColocationTasksStore();

  const activeTab = ref<ColocationTaskStatusEnum>(ColocationTaskStatusEnum.TODO);
  const taskIdToOpen = ref<number>();

  const todoTasks = computed(() => colocationTasksStore.todoTasks);
  const doingTasks = computed(() => colocationTasksStore.doingTasks);
  const doneTasks = computed(() => colocationTasksStore.doneTasks);

  const taskCategories = [
    { key: 'todo', tasks: todoTasks },
    { key: 'doing', tasks: doingTasks },
    { key: 'done', tasks: doneTasks },
  ];

  const visibleTasks = computed(
    () => taskCategories.find((c) => c.key === activeTab.value)?.tasks.value ?? []
  );

  onMounted(async () => {
    if (colocationStore.selectedColocation?.id) {
      colocationTasksStore.setSelectedColocationId(colocationStore.selectedColocation.id);
      await colocationTasksStore.fetchTasks();
    }

    const { taskId, activeTab: tab } = route.query;

    if (typeof taskId === 'string') {
      const parsedId = parseInt(taskId, 10);
      if (!isNaN(parsedId)) {
        taskIdToOpen.value = parsedId;
      }
    }

    activeTab.value =
      typeof tab === 'string' ? (tab as ColocationTaskStatusEnum) : ColocationTaskStatusEnum.TODO;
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

  const onChangeTab = (tab: ColocationTaskStatusEnum) => {
    activeTab.value = tab;
    void router.push({ query: { activeTab: tab } });
  };
</script>

<template>
  <PageTitle title="Tâches ménagères" />

  <div role="tablist" class="lg:mt-6 tabs tabs-border border-b border-base-300">
    <a
      role="tab"
      class="tab flex gap-2"
      :class="{ 'tab-active': activeTab === ColocationTaskStatusEnum.TODO }"
      @click="onChangeTab(ColocationTaskStatusEnum.TODO)"
    >
      <span class="h-2 w-2 bg-red-400 flex rounded-full"></span>
      À faire
    </a>
    <a
      role="tab"
      class="tab flex gap-2"
      :class="{ 'tab-active': activeTab === ColocationTaskStatusEnum.DOING }"
      @click="onChangeTab(ColocationTaskStatusEnum.DOING)"
    >
      <span class="h-2 w-2 bg-yellow-400 flex rounded-full"></span>
      En cours
    </a>
    <a
      role="tab"
      class="tab flex gap-2"
      :class="{ 'tab-active': activeTab === ColocationTaskStatusEnum.DONE }"
      @click="onChangeTab(ColocationTaskStatusEnum.DONE)"
    >
      <span class="h-2 w-2 bg-green-400 flex rounded-full"></span>
      Terminé
    </a>
  </div>

  <div v-if="visibleTasks.length > 0" class="h-[80vh] m-3 flex flex-col gap-2 overflow-auto pb-10">
    <ColocationTask
      v-for="task in visibleTasks"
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
