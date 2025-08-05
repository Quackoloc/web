<script setup lang="ts">
  import AppModal from './AppModal.vue';
  import { useConfirmation } from '../../composables/use-confirmation.composable.ts';

  const { visible, message, onConfirm, onCancel } = useConfirmation();
</script>

<template>
  <AppModal :model-value="visible" :title="message">
    <template #footer>
      <button class="btn btn-primary" @click="onConfirm">Confirmer</button>
      <button class="btn" @click="onCancel">Annuler</button>
    </template>
  </AppModal>
</template>

<style scoped></style>
