<script setup lang="ts">
  import { ColocationTaskStatusEnum } from '../../core/enums/colocation-task-status.enum.ts';

  defineProps<{
    status: ColocationTaskStatusEnum;
  }>();

  const statusLabelMap = {
    [ColocationTaskStatusEnum.TODO]: 'À faire',
    [ColocationTaskStatusEnum.DOING]: 'En cours',
    [ColocationTaskStatusEnum.DONE]: 'Terminé',
  };

  const statusClassMap = {
    [ColocationTaskStatusEnum.TODO]: 'badge badge-soft badge-error', // rouge
    [ColocationTaskStatusEnum.DOING]: 'badge badge-soft badge-warning', // jaune
    [ColocationTaskStatusEnum.DONE]: 'badge badge-soft badge-success', // vert
  };
</script>

<template>
  <div :class="statusClassMap[status]">
    {{ statusLabelMap[status] }}
  </div>
</template>
