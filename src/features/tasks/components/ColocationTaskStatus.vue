<script setup lang="ts">
  import { ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';
  import { computed } from 'vue';

  const status = defineModel<ColocationTaskStatusEnum>('status', {
    required: true,
  });

  const props = defineProps<{
    editable?: boolean;
    editMode?: boolean;
  }>();

  const statusLabel = computed(() => {
    const labels: Record<ColocationTaskStatusEnum, string> = {
      todo: 'À faire',
      done: 'Terminé',
    };
    return labels[status.value];
  });
</script>

<template>
  <div
    v-if="!props.editMode"
    :class="{
      'badge badge-info': status === 'done',
      'badge badge-warning': status === 'todo',
    }"
  >
    {{ statusLabel }}
  </div>

  <select v-if="props.editMode" class="select" v-model="status">
    <option value="todo">À faire</option>
    <option value="done">Terminé</option>
  </select>
</template>
