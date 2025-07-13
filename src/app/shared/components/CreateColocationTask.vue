<script setup lang="ts">
  import { onMounted, onUnmounted, ref } from 'vue';
  import Modal from './Modal.vue';
  import { PlusIcon, XMarkIcon } from '@heroicons/vue/24/outline';
  import { ColocationTaskPriorityEnum } from '../../core/enums/colocation-task-priority.enum.ts';
  import { useColocationStore } from '../../core/stores/colocation.store.ts';
  import type { Nullable } from '../../core/types/nullable.type.ts';
  import type { UserDto } from '../../core/dtos/user.dto.ts';
  import { useColocationTasksStore } from '../../core/stores/colocation-tasks.store.ts';

  const colocationStore = useColocationStore();
  const colocationTasksStore = useColocationTasksStore();
  const selectedColocation = colocationStore.selectedColocation;

  const openModal = ref(false);
  const modalPosition = ref<'bottom' | 'right'>('right');

  const formatDate = (date: Date) => date.toISOString().slice(0, 10);

  const taskTitle = ref<string>('');
  const taskDescription = ref<string>('');
  const taskPriority = ref<ColocationTaskPriorityEnum>(ColocationTaskPriorityEnum.LOW);
  const dueDate = ref<string>(formatDate(new Date()));
  const assignedTo = ref<Nullable<UserDto>>(selectedColocation?.members[0] ?? null);
  // const isRecurrentTask = ref<boolean>(false);
  // const frequency = ref<number>(0);

  const updateModalPosition = () => {
    modalPosition.value = window.matchMedia('(max-width: 1023px)').matches ? 'bottom' : 'right';
  };

  const onSubmit = async () => {
    //todo: better validation
    if (!assignedTo.value) return;

    const createTaskDto = {
      title: taskTitle.value,
      description: taskDescription.value,
      dueDate: new Date(dueDate.value),
      priority: taskPriority.value,
      assignToId: assignedTo.value?.id,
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
    class="absolute right-4 bottom-10 bg-blue-600 p-3 rounded-full hover:bg-blue-700 active:bg-blue-800 transition-colors duration-200 ease-in-out cursor-pointer"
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
            <span class="label-text">Assigner à</span>
          </label>
          <select class="select lg:w-1/3 validator" v-model="assignedTo">
            <option v-for="member in selectedColocation?.members" :value="member">
              {{ `${member.firstname} ${member.lastname}` }}
            </option>
          </select>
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

        <div class="flex flex-col">
          <label class="label">
            <span class="label-text">À faire avant le</span>
          </label>
          <input class="input lg:w-1/3 validator" type="date" v-model="dueDate" />
        </div>

        <button class="btn btn-primary w-full" type="submit">Créer la tâche</button>
      </form>
    </template>
  </Modal>
</template>

<style scoped></style>
