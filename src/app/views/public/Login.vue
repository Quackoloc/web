<script lang="ts" setup>
  import { useAuthStore } from '../../core/stores/auth.store.ts';
  import { router } from '../../../config/router.config.ts';
  import { saveAuthTokensInCookies } from '../../core/utils/auth.utils.ts';
  import { ref } from 'vue';
  import { authGateway } from '../../../config/gateways.config.ts';
  import { useTranslate } from '../../shared/composables/use-translate.composable.ts';
  import { EnvelopeIcon, LockClosedIcon } from '@heroicons/vue/24/outline';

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
  <div class="h-screen w-screen flex flex-col bg-base-content lg:bg-base-100 lg:flex-row">
    <div class="h-full lg:h-auto lg:flex-1 lg:my-auto">
      <div class="h-full lg:max-w-[500px] lg:mx-auto">
        <h1 class="p-6 text-2xl font-medium text-accent-content lg:text-accent">
          Marre des quacks en coloc ? <br />
          On a pondu <span class="font-bold text-primary">la solution.</span>
        </h1>
        <div class="w-full h-full rounded-t-3xl flex flex-col gap-4 bg-base-100 p-6 lg:h-auto">
          <h1 class="text-xl font-semibold">Connexion</h1>
          <form @submit.prevent="onSubmit" class="space-y-4">
            <div class="form-control">
              <label class="input validator w-full">
                <EnvelopeIcon class="h-[1.5em] opacity-50" />
                <input
                  id="login"
                  v-model="login"
                  type="text"
                  placeholder="Adresse email"
                  autocomplete="off"
                  required
                />
              </label>
            </div>

            <div class="form-control">
              <label class="input validator w-full">
                <LockClosedIcon class="h-[1.5em] opacity-50" />
                <input
                  id="password"
                  v-model="password"
                  :type="show ? 'text' : 'password'"
                  placeholder="Mot de passe"
                  required
                />
              </label>
              <a></a>
              <a class="text-primary underline text-xs">Mot de passe oublié</a>
            </div>

            <div class="form-control mt-6">
              <button class="btn btn-primary w-full" type="submit">
                {{ translate('login.submit') }}
              </button>
            </div>
          </form>
          <div class="divider">Ou se connecter avec</div>
          <div class="flex gap-2">
            <button class="btn btn-xl flex-1">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png"
                class="h-8 w-8"
                alt="Google"
              />
            </button>
            <button class="btn btn-xl flex-1">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFVPcHGroySXhQpz_2eB-C9pmYwLtDQ4e6lQ&s"
                class="h-8 w-8"
                alt="Lego"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="hidden lg:flex lg:flex-1 h-full w-full p-3">
      <div
        class="h-full w-full bg-base-content rounded-2xl flex flex-col justify-center items-center"
      >
        <p class="text-accent-content">Je sais pas mais y aura des trucs cool ici</p>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
