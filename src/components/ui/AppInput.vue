<script lang="ts" setup>
  import { computed } from 'vue';

  const value = defineModel();

  const props = defineProps({
    label: {
      type: String,
      default: '',
    },
    placeholder: {
      type: String,
      default: '',
    },
    type: {
      type: String,
      default: 'text',
    },
    id: {
      type: String,
      default: null,
    },
  });

  const inputId = computed(() => props.id || `input-${Math.random().toString(36).substr(2, 9)}`);
</script>

<template>
  <div class="flex flex-col">
    <label v-if="label" :for="inputId" class="label">{{ label }}</label>
    <input
      :id="inputId"
      v-model="value"
      class="input max-w-96 w-full bg-white"
      :placeholder="placeholder"
      :type="type"
      autocomplete="off"
    />
  </div>
</template>
