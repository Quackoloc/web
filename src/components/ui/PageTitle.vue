<script setup lang="ts">
  defineProps({
    title: {
      type: String,
      default: 'Tâches ménagères',
    },
  });
</script>

<template>
  <h1 class="text text-2xl font-semibold">{{ title }}</h1>
</template>

<style scoped></style>
