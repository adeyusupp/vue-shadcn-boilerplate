<script setup lang="ts">
import { ref } from 'vue';
import AppInput from '@/components/ui/AppInput.vue';
import AppCard from '@/components/ui/AppCard.vue';
import { Mail, Lock, Search, User } from 'lucide-vue-next';

const text = ref('');
const email = ref('');
const password = ref('');
const amount = ref('');
const weight = ref('');
const search = ref('');
const withError = ref('budi');
</script>

<template>
  <div class="space-y-6">
    <AppCard title="Basic" description="Standalone input with label + hint + error.">
      <div class="grid gap-4 sm:grid-cols-2">
        <AppInput v-model="text" label="Full name" placeholder="Budi Santoso" required />
        <AppInput
          v-model="email"
          type="email"
          label="Email"
          hint="We'll never share your email."
          placeholder="you@example.com"
          :icon-left="Mail"
        />
        <AppInput
          v-model="password"
          type="password"
          label="Password"
          :icon-left="Lock"
          placeholder="••••••••"
        />
        <AppInput
          v-model="search"
          type="search"
          label="Search"
          :icon-left="Search"
          placeholder="Search anything…"
        />
      </div>
    </AppCard>

    <AppCard title="Prefix & suffix" description="Use for currency, units, etc.">
      <div class="grid gap-4 sm:grid-cols-2">
        <AppInput v-model="amount" type="number" label="Amount" prefix="Rp" placeholder="0" />
        <AppInput v-model="weight" type="number" label="Weight" suffix="kg" placeholder="0" />
      </div>
    </AppCard>

    <AppCard title="States">
      <div class="grid gap-4 sm:grid-cols-2">
        <AppInput
          v-model="withError"
          label="Username"
          :icon-left="User"
          error="Username sudah dipakai."
        />
        <AppInput label="Disabled" model-value="Read-only" disabled />
      </div>
    </AppCard>

    <AppCard title="Props">
      <pre class="overflow-x-auto rounded-md bg-muted p-4 text-xs"><code>interface Props {
  modelValue?: string | number;
  type?: 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url' | 'date';
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  iconLeft?: Component;
  iconRight?: Component;
  prefix?: string;
  suffix?: string;
  fullWidth?: boolean;
  class?: HTMLAttributes['class'];
  inputClass?: HTMLAttributes['class'];
  id?: string;
}</code></pre>
    </AppCard>
  </div>
</template>
