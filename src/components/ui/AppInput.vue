<script setup lang="ts">
import { computed, useId, type Component, type HTMLAttributes } from 'vue';
import { Input } from '@/components/ui-kit/input';
import { Label } from '@/components/ui-kit/label';
import { cn } from '@/lib/utils';

interface Props {
  modelValue?: string | number;
  type?: 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url' | 'date';
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  iconLeft?: Component;
  iconRight?: Component;
  prefix?: string;
  suffix?: string;
  fullWidth?: boolean;
  class?: HTMLAttributes['class'];
  inputClass?: HTMLAttributes['class'];
  id?: string;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
  readonly: false,
  required: false,
  fullWidth: true,
});

const emit = defineEmits<{
  'update:modelValue': [v: string | number];
  blur: [e: FocusEvent];
  focus: [e: FocusEvent];
}>();

const internalId = useId();
const fieldId = computed(() => props.id ?? internalId);
const hasIconLeft = computed(() => !!props.iconLeft || !!props.prefix);
const hasIconRight = computed(() => !!props.iconRight || !!props.suffix);
</script>

<template>
  <div :class="cn('space-y-1.5', fullWidth && 'w-full', props.class)">
    <Label v-if="label" :for="fieldId">
      {{ label }}
      <span v-if="required" class="text-destructive">*</span>
    </Label>

    <div class="relative">
      <span
        v-if="hasIconLeft"
        class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-muted-foreground"
      >
        <component :is="iconLeft" v-if="iconLeft" class="size-4" />
        <span v-else>{{ prefix }}</span>
      </span>

      <Input
        :id="fieldId"
        :type="type"
        :model-value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :aria-invalid="!!error"
        :aria-describedby="hint || error ? `${fieldId}-desc` : undefined"
        :class="
          cn(
            hasIconLeft && (iconLeft ? 'pl-9' : 'pl-7'),
            hasIconRight && (iconRight ? 'pr-9' : 'pr-7'),
            error && 'border-destructive focus-visible:ring-destructive/40',
            inputClass,
          )
        "
        @update:model-value="(v: string | number) => emit('update:modelValue', v)"
        @blur="(e: FocusEvent) => emit('blur', e)"
        @focus="(e: FocusEvent) => emit('focus', e)"
      />

      <span
        v-if="hasIconRight"
        class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-sm text-muted-foreground"
      >
        <component :is="iconRight" v-if="iconRight" class="size-4" />
        <span v-else>{{ suffix }}</span>
      </span>
    </div>

    <p
      v-if="error || hint"
      :id="`${fieldId}-desc`"
      :class="cn('text-xs', error ? 'text-destructive' : 'text-muted-foreground')"
    >
      {{ error || hint }}
    </p>
  </div>
</template>
