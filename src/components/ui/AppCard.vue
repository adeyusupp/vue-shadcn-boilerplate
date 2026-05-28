<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui-kit/card';
import { cn } from '@/lib/utils';

interface Props {
  title?: string;
  description?: string;
  padded?: boolean;
  class?: HTMLAttributes['class'];
  contentClass?: HTMLAttributes['class'];
  headerClass?: HTMLAttributes['class'];
  footerClass?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<Props>(), {
  padded: true,
});

defineSlots<{
  default?: () => unknown;
  header?: () => unknown;
  action?: () => unknown;
  footer?: () => unknown;
}>();
</script>

<template>
  <Card :class="props.class">
    <CardHeader
      v-if="title || description || $slots.action || $slots.header"
      :class="cn('flex flex-row items-start justify-between gap-3', headerClass)"
    >
      <div class="space-y-1.5">
        <slot name="header">
          <CardTitle v-if="title">{{ title }}</CardTitle>
          <CardDescription v-if="description">{{ description }}</CardDescription>
        </slot>
      </div>
      <div v-if="$slots.action" class="flex shrink-0 items-center gap-2">
        <slot name="action" />
      </div>
    </CardHeader>

    <CardContent :class="cn(!padded && 'p-0', contentClass)">
      <slot />
    </CardContent>

    <CardFooter v-if="$slots.footer" :class="cn('justify-end gap-2', footerClass)">
      <slot name="footer" />
    </CardFooter>
  </Card>
</template>
