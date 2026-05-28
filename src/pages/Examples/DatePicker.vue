<script setup lang="ts">
import { ref } from 'vue';
import {
  CalendarDate,
  getLocalTimeZone,
  today,
  type DateValue,
} from '@internationalized/date';

import AppDatePicker from '@/components/ui/AppDatePicker.vue';
import AppDateRangePicker from '@/components/ui/AppDateRangePicker.vue';
import AppButton from '@/components/ui/AppButton.vue';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui-kit/card';

const tz = getLocalTimeZone();
const singleDate = ref<DateValue | undefined>();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const range = ref<any>({ start: undefined, end: undefined });

const minDate = new CalendarDate(2020, 1, 1);
const maxDate = today(tz).add({ years: 1 });

function setQuick(days: number) {
  singleDate.value = today(tz).add({ days });
}

function clearAll() {
  singleDate.value = undefined;
  range.value = { start: undefined, end: undefined };
}
</script>

<template>
  <div class="space-y-6">
    <Card>
      <CardHeader>
        <CardTitle>Single date picker</CardTitle>
        <CardDescription>
          Reusable <code>&lt;AppDatePicker&gt;</code> — wraps Popover + Calendar.
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-wrap items-center gap-3">
        <AppDatePicker v-model="singleDate" :min-date="minDate" :max-date="maxDate" />
        <div class="flex gap-2">
          <AppButton size="sm" variant="outline" @click="setQuick(0)">Hari ini</AppButton>
          <AppButton size="sm" variant="outline" @click="setQuick(1)">Besok</AppButton>
          <AppButton size="sm" variant="outline" @click="setQuick(7)">+1 minggu</AppButton>
          <AppButton size="sm" variant="ghost" @click="clearAll">Reset</AppButton>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Date range picker</CardTitle>
        <CardDescription>
          Reusable <code>&lt;AppDateRangePicker&gt;</code> — wraps Popover + RangeCalendar.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AppDateRangePicker v-model="range" />
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Selected (raw)</CardTitle>
      </CardHeader>
      <CardContent>
        <pre class="overflow-x-auto rounded-md bg-muted p-3 text-xs"><code>singleDate: {{ singleDate?.toString() ?? '(empty)' }}
range.start: {{ range.start?.toString() ?? '(empty)' }}
range.end:   {{ range.end?.toString() ?? '(empty)' }}</code></pre>
      </CardContent>
    </Card>
  </div>
</template>
