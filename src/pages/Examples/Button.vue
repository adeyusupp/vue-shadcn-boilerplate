<script setup lang="ts">
import { ref } from 'vue';
import { Plus, Trash2, Download, ArrowRight, Save, Mail, Settings } from 'lucide-vue-next';
import AppButton from '@/components/ui/AppButton.vue';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui-kit/card';
import { useToast } from '@/hooks/useToast';

const toast = useToast();
const saving = ref(false);

async function simulateSave() {
  saving.value = true;
  await new Promise((r) => setTimeout(r, 1200));
  saving.value = false;
  toast.success('Saved');
}
</script>

<template>
  <div class="space-y-6">
    <Card>
      <CardHeader>
        <CardTitle>Variants</CardTitle>
        <CardDescription>All shadcn variants exposed via <code>AppButton</code>.</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-wrap gap-3">
        <AppButton variant="default">Default</AppButton>
        <AppButton variant="secondary">Secondary</AppButton>
        <AppButton variant="destructive">Destructive</AppButton>
        <AppButton variant="outline">Outline</AppButton>
        <AppButton variant="ghost">Ghost</AppButton>
        <AppButton variant="link">Link</AppButton>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Sizes</CardTitle>
      </CardHeader>
      <CardContent class="flex flex-wrap items-center gap-3">
        <AppButton size="sm">Small</AppButton>
        <AppButton size="default">Default</AppButton>
        <AppButton size="lg">Large</AppButton>
        <AppButton icon-only :icon-left="Settings" aria-label="Settings" />
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>With icons</CardTitle>
        <CardDescription>Pass <code>iconLeft</code> / <code>iconRight</code>.</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-wrap gap-3">
        <AppButton :icon-left="Plus">Create</AppButton>
        <AppButton variant="outline" :icon-left="Mail">Send email</AppButton>
        <AppButton variant="secondary" :icon-right="ArrowRight">Continue</AppButton>
        <AppButton variant="destructive" :icon-left="Trash2">Delete</AppButton>
        <AppButton variant="ghost" :icon-left="Download">Download</AppButton>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Loading state</CardTitle>
        <CardDescription>
          <code>loading</code> shows a spinner and disables the button; pair with
          <code>loadingText</code> for explicit status.
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-wrap items-center gap-3">
        <AppButton loading>Loading</AppButton>
        <AppButton loading loading-text="Saving…">Save</AppButton>
        <AppButton variant="outline" loading loading-text="Fetching…">Fetch</AppButton>
        <AppButton variant="destructive" loading>Deleting</AppButton>
        <AppButton :icon-left="Save" :loading="saving" loading-text="Saving…" @click="simulateSave">
          Trigger 1.2s save
        </AppButton>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>States</CardTitle>
      </CardHeader>
      <CardContent class="flex flex-wrap gap-3">
        <AppButton disabled>Disabled</AppButton>
        <AppButton variant="outline" disabled :icon-left="Plus">Disabled + icon</AppButton>
        <AppButton full-width>Full width</AppButton>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Props reference</CardTitle>
      </CardHeader>
      <CardContent>
        <pre class="overflow-x-auto rounded-md bg-muted p-4 text-xs leading-relaxed"><code>interface Props {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  loading?: boolean;
  loadingText?: string;
  disabled?: boolean;
  iconLeft?: Component;
  iconRight?: Component;
  iconOnly?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  class?: HTMLAttributes['class'];
}</code></pre>
      </CardContent>
    </Card>
  </div>
</template>
