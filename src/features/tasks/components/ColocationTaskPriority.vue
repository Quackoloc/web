<script setup lang="ts">
  import { ColocationTaskPriorityEnum } from '../enums/colocation-task-priority.enum.ts';
  import { computed } from 'vue';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';

  const { translate } = useTranslate();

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

  <!-- disable eslint rule because this input is use in another component so it's not an error -->
  <!-- eslint-disable-next-line vuejs-accessibility/form-control-has-label -->
  <select v-if="props.editMode" class="select validator" v-model="priority">
    <option :value="ColocationTaskPriorityEnum.LOW">
      {{ translate('tasks.create.priority.low') }}
    </option>
    <option :value="ColocationTaskPriorityEnum.MEDIUM">
      {{ translate('tasks.create.priority.medium') }}
    </option>
    <option :value="ColocationTaskPriorityEnum.HIGH">
      {{ translate('tasks.create.priority.high') }}
    </option>
  </select>
</template>

<style scoped></style>
