<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { Button } from '@/components/ui-kit/button';
</script>

<template>
  <div class="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
    <p class="text-6xl font-bold text-primary-600">404</p>
    <h1 class="text-2xl font-semibold">Page not found</h1>
    <p class="text-muted-foreground">The page you're looking for doesn't exist.</p>
    <RouterLink to="/">
      <Button>Back to dashboard</Button>
    </RouterLink>
  </div>
</template>
