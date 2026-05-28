<script setup lang="ts" generic="T">
import { computed } from 'vue';
import { Button } from '@/components/ui-kit/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui-kit/select';
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { cn } from '@/lib/utils';

const props = defineProps<{
  page: number;
  pageSize: number;
  total: number;
  pageSizeOptions?: number[];
}>();

const emit = defineEmits<{
  'update:page': [n: number];
  'update:pageSize': [n: number];
}>();

const options = computed(() => props.pageSizeOptions ?? [10, 20, 50, 100]);
const safePageSize = computed(() => (props.pageSize > 0 ? props.pageSize : 10));
const totalPages = computed(() => Math.max(1, Math.ceil(props.total / safePageSize.value)));
const from = computed(() =>
  props.total === 0 ? 0 : (props.page - 1) * safePageSize.value + 1,
);
const to = computed(() => Math.min(props.page * safePageSize.value, props.total));

const pages = computed(() => {
  const tp = totalPages.value;
  const cur = props.page;
  const span = 1;
  const set = new Set<number>([1, tp, cur]);
  for (let i = cur - span; i <= cur + span; i++) {
    if (i > 1 && i < tp) set.add(i);
  }
  return [...set].sort((a, b) => a - b);
});

function go(n: number) {
  if (n < 1 || n > totalPages.value) return;
  emit('update:page', n);
}
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
    <div class="text-sm text-muted-foreground">
      Menampilkan {{ from }}–{{ to }} dari {{ total }} data
    </div>
    <div class="flex items-center gap-2">
      <Button variant="outline" size="icon" :disabled="page <= 1" @click="go(page - 1)">
        <ChevronLeft class="size-4" />
      </Button>
      <template v-for="(p, i) in pages" :key="p">
        <span
          v-if="i > 0 && p - (pages[i - 1] ?? 0) > 1"
          class="px-1 text-muted-foreground"
        >…</span>
        <button
          type="button"
          :class="
            cn(
              'inline-flex size-9 items-center justify-center rounded-md text-sm font-medium transition',
              p === page
                ? 'bg-primary text-primary-foreground'
                : 'bg-background hover:bg-muted',
            )
          "
          @click="go(p)"
        >
          {{ p }}
        </button>
      </template>
      <Button variant="outline" size="icon" :disabled="page >= totalPages" @click="go(page + 1)">
        <ChevronRight class="size-4" />
      </Button>
    </div>
    <Select
      :model-value="String(pageSize)"
      @update:model-value="(v) => emit('update:pageSize', Number(v))"
    >
      <SelectTrigger class="w-32">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem v-for="opt in options" :key="opt" :value="String(opt)">
          {{ opt }} / halaman
        </SelectItem>
      </SelectContent>
    </Select>
  </div>
</template>
