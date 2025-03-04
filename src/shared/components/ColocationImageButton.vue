<script setup lang="ts">
  import { defineProps } from 'vue';

  const props = defineProps<{
    imageUrl: string;
    colocationName: string;
  }>();
</script>

<template>
  <div class="tooltip tooltip-right" :data-tip="props.colocationName">
    <button>
      <img
        :src="props.imageUrl"
        :alt="props.colocationName"
        class="w-full aspect-square rounded-xl border border-neutral-300 p-1"
      />
    </button>
  </div>
</template>

<style scoped></style>
