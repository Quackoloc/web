<script lang="ts" setup>
  import { ref } from 'vue';
  import { authGateway } from '../../config/gateways.config.ts';
  import { useAuthStore } from '../../features/auth/stores/auth.store.ts';
  import { useTranslate } from '../../composables/use-translate.composable.ts';
  import { useRouter } from 'vue-router';

  const router = useRouter();

  const authStore = useAuthStore();
  const { translate } = useTranslate();

  const login = ref<string>('');
  const password = ref<string>('');

  const onSubmit = async () => {
    await authGateway.login(login.value, password.value);
    await authStore.reloadIdentity();
    void router.push('/colocations');
  };
</script>

<template>
  <div class="flex flex-col bg-cover">
    <div class="p-6">
      <form @submit.prevent="onSubmit">
        <fieldset class="fieldset">
          <legend id="email" class="fieldset-legend">{{ translate('login.email.label') }}</legend>
          <input
            type="email"
            class="input validator w-full"
            placeholder="ex: john@gmail.com"
            autocomplete="off"
            aria-labelledby="email"
            required
            v-model="login"
          />
        </fieldset>

        <fieldset class="fieldset">
          <legend id="password" class="fieldset-legend">
            {{ translate('login.password.label') }}
          </legend>
          <input
            type="password"
            class="input validator w-full"
            :placeholder="translate('login.password.placeholder')"
            autocomplete="off"
            aria-labelledby="password"
            required
            v-model="password"
          />
        </fieldset>

        <div class="form-control mt-6">
          <button class="btn btn-primary w-full" type="submit">
            {{ translate('login.submit') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
