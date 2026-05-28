<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
  DateFormatter,
  getLocalTimeZone,
  today,
  type DateValue,
} from '@internationalized/date';
import { CalendarIcon } from 'lucide-vue-next';

import { Button } from '@/components/ui-kit/button';
import { RangeCalendar } from '@/components/ui-kit/range-calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui-kit/popover';
import { cn } from '@/lib/utils';

export interface DateRangeValue {
  start: DateValue | undefined;
  end: DateValue | undefined;
}

interface Props {
  modelValue?: DateRangeValue;
  placeholder?: string;
  numberOfMonths?: number;
  disabled?: boolean;
  locale?: string;
  dateStyle?: 'full' | 'long' | 'medium' | 'short';
  triggerClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Pilih periode',
  numberOfMonths: 2,
  locale: 'id-ID',
  dateStyle: 'long',
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: DateRangeValue];
}>();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const inner = ref<any>(props.modelValue ?? { start: undefined, end: undefined });
const open = ref(false);

watch(
  () => props.modelValue,
  (v) => {
    inner.value = v ?? { start: undefined, end: undefined };
  },
);
watch(inner, (v) => emit('update:modelValue', v));

const tz = getLocalTimeZone();
const formatter = computed(() => new DateFormatter(props.locale, { dateStyle: props.dateStyle }));
const display = computed(() => {
  const v = inner.value;
  if (v.start && v.end) {
    return `${formatter.value.format(v.start.toDate(tz))} → ${formatter.value.format(v.end.toDate(tz))}`;
  }
  if (v.start) return `${formatter.value.format(v.start.toDate(tz))} → …`;
  return props.placeholder;
});
const placeholderRef = today(tz);
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <Button
        variant="outline"
        :disabled="disabled"
        :class="
          cn(
            'w-[360px] justify-start text-left font-normal',
            !inner.start && 'text-muted-foreground',
            triggerClass,
          )
        "
      >
        <CalendarIcon class="mr-2 size-4" />
        {{ display }}
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0">
      <RangeCalendar
        v-model="inner"
        :placeholder="placeholderRef"
        :number-of-months="numberOfMonths"
      />
    </PopoverContent>
  </Popover>
</template>
