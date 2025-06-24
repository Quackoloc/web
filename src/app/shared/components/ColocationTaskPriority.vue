<script setup lang="ts">
  import { ColocationTaskPriorityEnum } from '../../core/enums/colocation-task-priority.enum.ts';
  import { computed } from 'vue';
  import { CheckIcon, ExclamationCircleIcon, FireIcon } from '@heroicons/vue/24/outline';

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

  const priorityIcon = computed(() => {
    const icons: Record<ColocationTaskPriorityEnum, any> = {
      low: CheckIcon,
      medium: ExclamationCircleIcon,
      high: FireIcon,
    };
    return icons[props.priority];
  });
</script>

<template>
  <div
    :class="{
      'badge badge-soft badge-info': priority === 'low',
      'badge badge-soft badge-warning': priority === 'medium',
      'badge badge-soft badge-error': priority === 'high',
    }"
    class="inline-flex items-center gap-1"
  >
    <component :is="priorityIcon" class="h-4 w-4" />
    {{ priorityLabel }}
  </div>
</template>

<style scoped></style>
