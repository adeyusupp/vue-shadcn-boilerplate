<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui-kit/select';
import { cn } from '@/lib/utils';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectGroupOption {
  group: string;
  items: SelectOption[];
}

interface Props {
  modelValue?: string;
  options: SelectOption[] | SelectGroupOption[];
  placeholder?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  class?: HTMLAttributes['class'];
  triggerClass?: HTMLAttributes['class'];
  contentClass?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Select…',
  disabled: false,
  fullWidth: false,
});

defineEmits<{ 'update:modelValue': [v: string] }>();

function isGrouped(opts: SelectOption[] | SelectGroupOption[]): opts is SelectGroupOption[] {
  return opts.length > 0 && 'group' in opts[0]!;
}
</script>

<template>
  <Select
    :model-value="modelValue"
    :disabled="disabled"
    @update:model-value="(v) => $emit('update:modelValue', v as string)"
  >
    <SelectTrigger :class="cn(fullWidth && 'w-full', props.class, triggerClass)">
      <SelectValue :placeholder="placeholder" />
    </SelectTrigger>
    <SelectContent :class="contentClass">
      <template v-if="isGrouped(options)">
        <template v-for="(g, gi) in options" :key="g.group">
          <SelectGroup>
            <SelectLabel>{{ g.group }}</SelectLabel>
            <SelectItem
              v-for="opt in g.items"
              :key="opt.value"
              :value="opt.value"
              :disabled="opt.disabled"
            >
              {{ opt.label }}
            </SelectItem>
          </SelectGroup>
          <SelectSeparator v-if="gi < options.length - 1" />
        </template>
      </template>
      <template v-else>
        <SelectItem
          v-for="opt in (options as SelectOption[])"
          :key="opt.value"
          :value="opt.value"
          :disabled="opt.disabled"
        >
          {{ opt.label }}
        </SelectItem>
      </template>
    </SelectContent>
  </Select>
</template>
