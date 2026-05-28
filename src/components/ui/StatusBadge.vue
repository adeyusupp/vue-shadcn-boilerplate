<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@/lib/utils';

type Variant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

const props = defineProps<{
  variant?: Variant;
  label: string;
}>();

const styles: Record<Variant, string> = {
  success: 'bg-emerald-100 text-emerald-700 ring-emerald-200',
  warning: 'bg-amber-100 text-amber-700 ring-amber-200',
  danger: 'bg-rose-100 text-rose-700 ring-rose-200',
  info: 'bg-sky-100 text-sky-700 ring-sky-200',
  neutral: 'bg-muted text-muted-foreground ring-border',
};

const cls = computed(() =>
  cn(
    'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
    styles[props.variant ?? 'neutral'],
  ),
);
</script>

<template>
  <span :class="cls">{{ label }}</span>
</template>
