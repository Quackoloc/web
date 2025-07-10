<script setup lang="ts">
  import { onMounted, type Ref, ref } from 'vue';
  import draggable from 'vuedraggable';
  import ColocationTask from '../../shared/components/ColocationTask.vue';
  import { useColocationStore } from '../../core/stores/colocation.store.ts';
  import { colocationTaskGateway } from '../../../config/gateways.config.ts';
  import type { ColocationTaskDto } from '../../core/dtos/colocation-task.dto.ts';
  import { ColocationTaskStatusEnum } from '../../core/enums/colocation-task-status.enum.ts';
  import { useRoute, useRouter } from 'vue-router';
  import type { Nullable } from '../../core/types/nullable.type.ts';

  type DragAddedEvent = {
    element: ColocationTaskDto;
    newIndex: number;
  };

  type DragChangeEvent = {
    added?: DragAddedEvent;
  };

  const route = useRoute();
  const router = useRouter();

  const colocationStore = useColocationStore();

  const todoTasks = ref<ColocationTaskDto[]>([]);
  const doingTasks = ref<ColocationTaskDto[]>([]);
  const doneTasks = ref<ColocationTaskDto[]>([]);

  const taskIdToOpen = ref<number>();

  const onDrag = (newStatus: ColocationTaskStatusEnum, evt: DragChangeEvent) => {
    if (!colocationStore.selectedColocation || !evt.added) return;

    const task = evt.added.element;
    const oldStatus = task.status;

    if (task.id) {
      colocationTaskGateway
        .updateStatus(colocationStore.selectedColocation.id, task.id, newStatus)
        .then(() => {
          // Supprime la tâche de l'ancien tableau pour éviter duplication
          const removeFrom = (arr: Ref<ColocationTaskDto[]>) => {
            const index = arr.value.findIndex((t) => t.id === task.id);
            if (index !== -1) arr.value.splice(index, 1);
          };

          if (oldStatus === ColocationTaskStatusEnum.TODO) removeFrom(todoTasks);
          else if (oldStatus === ColocationTaskStatusEnum.DOING) removeFrom(doingTasks);
          else if (oldStatus === ColocationTaskStatusEnum.DONE) removeFrom(doneTasks);

          // Mets à jour le status dans la tâche (la tâche est déjà ajoutée dans le nouveau tableau par draggable)
          task.status = newStatus;
        });
    }
  };

  const dragOptions = {
    group: 'tasks',
    animation: 150,
    forceFallback: true,
    fallbackTolerance: 5,
  };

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

  onMounted(async () => {
    if (colocationStore.selectedColocation?.id) {
      const tasks = await colocationTaskGateway.get(colocationStore.selectedColocation.id);
      doneTasks.value = tasks.filter((t) => t.status === ColocationTaskStatusEnum.DONE);
      doingTasks.value = tasks.filter((t) => t.status === ColocationTaskStatusEnum.DOING);
      todoTasks.value = tasks.filter((t) => t.status === ColocationTaskStatusEnum.TODO);
    }

    const taskIdParam = route.query.taskId;
    if (typeof taskIdParam === 'string') {
      const parsedId = parseInt(taskIdParam, 10);
      if (!isNaN(parsedId)) {
        taskIdToOpen.value = parsedId;
      }
    }
  });
</script>

<template>
  <div class="hidden lg:block lg:pt-6 pl-6">
    <h1 class="text lg:text-3xl mb-1">Tâches ménagères</h1>
    <p class="text-description">Ici, vous trouverez toutes les tâches de votre colocation.</p>
  </div>

  <div role="tablist" class="lg:mt-6 mx-6 tabs tabs-border border-b border-base-300">
    <a role="tab" class="tab">Vue d'ensemble</a>
    <a role="tab" class="tab tab-active">Tableau</a>
    <a role="tab" class="tab">Liste</a>
  </div>

  <div class="flex flex-col lg:flex-row gap-4 p-6 overflow-y-auto">
    <!-- Undone Tasks -->

    <div class="rounded-xl bg-base-200 lg:min-w-[326px]">
      <h2 class="text-lg font-semibold p-2 flex items-center gap-2">
        <span class="h-2 w-2 bg-red-400 flex rounded-full"></span>
        À faire
      </h2>
      <draggable
        :list="todoTasks"
        itemKey="id"
        @change="onDrag(ColocationTaskStatusEnum.TODO, $event)"
        class="flex flex-col gap-2 p-2 min-h-24 draggable-container"
        v-bind="dragOptions"
      >
        <template #item="{ element }">
          <div>
            <ColocationTask
              :opened="taskIdToOpen === element.id"
              @open="onClickTask"
              @close="onClickTask"
              :task="element"
            />
          </div>
        </template>
      </draggable>
    </div>

    <!-- Doing Tasks -->
    <div class="rounded-xl bg-base-200 lg:min-w-[326px]">
      <h2 class="text-lg font-semibold p-2 flex items-center gap-2">
        <span class="h-2 w-2 bg-yellow-400 flex rounded-full"></span>
        En cours
      </h2>
      <draggable
        :list="doingTasks"
        itemKey="id"
        @change="onDrag(ColocationTaskStatusEnum.DOING, $event)"
        class="flex flex-col gap-2 p-2 min-h-24 draggable-container"
        v-bind="dragOptions"
      >
        <template #item="{ element }">
          <div>
            <ColocationTask
              :opened="taskIdToOpen === element.id"
              @open="onClickTask"
              @close="onClickTask"
              :task="element"
            />
          </div>
        </template>
      </draggable>
    </div>

    <!-- Done Tasks -->
    <div class="rounded-xl bg-base-200 min-w-[246px] lg:min-w-[326px]">
      <h2 class="text-lg font-semibold p-2 flex items-center gap-2">
        <span class="h-2 w-2 bg-green-400 flex rounded-full"></span>
        Terminées
      </h2>
      <draggable
        :list="doneTasks"
        v-bind="dragOptions"
        itemKey="id"
        @change="onDrag(ColocationTaskStatusEnum.DONE, $event)"
        class="flex flex-col gap-2 p-2 min-h-24 draggable-container"
      >
        <template #item="{ element }">
          <div>
            <ColocationTask
              :opened="taskIdToOpen === element.id"
              @open="onClickTask"
              @close="onClickTask"
              :task="element"
            />
          </div>
        </template>
      </draggable>
    </div>
  </div>
</template>

<style scoped>
  .draggable-container {
    height: calc(100% - 3rem);
  }
</style>
