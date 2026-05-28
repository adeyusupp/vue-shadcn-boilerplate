<script setup lang="ts">
import { ref } from 'vue';
import AppCombobox, { type ComboboxOption } from '@/components/ui/AppCombobox.vue';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui-kit/card';

const frameworks: ComboboxOption[] = [
  { value: 'nextjs', label: 'Next.js' },
  { value: 'sveltekit', label: 'SvelteKit' },
  { value: 'nuxtjs', label: 'Nuxt.js' },
  { value: 'remix', label: 'Remix' },
  { value: 'astro', label: 'Astro' },
  { value: 'vite', label: 'Vite' },
  { value: 'gatsby', label: 'Gatsby' },
  { value: 'qwik', label: 'Qwik' },
  { value: 'solid-start', label: 'SolidStart' },
];

const single = ref<string>('');
const multi = ref<string[]>([]);
</script>

<template>
  <div class="space-y-6">
    <Card>
      <CardHeader>
        <CardTitle>Searchable select</CardTitle>
        <CardDescription>
          Reusable <code>&lt;AppCombobox&gt;</code> — wraps Popover + Command.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AppCombobox
          v-model="single"
          :options="frameworks"
          placeholder="Select framework…"
          search-placeholder="Search framework…"
        />
        <p class="mt-3 text-sm text-muted-foreground">Selected: <code>{{ single || '(none)' }}</code></p>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Multi-select</CardTitle>
        <CardDescription>Same component, <code>multiple</code> flag aktif.</CardDescription>
      </CardHeader>
      <CardContent>
        <AppCombobox
          v-model="multi"
          :options="frameworks"
          multiple
          placeholder="Pilih framework…"
          search-placeholder="Search framework…"
          trigger-class="w-[320px]"
          content-class="w-[320px]"
        />
        <p class="mt-3 text-sm text-muted-foreground">
          Selected: <code>{{ multi.length ? multi.join(', ') : '(none)' }}</code>
        </p>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Props reference</CardTitle>
      </CardHeader>
      <CardContent>
        <pre class="overflow-x-auto rounded-md bg-muted p-4 text-xs leading-relaxed"><code>interface ComboboxOption {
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
}</code></pre>
      </CardContent>
    </Card>
  </div>
</template>
