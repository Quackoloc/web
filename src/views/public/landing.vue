<script lang="ts" setup>
  import AppButton from '../../shared/components/app-button.vue'
  import AppHeader from '../../shared/components/app-header.vue'
  import { ArrowRightIcon } from '@heroicons/vue/24/solid'
</script>

<template>
  <app-header />
  <div class="bg-pattern">
    <div class="pt-20 md:pt-36 bg-gradient-to-t from-[#f6f6f6] via-transparent to-[#f6f6f6]/70">
      <div class="mx-auto max-w-7xl p-4 flex flex-col gap-10 lg:gap-24">
        <div class="text-center flex flex-col gap-4">
          <h1 class="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold">
            Fini les couacs<br />
            en colocation
          </h1>
          <p>Partagez les tâches, gérez les dépenses et organisez la vie à plusieurs.</p>
          <div>
            <app-button rounded size="large">
              Découvrir
              <ArrowRightIcon class="h-4 w-4" />
            </app-button>
          </div>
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
  <!--  <div class="p-4">-->
  <!--    <div>-->
  <!--      <h1 class="font-bold text-lg">Gestion des tâches ménagères</h1>-->
  <!--      <p>-->
  <!--        Fini les débats sans fin pour savoir qui sort les poubelles ! Grâce à-->
  <!--        notre calendrier interactif et ses rappels malins, les tâches se-->
  <!--        répartissent (presque) toutes seules. Plus d’excuses, chacun sait quand-->
  <!--        c’est son tour !-->
  <!--      </p>-->
  <!--    </div>-->
  <!--    <div>-->
  <!--      <h1 class="font-bold text-lg">-->
  <!--        Gestion intelligente des tâches ménagères-->
  <!--      </h1>-->
  <!--      <p>-->
  <!--        Facilite la gestion des finances en colocation avec un outil intégré-->
  <!--        pour suivre les dépenses communes et répartir les coûts automatiquement.-->
  <!--      </p>-->
  <!--    </div>-->
  <!--  </div>-->
</template>

<style scoped>
  .bg-pattern {
    background: url('../../assets/grid-pattern.svg') no-repeat center center;
  }
</style>
