<script lang="ts" setup>
  import { useAuthStore } from '../../core/stores/auth.store.ts';
  import { router } from '../../../config/router.config.ts';
  import { onMounted, ref } from 'vue';
  import { authGateway } from '../../../config/gateways.config.ts';
  import { useTranslate } from '../../shared/composables/use-translate.composable.ts';
  import { EnvelopeIcon, LockClosedIcon } from '@heroicons/vue/24/outline';
  import axios from 'axios';
  import { marked } from 'marked';

  const authStore = useAuthStore();
  const { translate } = useTranslate();

  const login = ref<string>('');
  const password = ref<string>('');
  const show = ref<boolean>(false);
  const changelogHtml = ref('');

  onMounted(async () => {
    const res = await axios.get('/changelog.md');
    const markdownText = res.data;
    changelogHtml.value = await marked(markdownText);
    changelogHtml.value = cleanChangelogHtml(changelogHtml.value);
  });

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

  function cleanChangelogHtml(html: string) {
    // 1. Supprimer les liens de commits avec leurs parenthèses (ex : (<a href="...">d8cfc0c</a>))
    html = html.replace(/\s*\(\s*<a [^>]+>[a-f0-9]{7,40}<\/a>\s*\)/gi, '');

    // 2. Transformer les liens de versions (ex : <a href="...">1.0.0</a>) en texte simple
    const versionRegex = /^\d+\.\d+\.\d+$/;
    html = html.replace(/<a [^>]+>([^<]+)<\/a>/gi, (match, text) => {
      if (versionRegex.test(text.trim())) {
        return text;
      }
      return match; // garder autres liens intacts
    });

    return html;
  }
</script>

<template>
  <div
    class="h-screen w-screen flex flex-col bg-base-content lg:bg-base-100 lg:bg-[url('assets/grid-pattern.svg')] bg-cover lg:flex-row"
  >
    <div class="h-full lg:h-auto lg:flex-1 lg:my-auto">
      <div class="h-full lg:max-w-[500px] lg:mx-auto">
        <h1 class="p-6 text-2xl lg:text-3xl font-medium text-accent-content lg:text-accent">
          Marre des quacks en coloc ? <br />
          On a pondu <span class="font-bold text-primary">la solution</span>
        </h1>
        <div
          class="w-full h-full rounded-t-3xl flex flex-col gap-4 lg:rounded-xl bg-base-100 lg:border lg:border-base-200 p-6 lg:h-auto"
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
    <div class="hidden lg:flex lg:flex-1 h-full w-full p-3">
      <div
        class="h-full w-full bg-base-content rounded-2xl flex flex-col justify-center items-center"
      >
        <div class="changelog text-white" v-html="changelogHtml"></div>
      </div>
    </div>
  </div>
</template>

<style>
  .changelog {
    font-family: Arial, sans-serif;
    max-width: 700px;
    margin: 1.5rem auto;
    padding: 1rem;
    color: white;
    line-height: 1.5;
    font-size: 0.875rem;
  }

  .changelog h1 {
    font-size: 1.75rem;
    margin-bottom: 0.5rem;
    border-bottom: 1px solid #ccc;
    padding-bottom: 0.3rem;
    color: #eee;
  }

  .changelog h3 {
    font-size: 1.1rem;
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
    color: #ddd;
  }

  .changelog ul {
    list-style-type: disc;
    padding-left: 1.5rem;
    margin-bottom: 1rem;
  }

  .changelog li {
    margin-bottom: 0.3rem;
  }

  .changelog strong {
    font-weight: 600;
    color: #fff;
  }

  .changelog a {
    color: #60a5fa;
    text-decoration: underline;
  }

  .changelog a:hover {
    color: #93c5fd;
  }
</style>
