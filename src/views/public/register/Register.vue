<script lang="ts" setup>
  import { authGateway } from '../../../main.ts';
  import { router } from '../../../config/router.config.ts';

  const onSubmit = async () => {
    const userToCreate = {
      email: 'john.doe@gmail.com',
      password: 'Password123@',
      firstname: 'John',
      lastname: 'Doe',
    };

    authGateway
      .register(userToCreate)
      .then(() => {
        router.push('/login');
      })
      .catch(() => {});
  };
</script>

<template>
  <!--  <app-button @click="onSubmit">Submit</app-button>-->
  Not available for the moment
</template>

<style scoped></style>
