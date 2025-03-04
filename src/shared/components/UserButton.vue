<script setup lang="ts">
  import type { UserDto } from '../../core/dtos/user.dto.ts';

  defineProps<{ user: UserDto }>();
</script>

<template>
  <div class="tooltip tooltip-right" :data-tip="user.firstname + ' ' + user.lastname">
    <button class="cursor-pointer">
      <img
        :src="user?.avatar"
        alt="avatar"
        class="w-full aspect-square rounded-full border border-base-300"
      />
    </button>
  </div>
</template>

<style scoped></style>
