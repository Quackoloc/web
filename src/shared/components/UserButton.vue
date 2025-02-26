<script setup lang="ts">
  import type { UserDto } from '../../core/dtos/user.dto.ts';

  defineProps<{ user: UserDto }>();
</script>

<template>
  <button>
    <img :src="user?.avatar" alt="avatar" class="w-full aspect-square rounded-full border p-1" />
  </button>
</template>

<style scoped></style>
