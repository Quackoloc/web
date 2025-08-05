<script setup lang="ts">
  import { onMounted, onUnmounted, ref } from 'vue';
  import Modal from '../../../components/ui/AppModal.vue';
  import { PlusIcon, XMarkIcon } from '@heroicons/vue/24/outline';
  import { ColocationTaskPriorityEnum } from '../enums/colocation-task-priority.enum.ts';
  import { useColocationStore } from '../../colocations/stores/colocation.store.ts';
  import type { Nullable } from '../../../types/nullable.type.ts';
  import type { UserDto } from '../../profile/dtos/user.dto.ts';
  import { useColocationTasksStore } from '../stores/colocation-tasks.store.ts';
  import type { CreateColocationTaskDto } from '../dtos/create-colocation-task.dto.ts';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';

  const { translate } = useTranslate();
  const colocationStore = useColocationStore();
  const colocationTasksStore = useColocationTasksStore();
  const selectedColocation = colocationStore.selectedColocation;

  const openModal = ref(false);
  const modalPosition = ref<'bottom' | 'right'>('right');

  // const formatDate = (date: Date) => date.toISOString().slice(0, 10);

  const taskTitle = ref<string>('');
  const taskDescription = ref<string>('');
  const taskPriority = ref<ColocationTaskPriorityEnum>(ColocationTaskPriorityEnum.LOW);
  const dueDate = ref<Nullable<Date>>(new Date());
  const assignedTo = ref<Nullable<UserDto>>(selectedColocation?.members[0] ?? null);

  const isRecurrent = ref<boolean>(false);

  const updateModalPosition = () => {
    modalPosition.value = window.matchMedia('(max-width: 1023px)').matches ? 'bottom' : 'right';
  };

  const onSubmit = async () => {
    //todo: better validation
    if (!assignedTo.value) return;

    console.log(isRecurrent.value);

    const createTaskDto: CreateColocationTaskDto = {
      title: taskTitle.value,
      description: taskDescription.value,
      dueDate: isRecurrent.value ? null : dueDate.value,
      priority: taskPriority.value,
      assignToId: isRecurrent.value ? null : assignedTo.value?.id,
      isRecurrent: isRecurrent.value,
    };

    await colocationTasksStore.createTask(createTaskDto);
    resetForm();
    openModal.value = false;
  };

  const resetForm = () => {
    taskTitle.value = '';
    taskDescription.value = '';
    taskPriority.value = ColocationTaskPriorityEnum.LOW;
    dueDate.value = new Date();
    assignedTo.value = selectedColocation?.members[0] ?? null;
  };

  onMounted(() => {
    updateModalPosition();
    window.addEventListener('resize', updateModalPosition);
  });

  onUnmounted(() => {
    window.removeEventListener('resize', updateModalPosition);
  });
</script>

<template>
  <button
    @click="openModal = true"
    class="fixed right-4 bottom-30 btn btn-circle btn-primary btn-xl"
  >
    <PlusIcon class="h-8 w-8" aria-hidden="true" />
  </button>

  <Modal v-model="openModal" :position="modalPosition" fullscreen>
    <template v-slot:header>
      <div class="flex justify-between items-center w-full">
        <h3 class="text-lg font-bold">{{ translate('tasks.create.modal-title') }}</h3>
        <button
          class="btn btn-sm btn-circle btn-ghost text-xl leading-none"
          :aria-label="translate('tasks.create.close')"
          @click="openModal = false"
        >
          <XMarkIcon class="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    </template>

    <template v-slot:default>
      <form @submit.prevent="onSubmit" class="my-2 flex flex-col gap-4">
        <div class="flex flex-col">
          <label for="title" class="label">
            <span class="label-text">{{ translate('tasks.create.title.label') }}</span>
          </label>
          <div class="input validator">
            <input
              id="title"
              v-model="taskTitle"
              type="text"
              :placeholder="translate('tasks.create.title.placeholder')"
              autocomplete="off"
              required
            />
          </div>
        </div>

        <div class="flex flex-col">
          <label for="description" class="label">
            <span class="label-text">
              {{ translate('tasks.create.description.label') }}
            </span>
          </label>
          <textarea
            id="description"
            v-model="taskDescription"
            class="textarea w-full validator"
            type="text"
            :placeholder="translate('tasks.create.description.placeholder')"
            autocomplete="off"
            required
          ></textarea>
        </div>

        <div class="flex flex-col">
          <label class="label" for="priority">
            <span class="label-text">{{ translate('tasks.create.priority.label') }}</span>
          </label>
          <select id="priority" class="select lg:w-1/3 validator" v-model="taskPriority">
            <option :value="ColocationTaskPriorityEnum.LOW">
              {{ translate('tasks.create.priority.low') }}
            </option>
            <option :value="ColocationTaskPriorityEnum.MEDIUM">
              {{ translate('tasks.create.priority.medium') }}
            </option>
            <option :value="ColocationTaskPriorityEnum.HIGH">
              {{ translate('tasks.create.priority.high') }}
            </option>
          </select>
        </div>

        <div class="flex gap-2">
          <input id="isRecurrent" type="checkbox" v-model="isRecurrent" class="toggle" />
          <label for="isRecurrent">{{ translate('tasks.create.recurrent.label') }}</label>
        </div>

        <div class="flex flex-col" v-if="!isRecurrent">
          <label class="label" for="dueDate">
            <span class="label-text">{{ translate('tasks.create.due-date.label') }}</span>
          </label>
          <input
            id="dueDate"
            class="input lg:w-1/3 validator"
            type="date"
            v-if="dueDate"
            v-model="dueDate"
          />
        </div>

        <div class="flex flex-col" v-if="!isRecurrent">
          <label class="label" for="assignedTo">
            <span class="label-text">{{ translate('tasks.create.assigned-to.label') }}</span>
          </label>
          <select id="assignedTo" class="select lg:w-1/3 validator" v-model="assignedTo">
            <option
              v-for="member in selectedColocation?.members"
              :value="member"
              v-bind:key="member.id"
            >
              {{ `${member.firstname} ${member.lastname}` }}
            </option>
          </select>
        </div>

        <button class="btn btn-primary w-full" type="submit">
          {{ translate('tasks.create.action') }}
        </button>
      </form>
    </template>
  </Modal>
</template>

<style scoped></style>
