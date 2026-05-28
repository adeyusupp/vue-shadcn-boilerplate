<script setup lang="ts">
</script>

<template>
  <div
    class="grid min-h-screen lg:grid-cols-2 bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800"
  >
    <div class="hidden flex-col justify-between p-12 text-white lg:flex">
      <div class="flex items-center gap-2 text-lg font-semibold">
        <span
          class="grid size-9 place-items-center rounded-md bg-white text-primary-700"
        >V</span>
        Vue Shadcn
      </div>
      <div class="space-y-2">
        <h2 class="text-3xl font-semibold leading-tight">Build faster with shadcn-vue.</h2>
        <p class="text-primary-100">
          A starter template wired with Vue 3, Vite, Tailwind v4, and Pinia.
        </p>
      </div>
      <p class="text-sm text-primary-200">© {{ new Date().getFullYear() }} Vue Shadcn Boilerplate</p>
    </div>
    <div class="flex items-center justify-center bg-background p-6 sm:p-12">
      <div class="w-full max-w-md">
        <slot />
      </div>
    </div>
  </div>
</template>
