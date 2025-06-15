<script setup lang="ts">
  defineProps<{
    status: boolean;
  }>();
</script>

<template>
  <div
    :class="{
      'badge badge-soft badge-success': status,
      'badge badge-soft badge-error': !status,
    }"
  >
    {{ status ? 'Terminé' : 'En cours' }}
  </div>
</template>

<style scoped></style>
