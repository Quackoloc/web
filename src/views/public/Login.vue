<script lang="ts" setup>
  import { authGateway } from '../../main.ts';
  import AppButton from '../../shared/components/AppButton.vue';
  import { useAuthStore } from '../../core/store/auth.store.ts';
  import { router } from '../../config/router.config.ts';
  import { saveAuthTokensInCookies } from '../../core/utils/auth.utils.ts';

  const authStore = useAuthStore();

  const onSubmit = () => {
    const email = 'john.doe@gmail.com';
    const password = 'Password123@';
    authGateway
      .login(email, password)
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
  <app-button @click="onSubmit">Submit</app-button>
</template>

<style scoped></style>
