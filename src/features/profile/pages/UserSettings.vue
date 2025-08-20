<script setup lang="ts">
  import { useRouter } from 'vue-router';
  import { useAuthStore } from '../../auth/stores/auth.store.ts';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';
  import { computed, onMounted, ref } from 'vue';
  import { AvatarSizeEnum } from '../../../enums/avatar-size.enum.ts';
  import UserAvatar from '../../../components/ui/UserAvatar.vue';
  import AppInput from '../../../components/ui/AppInput.vue';
  import { ChevronLeftIcon } from '@heroicons/vue/24/outline';

  const { translate } = useTranslate();
  const router = useRouter();
  const authStore = useAuthStore();

  const activeTab = ref<'general' | 'security'>('general');
  const firstname = ref<string>('');
  const lastname = ref<string>('');
  const email = ref<string>('');

  const currentPassword = ref<string>('');
  const newPassword = ref<string>('');
  const confirmPassword = ref<string>('');

  const initialValues = ref({
    firstname: '',
    lastname: '',
    email: '',
  });

  onMounted(() => {
    if (authStore.connectedUser) {
      initialValues.value = {
        firstname: authStore.connectedUser.firstname,
        lastname: authStore.connectedUser.lastname,
        email: authStore.connectedUser.email,
      };
      firstname.value = initialValues.value.firstname;
      lastname.value = initialValues.value.lastname;
      email.value = initialValues.value.email;
    }
  });

  const hasChanges = computed(() => {
    return (
      firstname.value !== initialValues.value.firstname ||
      lastname.value !== initialValues.value.lastname ||
      email.value !== initialValues.value.email
    );
  });

  const setActiveTab = (tab: 'general' | 'security') => {
    activeTab.value = tab;
  };

  const onSubmit = async () => {
    if (!authStore.connectedUser) return;

    await authStore.updateProfile({
      firstname: firstname.value,
      lastname: lastname.value,
      email: email.value,
    });
  };

  // todo: better validation + toaster
  const onSubmitPassword = async () => {
    if (!authStore.connectedUser) return;

    if (!currentPassword.value) {
      console.error('Le mot de passe actuel est requis');
      return;
    }

    if (!newPassword.value) {
      console.error('Le nouveau mot de passe est requis');
      return;
    }

    if (newPassword.value.length < 8) {
      console.error('Le nouveau mot de passe doit contenir au moins 8 caractères');
      return;
    }

    if (!/(?=.*[A-Z])/.test(newPassword.value)) {
      console.error('Le mot de passe doit contenir au moins une lettre majuscule');
      return;
    }

    if (!/(?=.*[a-z])/.test(newPassword.value)) {
      console.error('Le mot de passe doit contenir au moins une lettre minuscule');
      return;
    }

    if (!/(?=.*\d)/.test(newPassword.value)) {
      console.error('Le mot de passe doit contenir au moins un chiffre');
      return;
    }

    if (!/(?=.*[@$!%*?&])/.test(newPassword.value)) {
      console.error(
        'Le mot de passe doit contenir au moins un caractère spécial (@, $, !, %, *, ?, &)'
      );
      return;
    }

    if (newPassword.value !== confirmPassword.value) {
      console.error('Les mots de passe ne correspondent pas');
      return;
    }

    console.log('Tentative de changement de mot de passe...');
    await authStore.resetPassword(newPassword.value);
  };

  const logout = async () => {
    await authStore.logout();
    await router.push({ path: '/login' });
  };
</script>

<template>
  <div v-if="authStore.connectedUser" class="flex flex-col lg:flex-row gap-5 mx-3">
    <div role="tablist" class="lg:hidden tabs tabs-border mb-6">
      <button
        role="tab"
        class="tab"
        :class="{ 'tab-active': activeTab === 'general' }"
        @click="setActiveTab('general')"
      >
        {{ translate('profile.general') }}
      </button>
      <button
        role="tab"
        class="tab"
        :class="{ 'tab-active': activeTab === 'security' }"
        @click="setActiveTab('security')"
      >
        {{ translate('profile.security') }}
      </button>
    </div>
  </div>
  <div class="w-screen h-screen flex">
    <div class="bg-base-200 flex-1"></div>
    <div class="flex w-[1100px]">
      <div class="hidden lg:flex bg-base-200 h-full overflow-y-auto pt-10 flex-col gap-2 pr-4">
        <button class="btn btn-circle" @click="router.back()">
          <ChevronLeftIcon class="h-6 w-6" aria-hidden="true" />
        </button>
        <p class="mt-3 text-description pl-1">Paramètres</p>
        <ul class="menu rounded-box ml-auto p-0 gap-1 w-[240px]">
          <li>
            <button
              @click="setActiveTab('general')"
              class="font-semibold"
              :class="{ 'menu-active': activeTab === 'general' }"
            >
              {{ translate('profile.general') }}
            </button>
          </li>
          <li>
            <button
              @click="setActiveTab('security')"
              class="font-semibold"
              :class="{ 'menu-active': activeTab === 'security' }"
            >
              {{ translate('profile.security') }}
            </button>
          </li>
          <li class="border-t border-base-300 mt-1 pt-2">
            <button class="font-semibold text-red-900" @click="logout">
              {{ translate('profile.logout') }}
            </button>
          </li>
        </ul>
      </div>

      <div class="flex flex-col w-full px-3 lg:w-[860px] lg:pt-10 lg:px-[52px]">
        <!-- General tab content -->
        <form v-if="activeTab === 'general'" @submit.prevent="onSubmit" class="space-y-4">
          <UserAvatar
            v-if="authStore.connectedUser"
            class="self-center"
            :user="authStore.connectedUser"
            :size="AvatarSizeEnum.XL"
          />

          <AppInput
            class="w-full"
            :label="translate('profile.email.label')"
            v-model="email"
            type="email"
            required
          />

          <div class="flex gap-2">
            <AppInput
              class="flex-1"
              :label="translate('profile.firstname.label')"
              v-model="firstname"
              required
            />
            <AppInput
              class="flex-1"
              :label="translate('profile.lastname.label')"
              v-model="lastname"
              required
            />
          </div>

          <button
            type="submit"
            class="btn btn-primary w-full mt-4"
            :disabled="!hasChanges"
            :class="{ 'opacity-50 cursor-not-allowed': !hasChanges }"
          >
            {{ translate('profile.action') }}
          </button>
        </form>

        <!-- Security tab content -->
        <form v-if="activeTab === 'security'" @submit.prevent="onSubmitPassword" class="space-y-4">
          <AppInput
            type="password"
            class="w-full"
            label="Mot de passe actuel"
            v-model="currentPassword"
          />
          <AppInput
            type="password"
            class="w-full"
            label="Nouveau mot de passe"
            v-model="newPassword"
          />
          <AppInput
            type="password"
            class="w-full"
            label="Confirmer le nouveau mot de passe"
            v-model="confirmPassword"
          />

          <button
            type="submit"
            class="btn btn-primary w-full mt-4"
            :disabled="!currentPassword || !newPassword || !confirmPassword"
            :class="{
              'opacity-50 cursor-not-allowed': !currentPassword || !newPassword || !confirmPassword,
            }"
          >
            Changer le mot de passe
          </button>
        </form>
      </div>
    </div>
    <div class="bg-base-100 flex-1"></div>
  </div>
</template>

<style scoped></style>
