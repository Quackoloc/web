<script setup lang="ts">
  import { useColorMode } from '@vueuse/core';
  import { ref } from 'vue';

  const mode = useColorMode();
  const openMenu = ref(false);
</script>

<template>
  <div class="w-full flex p-3 md:hidden">
    <UButton
      variant="outline"
      color="neutral"
      icon="i-lucide-align-justify"
      @click="openMenu = true"
    />
  </div>
</template>

<style scoped></style>
