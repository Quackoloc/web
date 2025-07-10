<script lang="ts" setup>
  import { useAuthStore } from '../../core/stores/auth.store.ts';
  import { router } from '../../../config/router.config.ts';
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
      .then(() => {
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
  <div class="h-screen w-screen flex flex-col bg-base-content lg:bg-base-100 bg-cover lg:flex-row">
    <div class="h-full lg:h-auto lg:flex-1 lg:my-auto">
      <div class="h-full lg:max-w-[500px] lg:mx-auto">
        <h1 class="p-6 text-2xl lg:text-3xl font-medium text-accent-content lg:text-accent">
          Marre des quacks en coloc ? <br />
          On a pondu <span class="font-bold text-primary">la solution</span>
        </h1>
        <div
          class="w-full h-full rounded-t-3xl flex flex-col gap-4 lg:rounded-xl bg-base-100 p-6 lg:h-auto"
        >
          <h1 class="text-xl font-semibold">Connexion</h1>
          <form @submit.prevent="onSubmit" class="space-y-4">
            <div class="form-control">
              <label class="label">
                <span class="label-text">Adresse email</span>
              </label>
              <div class="input validator w-full">
                <EnvelopeIcon class="h-[1.5em] opacity-50" />
                <input
                  id="login"
                  v-model="login"
                  type="email"
                  placeholder="john@quackoloc.fr"
                  autocomplete="off"
                  required
                />
              </div>
            </div>

            <div class="form-control">
              <label class="label">
                <span class="label-text">Mot de passe</span>
              </label>
              <div class="input validator w-full">
                <LockClosedIcon class="h-[1.5em] opacity-50" />
                <input
                  id="password"
                  v-model="password"
                  :type="show ? 'text' : 'password'"
                  placeholder="Mot de passe"
                  required
                />
              </div>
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

    <!-- Partie droite redesignée avec grillage -->
    <div class="hidden lg:flex lg:flex-1 h-full w-full p-3">
      <div
        class="h-full w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl relative overflow-hidden"
      >
        <!-- Grillage en arrière-plan -->
        <div class="absolute inset-0 opacity-20">
          <div
            class="h-full w-full"
            style="
              background-image:
                repeating-linear-gradient(
                  0deg,
                  transparent,
                  transparent 35px,
                  rgba(255, 255, 255, 0.1) 35px,
                  rgba(255, 255, 255, 0.1) 36px
                ),
                repeating-linear-gradient(
                  90deg,
                  transparent,
                  transparent 35px,
                  rgba(255, 255, 255, 0.1) 35px,
                  rgba(255, 255, 255, 0.1) 36px
                );
            "
          ></div>
        </div>

        <!-- Contenu principal -->
        <div class="relative z-10 h-full flex flex-col justify-center items-center p-8">
          <!-- Icône ou logo central -->
          <div class="mb-8 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <svg class="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
              ></path>
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="m7 7 5 5 5-5"
              ></path>
            </svg>
          </div>

          <!-- Titre principal -->
          <h2 class="text-4xl font-bold text-white mb-4 text-center">
            Bienvenue sur<br />
            <span class="text-primary">Quackoloc</span>
          </h2>

          <!-- Sous-titre -->
          <p class="text-xl text-slate-300 mb-8 text-center max-w-md">
            La plateforme qui révolutionne la gestion de colocation
          </p>

          <!-- Points forts -->
          <div class="grid gap-4 w-full max-w-md">
            <div
              class="flex items-center gap-3 p-3 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10"
            >
              <div class="w-2 h-2 bg-primary rounded-full"></div>
              <span class="text-white text-sm">Gestion simplifiée des dépenses</span>
            </div>
            <div
              class="flex items-center gap-3 p-3 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10"
            >
              <div class="w-2 h-2 bg-primary rounded-full"></div>
              <span class="text-white text-sm">Planning des tâches ménagères</span>
            </div>
            <div
              class="flex items-center gap-3 p-3 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10"
            >
              <div class="w-2 h-2 bg-primary rounded-full"></div>
              <span class="text-white text-sm">Communication facilitée</span>
            </div>
          </div>
        </div>

        <!-- Effet de brillance en bas -->
        <div
          class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        ></div>
      </div>
    </div>
  </div>
</template>
