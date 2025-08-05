<script setup lang="ts">
  import { computed, ref, watch } from 'vue';
  import { XMarkIcon } from '@heroicons/vue/24/outline';

  const props = defineProps<{
    modelValue: boolean;
    title?: string;
    position?: 'center' | 'left' | 'right' | 'bottom';
    fullscreen?: boolean;
  }>();

  const emit = defineEmits(['update:modelValue']);

  const dialogRef = ref<HTMLDialogElement | null>(null);

  watch(
    () => props.modelValue,
    (v) => dialogRef.value?.[v ? 'showModal' : 'close']()
  );

  const positionClass = computed(() => {
    if (props.position === 'left') return 'modal-start';
    if (props.position === 'right') return 'modal-end';
    if (props.position === 'bottom') return 'modal-bottom';
    return 'modal-middle';
  });

  const heightClass = computed(() => {
    if (props.position === 'bottom' && !props.fullscreen) return 'h-4/5';
    return '';
  });

  const closeModal = () => {
    emit('update:modelValue', false);
  };
</script>

<template>
  <dialog ref="dialogRef" class="modal" :class="positionClass" @close="closeModal">
    <div class="modal-box w-full lg:w-lg p-0" :class="heightClass">
      <!-- Header slot with fallback -->
      <div
        class="flex py-4 px-6 justify-between items-center border-b border-base-300"
        v-if="$slots.header || title"
      >
        <template v-if="$slots.header">
          <slot name="header" />
        </template>
        <template v-else>
          <h3 class="text-lg font-bold">{{ title }}</h3>
          <button @click="closeModal" class="btn btn-sm btn-circle btn-ghost text-xl leading-none">
            <XMarkIcon class="h-6 w-6" />
          </button>
        </template>
      </div>

      <div class="px-6 pb-0 flex-grow">
        <slot />
      </div>

      <template v-if="$slots.footer">
        <div class="modal-action px-6 py-4">
          <slot name="footer" />
        </div>
      </template>
    </div>

    <form method="dialog" class="modal-backdrop" @click="closeModal">
      <button aria-label="close" />
    </form>
  </dialog>
</template>
