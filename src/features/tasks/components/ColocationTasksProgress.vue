<script setup lang="ts">
  import { computed, onMounted, onUnmounted, ref } from 'vue';
  import { ClockIcon } from '@heroicons/vue/24/outline';
  import { getFormattedTimeRemaining } from '../../../utils/date.utils.ts';

  const props = defineProps<{
    nextRotationDate: string;
    totalTasks: number;
    totalDoneTasks: number;
  }>();

  const remainingTime = ref('');

  const progress = computed(() => Math.round((props.totalDoneTasks / props.totalTasks) * 100));

  function updateRemainingTime() {
    remainingTime.value = getFormattedTimeRemaining(props.nextRotationDate);
  }

  let interval: ReturnType<typeof setInterval>;

  onMounted(() => {
    updateRemainingTime();
    interval = setInterval(updateRemainingTime, 30000);
  });

  onUnmounted(() => {
    clearInterval(interval);
  });
</script>

<template>
  <div class="mx-3 bg-base-200 rounded-3xl p-3 mb-10 flex items-center gap-4">
    <ClockIcon class="h-10 w-10 text-description" aria-hidden="true" />
    <div>
      <p class="text-2xl">{{ remainingTime }}</p>
      <p class="text-sm mb-4">Avant le prochain roulement de tâches</p>
      <div class="flex gap-2 items-center">
        <p class="text-sm">Avancement global</p>
        <div class="badge">{{ progress }}%</div>
      </div>
      <progress
        class="progress progress-primary w-full"
        :value="isNaN(progress) ? 0 : progress"
        max="100"
      ></progress>
    </div>
  </div>
</template>

<style scoped></style>
