<script setup lang="ts">
  import Modal from './Modal.vue';
  import { computed, ref } from 'vue';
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

  const props = defineProps<{
    task: ColocationTaskDto;
  }>();

  const colocationStore = useColocationStore();

  const showModal = ref(false);

  const taskAssignedToUser = computed(() => {
    return (
      colocationStore.selectedColocation?.members.find(
        (member) => member.id === props.task.assignedToId
      ) ?? null
    );
  });
</script>

<template>
  <div
    class="w-auto lg:w-72 p-2 bg-base-100 rounded-xl flex flex-col gap-2 select-none border border-base-300 hover:border-primary box-content"
    @click="showModal = true"
  >
    <ColocationTaskPriority :priority="task.priority" />

    <!--    <ColocationTaskStatus class="hidden lg:flex" :status="task.status" />-->
    <p class="font-semibold text-sm">{{ task.title }}</p>
    <p class="text-description text-sm truncate">{{ task.description }}</p>
    <div class="flex gap-2 items-center">
      <CalendarIcon class="h-4 w-4 text-description" />
      <ColocationTaskDueDate class="text-sm" :dueDate="task.dueDate" read-only />
      <UserAvatar
        v-if="taskAssignedToUser"
        :user="taskAssignedToUser"
        :size="AvatarSizeEnum.XS"
        class="ml-auto"
      />
    </div>
  </div>
  <Modal v-model="showModal" position="right">
    <template v-slot:header>
      <div class="flex justify-between items-center w-full">
        <button
          @click="showModal = false"
          class="btn btn-sm btn-circle btn-ghost text-xl leading-none"
        >
          <XMarkIcon class="h-6 w-6" />
        </button>
      </div>
    </template>

    <template v-slot:default>
      <h1 class="text-2xl font-semibold py-6">{{ task.title }}</h1>

      <div class="grid grid-cols-2 gap-4 items-center mb-4">
        <p class="flex gap-2 items-center text-description">
          <CheckCircleIcon class="h-4 w-4" />
          Status
        </p>
        <ColocationTaskStatus :status="task.status" />

        <p class="flex gap-2 items-center text-description">
          <BarsArrowUpIcon class="h-4 w-4" />
          Priorité
        </p>
        <ColocationTaskPriority :priority="task.priority" />

        <p class="flex gap-2 items-center text-description">
          <CalendarIcon class="h-4 w-4" />
          À faire avant le
        </p>
        <ColocationTaskDueDate :dueDate="task.dueDate" />

        <p class="flex gap-2 items-center text-description">
          <UserIcon class="h-4 w-4" />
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
