<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useQuery, keepPreviousData } from '@tanstack/vue-query';
import { Eye, FileText, Search } from 'lucide-vue-next';

import FilterCard from '@/components/filters/FilterCard.vue';
import DataTable, { type DataTableColumn } from '@/components/ui/DataTable.vue';
import StatusBadge from '@/components/ui/StatusBadge.vue';
import AppInput from '@/components/ui/AppInput.vue';
import AppSelect, { type SelectOption } from '@/components/ui/AppSelect.vue';
import AppButton from '@/components/ui/AppButton.vue';
import AppDateRangePicker from '@/components/ui/AppDateRangePicker.vue';

import { listUsers } from '@/api/users';
import type { User, CollectibilityStatus } from '@/types/user';
import { formatDate } from '@/utils/formatter';

const search = ref('');
const status = ref<string>('all');
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const period = ref<any>({ start: undefined, end: undefined });
const page = ref(1);
const pageSize = ref(10);

const queryParams = ref({
  search: '',
  status: 'all' as CollectibilityStatus | 'all',
  page: 1,
  pageSize: 10,
});

watch([page, pageSize], ([p, ps]) => {
  queryParams.value = { ...queryParams.value, page: p, pageSize: ps };
});

const { data, isLoading, isFetching } = useQuery({
  queryKey: ['users', queryParams] as const,
  queryFn: () =>
    listUsers({
      page: queryParams.value.page,
      pageSize: queryParams.value.pageSize,
      search: queryParams.value.search,
      status: queryParams.value.status,
    }),
  placeholderData: keepPreviousData,
});

function apply() {
  page.value = 1;
  queryParams.value = {
    page: 1,
    pageSize: pageSize.value,
    search: search.value,
    status: status.value as CollectibilityStatus | 'all',
  };
}

function reset() {
  search.value = '';
  status.value = 'all';
  period.value = { start: undefined, end: undefined };
  page.value = 1;
  queryParams.value = { page: 1, pageSize: pageSize.value, search: '', status: 'all' };
}

const statusOptions: SelectOption[] = [
  { label: 'Semua status', value: 'all' },
  { label: 'Lancar', value: 'lancar' },
  { label: 'Kurang Lancar', value: 'kurang-lancar' },
  { label: 'Macet', value: 'macet' },
];

const statusToVariant: Record<CollectibilityStatus, 'success' | 'warning' | 'danger'> = {
  lancar: 'success',
  'kurang-lancar': 'warning',
  macet: 'danger',
};

const statusLabel: Record<CollectibilityStatus, string> = {
  lancar: 'Lancar',
  'kurang-lancar': 'Kurang Lancar',
  macet: 'Macet',
};

const columns: DataTableColumn<User>[] = [
  { key: 'creditNumber', label: 'Nomor Kredit PK', sortable: true },
  { key: 'partnerName', label: 'Nama Mitra Binaan' },
  { key: 'guarantorName', label: 'Nama Penjamin' },
  { key: 'businessName', label: 'Nama Usaha' },
  { key: 'loanDate', label: 'Tanggal Kredit Pinjaman', sortable: true },
  { key: 'tenor', label: 'Tenor' },
  { key: 'status', label: 'Status Kolektibilitas', align: 'center' },
  { key: 'unit', label: 'Unit Kerja Pinjaman' },
];

const rows = computed(() => data.value?.data ?? []);
const total = computed(() => data.value?.total ?? 0);
</script>

<template>
  <FilterCard @apply="apply" @reset="reset">
    <div class="flex flex-col gap-1.5">
      <label class="text-xs font-medium text-muted-foreground">Pencarian</label>
      <div class="flex gap-2">
        <AppSelect
          v-model="status"
          :options="statusOptions"
          placeholder="Filter status"
          trigger-class="w-44 shrink-0"
        />
        <AppInput
          v-model="search"
          :icon-left="Search"
          placeholder="Masukkan nomor kredit / mitra / usaha"
        />
      </div>
    </div>
    <div class="flex flex-col gap-1.5">
      <label class="text-xs font-medium text-muted-foreground">Periode Tanggal Pengajuan</label>
      <AppDateRangePicker
        v-model="period"
        placeholder="Pilih periode pengajuan"
        trigger-class="w-full"
      />
    </div>
  </FilterCard>

  <div class="mt-4">
    <DataTable
      :columns="columns"
      :rows="rows"
      row-key="id"
      :total="total"
      :page="page"
      :page-size="pageSize"
      :loading="isLoading || isFetching"
      has-actions
      @update:page="(n) => (page = n)"
      @update:page-size="(n) => ((pageSize = n), (page = 1))"
    >
      <template #cell-creditNumber="{ row }">
        <span class="font-semibold text-primary-600 hover:underline">
          {{ row.creditNumber }}
        </span>
      </template>
      <template #cell-loanDate="{ row }">
        {{ formatDate(row.loanDate) }}
      </template>
      <template #cell-tenor="{ row }">{{ row.tenor }} Bulan</template>
      <template #cell-status="{ row }">
        <StatusBadge :variant="statusToVariant[row.status]" :label="statusLabel[row.status]" />
      </template>
      <template #actions>
        <div class="flex justify-end gap-1.5">
          <AppButton variant="outline" icon-only :icon-left="Eye" class="size-8" aria-label="View" />
          <AppButton
            variant="outline"
            icon-only
            :icon-left="FileText"
            class="size-8"
            aria-label="Document"
          />
        </div>
      </template>
    </DataTable>
  </div>
</template>
