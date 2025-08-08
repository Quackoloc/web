<script setup lang="ts">
  import { ChevronLeftIcon } from '@heroicons/vue/24/outline';
  import { useRouter } from 'vue-router';
  import UserAvatar from '../../components/ui/UserAvatar.vue';
  import { useAuthStore } from '../../features/auth/stores/auth.store.ts';
  import { AvatarSizeEnum } from '../../enums/avatar-size.enum.ts';
  import { useTranslate } from '../../composables/use-translate.composable.ts';
  import { computed, onMounted, ref } from 'vue';
  import AppInput from '../../components/ui/AppInput.vue';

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
    void router.push('/login');
  };
</script>

<template>
  <div class="my-3">
    <div class="flex items-center justify-between mx-3">
      <button class="btn btn-circle" @click="router.back()">
        <ChevronLeftIcon class="h-6 w-6" aria-hidden="true" />
      </button>
    </div>

    <div v-if="authStore.connectedUser" class="flex flex-col gap-5 mx-3">
      <UserAvatar
        class="self-center my-10"
        :user="authStore.connectedUser"
        :size="AvatarSizeEnum.XL"
      />

      <div role="tablist" class="tabs tabs-border mb-6">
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

      <!-- General tab content -->
      <form v-if="activeTab === 'general'" @submit.prevent="onSubmit" class="space-y-4">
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

        <div class="divider"></div>

        <button class="btn btn-primary" @click="logout">Se déconnecter</button>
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
</template>

<style scoped></style>
