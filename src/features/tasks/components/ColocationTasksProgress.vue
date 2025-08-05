<script setup lang="ts">
  import { computed, onMounted, onUnmounted, ref } from 'vue';
  import { ClockIcon } from '@heroicons/vue/24/outline';
  import { getFormattedTimeRemaining } from '../../../utils/date.utils.ts';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';

  const props = defineProps<{
    nextRotationDate: string;
    totalTasks: number;
    totalDoneTasks: number;
  }>();

  const { translate } = useTranslate();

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
  <div
    class="mx-3 bg-base-200 rounded-3xl p-3 mb-10 flex items-center gap-4 border border-base-300"
  >
    <ClockIcon class="h-10 w-10 text-description" aria-hidden="true" />
    <div>
      <p class="text-2xl">{{ remainingTime }}</p>
      <p class="text-sm mb-4">{{ translate('tasks.next-rotation') }}</p>
      <label for="progress" class="flex gap-2 items-center">
        <span class="text-sm">{{ translate('tasks.overall-progress') }}</span>
        <span class="badge">{{ progress }}%</span>
      </label>
      <progress
        id="progress"
        class="progress progress-primary w-full"
        :value="isNaN(progress) ? 0 : progress"
        max="100"
      ></progress>
    </div>
  </div>
</template>

<style scoped></style>
