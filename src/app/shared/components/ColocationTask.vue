<script setup lang="ts">
  import Modal from './Modal.vue';
  import { computed, onMounted, ref, watch } from 'vue';
  import type { ColocationTaskDto } from '../../core/dtos/colocation-task.dto.ts';
  import ColocationTaskPriority from './ColocationTaskPriority.vue';
  import ColocationTaskDescription from './ColocationTaskDescription.vue';
  import { useColocationStore } from '../../core/stores/colocation.store.ts';
  import ColocationTaskStatus from './ColocationTaskStatus.vue';
  import UserAvatar from './UserAvatar.vue';
  import { AvatarSizeEnum } from '../../core/enums/avatar-size.enum.ts';
  import {
    BarsArrowUpIcon,
    CalendarIcon,
    CheckCircleIcon,
    UserIcon,
    XMarkIcon,
  } from '@heroicons/vue/24/outline';
  import ColocationTaskDueDate from './ColocationTaskDueDate.vue';
  import type { Nullable } from '../../core/types/nullable.type.ts';

  const LABELS = {
    STATUS: 'Status',
    PRIORITY: 'Priorité',
    DUE_DATE: 'À faire avant le',
    ASSIGNED_TO: 'Assigné à',
  } as const;

  const props = defineProps<{
    task: ColocationTaskDto;
    opened: boolean;
  }>();

  const emit = defineEmits<{
    (e: 'open', taskId: Nullable<number>): void;
    (e: 'close', taskId: Nullable<number>): void;
  }>();

  const colocationStore = useColocationStore();
  const openTask = ref(false);

  const taskAssignedToUser = computed(() => {
    if (!props.task.assignedToId) return null;
    return (
      colocationStore.selectedColocation?.members.find(
        (member) => member.id === props.task.assignedToId
      ) ?? null
    );
  });

  onMounted(() => {
    if (props.opened) {
      openTask.value = true;
    }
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
    class="w-auto lg:w-72 p-2 bg-base-100 rounded-xl flex flex-col gap-2 select-none border border-base-300 hover:border-primary box-content cursor-pointer"
    @click="emit('open', task.id)"
    role="button"
    tabindex="0"
    @keydown.enter="emit('open', task.id)"
  >
    <ColocationTaskPriority :priority="task.priority" />

    <!--    <ColocationTaskStatus class="hidden lg:flex" :status="task.status" />-->
    <p class="font-semibold text-sm">{{ task.title }}</p>
    <p class="text-description text-sm truncate">{{ task.description }}</p>
    <div class="flex gap-2 items-center">
      <CalendarIcon class="h-4 w-4 text-description" aria-hidden="true" />
      <ColocationTaskDueDate class="text-sm" :dueDate="task.dueDate" read-only />
      <UserAvatar
        v-if="taskAssignedToUser"
        :user="taskAssignedToUser"
        :size="AvatarSizeEnum.XS"
        class="ml-auto"
      />
    </div>
  </div>
  <Modal v-model="openTask" position="right">
    <template v-slot:header>
      <div class="flex justify-between items-center w-full">
        <button
          @click="openTask = false"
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
          {{ LABELS.STATUS }}
        </p>
        <ColocationTaskStatus :status="task.status" />

        <p class="flex gap-2 items-center text-description">
          <BarsArrowUpIcon class="h-4 w-4" aria-hidden="true" />
          {{ LABELS.PRIORITY }}
        </p>
        <ColocationTaskPriority :priority="task.priority" />

        <p class="flex gap-2 items-center text-description">
          <CalendarIcon class="h-4 w-4" aria-hidden="true" />
          {{ LABELS.DUE_DATE }}
        </p>
        <ColocationTaskDueDate :dueDate="task.dueDate" />

        <p class="flex gap-2 items-center text-description">
          <UserIcon class="h-4 w-4" aria-hidden="true" />
          {{ LABELS.ASSIGNED_TO }}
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
