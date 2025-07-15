<script setup lang="ts">
  defineProps({
    title: {
      type: String,
      default: 'Tâches ménagères',
    },
  });
</script>

<template>
  <div class="p-3">
    <h1 class="text text-2xl font-semibold">{{ title }}</h1>
  </div>
</template>

<style scoped></style>
