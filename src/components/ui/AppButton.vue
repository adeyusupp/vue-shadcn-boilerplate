<script setup lang="ts">
import type { Component, HTMLAttributes } from 'vue';
import type { ButtonVariants } from '@/components/ui-kit/button';
import { Button } from '@/components/ui-kit/button';
import { Loader2 } from 'lucide-vue-next';
import { cn } from '@/lib/utils';

interface Props {
  variant?: ButtonVariants['variant'];
  size?: ButtonVariants['size'];
  loading?: boolean;
  loadingText?: string;
  disabled?: boolean;
  iconLeft?: Component;
  iconRight?: Component;
  iconOnly?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'default',
  loading: false,
  disabled: false,
  type: 'button',
  fullWidth: false,
  iconOnly: false,
});

defineEmits<{ click: [event: MouseEvent] }>();
</script>

<template>
  <Button
    :type="type"
    :variant="variant"
    :size="iconOnly ? 'icon' : size"
    :disabled="disabled || loading"
    :aria-busy="loading"
    :class="cn(fullWidth && 'w-full', props.class)"
    @click="(e: MouseEvent) => $emit('click', e)"
  >
    <Loader2 v-if="loading" class="size-4 shrink-0 animate-spin" />
    <component :is="iconLeft" v-else-if="iconLeft" class="size-4 shrink-0" />

    <template v-if="!iconOnly">
      <span v-if="loading && loadingText">{{ loadingText }}</span>
      <slot v-else />
    </template>

    <component :is="iconRight" v-if="iconRight && !loading && !iconOnly" class="size-4 shrink-0" />
  </Button>
</template>
