<script lang="ts" setup>
  import { useAuthStore } from '../../core/stores/auth.store.ts';
  import { router } from '../../../config/router.config.ts';
  import { saveAuthTokensInCookies } from '../../core/utils/auth.utils.ts';
  import { ref } from 'vue';
  import { authGateway } from '../../../config/gateways.config.ts';
  import { useTranslate } from '../../shared/composables/use-translate.composable.ts';

  const authStore = useAuthStore();
  const { translate } = useTranslate();

  const login = ref<string>('');
  const password = ref<string>('');
  const show = ref<boolean>(false);

  const onSubmit = () => {
    authGateway
      .login(login.value, password.value)
      .then((tokens) => {
        authStore.setAccessToken(tokens.accessToken);
        authStore.setRefreshToken(tokens.refreshToken);
        saveAuthTokensInCookies(tokens.accessToken, tokens.refreshToken);
        authStore.reloadIdentity().then(() => {
          void router.push('/colocations');
        });
      })
      .catch(() => {
        // Gérer les erreurs ici (ex: notification ou message d'erreur)
      });
  };
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-base-200 px-4">
    <div class="w-full max-w-md shadow-lg bg-base-100 p-8 rounded-box">
      <h2 class="text-2xl font-bold mb-6 text-center">{{ translate('login.title') }}</h2>
      <form @submit.prevent="onSubmit" class="space-y-4">
        <div class="form-control">
          <label class="label" for="login">
            <span class="label-text">{{ translate('login.username') }}</span>
          </label>
          <input
            id="login"
            v-model="login"
            type="text"
            placeholder="johndoe"
            class="input input-bordered w-full"
            required
          />
        </div>

        <div class="form-control">
          <label class="label" for="password">
            <span class="label-text">{{ translate('login.password') }}</span>
          </label>
          <input
            id="password"
            v-model="password"
            :type="show ? 'text' : 'password'"
            placeholder="••••••••"
            class="input input-bordered w-full"
            required
          />
          <label class="label cursor-pointer mt-1">
            <span class="label-text">{{ translate('login.showPassword') }}</span>
            <input type="checkbox" class="toggle" v-model="show" />
          </label>
        </div>

        <div class="form-control mt-6">
          <button class="btn btn-primary w-full" type="submit">
            {{ translate('login.submit') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped></style>
