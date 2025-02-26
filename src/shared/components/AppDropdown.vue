<script setup lang="ts">
  import { computed, defineProps, ref } from 'vue';

  const props = defineProps({
    positionX: {
      type: String,
      default: 'dropdown',
      validator: (value: string) => ['dropdown', 'dropdown-right', 'dropdown-left'].includes(value),
    },
    positionY: {
      type: String,
      default: 'dropdown-bottom',
      validator: (value: string) =>
        ['dropdown-top', 'dropdown-bottom', 'dropdown-end'].includes(value),
    },
  });

  const isOpen = ref(false);

  const toggleDropdown = () => {
    isOpen.value = !isOpen.value;
  };

  const dropdownPosition = computed(() => {
    return `${props.positionX} ${props.positionY}`;
  });
</script>

<template>
  <div :class="['dropdown', 'relative', dropdownPosition]">
    <div tabindex="0" role="button" @click="toggleDropdown">
      <slot name="button">Click</slot>
    </div>

    <ul
      v-show="isOpen"
      tabindex="0"
      class="dropdown-content menu bg-base-100 rounded-box z-[1] w-56 p-2 ml-2 shadow absolute"
    >
      <slot />
    </ul>
  </div>
</template>
