<script setup lang="ts">
  import Modal from '../../../components/ui/AppModal.vue';
  import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
  import type { ColocationTaskDto } from '../dtos/colocation-task.dto.ts';
  import ColocationTaskPriority from './ColocationTaskPriority.vue';
  import ColocationTaskDescription from './ColocationTaskDescription.vue';
  import { useColocationStore } from '../../colocations/stores/colocation.store.ts';
  import EditColocationTaskStatus from './ColocationTaskStatus.vue';
  import UserAvatar from '../../../components/ui/UserAvatar.vue';
  import { AvatarSizeEnum } from '../../../enums/avatar-size.enum.ts';
  import {
    BarsArrowUpIcon,
    CalendarIcon,
    CheckCircleIcon,
    PencilSquareIcon,
    TrashIcon,
    UserIcon,
    XMarkIcon,
  } from '@heroicons/vue/24/outline';
  import ColocationTaskDueDate from './ColocationTaskDueDate.vue';
  import type { Nullable } from '../../../types/nullable.type.ts';
  import { useColocationTasksStore } from '../stores/colocation-tasks.store.ts';
  import { type ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';
  import { ColocationTaskPriorityEnum } from '../enums/colocation-task-priority.enum.ts';
  import ColocationTaskAssignedTo from './ColocationTaskAssignedTo.vue';
  import type { UpdateColocationTaskDto } from '../dtos/update-colocation-task.dto.ts';
  import { useConfirmation } from '../../../composables/use-confirmation.composable.ts';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';

  const props = defineProps<{
    task: ColocationTaskDto;
    opened: boolean;
  }>();

  const emit = defineEmits<{
    (e: 'open', taskId: Nullable<number>): void;
    (e: 'close', taskId: Nullable<number>): void;
    (e: 'taskUpdated', task: ColocationTaskDto): void;
  }>();

  const { translate } = useTranslate();
  const colocationStore = useColocationStore();
  const colocationTasksStore = useColocationTasksStore();

  const openTask = ref(false);
  const modalPosition = ref<'bottom' | 'right'>('right');
  const editTask = ref(false);

  const editTaskTitle = ref<string>(props.task.title);
  const editTaskStatus = ref<ColocationTaskStatusEnum>(props.task.status);
  const editTaskPriority = ref<ColocationTaskPriorityEnum>(props.task.priority);
  const editTaskAssignToId = ref<number>(props.task.assignedToId);
  const editTaskDueDate = ref<string>(props.task.dueDate ?? new Date().toDateString());
  const editTaskDescription = ref<string>(props.task.description);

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

  const onClickUpdate = () => {
    const updateTaskDto: UpdateColocationTaskDto = {
      title: editTaskTitle.value !== props.task.title ? editTaskTitle.value : undefined,
      priority: editTaskPriority.value !== props.task.priority ? editTaskPriority.value : undefined,
      assignToId:
        editTaskAssignToId.value !== props.task.assignedToId ? editTaskAssignToId.value : undefined,
      description:
        editTaskDescription.value !== props.task.description
          ? editTaskDescription.value
          : undefined,
      dueDate:
        editTaskDueDate.value !== props.task.dueDate ? new Date(editTaskDueDate.value) : undefined,
    };

    if (editTaskStatus.value !== props.task.status) {
      colocationTasksStore.updateTaskStatus(props.task.id, editTaskStatus.value);
      return;
    }

    colocationTasksStore.updateTask(props.task.id, updateTaskDto);
  };

  const onClickEdit = (value: boolean) => {
    editTask.value = value;
  };

  const onTogglePreference = async (userId: number, isOptedIn: boolean) => {
    await colocationTasksStore.changeTaskUserPreference(props.task.id, userId, isOptedIn);
  };

  const onClickDelete = async () => {
    const { confirm } = useConfirmation();

    const confirmed = await confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?');

    if (confirmed) {
      await colocationTasksStore.deleteTask(props.task.id);
    }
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
    class="w-auto lg:w-72 p-3 bg-base-200 rounded-3xl flex flex-col gap-2 select-none hover:border-primary box-content cursor-pointer border border-base-300"
    @click="emit('open', task.id)"
    role="button"
    tabindex="0"
    @keydown.enter="emit('open', task.id)"
  >
    <ColocationTaskPriority :priority="task.priority" />

    <p class="font-semibold text-sm" :class="{ 'line-through': task.status === 'done' }">
      {{ task.title }}
    </p>
    <p class="text-description text-sm truncate">{{ task.description }}</p>
    <div class="flex gap-2 items-center">
      <div v-if="task.dueDate" class="flex gap-2 items-center">
        <CalendarIcon class="h-4 w-4 text-description" aria-hidden="true" />
        <ColocationTaskDueDate
          :dueDate="task.dueDate"
          :editMode="editTask"
          @update:dueDate="(newDueDate) => (editTaskDueDate = newDueDate)"
          editable
        />
      </div>

      <div v-if="task.isRecurrent">
        <p class="text-description text-sm">{{ translate('tasks.create.recurrent.label') }}</p>
      </div>

      <UserAvatar
        v-if="taskAssignedToUser"
        :user="taskAssignedToUser"
        :size="AvatarSizeEnum.XS"
        class="ml-auto"
      />
    </div>
  </div>

  <!--  Modal -->
  <Modal v-model="openTask" :position="modalPosition" @update:modelValue="editTask = false">
    <template v-slot:header>
      <div class="flex items-center w-full gap-4 justify-end">
        <button
          @click="onClickEdit(!editTask)"
          class="btn btn-sm btn-circle btn-ghost text-xl leading-none"
          :aria-label="translate('tasks.edit')"
        >
          <PencilSquareIcon class="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          @click="onClickDelete"
          class="btn btn-sm btn-circle btn-ghost text-xl leading-none"
          :aria-label="translate('tasks.delete')"
        >
          <TrashIcon class="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          @click="
            editTask = false;
            emit('close', null);
          "
          class="btn btn-sm btn-circle btn-ghost text-xl leading-none"
          :aria-label="translate('tasks.close')"
        >
          <XMarkIcon class="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    </template>

    <template v-slot:default>
      <h1 v-if="!editTask" class="text-2xl font-semibold py-6">{{ task.title }}</h1>
      <div class="my-6" v-if="editTask">
        <label for="title" class="label">{{ translate('tasks.title.label') }}</label>
        <input
          id="title"
          type="text"
          placeholder="Type here"
          class="input w-full"
          v-model="editTaskTitle"
        />
      </div>

      <div class="grid grid-cols-2 gap-4 items-center mb-4">
        <p class="flex gap-2 items-center text-description">
          <CheckCircleIcon class="h-4 w-4" aria-hidden="true" />
          {{ translate('tasks.status.title') }}
        </p>
        <EditColocationTaskStatus
          :status="task.status"
          :editMode="editTask"
          @update:status="(newStatus) => (editTaskStatus = newStatus)"
          editable
        />

        <p class="flex gap-2 items-center text-description">
          <BarsArrowUpIcon class="h-4 w-4" aria-hidden="true" />
          {{ translate('tasks.priority') }}
        </p>
        <ColocationTaskPriority
          :priority="task.priority"
          :editMode="editTask"
          @update:priority="(newPriority) => (editTaskPriority = newPriority)"
          editable
        />

        <p v-if="task.dueDate" class="flex gap-2 items-center text-description">
          <CalendarIcon class="h-4 w-4" aria-hidden="true" />
          {{ translate('tasks.due-date') }}
        </p>
        <ColocationTaskDueDate
          v-if="task.dueDate"
          :dueDate="task.dueDate"
          :editMode="editTask"
          @update:dueDate="(newDueDate) => (editTaskDueDate = newDueDate)"
          editable
        />

        <p class="flex gap-2 items-center text-description">
          <UserIcon class="h-4 w-4" aria-hidden="true" />
          {{ translate('tasks.assigned-to') }}
        </p>
        <ColocationTaskAssignedTo
          v-if="taskAssignedToUser"
          :assignedTo="taskAssignedToUser"
          :editMode="editTask"
          :members="colocationStore.selectedColocation?.members"
          @update:assignedTo="(newAssignedTo) => (editTaskAssignToId = newAssignedTo.id)"
          editable
        />
      </div>
      <ColocationTaskDescription v-if="!editTask" :description="task.description" />
      <div v-if="editTask">
        <label for="description" class="label">{{ translate('tasks.description.label') }}</label>
        <textarea
          id="description"
          v-model="editTaskDescription"
          class="textarea w-full validator"
          type="text"
          :placeholder="translate('tasks.edit-task.description.placeholder')"
          autocomplete="off"
          required
        />
      </div>

      <button @click="onClickUpdate" v-if="editTask" class="mt-4 btn btn-primary w-full">
        {{ translate('tasks.update.action') }}
      </button>

      <div v-if="task.isRecurrent">
        <p class="text-description mt-4 mb-2">{{ translate('tasks.optedIn.title') }}</p>
        <div class="flex flex-col gap-1">
          <div
            v-for="member in colocationStore.selectedColocation?.members"
            :key="member.id"
            class="flex items-center gap-2"
          >
            <input
              type="checkbox"
              class="toggle"
              :id="'member-' + member.id"
              :checked="
                task.userTaskPreferences.find((p) => p.userId === member.id)?.isOptedIn ||
                !task.userTaskPreferences.find((p) => p.userId === member.id)
              "
              @change="onTogglePreference(member.id, ($event.target as HTMLInputElement).checked)"
            />
            <label :for="'member-' + member.id">{{ member.firstname }} {{ member.lastname }}</label>
          </div>
        </div>
      </div>
    </template>
  </Modal>
</template>

<style scoped></style>
