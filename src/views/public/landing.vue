<script lang="ts" setup>
  import AppButton from '../../shared/components/app-button.vue'
  import AppHeader from '../../shared/components/app-header.vue'
</script>

<template>
  <app-header />
  <div class="bg-pattern">
    <div
      class="pt-20 bg-gradient-to-t from-[#f6f6f6]/50 via-transparent to-[#f6f6f6]/50"
    >
      <div class="p-4 flex flex-col gap-10">
        <div class="text-center flex flex-col gap-4">
          <h1 class="text-4xl font-bold">Fini les couacs en colocation</h1>
          <p>
            Partagez les tâches, gérez les dépenses et organisez la vie à
            plusieurs.
          </p>
          <div>
            <app-button>
              Découvrir
              <svg
                class="size-6"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </app-button>
          </div>
        </div>
        <div
          class="rounded-2xl backdrop-blur-2xl border border-neutral-300 p-2"
        >
          <img
            alt="placeholder"
            class="w-full rounded-lg border-8"
            src="https://placehold.co/600x400"
          />
        </div>
      </div>
    </div>
  </div>
  <div class="p-4">
    <div>
      <h1 class="font-bold text-lg">Gestion des tâches ménagères</h1>
      <p>
        Fini les débats sans fin pour savoir qui sort les poubelles ! Grâce à
        notre calendrier interactif et ses rappels malins, les tâches se
        répartissent (presque) toutes seules. Plus d’excuses, chacun sait quand
        c’est son tour !
      </p>
    </div>
    <div>
      <h1 class="font-bold text-lg">
        Gestion intelligente des tâches ménagères
      </h1>
      <p>
        Facilite la gestion des finances en colocation avec un outil intégré
        pour suivre les dépenses communes et répartir les coûts automatiquement.
      </p>
    </div>
  </div>
</template>

<style scoped>
  .bg-pattern {
    background: url('../../assets/grid-pattern.svg') no-repeat center center;
  }
</style>
