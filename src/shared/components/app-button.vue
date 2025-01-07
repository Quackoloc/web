<script lang="ts" setup>
  type ButtonSize = 'small' | 'large'
  type ButtonColor = 'primary' | 'neutral'
  type ButtonVariant = 'filled' | 'outline'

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
  })
</script>

<template>
  <button
    :class="{
      'btn-sm': size === 'small',
      'btn-primary': color === 'primary',
      'btn-neutral': color === 'neutral',
      'btn-outline': variant === 'outline',
    }"
    class="btn"
  >
    <slot />
  </button>
</template>

<style scoped></style>
