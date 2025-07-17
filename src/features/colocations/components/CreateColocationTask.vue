<script setup lang="ts">
  import { onMounted, onUnmounted, ref } from 'vue';
  import Modal from '../../../components/ui/Modal.vue';
  import { PlusIcon, XMarkIcon } from '@heroicons/vue/24/outline';
  import { ColocationTaskPriorityEnum } from '../../tasks/enums/colocation-task-priority.enum.ts';
  import { useColocationStore } from '../stores/colocation.store.ts';
  import type { Nullable } from '../../../types/nullable.type.ts';
  import type { UserDto } from '../../profile/dtos/user.dto.ts';
  import { useColocationTasksStore } from '../../tasks/stores/colocation-tasks.store.ts';
  import type { CreateColocationTaskDto } from '../../tasks/dtos/create-colocation-task.dto.ts';

  const colocationStore = useColocationStore();
  const colocationTasksStore = useColocationTasksStore();
  const selectedColocation = colocationStore.selectedColocation;

  const openModal = ref(false);
  const modalPosition = ref<'bottom' | 'right'>('right');

  const formatDate = (date: Date) => date.toISOString().slice(0, 10);

  const taskTitle = ref<string>('');
  const taskDescription = ref<string>('');
  const taskPriority = ref<ColocationTaskPriorityEnum>(ColocationTaskPriorityEnum.LOW);
  const dueDate = ref<Nullable<string>>(formatDate(new Date()));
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
    dueDate.value = formatDate(new Date());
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
        <h3 class="text-lg font-bold">Créer une tâche</h3>
        <button
          class="btn btn-sm btn-circle btn-ghost text-xl leading-none"
          aria-label="Fermer la création de tâche"
          @click="openModal = false"
        >
          <XMarkIcon class="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    </template>

    <template v-slot:default>
      <form @submit.prevent="onSubmit" class="my-2 flex flex-col gap-4">
        <div class="flex flex-col">
          <label class="label">
            <span class="label-text">Titre de la tâche</span>
          </label>
          <div class="input validator">
            <input
              v-model="taskTitle"
              type="text"
              placeholder="ex: Passer l'aspirateur"
              autocomplete="off"
              required
            />
          </div>
        </div>

        <div class="flex flex-col">
          <label class="label">
            <span class="label-text">Description de la tâche</span>
          </label>
          <textarea
            v-model="taskDescription"
            class="textarea w-full validator"
            type="text"
            placeholder="ex: Ne pas oublier de nettoyer l'aspirateur une fois terminé."
            autocomplete="off"
            required
          />
        </div>

        <div class="flex flex-col">
          <label class="label">
            <span class="label-text">Priorité</span>
          </label>
          <select class="select lg:w-1/3 validator" v-model="taskPriority">
            <option :value="ColocationTaskPriorityEnum.LOW">Basse</option>
            <option :value="ColocationTaskPriorityEnum.MEDIUM">Moyenne</option>
            <option :value="ColocationTaskPriorityEnum.HIGH">Haute</option>
          </select>
        </div>
        
        <div class="flex gap-2">
          <input id="isRecurrent" type="checkbox" v-model="isRecurrent" class="toggle" />
          <label for="isRecurrent">Tâche récurrente</label>
        </div>

        <div class="flex flex-col" v-if="!isRecurrent">
          <label class="label">
            <span class="label-text">À faire avant le</span>
          </label>
          <input class="input lg:w-1/3 validator" type="date" v-if="dueDate" v-model="dueDate" />
        </div>

        <div class="flex flex-col" v-if="!isRecurrent">
          <label class="label">
            <span class="label-text">Assigner à</span>
          </label>
          <select class="select lg:w-1/3 validator" v-model="assignedTo">
            <option
              v-for="member in selectedColocation?.members"
              :value="member"
              v-bind:key="member.id"
            >
              {{ `${member.firstname} ${member.lastname}` }}
            </option>
          </select>
        </div>

        <button class="btn btn-primary w-full" type="submit">Créer la tâche</button>
      </form>
    </template>
  </Modal>
</template>

<style scoped></style>
