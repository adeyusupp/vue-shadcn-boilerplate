<script setup lang="ts">
import type { Component } from 'vue';
import { Card } from '@/components/ui-kit/card';

defineProps<{
  label: string;
  value: string | number;
  delta?: string;
  icon?: Component;
  tone?: 'primary' | 'neutral';
}>();
</script>

<template>
  <Card class="p-5">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-sm font-medium text-muted-foreground">{{ label }}</p>
        <p class="mt-2 text-3xl font-semibold tracking-tight">{{ value }}</p>
        <p v-if="delta" class="mt-1 text-xs text-emerald-600">{{ delta }}</p>
      </div>
      <div
        :class="[
          'grid size-10 place-items-center rounded-md',
          tone === 'primary' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground',
        ]"
      >
        <component :is="icon" v-if="icon" class="size-5" />
      </div>
    </div>
  </Card>
</template>
