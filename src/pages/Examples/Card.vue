<script setup lang="ts">
import AppCard from '@/components/ui/AppCard.vue';
import AppButton from '@/components/ui/AppButton.vue';
import { MoreVertical, Plus } from 'lucide-vue-next';
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-2">
    <AppCard title="Plain card" description="Title + description in the header.">
      <p class="text-sm text-muted-foreground">
        Body content lives in the default slot. Padding is on by default.
      </p>
    </AppCard>

    <AppCard title="With action" description="Header has a right-side action slot.">
      <template #action>
        <AppButton size="sm" variant="outline" :icon-left="Plus">New</AppButton>
        <AppButton size="sm" variant="ghost" icon-only :icon-left="MoreVertical" />
      </template>
      <p class="text-sm text-muted-foreground">Use for list cards, tables, etc.</p>
    </AppCard>

    <AppCard title="With footer">
      <p class="text-sm text-muted-foreground">Footer slot adds a justified action bar.</p>
      <template #footer>
        <AppButton variant="outline">Cancel</AppButton>
        <AppButton>Save</AppButton>
      </template>
    </AppCard>

    <AppCard title="Custom header" :padded="false">
      <template #header>
        <div>
          <h3 class="text-lg font-bold tracking-tight">Custom header content</h3>
          <p class="text-xs text-muted-foreground">Override the entire header slot.</p>
        </div>
      </template>
      <div class="border-t px-6 py-8 text-sm text-muted-foreground">
        <code>padded={false}</code> removes default body padding so you can flush a table/diff
        edge-to-edge.
      </div>
    </AppCard>
  </div>
</template>
