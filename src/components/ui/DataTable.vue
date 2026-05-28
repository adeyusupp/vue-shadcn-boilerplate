<script setup lang="ts" generic="T extends object">
import { computed } from 'vue';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-vue-next';
import { Skeleton } from '@/components/ui-kit/skeleton';
import { cn } from '@/lib/utils';
import DataTablePagination from './DataTablePagination.vue';

export interface DataTableColumn<R> {
  key: keyof R | string;
  label: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  width?: string;
  cellClass?: string;
}

type SortDir = 'asc' | 'desc';
type Sort = { key: string; dir: SortDir } | null;

const props = defineProps<{
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: keyof T | ((row: T) => string);
  loading?: boolean;
  empty?: string;
  total: number;
  page: number;
  pageSize: number;
  pageSizeOptions?: number[];
  sort?: Sort;
  hasActions?: boolean;
}>();

const emit = defineEmits<{
  'update:page': [n: number];
  'update:pageSize': [n: number];
  'update:sort': [s: Sort];
  rowClick: [row: T];
}>();

const skeletonRows = computed(() => Array.from({ length: Math.min(props.pageSize, 8) }));

function keyOf(row: T): string {
  return typeof props.rowKey === 'function'
    ? props.rowKey(row)
    : String((row as Record<string, unknown>)[props.rowKey as string]);
}

function cellValue(row: T, key: string): unknown {
  return (row as Record<string, unknown>)[key];
}

function toggleSort(col: DataTableColumn<T>) {
  if (!col.sortable) return;
  const key = String(col.key);
  const cur = props.sort;
  if (!cur || cur.key !== key) {
    emit('update:sort', { key, dir: 'asc' });
  } else if (cur.dir === 'asc') {
    emit('update:sort', { key, dir: 'desc' });
  } else {
    emit('update:sort', null);
  }
}

function sortIcon(col: DataTableColumn<T>) {
  if (!col.sortable) return null;
  const key = String(col.key);
  if (!props.sort || props.sort.key !== key) return ArrowUpDown;
  return props.sort.dir === 'asc' ? ArrowUp : ArrowDown;
}

function alignClass(a?: 'left' | 'center' | 'right') {
  return a === 'right' ? 'text-right' : a === 'center' ? 'text-center' : 'text-left';
}
</script>

<template>
  <div class="space-y-3">

    <div class="overflow-hidden rounded-lg border bg-card shadow-sm">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-sm">
        <thead>
          <tr class="bg-secondary text-left text-secondary-foreground">
            <th
              v-for="col in columns"
              :key="String(col.key)"
              :style="col.width ? { width: col.width } : undefined"
              :class="
                cn(
                  'whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide',
                  alignClass(col.align),
                  col.sortable && 'cursor-pointer select-none hover:bg-secondary/80',
                )
              "
              @click="toggleSort(col)"
            >
              <span class="inline-flex items-center gap-1.5">
                {{ col.label }}
                <component :is="sortIcon(col)" v-if="col.sortable" class="size-3.5 opacity-80" />
              </span>
            </th>
            <th
              v-if="hasActions"
              class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide"
            >
              Aksi
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-if="loading">
            <tr v-for="(_, i) in skeletonRows" :key="`sk-${i}`" class="border-b last:border-b-0">
              <td v-for="col in columns" :key="String(col.key)" class="px-4 py-3">
                <Skeleton class="h-4 w-3/4" />
              </td>
              <td v-if="hasActions" class="px-4 py-3">
                <Skeleton class="h-4 w-16 ml-auto" />
              </td>
            </tr>
          </template>
          <template v-else-if="rows.length === 0">
            <tr>
              <td
                :colspan="columns.length + (hasActions ? 1 : 0)"
                class="px-4 py-12 text-center text-sm text-muted-foreground"
              >
                {{ empty ?? 'Tidak ada data' }}
              </td>
            </tr>
          </template>
          <template v-else>
            <tr
              v-for="row in rows"
              :key="keyOf(row)"
              class="border-b last:border-b-0 transition hover:bg-muted/40"
              @click="emit('rowClick', row)"
            >
              <td
                v-for="col in columns"
                :key="String(col.key)"
                :class="cn('px-4 py-3 align-middle', alignClass(col.align), col.cellClass)"
              >
                <slot
                  :name="`cell-${String(col.key)}`"
                  :row="row"
                  :value="cellValue(row, String(col.key))"
                >
                  {{ cellValue(row, String(col.key)) }}
                </slot>
              </td>
              <td v-if="hasActions" class="px-4 py-3 text-right align-middle">
                <slot name="actions" :row="row" />
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <div class="border-t bg-card">
      <DataTablePagination
        :page="page"
        :page-size="pageSize"
        :total="total"
        :page-size-options="pageSizeOptions"
        @update:page="(n: number) => emit('update:page', n)"
        @update:page-size="(n: number) => emit('update:pageSize', n)"
      />
    </div>
    </div>
  </div>
</template>
