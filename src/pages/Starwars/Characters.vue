<script setup lang="ts">
import { ref, computed } from 'vue';
import { useQuery, keepPreviousData } from '@tanstack/vue-query';

import DataTable, { type DataTableColumn } from '@/components/ui/DataTable.vue';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui-kit/avatar';
import { Button } from '@/components/ui-kit/button';
import { Eye } from 'lucide-vue-next';

import { listCharacters } from '@/api/starwars';
import type { SwCharacter } from '@/types/starwars';
import { truncate } from '@/utils/formatter';

const page = ref(1);
const pageSize = ref(10);

const { data, isLoading, isFetching } = useQuery({
  queryKey: ['sw-characters', page, pageSize] as const,
  queryFn: () => listCharacters({ page: page.value, limit: pageSize.value }),
  placeholderData: keepPreviousData,
});

const rows = computed<SwCharacter[]>(() => data.value?.data ?? []);
const total = computed(() => data.value?.info.total ?? 0);

const columns: DataTableColumn<SwCharacter>[] = [
  { key: 'image', label: '', width: '72px' },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'description', label: 'Description' },
  { key: '_id', label: 'ID', width: '160px' },
];
</script>

<template>
  <DataTable
    :columns="columns"
    :rows="rows"
    row-key="_id"
    :total="total"
    :page="page"
    :page-size="pageSize"
    :loading="isLoading || isFetching"
    has-actions
    @update:page="(n) => (page = n)"
    @update:page-size="(n) => ((pageSize = n), (page = 1))"
  >
    <template #cell-image="{ row }">
      <Avatar class="size-10">
        <AvatarImage :src="row.image" :alt="row.name" />
        <AvatarFallback class="bg-primary-100 text-primary-700">
          {{ row.name.charAt(0) }}
        </AvatarFallback>
      </Avatar>
    </template>
    <template #cell-name="{ row }">
      <span class="font-semibold text-primary-600">{{ row.name }}</span>
    </template>
    <template #cell-description="{ row }">
      <span class="text-muted-foreground">{{ truncate(row.description, 120) }}</span>
    </template>
    <template #cell-_id="{ row }">
      <code class="text-xs text-muted-foreground">{{ row._id }}</code>
    </template>
    <template #actions>
      <Button variant="outline" size="icon" class="size-8">
        <Eye class="size-4" />
      </Button>
    </template>
  </DataTable>
</template>
