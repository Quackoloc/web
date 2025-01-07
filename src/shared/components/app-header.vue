<script lang="ts" setup>
  import { ref } from 'vue'

  const showMenu = ref(false)
</script>

<template>
  <div
    class="fixed p-4 w-full flex justify-between items-center backdrop-blur-2xl z-20"
  >
    <div class="flex gap-2 items-center">
      <img
        alt="logo"
        height="32"
        src="https://i.pinimg.com/originals/11/ad/48/11ad486604ba6802ffe7cda95ce1f528.gif"
        width="32"
      />
      <p class="text-xl font-medium">Quackoloc</p>
    </div>
    <div class="flex gap-2 items-center">
      <button class="bg-neutral-200 p-1 rounded" @click="showMenu = !showMenu">
        <img
          alt="burger"
          height="24"
          src="../../assets/burger.svg"
          width="24"
        />
      </button>
    </div>
  </div>
  <div
    v-if="showMenu"
    class="fixed h-[100vh] w-[100vw] bg-white z-10 pt-16 p-4"
  >
    qsd
  </div>
</template>

<style scoped></style>
