<script setup lang="ts">
import { Button } from '@/components/ui-kit/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui-kit/card';
import { CheckCircle2, XCircle, Info, AlertTriangle } from 'lucide-vue-next';
import { useToast } from '@/hooks/useToast';

const toast = useToast();

function fireSuccess() {
  toast.success('Saved successfully', {
    description: 'Your changes have been persisted.',
  });
}

function fireError() {
  toast.error('Failed to save', {
    description: 'The server rejected the request. Please try again.',
  });
}

function fireInfo() {
  toast.info('New version available', {
    description: 'Refresh to load the latest assets.',
  });
}

function fireWarning() {
  toast.warning('Session expiring', {
    description: 'You will be signed out in 2 minutes.',
  });
}

function fireWithAction() {
  toast.success('Item moved to archive', {
    description: 'You can undo this within 5 seconds.',
    action: {
      label: 'Undo',
      onClick: () => toast.info('Restored'),
    },
  });
}

interface Sample {
  kind: 'success' | 'error' | 'info' | 'warning';
  title: string;
  description: string;
  icon: typeof CheckCircle2;
  ring: string;
  iconBg: string;
  iconColor: string;
  onClick: () => void;
}

const samples: Sample[] = [
  {
    kind: 'success',
    title: 'Success',
    description: 'Operation completed without issues.',
    icon: CheckCircle2,
    ring: 'ring-emerald-200',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    onClick: fireSuccess,
  },
  {
    kind: 'error',
    title: 'Error',
    description: 'Something went wrong, action failed.',
    icon: XCircle,
    ring: 'ring-rose-200',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
    onClick: fireError,
  },
  {
    kind: 'info',
    title: 'Info',
    description: 'Neutral message providing context.',
    icon: Info,
    ring: 'ring-sky-200',
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
    onClick: fireInfo,
  },
  {
    kind: 'warning',
    title: 'Warning',
    description: 'Action needs attention but is not fatal.',
    icon: AlertTriangle,
    ring: 'ring-amber-200',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    onClick: fireWarning,
  },
];
</script>

<template>
  <div class="space-y-6">
    <Card>
      <CardHeader>
        <CardTitle>Toast playground</CardTitle>
        <CardDescription>
          Trigger each toast kind. Powered by <code>useToast()</code> + <code>vue-sonner</code>.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div class="grid gap-4 sm:grid-cols-2">
          <button
            v-for="sample in samples"
            :key="sample.kind"
            type="button"
            :class="[
              'group flex items-start gap-4 rounded-lg border bg-card p-4 text-left ring-1 ring-inset transition hover:-translate-y-0.5 hover:shadow-md',
              sample.ring,
            ]"
            @click="sample.onClick"
          >
            <span
              :class="['grid size-10 shrink-0 place-items-center rounded-md', sample.iconBg]"
            >
              <component :is="sample.icon" :class="['size-5', sample.iconColor]" />
            </span>
            <div class="min-w-0">
              <p class="font-semibold capitalize">{{ sample.title }}</p>
              <p class="text-sm text-muted-foreground">{{ sample.description }}</p>
              <code class="mt-2 inline-block text-xs text-primary-600">
                useToast().{{ sample.kind }}('…')
              </code>
            </div>
          </button>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>With action</CardTitle>
        <CardDescription>Toast with an inline action button (e.g. Undo).</CardDescription>
      </CardHeader>
      <CardContent>
        <Button @click="fireWithAction">Trigger success + Undo action</Button>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>Usage</CardTitle>
      </CardHeader>
      <CardContent>
        <pre class="overflow-x-auto rounded-md bg-muted p-4 text-xs leading-relaxed"><code>import { useToast } from '@/hooks/useToast';

const toast = useToast();

toast.success('Saved', { description: 'Changes persisted.' });
toast.error('Failed', { description: 'Try again.' });
toast.info('Heads up', { description: 'New version available.' });
toast.warning('Careful', { description: 'Session ending soon.' });

toast.success('Archived', {
  action: { label: 'Undo', onClick: () =&gt; toast.info('Restored') },
});</code></pre>
      </CardContent>
    </Card>
  </div>
</template>
