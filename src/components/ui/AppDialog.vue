<script setup lang="ts">
import type { Component } from 'vue';
import { computed } from 'vue';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui-kit/dialog';
import AppButton from '@/components/ui/AppButton.vue';
import { AlertTriangle } from 'lucide-vue-next';
import { cn } from '@/lib/utils';

type Variant = 'default' | 'destructive';
type Size = 'sm' | 'md' | 'lg' | 'xl';

interface Props {
  open: boolean;
  title?: string;
  description?: string;
  variant?: Variant;
  size?: Size;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  hideFooter?: boolean;
  hideCancel?: boolean;
  closeOnConfirm?: boolean;
  icon?: Component;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'md',
  confirmLabel: 'Confirm',
  cancelLabel: 'Cancel',
  loading: false,
  hideFooter: false,
  hideCancel: false,
  closeOnConfirm: false,
});

const emit = defineEmits<{
  'update:open': [v: boolean];
  confirm: [];
  cancel: [];
}>();

const sizeClass = computed(
  () =>
    ({
      sm: 'sm:max-w-sm',
      md: 'sm:max-w-md',
      lg: 'sm:max-w-lg',
      xl: 'sm:max-w-xl',
    })[props.size],
);

function onConfirm() {
  emit('confirm');
  if (props.closeOnConfirm && !props.loading) emit('update:open', false);
}

function onCancel() {
  emit('cancel');
  emit('update:open', false);
}
</script>

<template>
  <Dialog :open="open" @update:open="(v) => emit('update:open', v)">
    <DialogContent :class="cn(sizeClass)">
      <DialogHeader>
        <div
          v-if="variant === 'destructive' || icon"
          class="flex items-start gap-3"
        >
          <div
            v-if="variant === 'destructive'"
            class="grid size-10 shrink-0 place-items-center rounded-full bg-rose-100"
          >
            <AlertTriangle class="size-5 text-rose-600" />
          </div>
          <div v-else-if="icon" class="grid size-10 shrink-0 place-items-center rounded-full bg-primary-100">
            <component :is="icon" class="size-5 text-primary-700" />
          </div>
          <div class="space-y-1">
            <DialogTitle v-if="title">{{ title }}</DialogTitle>
            <DialogDescription v-if="description">{{ description }}</DialogDescription>
          </div>
        </div>
        <template v-else>
          <DialogTitle v-if="title">{{ title }}</DialogTitle>
          <DialogDescription v-if="description">{{ description }}</DialogDescription>
        </template>
      </DialogHeader>

      <div class="py-1">
        <slot />
      </div>

      <DialogFooter v-if="!hideFooter">
        <slot name="footer">
          <DialogClose v-if="!hideCancel" as-child>
            <AppButton variant="outline" :disabled="loading" @click="onCancel">
              {{ cancelLabel }}
            </AppButton>
          </DialogClose>
          <AppButton
            :variant="variant === 'destructive' ? 'destructive' : 'default'"
            :loading="loading"
            @click="onConfirm"
          >
            {{ confirmLabel }}
          </AppButton>
        </slot>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
