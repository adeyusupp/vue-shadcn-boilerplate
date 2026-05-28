<script setup lang="ts">
import AuthShell from '@/components/auth/AuthShell.vue';
import { useBodyClass } from '@/hooks/useBodyClass';

useBodyClass('layout-auth');
</script>

<template>
  <AuthShell>
    <slot />
  </AuthShell>
</template>
