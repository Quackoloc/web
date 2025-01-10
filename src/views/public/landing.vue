<script lang="ts" setup>
  import AppButton from '../../shared/components/app-button.vue';
  import AppHeader from '../../shared/components/landing/app-header.vue';
  import {
    ArrowRightIcon,
    BanknotesIcon,
    CalendarDaysIcon,
    WrenchIcon,
  } from '@heroicons/vue/24/outline';
  import FeatureCard from '../../shared/components/landing/feature-card.vue';
  import Faq from '../../shared/components/landing/faq.vue';
  import AppFooter from '../../shared/components/landing/app-footer.vue';
</script>

<template>
  <app-header />
  <div class="bg-pattern">
    <div class="pt-20 md:pt-36 bg-gradient-to-t from-base-100 via-transparent to-base-100/70">
      <div class="mx-auto max-w-7xl p-4 flex flex-col gap-10 lg:gap-24">
        <div class="text-center flex flex-col gap-4">
          <h1 class="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold">
            Fini les couacs<br />en colocation
          </h1>
          <p>Partagez les tâches, gérez les dépenses et organisez la vie à plusieurs.</p>
          <app-button class="self-center" rounded size="large">
            Découvrir
            <ArrowRightIcon class="h-4 w-4" />
          </app-button>
        </div>
        <div class="rounded-2xl backdrop-blur-2xl border border-neutral-300 p-2">
          <img
            alt="placeholder"
            class="w-full rounded-lg border-8"
            src="https://placehold.co/600x400"
          />
        </div>
      </div>
    </div>
  </div>
  <div class="p-4 flex flex-col gap-10 mx-auto max-w-7xl md:my-32">
    <div class="flex flex-col items-center gap-1 text-center">
      <div id="features" class="text-primary font-medium">Fonctionnalités</div>
      <h2 class="font-bold text-2xl md:text-4xl">Tout ce dont votre colocation a besoin</h2>
      <p class="mt-4 text-neutral-500">
        Simplifiez la vie en colocation grâce à Quackoloc pour organiser les tâches, suivre les
        dépenses et partager les informations essentielles.
      </p>
    </div>
    <div class="flex flex-col md:flex-row gap-6">
      <feature-card class="flex-1">
        <template #icon>
          <CalendarDaysIcon class="h-8 w-8 m-2" />
        </template>
        <template #title>
          <p class="font-semibold">Gestion des tâches ménagères</p>
        </template>
        <template #description>
          <p class="text-sm text-neutral-500">
            Fini les débats sans fin pour savoir qui sort les poubelles ! Grâce à notre calendrier
            interactif et ses rappels, les tâches se répartissent toutes seules.
          </p>
        </template>
      </feature-card>
      <feature-card class="flex-1">
        <template #icon>
          <BanknotesIcon class="h-8 w-8 m-2" />
        </template>
        <template #title>
          <p class="font-semibold">Suivi des Dépenses Partagées</p>
        </template>
        <template #description>
          <p class="text-sm text-neutral-500">
            Simplifiez la gestion des achats communs : enregistrez, répartissez, et suivez les
            remboursements en un clin d’œil.
          </p>
        </template>
      </feature-card>
      <feature-card class="flex-1">
        <template #icon>
          <WrenchIcon class="h-8 w-8 m-2" />
        </template>
        <template #title>
          <p class="font-semibold">Gestion de l’entretien et historique</p>
        </template>
        <template #description>
          <p class="text-sm text-neutral-500">
            Un espace dédié pour centraliser l’état des lieux, suivre les réparations effectuées et
            conserver un historique clair des interventions.
          </p>
        </template>
      </feature-card>
    </div>
  </div>
  <div class="p-4 flex flex-col items-center gap-10">
    <div class="text-center">
      <div id="faq" class="text-primary font-medium">FAQ</div>
      <h2 class="font-bold text-2xl md:text-4x">Questions fréquentes</h2>
      <p class="mt-4 text-neutral-500">
        En vrai personne ne pose de questions mais c'est marrant de mettre ça et ça fait joli
      </p>
    </div>
    <faq />
  </div>
  <app-footer />
</template>

<style scoped>
  .bg-pattern {
    background: url('../../assets/grid-pattern.svg') no-repeat center center;
  }
</style>
