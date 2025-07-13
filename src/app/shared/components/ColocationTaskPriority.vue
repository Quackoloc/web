<script setup lang="ts">
  import { ColocationTaskPriorityEnum } from '../../core/enums/colocation-task-priority.enum.ts';
  import { computed } from 'vue';

  const props = defineProps<{
    priority: ColocationTaskPriorityEnum;
  }>();

  const priorityLabel = computed(() => {
    const labels: Record<ColocationTaskPriorityEnum, string> = {
      low: 'Faible',
      medium: 'Moyenne',
      high: 'Urgente',
    };
    return labels[props.priority];
  });
</script>

<template>
  <div
    :class="{
      'badge badge-soft badge-info': priority === 'low',
      'badge badge-soft badge-warning': priority === 'medium',
      'badge badge-soft badge-error': priority === 'high',
    }"
  >
    {{ priorityLabel }}
  </div>
</template>

<style scoped></style>
