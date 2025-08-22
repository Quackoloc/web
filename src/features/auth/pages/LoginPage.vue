<script lang="ts" setup>
  import { ref } from 'vue';
  import { authGateway } from '../../../config/gateways.config.ts';
  import { useAuthStore } from '../stores/auth.store.ts';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';
  import { useRouter } from 'vue-router';
  import AppInput from '../../../components/ui/AppInput.vue';
  import { AppRouteNamesEnum } from '../../../enums/app-route-names.enum.ts';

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
      <form class="lg:max-w-96 lg:mx-auto" @submit.prevent="onSubmit">
        <AppInput
          :label="translate('login.email.label')"
          type="email"
          v-model="login"
          required
          class="w-full"
        />

        <AppInput
          :label="translate('login.password.placeholder')"
          type="password"
          v-model="password"
          required
          class="w-full"
        />

        <div class="form-control mt-6">
          <button class="btn btn-primary w-full" type="submit">
            {{ translate('login.submit') }}
          </button>
        </div>
      </form>

      <div class="divider lg:max-w-96 lg:mx-auto"></div>

      <div class="mx-auto text-center lg:max-w-96">
        <RouterLink :to="{ name: AppRouteNamesEnum.REGISTER }" class="btn btn-primary btn-link">
          {{ translate('login.register') }}
        </RouterLink>
      </div>
    </div>
  </div>
</template>
