<script setup lang="ts">
  import { ColocationTaskStatusEnum } from '../../core/enums/colocation-task-status.enum.ts';

  const status = defineModel<ColocationTaskStatusEnum>('status', {
    required: true,
  });
</script>

<template>
  <select class="select" v-model="status">
    <option value="todo">À faire</option>
    <option value="doing">En cours</option>
    <option value="done">Terminé</option>
  </select>
</template>
