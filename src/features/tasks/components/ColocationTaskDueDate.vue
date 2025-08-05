<script setup lang="ts">
  import { computed } from 'vue';

  const dueDate = defineModel<string>('dueDate', { required: true });

  defineProps<{
    editable?: boolean;
    editMode?: boolean;
  }>();

  const taskDueDate = computed(() => {
    return dueDate.value ? new Date(dueDate.value) : null;
  });

  const formattedDate = computed(() => {
    if (!taskDueDate.value) return '';
    return taskDueDate.value.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  });

  const capitalizedDate = computed(() => {
    if (!formattedDate.value) return '';
    return formattedDate.value.charAt(0).toUpperCase() + formattedDate.value.slice(1);
  });

  const inputDate = computed({
    get: () => {
      if (!taskDueDate.value) return '';
      return taskDueDate.value.toISOString().split('T')[0];
    },
    set: (value: string) => {
      if (value) {
        dueDate.value = new Date(value).toISOString();
      } else {
        dueDate.value = '';
      }
    },
  });
</script>

<template>
  <p v-if="!editMode" class="text-description text-sm">{{ capitalizedDate }}</p>
  <!-- disable eslint rule because this input is use in another component so it's not an error -->
  <!-- eslint-disable-next-line vuejs-accessibility/form-control-has-label -->
  <input v-else class="input validator" type="date" v-model="inputDate" />
</template>

<style scoped></style>
