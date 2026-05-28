<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import DefaultLayout from '@/layouts/DefaultLayout.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';
import Toast from '@/components/ui/Toast.vue';
import { VueQueryDevtools } from '@tanstack/vue-query-devtools';

const route = useRoute();
const layout = computed(() => route.meta.layout ?? 'default');
const isDev = import.meta.env.DEV;
</script>

<template>
  <component :is="layout === 'auth' ? AuthLayout : DefaultLayout">
    <RouterView />
  </component>
  <Toast />
  <VueQueryDevtools v-if="isDev" />
</template>
