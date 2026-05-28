<script setup lang="ts">
import { Toaster } from '@/components/ui-kit/sonner';
import { useTheme } from '@/hooks/useTheme';
import { computed } from 'vue';

const { isDark } = useTheme();
const theme = computed<'light' | 'dark'>(() => (isDark.value ? 'dark' : 'light'));
</script>

<template>
  <Toaster
    :theme="theme"
    rich-colors
    position="top-right"
    :toast-options="{
      classes: {
        toast: 'rounded-lg border shadow-lg',
        title: 'font-semibold',
        description: 'text-muted-foreground',
      },
    }"
  />
</template>
