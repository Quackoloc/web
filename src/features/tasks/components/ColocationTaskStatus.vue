<script setup lang="ts">
  import { ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';
  import { computed } from 'vue';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';

  const status = defineModel<ColocationTaskStatusEnum>('status', {
    required: true,
  });

  const props = defineProps<{
    editable?: boolean;
    editMode?: boolean;
  }>();

  const { translate } = useTranslate();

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

  <!-- disable eslint rule because this input is use in another component so it's not an error -->
  <!-- eslint-disable-next-line vuejs-accessibility/form-control-has-label -->
  <select v-if="props.editMode" class="select" v-model="status">
    <option value="todo">{{ translate('tasks.status.todo') }}</option>
    <option value="done">{{ translate('tasks.status.done') }}</option>
  </select>
</template>
