<script setup lang="ts">
  import { ColocationTaskPriorityEnum } from '../../core/enums/colocation-task-priority.enum.ts';

  defineProps<{
    priority: ColocationTaskPriorityEnum;
  }>();
</script>

<template>
  <div
    :class="{
      'badge badge-soft badge-primary': priority === 'low',
      'badge badge-soft badge-warning': priority === 'medium',
      'badge badge-soft badge-error': priority === 'high',
    }"
  >
    {{ priority }}
  </div>
</template>

<style scoped></style>
