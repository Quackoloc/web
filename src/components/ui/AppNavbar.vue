<script setup lang="ts">
  import PageTitle from './PageTitle.vue';
  import { useRoute } from 'vue-router';
  import { computed } from 'vue';
  import { useTranslate } from '../../composables/use-translate.composable.ts';

  const { translate } = useTranslate();
  const route = useRoute();

  // todo: translate route name
  const routeName = computed(() => {
    return route.name ? 'route.' + route.name.toString() : 'Nope';
  });
</script>

<template>
  <div class="navbar p-3 mb-4">
    <PageTitle :title="translate(routeName)" />

    <div class="ml-auto">
      <!-- disable eslint rule because this input is use in another component so it's not an error -->
      <!-- eslint-disable-next-line vuejs-accessibility/label-has-for -->
      <label class="avatar avatar-placeholder" for="my-drawer">
        <div class="bg-neutral text-neutral-content w-8 rounded-full">
          <span class="text-xs">UI</span>
        </div>
      </label>
    </div>
  </div>
</template>

<style scoped></style>
