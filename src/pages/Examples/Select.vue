<script setup lang="ts">
import { ref } from 'vue';
import AppSelect, { type SelectOption, type SelectGroupOption } from '@/components/ui/AppSelect.vue';
import AppCard from '@/components/ui/AppCard.vue';

const flat: SelectOption[] = [
  { label: 'Admin', value: 'admin' },
  { label: 'Manager', value: 'manager' },
  { label: 'Staff', value: 'staff' },
  { label: 'Guest', value: 'guest', disabled: true },
];

const grouped: SelectGroupOption[] = [
  {
    group: 'Backend',
    items: [
      { label: 'Node.js', value: 'node' },
      { label: 'Go', value: 'go' },
      { label: 'Rust', value: 'rust' },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { label: 'Vue', value: 'vue' },
      { label: 'React', value: 'react' },
      { label: 'Svelte', value: 'svelte' },
    ],
  },
];

const role = ref('staff');
const stack = ref('vue');
const disabled = ref('');
</script>

<template>
  <div class="space-y-6">
    <AppCard title="Flat options" description="Just pass an array of {label, value}.">
      <AppSelect v-model="role" :options="flat" placeholder="Pilih role" class="w-64" />
      <p class="mt-3 text-sm text-muted-foreground">Selected: <code>{{ role }}</code></p>
    </AppCard>

    <AppCard title="Grouped options" description="Pass array of groups for SelectGroup + SelectLabel.">
      <AppSelect v-model="stack" :options="grouped" placeholder="Pick stack" class="w-64" />
      <p class="mt-3 text-sm text-muted-foreground">Selected: <code>{{ stack }}</code></p>
    </AppCard>

    <AppCard title="Disabled">
      <AppSelect v-model="disabled" :options="flat" placeholder="Disabled" disabled class="w-64" />
    </AppCard>

    <AppCard title="Props">
      <pre class="overflow-x-auto rounded-md bg-muted p-4 text-xs"><code>interface SelectOption { label: string; value: string; disabled?: boolean }
interface SelectGroupOption { group: string; items: SelectOption[] }

interface Props {
  modelValue?: string;
  options: SelectOption[] | SelectGroupOption[];
  placeholder?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  triggerClass?: HTMLAttributes['class'];
  contentClass?: HTMLAttributes['class'];
}</code></pre>
    </AppCard>
  </div>
</template>
