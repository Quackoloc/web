<script lang="ts" setup>
  const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="border-t border-neutral-300 mt-10">
    <div class="mx-auto max-w-7xl py-5">
      <p>Copyright © {{ currentYear }}. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped></style>
