<script setup lang="ts">
import AppDialog from '@/components/ui/AppDialog.vue';

interface Props {
  open: boolean;
  title?: string;
  message?: string;
  variant?: 'default' | 'destructive';
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
}

withDefaults(defineProps<Props>(), {
  title: 'Are you sure?',
  message: 'This action cannot be undone.',
  variant: 'destructive',
  confirmLabel: 'Yes, confirm',
  cancelLabel: 'Cancel',
  loading: false,
});

defineEmits<{
  'update:open': [v: boolean];
  confirm: [];
  cancel: [];
}>();
</script>

<template>
  <AppDialog
    :open="open"
    :title="title"
    :description="message"
    :variant="variant"
    :confirm-label="confirmLabel"
    :cancel-label="cancelLabel"
    :loading="loading"
    :close-on-confirm="false"
    size="sm"
    @update:open="(v) => $emit('update:open', v)"
    @confirm="$emit('confirm')"
    @cancel="$emit('cancel')"
  />
</template>
