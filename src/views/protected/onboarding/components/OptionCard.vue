<script setup lang="ts">
  import { defineEmits } from 'vue';

  defineProps({
    selected: {
      type: Boolean,
      default: false,
      required: false,
    },
  });

  const emit = defineEmits(['click']);
</script>

<template>
  <button
    class="w-full border rounded-lg p-4 font-medium duration-100 active:scale-[0.98] flex items-center"
    :class="{
      'border-neutral': selected,
      'text-neutral-900': selected,
    }"
    @click="emit('click')"
  >
    <slot />
  </button>
</template>

<style scoped></style>
