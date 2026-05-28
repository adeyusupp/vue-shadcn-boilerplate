<script setup lang="ts">
import { Card } from '@/components/ui-kit/card';
import { computed } from 'vue';

const series = [
  {
    name: 'Revenue',
    data: [12, 18, 15, 22, 28, 26, 31, 34, 30, 36, 41, 45],
  },
];

const options = computed(() => ({
  chart: { id: 'revenue', toolbar: { show: false }, fontFamily: 'inherit' },
  colors: ['#004D43'],
  stroke: { curve: 'smooth' as const, width: 3 },
  fill: {
    type: 'gradient',
    gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0, stops: [0, 90, 100] },
  },
  dataLabels: { enabled: false },
  grid: { borderColor: 'rgba(0,0,0,0.08)' },
  xaxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    axisBorder: { show: false },
  },
  tooltip: { theme: 'light' as const },
}));
</script>

<template>
  <Card class="p-5">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-base font-semibold">Revenue</h3>
        <p class="text-sm text-muted-foreground">Trailing 12 months</p>
      </div>
    </div>
    <div class="mt-2">
      <Apexchart type="area" height="280" :options="options" :series="series" />
    </div>
  </Card>
</template>
