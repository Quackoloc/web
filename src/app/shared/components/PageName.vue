<script setup lang="ts">
  defineProps({
    pageName: {
      type: String,
      default: '🪿 Quackoloc',
      required: false,
    },
  });
</script>

<template>
  <div class="w-full h-9 flex items-center justify-center">
    <p class="font-bold text-xs text-neutral-800 dark:text-neutral-100">{{ pageName }}</p>
  </div>
</template>

<style scoped></style>
