<script lang="ts" setup>
  import ConfirmationModal from './components/ui/ConfirmationModal.vue';
</script>

<template>
  <div class="h-screen w-screen">
    <RouterView />
    <ConfirmationModal />
  </div>
</template>

<style scoped></style>
