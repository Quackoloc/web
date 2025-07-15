<script setup lang="ts">
  import { computed } from 'vue';

  const props = defineProps<{
    dueDate: string;
    readOnly?: boolean;
  }>();

  const taskDueDate = computed(() => {
    return new Date(props.dueDate);
  });

  const formattedDate = taskDueDate.value.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const capitalizedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
</script>

<template>
  <p class="text-description">{{ capitalizedDate }}</p>
</template>

<style scoped></style>
