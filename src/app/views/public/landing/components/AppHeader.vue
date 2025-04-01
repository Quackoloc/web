<script lang="ts" setup>
  import { ref } from 'vue';
  import { Bars3Icon } from '@heroicons/vue/24/solid';
  import AppButton from '../../../../shared/components/AppButton.vue';

  const showMenu = ref(false);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };
</script>

<template>
  <div class="fixed w-full backdrop-blur-2xl z-20">
    <div class="mx-auto max-w-7xl p-4 flex justify-between items-center">
      <div class="flex gap-2 items-start">
        <img
          alt="logo"
          height="32"
          src="https://i.pinimg.com/originals/11/ad/48/11ad486604ba6802ffe7cda95ce1f528.gif"
          width="32"
        />
        <p class="text-xl font-medium">Quackoloc</p>
        <div class="gap-1 hidden md:flex">
          <app-button color="neutral" rounded variant="ghost" @click="scrollToSection('features')">
            Fonctionnalités
          </app-button>
          <app-button color="neutral" rounded variant="ghost" @click="scrollToSection('faq')"
            >FAQ
          </app-button>
        </div>
      </div>
      <div class="hidden md:flex gap-2">
        <router-link to="/register">
          <app-button rounded>S'inscrire</app-button>
        </router-link>
        <router-link to="/login">
          <app-button color="neutral" rounded variant="outline">Se connecter</app-button>
        </router-link>
      </div>
      <button class="bg-neutral-200 p-1 rounded md:hidden" @click="showMenu = !showMenu">
        <Bars3Icon class="h-6 w-6" />
      </button>
    </div>
  </div>
  <div v-if="showMenu" class="fixed h-[100vh] w-[100vw] bg-white z-10 pt-16 p-4">
    <div class="mx-auto max-w-7xl flex flex-col gap-2">
      <app-button color="neutral" rounded variant="ghost">Fonctionnalités</app-button>
      <!--      <app-button color="neutral" rounded variant="ghost">Tarifs</app-button>-->
      <app-button color="neutral" rounded variant="ghost">À propos</app-button>
      <router-link to="/register">
        <app-button rounded>S'inscrire</app-button>
      </router-link>
      <router-link to="/login">
        <app-button color="neutral" variant="outline">Se connecter</app-button>
      </router-link>
    </div>
  </div>
</template>

<style scoped></style>
