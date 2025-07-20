<script setup lang="ts">
  import { ColocationTaskPriorityEnum } from '../enums/colocation-task-priority.enum.ts';
  import { computed } from 'vue';

  const priority = defineModel<ColocationTaskPriorityEnum>('priority', { required: true });

  const props = defineProps<{
    editable?: boolean;
    editMode?: boolean;
  }>();

  const priorityLabel = computed(() => {
    const labels: Record<ColocationTaskPriorityEnum, string> = {
      low: 'Faible',
      medium: 'Moyenne',
      high: 'Urgente',
    };
    return labels[priority.value];
  });
</script>

<template>
  <div
    v-if="!props.editMode"
    :class="{
      'badge badge-info': priority === 'low',
      'badge badge-warning': priority === 'medium',
      'badge badge-error': priority === 'high',
    }"
  >
    {{ priorityLabel }}
  </div>

  <select v-if="props.editMode" class="select validator" v-model="priority">
    <option :value="ColocationTaskPriorityEnum.LOW">Basse</option>
    <option :value="ColocationTaskPriorityEnum.MEDIUM">Moyenne</option>
    <option :value="ColocationTaskPriorityEnum.HIGH">Haute</option>
  </select>
</template>

<style scoped></style>
