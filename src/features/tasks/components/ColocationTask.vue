<script setup lang="ts">
  import Modal from '../../../components/ui/AppModal.vue';
  import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
  import type { ColocationTaskDto } from '../dtos/colocation-task.dto.ts';
  import ColocationTaskPriority from './ColocationTaskPriority.vue';
  import ColocationTaskDescription from './ColocationTaskDescription.vue';
  import { useColocationStore } from '../../colocations/stores/colocation.store.ts';
  import ColocationTaskStatus from './ColocationTaskStatus.vue';
  import UserAvatar from '../../../components/ui/UserAvatar.vue';
  import { AvatarSizeEnum } from '../../../enums/avatar-size.enum.ts';
  import {
    BarsArrowUpIcon,
    CalendarIcon,
    CheckCircleIcon,
    UserIcon,
    XMarkIcon,
  } from '@heroicons/vue/24/outline';
  import ColocationTaskDueDate from './ColocationTaskDueDate.vue';
  import type { Nullable } from '../../../types/nullable.type.ts';
  import { useColocationTasksStore } from '../stores/colocation-tasks.store.ts';
  import { type ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';

  const props = defineProps<{
    task: ColocationTaskDto;
    opened: boolean;
  }>();

  const emit = defineEmits<{
    (e: 'open', taskId: Nullable<number>): void;
    (e: 'close', taskId: Nullable<number>): void;
    (e: 'taskUpdated', task: ColocationTaskDto): void;
  }>();

  const colocationStore = useColocationStore();
  const colocationTasksStore = useColocationTasksStore();

  const openTask = ref(false);
  const modalPosition = ref<'bottom' | 'right'>('right');

  const taskAssignedToUser = computed(() => {
    if (!props.task.assignedToId) return null;
    return (
      colocationStore.selectedColocation?.members.find(
        (member) => member.id === props.task.assignedToId
      ) ?? null
    );
  });

  const updateModalPosition = () => {
    modalPosition.value = window.matchMedia('(max-width: 1023px)').matches ? 'bottom' : 'right';
  };

  const updateTaskStatus = async (newStatus: ColocationTaskStatusEnum) => {
    emit('close', null);
    await colocationTasksStore.updateTaskStatus(props.task.id, newStatus);
  };

  onMounted(() => {
    if (props.opened) {
      openTask.value = true;
    }

    updateModalPosition();
    window.addEventListener('resize', updateModalPosition);
  });

  onUnmounted(() => {
    window.removeEventListener('resize', updateModalPosition);
  });

  watch(openTask, (newValue) => {
    if (!newValue) {
      emit('close', null);
    }
  });

  watch(
    () => props.opened,
    (newValue) => {
      openTask.value = newValue;
    }
  );
</script>

<template>
  <div
    class="w-auto lg:w-72 p-3 bg-base-200 rounded-3xl flex flex-col gap-2 select-none hover:border-primary box-content cursor-pointer"
    @click="emit('open', task.id)"
    role="button"
    tabindex="0"
    @keydown.enter="emit('open', task.id)"
  >
    <ColocationTaskPriority :priority="task.priority" />

    <!--    <ColocationTaskStatus class="hidden lg:flex" :status="task.status" />-->
    <p class="font-semibold text-sm" :class="{ 'line-through': task.status === 'done' }">
      {{ task.title }}
    </p>
    <p class="text-description text-sm truncate">{{ task.description }}</p>
    <div class="flex gap-2 items-center">
      <div v-if="task.dueDate" class="flex gap-2 items-center">
        <CalendarIcon class="h-4 w-4 text-description" aria-hidden="true" />
        <ColocationTaskDueDate class="text-sm" :dueDate="task.dueDate" read-only />
      </div>

      <div v-if="task.isRecurrent">
        <p class="text-description text-sm">Tâche récurrente</p>
      </div>

      <UserAvatar
        v-if="taskAssignedToUser"
        :user="taskAssignedToUser"
        :size="AvatarSizeEnum.XS"
        class="ml-auto"
      />
    </div>
  </div>
  <Modal v-model="openTask" :position="modalPosition">
    <template v-slot:header>
      <div class="flex justify-between items-center w-full">
        <button
          @click="emit('close', null)"
          class="btn btn-sm btn-circle btn-ghost text-xl leading-none"
          aria-label="Fermer la tâche"
        >
          <XMarkIcon class="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    </template>

    <template v-slot:default>
      <h1 class="text-2xl font-semibold py-6">{{ task.title }}</h1>

      <div class="grid grid-cols-2 gap-4 items-center mb-4">
        <p class="flex gap-2 items-center text-description">
          <CheckCircleIcon class="h-4 w-4" aria-hidden="true" />
          Status
        </p>
        <ColocationTaskStatus
          :status="task.status"
          @update:status="(newStatus) => updateTaskStatus(newStatus)"
        />
        <p class="flex gap-2 items-center text-description">
          <BarsArrowUpIcon class="h-4 w-4" aria-hidden="true" />
          Priorité
        </p>
        <ColocationTaskPriority :priority="task.priority" />

        <p v-if="task.dueDate" class="flex gap-2 items-center text-description">
          <CalendarIcon class="h-4 w-4" aria-hidden="true" />
          À faire avant le
        </p>
        <ColocationTaskDueDate v-if="task.dueDate" :dueDate="task.dueDate" />

        <p class="flex gap-2 items-center text-description">
          <UserIcon class="h-4 w-4" aria-hidden="true" />
          Assigné à
        </p>
        <UserAvatar
          v-if="taskAssignedToUser"
          :user="taskAssignedToUser"
          :size="AvatarSizeEnum.SM"
        />
      </div>
      <ColocationTaskDescription :description="task.description" />
    </template>
  </Modal>
</template>

<style scoped></style>
