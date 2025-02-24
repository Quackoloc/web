<script lang="ts" setup>
  import AppButton from '../../../shared/components/AppButton.vue';
  import { useAuthStore } from '../../../core/store/auth.store.ts';
  import { router } from '../../../config/router.config.ts';
  import { saveAuthTokensInCookies } from '../../../core/utils/auth.utils.ts';
  import AppTextInput from '../../../shared/components/AppTextInput.vue';
  import { ref } from 'vue';
  import { authGateway } from '../../../config/gateways.config.ts';
  import { useTranslate } from '../../../shared/composables/use-translate.composable.ts';

  const authStore = useAuthStore();
  const { translate } = useTranslate();

  const login = ref<string>('');
  const password = ref<string>('');

  const onSubmit = () => {
    authGateway
      .login(login.value, password.value)
      .then((tokens) => {
        authStore.setAccessToken(tokens.accessToken);
        authStore.setRefreshToken(tokens.refreshToken);
        saveAuthTokensInCookies(tokens.accessToken, tokens.refreshToken);
        authStore.reloadIdentity().then(() => {
          router.push('/app');
        });
      })
      .catch(() => {});
  };
</script>

<template>
  <div class="p-3">
    <form class="flex flex-col gap-3 max-w-sm mx-auto">
      <h1 class="text-xl font-bold">{{ translate('login.title') }}</h1>
      <app-text-input v-model="login" placeholder="Ex: john@doe.fr"></app-text-input>
      <app-text-input
        v-model="password"
        type="password"
        placeholder="••••••••••••••"
      ></app-text-input>
      <app-button @click.prevent="onSubmit" block>Submit</app-button>
    </form>
  </div>
</template>

<style scoped></style>
