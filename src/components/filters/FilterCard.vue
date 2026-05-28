<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue';
import { Filter, RotateCcw } from 'lucide-vue-next';

defineProps<{
  title?: string;
}>();

defineEmits<{
  apply: [];
  reset: [];
}>();
</script>

<template>
  <section class="rounded-lg border bg-card p-4 shadow-sm">
    <h3 class="text-sm font-semibold text-foreground">{{ title ?? 'Filter Pencarian' }}</h3>
    <div class="mt-3 grid gap-3 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
      <slot />
      <div class="flex justify-end gap-2">
        <AppButton variant="outline" :icon-left="RotateCcw" @click="$emit('reset')">
          Reset
        </AppButton>
        <AppButton :icon-left="Filter" @click="$emit('apply')">Filter</AppButton>
      </div>
    </div>
  </section>
</template>
