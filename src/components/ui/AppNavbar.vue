<script setup lang="ts">
  import PageTitle from './PageTitle.vue';
  import { useRoute } from 'vue-router';
  import { computed } from 'vue';
  import { useTranslate } from '../../composables/use-translate.composable.ts';
  import UserAvatar from './UserAvatar.vue';
  import { useAuthStore } from '../../features/auth/stores/auth.store.ts';
  import { AvatarSizeEnum } from '../../enums/avatar-size.enum.ts';
  import { AppRouteNamesEnum } from '../../enums/app-route-names.enum.ts';

  const { translate } = useTranslate();
  const route = useRoute();

  const authStore = useAuthStore();

  // todo: translate route name
  const routeName = computed(() => {
    return route.name ? 'route.' + route.name.toString() : 'Nope';
  });
</script>

<template>
  <div class="navbar p-3 mb-4 z-50">
    <PageTitle :title="translate(routeName)" />

    <div class="ml-auto">
      <!-- disable eslint rule because this input is use in another component so it's not an error -->
      <!-- eslint-disable-next-line vuejs-accessibility/label-has-for -->
      <RouterLink :to="{ name: AppRouteNamesEnum.USER_SETTINGS }">
        <UserAvatar
          v-if="authStore.connectedUser"
          :user="authStore.connectedUser"
          :size="AvatarSizeEnum.SM"
        />
      </RouterLink>
    </div>
  </div>
</template>

<style scoped></style>
