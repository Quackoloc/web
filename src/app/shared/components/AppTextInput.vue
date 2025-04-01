<script lang="ts" setup>
  import { defineEmits, defineProps } from 'vue';

  type InputType = 'text' | 'password';

  defineProps({
    modelValue: {
      type: String,
      required: true,
    },
    placeholder: {
      type: String,
      default: '',
    },
    label: {
      type: String,
      default: '',
    },
    type: {
      type: String as () => InputType,
      default: 'text',
    },
    required: {
      type: Boolean,
      default: false,
    },
  });

  const emit = defineEmits(['update:modelValue']);

  function handleInput(event: Event) {
    const target = event.target as HTMLInputElement;
    emit('update:modelValue', target.value);
  }
</script>

<template>
  <div>
    <div class="label py-1">
      <span v-if="label" class="label-text">{{ label }} {{ required ? '*' : '' }}</span>
    </div>
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      @input="handleInput"
      class="input input-bordered input-sm w-full"
    />
  </div>
</template>
