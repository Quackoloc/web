<script lang="ts" setup></script>

<template>
  <div class="flex flex-col gap-2 p-3 border rounded-xl bg-neutral-50 border-neutral-300 shadow-sm">
    <slot name="icon" />
    <slot name="title" />
    <slot name="description" />
  </div>
</template>

<style scoped></style>
