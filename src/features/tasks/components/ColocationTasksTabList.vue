<script setup lang="ts">
  import { ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';
  import { onMounted, ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';

  const emit = defineEmits<{
    (e: 'changeTab', tab: ColocationTaskStatusEnum): void;
  }>();

  const { translate } = useTranslate();
  const router = useRouter();

  const activeTab = ref<ColocationTaskStatusEnum>(ColocationTaskStatusEnum.TODO);

  const onChangeTab = (tab: ColocationTaskStatusEnum) => {
    activeTab.value = tab;
    void router.push({ query: { activeTab: tab } });
    emit('changeTab', tab);
  };

  onMounted(() => {
    const { activeTab: tab } = router.currentRoute.value.query;
    const validTab = Object.values(ColocationTaskStatusEnum).includes(
      tab as ColocationTaskStatusEnum
    )
      ? (tab as ColocationTaskStatusEnum)
      : ColocationTaskStatusEnum.TODO;
    onChangeTab(validTab);
  });
</script>

<template>
  <div role="tablist" class="lg:mt-6 tabs tabs-border border-b border-base-300">
    <button
      role="tab"
      class="tab flex gap-2"
      :class="{ 'tab-active': activeTab === ColocationTaskStatusEnum.TODO }"
      @click="onChangeTab(ColocationTaskStatusEnum.TODO)"
    >
      <span class="h-2 w-2 bg-red-400 flex rounded-full"></span>
      {{ translate('tasks.status.todo') }}
    </button>
    <button
      role="tab"
      class="tab flex gap-2"
      :class="{ 'tab-active': activeTab === ColocationTaskStatusEnum.DONE }"
      @click="onChangeTab(ColocationTaskStatusEnum.DONE)"
    >
      <span class="h-2 w-2 bg-green-400 flex rounded-full"></span>
      {{ translate('tasks.status.done') }}
    </button>
  </div>
</template>

<style scoped></style>
