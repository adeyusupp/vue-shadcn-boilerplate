<script setup lang="ts">
import { ref } from 'vue';
import AppButton from '@/components/ui/AppButton.vue';
import AppDialog from '@/components/ui/AppDialog.vue';
import { Input } from '@/components/ui-kit/input';
import { Label } from '@/components/ui-kit/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui-kit/card';
import { Pencil, Trash2, FileText } from 'lucide-vue-next';
import { useToast } from '@/hooks/useToast';

const toast = useToast();

const infoOpen = ref(false);
const profileOpen = ref(false);
const deleteOpen = ref(false);

const profileName = ref('Budi Santoso');
const profileEmail = ref('budi@example.com');

const deleting = ref(false);

function saveProfile() {
  toast.success('Profile saved', { description: profileName.value });
  profileOpen.value = false;
}

async function confirmDelete() {
  deleting.value = true;
  await new Promise((r) => setTimeout(r, 800));
  deleting.value = false;
  deleteOpen.value = false;
  toast.success('Item deleted');
}
</script>

<template>
  <div class="space-y-6">
    <Card>
      <CardHeader>
        <CardTitle>Dialog patterns</CardTitle>
        <CardDescription>
          Reusable <code>&lt;AppDialog&gt;</code> — title, description, footer, variant, size,
          loading.
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-wrap gap-3">
        <AppButton variant="outline" :icon-left="FileText" @click="infoOpen = true">
          Show info
        </AppButton>
        <AppButton :icon-left="Pencil" @click="profileOpen = true">Edit profile</AppButton>
        <AppButton variant="destructive" :icon-left="Trash2" @click="deleteOpen = true">
          Delete item
        </AppButton>
      </CardContent>
    </Card>

    <AppDialog
      v-model:open="infoOpen"
      title="Terms & Conditions"
      description="Read the agreement carefully before continuing."
      size="md"
      confirm-label="I understand"
      hide-cancel
      close-on-confirm
    >
      <div class="max-h-64 overflow-y-auto text-sm text-muted-foreground leading-relaxed">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
        </p>
        <p class="mt-2">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
          nulla pariatur.
        </p>
      </div>
    </AppDialog>

    <AppDialog
      v-model:open="profileOpen"
      title="Edit profile"
      description="Update your account info, then save."
      confirm-label="Save changes"
      :close-on-confirm="false"
      @confirm="saveProfile"
    >
      <div class="space-y-4 py-2">
        <div class="space-y-1.5">
          <Label for="dlg-name">Name</Label>
          <Input id="dlg-name" v-model="profileName" />
        </div>
        <div class="space-y-1.5">
          <Label for="dlg-email">Email</Label>
          <Input id="dlg-email" v-model="profileEmail" type="email" />
        </div>
      </div>
    </AppDialog>

    <AppDialog
      v-model:open="deleteOpen"
      title="Delete this item?"
      description="This action cannot be undone. The record will be permanently removed."
      variant="destructive"
      confirm-label="Yes, delete"
      :loading="deleting"
      :close-on-confirm="false"
      @confirm="confirmDelete"
    />

    <Card>
      <CardHeader>
        <CardTitle>Props reference</CardTitle>
      </CardHeader>
      <CardContent>
        <pre class="overflow-x-auto rounded-md bg-muted p-4 text-xs leading-relaxed"><code>interface Props {
  open: boolean;
  title?: string;
  description?: string;
  variant?: 'default' | 'destructive';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  hideFooter?: boolean;
  hideCancel?: boolean;
  closeOnConfirm?: boolean;
  icon?: Component;
}

// emits: 'update:open', 'confirm', 'cancel'
// slots: default (body), footer (override)</code></pre>
      </CardContent>
    </Card>
  </div>
</template>
