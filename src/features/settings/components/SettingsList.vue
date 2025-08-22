<script setup lang="ts">
  import { ClipboardIcon, RectangleStackIcon, UsersIcon } from '@heroicons/vue/24/outline';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';
  import { AppRouteNamesEnum } from '../../../enums/app-route-names.enum.ts';
  import { useConfirmation } from '../../../composables/use-confirmation.composable.ts';
  import { colocationGateway } from '../../../config/gateways.config.ts';
  import { useColocationStore } from '../../colocations/stores/colocation.store.ts';

  const colocationStore = useColocationStore();

  const { translate } = useTranslate();
  const onClickCode = async () => {
    const { confirm } = useConfirmation();

    if (!colocationStore.selectedColocation?.id) return;

    const date = new Date();
    date.setMonth(date.getMonth() + 1);

    const code = await colocationGateway.generateInvitationCode(
      colocationStore.selectedColocation?.id,
      date.toJSON()
    );

    await confirm(`Code d'invitation : ${code.code}`);
  };
</script>

<template>
  <div class="mx-3 flex flex-col gap-0.5">
    <RouterLink
      :to="{ name: AppRouteNamesEnum.SETTINGS_TASKS }"
      class="flex items-center gap-4 w-full bg-base-200 text-left text-sm px-6 py-4 hover:bg-base-300 active:bg-base-200 transition-colors duration-200 first:rounded-t-3xl last:rounded-b-3xl border border-base-300"
    >
      <RectangleStackIcon class="h-6 w-6" />
      {{ translate('settings.actions.tasks') }}
    </RouterLink>
    <RouterLink
      :to="{ name: AppRouteNamesEnum.SETTINGS_MEMBERS }"
      class="flex items-center gap-4 w-full bg-base-200 text-left text-sm px-6 py-4 hover:bg-base-300 active:bg-base-200 transition-colors duration-200 first:rounded-t-3xl last:rounded-b-3xl border border-base-300"
    >
      <UsersIcon class="h-6 w-6" />
      {{ translate('settings.actions.members') }}
    </RouterLink>
    <button
      @click="onClickCode"
      class="flex items-center gap-4 w-full bg-base-200 text-left text-sm px-6 py-4 hover:bg-base-300 active:bg-base-200 transition-colors duration-200 first:rounded-t-3xl last:rounded-b-3xl border border-base-300"
    >
      <ClipboardIcon class="h-6 w-6" />
      {{ translate('settings.generate-code') }}
    </button>
  </div>
</template>

<style scoped></style>
