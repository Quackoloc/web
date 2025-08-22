<script lang="ts" setup>
  import AppInput from '../../../components/ui/AppInput.vue';
  import { useTranslate } from '../../../composables/use-translate.composable.ts';
  import { authGateway } from '../../../config/gateways.config.ts';
  import { useRouter } from 'vue-router';
  import { ref } from 'vue';
  import type { CreateUserDto } from '../dtos/create-user.dto.ts';

  const router = useRouter();

  const { translate } = useTranslate();

  const login = ref<string>('');
  const firstname = ref<string>('');
  const lastname = ref<string>('');
  const password = ref<string>('');
  const passwordConfirmation = ref<string>('');

  const onSubmit = async () => {
    const dto: CreateUserDto = {
      email: login.value,
      password: password.value,
      firstname: firstname.value,
      lastname: lastname.value,
    };

    await authGateway.register(dto);
    void router.push('/login');
  };
</script>

<template>
  <form @submit.prevent="onSubmit">
    <AppInput
      :label="translate('register.email.label')"
      type="email"
      v-model="login"
      required
      class="w-full"
    />

    <AppInput
      :label="translate('register.firstname.label')"
      type="text"
      v-model="firstname"
      required
      class="w-full"
    />

    <AppInput
      :label="translate('register.lastname.label')"
      type="text"
      v-model="lastname"
      required
      class="w-full"
    />

    <AppInput
      :label="translate('register.password.placeholder')"
      type="password"
      v-model="password"
      required
      class="w-full"
    />

    <AppInput
      :label="translate('register.password-confirmation.placeholder')"
      type="password"
      v-model="passwordConfirmation"
      required
      class="w-full"
    />

    <div class="form-control mt-6">
      <button class="btn btn-primary" type="submit">
        {{ translate('register.submit') }}
      </button>
    </div>
  </form>
</template>

<style scoped></style>
