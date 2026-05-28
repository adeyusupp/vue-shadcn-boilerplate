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
import { Calendar } from '@/components/ui-kit/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui-kit/popover';
import { cn } from '@/lib/utils';

interface Props {
  modelValue?: DateValue;
  placeholder?: string;
  minDate?: DateValue;
  maxDate?: DateValue;
  disabled?: boolean;
  locale?: string;
  dateStyle?: 'full' | 'long' | 'medium' | 'short';
  triggerClass?: string;
  layout?: 'month-and-year' | 'month-only' | 'year-only';
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Pilih tanggal',
  locale: 'id-ID',
  dateStyle: 'long',
  layout: 'month-and-year',
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: DateValue | undefined];
}>();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const inner = ref<any>(props.modelValue);
const open = ref(false);

watch(
  () => props.modelValue,
  (v) => {
    inner.value = v;
  },
);
watch(inner, (v) => emit('update:modelValue', v));

const tz = getLocalTimeZone();
const formatter = computed(() => new DateFormatter(props.locale, { dateStyle: props.dateStyle }));
const display = computed(() =>
  inner.value ? formatter.value.format(inner.value.toDate(tz)) : props.placeholder,
);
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
            'w-[260px] justify-start text-left font-normal',
            !inner && 'text-muted-foreground',
            triggerClass,
          )
        "
      >
        <CalendarIcon class="mr-2 size-4" />
        {{ display }}
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0">
      <Calendar
        v-model="inner"
        :placeholder="placeholderRef"
        :min-value="minDate"
        :max-value="maxDate"
        :layout="layout"
        initial-focus
      />
    </PopoverContent>
  </Popover>
</template>
