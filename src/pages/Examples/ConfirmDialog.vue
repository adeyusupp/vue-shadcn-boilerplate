<script setup lang="ts">
import { ref } from 'vue';
import AppConfirmDialog from '@/components/ui/AppConfirmDialog.vue';
import AppButton from '@/components/ui/AppButton.vue';
import AppCard from '@/components/ui/AppCard.vue';
import { Trash2, LogOut, RotateCcw } from 'lucide-vue-next';
import { useToast } from '@/hooks/useToast';

const toast = useToast();
const deleteOpen = ref(false);
const logoutOpen = ref(false);
const resetOpen = ref(false);
const deleting = ref(false);

async function confirmDelete() {
  deleting.value = true;
  await new Promise((r) => setTimeout(r, 700));
  deleting.value = false;
  deleteOpen.value = false;
  toast.success('Item deleted');
}

function confirmLogout() {
  logoutOpen.value = false;
  toast.info('Signed out');
}

function confirmReset() {
  resetOpen.value = false;
  toast.warning('Settings reset');
}
</script>

<template>
  <AppCard
    title="AppConfirmDialog"
    description="Preset over AppDialog — destructive confirm di tier yang umum."
  >
    <div class="flex flex-wrap gap-3">
      <AppButton variant="destructive" :icon-left="Trash2" @click="deleteOpen = true">
        Delete
      </AppButton>
      <AppButton variant="outline" :icon-left="LogOut" @click="logoutOpen = true">
        Sign out
      </AppButton>
      <AppButton variant="outline" :icon-left="RotateCcw" @click="resetOpen = true">
        Reset settings
      </AppButton>
    </div>

    <AppConfirmDialog
      v-model:open="deleteOpen"
      title="Delete this item?"
      message="This will permanently remove the record."
      confirm-label="Yes, delete"
      :loading="deleting"
      @confirm="confirmDelete"
    />

    <AppConfirmDialog
      v-model:open="logoutOpen"
      title="Sign out?"
      message="You'll need to sign back in to continue."
      variant="default"
      confirm-label="Sign out"
      @confirm="confirmLogout"
    />

    <AppConfirmDialog
      v-model:open="resetOpen"
      title="Reset all settings?"
      message="Defaults will be restored. Saved data is kept."
      confirm-label="Reset"
      @confirm="confirmReset"
    />

    <template #footer>
      <pre class="w-full overflow-x-auto rounded-md bg-muted p-3 text-xs"><code>&lt;AppConfirmDialog
  v-model:open="open"
  title="..."
  message="..."
  variant="destructive"
  :loading="deleting"
  @confirm="onConfirm"
/&gt;</code></pre>
    </template>
  </AppCard>
</template>
