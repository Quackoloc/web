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
      .catch(() => {});
  };
</script>

<template>
  <div class="p-3">
    <form class="flex flex-col gap-3 max-w-sm mx-auto">
      <h1 class="text-xl font-bold">{{ translate('login.title') }}</h1>
      <UInput v-model="login" placeholder="Ex: john@doe.fr" />
      <UInput
        v-model="password"
        placeholder="Password"
        :type="show ? 'text' : 'password'"
        :ui="{ trailing: 'pe-1' }"
      >
        <template #trailing>
          <UButton
            color="neutral"
            variant="link"
            size="sm"
            :icon="show ? 'i-lucide-eye-off' : 'i-lucide-eye'"
            :aria-label="show ? 'Hide password' : 'Show password'"
            :aria-pressed="show"
            aria-controls="password"
            @click="show = !show"
          />
        </template>
      </UInput>
      <UButton @click.prevent="onSubmit" block>Submit</UButton>
    </form>
  </div>
</template>

<style scoped></style>
