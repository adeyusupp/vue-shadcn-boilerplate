<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { Check, ChevronsUpDown } from 'lucide-vue-next';

import { Button } from '@/components/ui-kit/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui-kit/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui-kit/popover';
import { Badge } from '@/components/ui-kit/badge';
import { cn } from '@/lib/utils';

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface Props {
  modelValue?: string | string[];
  options: ComboboxOption[];
  multiple?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  triggerClass?: string;
  contentClass?: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Select…',
  searchPlaceholder: 'Search…',
  emptyText: 'No result found.',
  multiple: false,
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string | string[]];
}>();

const open = ref(false);

const singleValue = ref<string>(!props.multiple && typeof props.modelValue === 'string' ? props.modelValue : '');
const multiValue = ref<string[]>(props.multiple && Array.isArray(props.modelValue) ? [...props.modelValue] : []);

watch(
  () => props.modelValue,
  (v) => {
    if (props.multiple) multiValue.value = Array.isArray(v) ? [...v] : [];
    else singleValue.value = typeof v === 'string' ? v : '';
  },
);

function pick(v: string) {
  if (props.multiple) {
    const idx = multiValue.value.indexOf(v);
    if (idx >= 0) multiValue.value.splice(idx, 1);
    else multiValue.value.push(v);
    emit('update:modelValue', [...multiValue.value]);
  } else {
    singleValue.value = singleValue.value === v ? '' : v;
    emit('update:modelValue', singleValue.value);
    open.value = false;
  }
}

function isSelected(v: string): boolean {
  return props.multiple ? multiValue.value.includes(v) : singleValue.value === v;
}

const triggerLabel = computed(() => {
  if (props.multiple) {
    return multiValue.value.length === 0
      ? props.placeholder
      : `${multiValue.value.length} dipilih`;
  }
  return props.options.find((o) => o.value === singleValue.value)?.label ?? props.placeholder;
});

const selectedItems = computed(() =>
  props.options.filter((o) => multiValue.value.includes(o.value)),
);
</script>

<template>
  <div class="space-y-2">
    <Popover v-model:open="open">
      <PopoverTrigger as-child>
        <Button
          variant="outline"
          role="combobox"
          :aria-expanded="open"
          :disabled="disabled"
          :class="cn('w-[280px] justify-between', triggerClass)"
        >
          <span class="truncate">{{ triggerLabel }}</span>
          <ChevronsUpDown class="ml-2 size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent :class="cn('w-[280px] p-0', contentClass)">
        <Command>
          <CommandInput :placeholder="searchPlaceholder" />
          <CommandList>
            <CommandEmpty>{{ emptyText }}</CommandEmpty>
            <CommandGroup>
              <CommandItem
                v-for="opt in options"
                :key="opt.value"
                :value="opt.value"
                :disabled="opt.disabled"
                @select="pick(opt.value)"
              >
                <Check
                  :class="cn('mr-2 size-4', isSelected(opt.value) ? 'opacity-100' : 'opacity-0')"
                />
                {{ opt.label }}
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>

    <div v-if="multiple && selectedItems.length" class="flex flex-wrap gap-1.5">
      <Badge v-for="it in selectedItems" :key="it.value" variant="secondary">
        {{ it.label }}
      </Badge>
    </div>
  </div>
</template>
