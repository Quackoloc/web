<script lang="ts" setup>
  type ButtonSize = 'small' | 'large';
  type ButtonColor = 'primary' | 'neutral';
  type ButtonVariant = 'filled' | 'outline' | 'ghost';

  defineProps({
    size: {
      type: String as () => ButtonSize,
      default: 'small',
      required: false,
    },
    color: {
      type: String as () => ButtonColor,
      default: 'primary',
      required: false,
    },
    variant: {
      type: String as () => ButtonVariant,
      default: 'filled',
      required: false,
    },
    rounded: {
      type: Boolean,
      default: false,
      required: false,
    },
    block: {
      type: Boolean,
      default: false,
      required: false,
    },
  });
</script>

<template>
  <button
    :class="{
      'btn-sm': size === 'small',
      'btn-primary': color === 'primary',
      'btn-neutral': color === 'neutral',
      'btn-outline': variant === 'outline',
      'btn-ghost': variant === 'ghost',
      'rounded-full': rounded,
      'btn-block': block,
    }"
    class="btn"
  >
    <slot />
  </button>
</template>

<style scoped></style>
