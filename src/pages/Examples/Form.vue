<script setup lang="ts">
import { onMounted } from 'vue';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import * as z from 'zod';

import AppButton from '@/components/ui/AppButton.vue';
import AppCard from '@/components/ui/AppCard.vue';
import AppFormField from '@/components/ui/AppFormField.vue';
import AppSelect from '@/components/ui/AppSelect.vue';
import { Input } from '@/components/ui-kit/input';
import { Textarea } from '@/components/ui-kit/textarea';
import { Checkbox } from '@/components/ui-kit/checkbox';
import { Switch } from '@/components/ui-kit/switch';
import { useToast } from '@/hooks/useToast';

const toast = useToast();

const schema = z
  .object({
    name: z.string().min(2, 'Minimal 2 karakter').max(80, 'Maksimal 80 karakter'),
    email: z.string().email('Email tidak valid'),
    age: z.coerce
      .number({ invalid_type_error: 'Harus angka' })
      .int('Harus bilangan bulat')
      .min(17, 'Minimal 17 tahun')
      .max(120, 'Maksimal 120 tahun'),
    role: z.enum(['admin', 'manager', 'staff'], {
      errorMap: () => ({ message: 'Pilih role' }),
    }),
    bio: z.string().max(280, 'Maksimal 280 karakter').optional().default(''),
    password: z
      .string()
      .min(8, 'Minimal 8 karakter')
      .regex(/[A-Z]/, 'Harus ada huruf kapital')
      .regex(/[0-9]/, 'Harus ada angka'),
    confirmPassword: z.string(),
    newsletter: z.boolean().default(false),
    acceptTerms: z.literal(true, {
      errorMap: () => ({ message: 'Wajib disetujui' }),
    }),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Konfirmasi password tidak cocok',
    path: ['confirmPassword'],
  });

type FormValues = z.infer<typeof schema>;

const { handleSubmit, resetForm, setErrors, isSubmitting } = useForm<FormValues>({
  validationSchema: toTypedSchema(schema),
  validateOnMount: false,
});

onMounted(() => setErrors({}));

const onSubmit = handleSubmit(async (values) => {
  await new Promise((r) => setTimeout(r, 600));
  toast.success('Form submitted', {
    description: `${values.name} • ${values.email}`,
  });
  resetForm();
});

function handleReset() {
  resetForm();
  setErrors({});
}

const roleOptions = [
  { label: 'Admin', value: 'admin' },
  { label: 'Manager', value: 'manager' },
  { label: 'Staff', value: 'staff' },
];
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-start">
    <AppCard
      title="Create user"
      description="Form pakai vee-validate + zod, dirakit dengan AppFormField (less boilerplate)."
    >
      <form class="space-y-5" @submit.prevent="onSubmit">
        <AppFormField v-slot="{ componentField }" name="name" label="Nama lengkap" required>
          <Input placeholder="Budi Santoso" v-bind="componentField" />
        </AppFormField>

        <AppFormField v-slot="{ componentField }" name="email" label="Email" required>
          <Input type="email" placeholder="budi@example.com" v-bind="componentField" />
        </AppFormField>

        <div class="grid gap-5 sm:grid-cols-2">
          <AppFormField
            v-slot="{ componentField }"
            name="age"
            label="Umur"
            description="Harus 17 tahun atau lebih."
          >
            <Input type="number" placeholder="25" v-bind="componentField" />
          </AppFormField>

          <AppFormField
            v-slot="{ value, handleChange }"
            name="role"
            label="Role"
            description="Pilih akses user."
          >
            <AppSelect
              :model-value="value as string | undefined"
              :options="roleOptions"
              placeholder="Pilih role"
              full-width
              @update:model-value="handleChange"
            />
          </AppFormField>
        </div>

        <AppFormField
          v-slot="{ componentField }"
          name="bio"
          label="Bio"
          description="Maksimal 280 karakter."
        >
          <Textarea rows="3" placeholder="Tell us something…" v-bind="componentField" />
        </AppFormField>

        <AppFormField
          v-slot="{ componentField }"
          name="password"
          label="Password"
          description="Min 8 char, 1 kapital, 1 angka."
        >
          <Input type="password" placeholder="••••••••" v-bind="componentField" />
        </AppFormField>

        <AppFormField v-slot="{ componentField }" name="confirmPassword" label="Konfirmasi password">
          <Input type="password" placeholder="••••••••" v-bind="componentField" />
        </AppFormField>

        <AppFormField v-slot="{ value, handleChange }" name="newsletter">
          <div class="flex items-center justify-between rounded-md border p-3">
            <div>
              <p class="text-sm font-medium">Subscribe to newsletter</p>
              <p class="text-xs text-muted-foreground">Receive product updates monthly.</p>
            </div>
            <Switch :model-value="!!value" @update:model-value="handleChange" />
          </div>
        </AppFormField>

        <AppFormField v-slot="{ value, handleChange }" name="acceptTerms">
          <div class="flex items-start gap-3 rounded-md border p-3">
            <Checkbox :model-value="!!value" @update:model-value="handleChange" />
            <div>
              <p class="text-sm font-medium">Saya setuju Terms &amp; Conditions</p>
              <p class="text-xs text-muted-foreground">Wajib dicentang untuk submit.</p>
            </div>
          </div>
        </AppFormField>

        <div class="flex justify-end gap-2 border-t pt-4">
          <AppButton type="button" variant="outline" :disabled="isSubmitting" @click="handleReset">
            Reset
          </AppButton>
          <AppButton type="submit" :loading="isSubmitting" loading-text="Submitting…">
            Submit
          </AppButton>
        </div>
      </form>
    </AppCard>

    <AppCard
      title="Zod schema"
      description="Single source of truth — schema drives both types &amp; runtime validation."
    >
      <pre class="overflow-x-auto rounded-md bg-muted p-3 text-xs leading-relaxed"><code>const schema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  age: z.coerce.number().int().min(17).max(120),
  role: z.enum(['admin','manager','staff']),
  bio: z.string().max(280).optional(),
  password: z.string()
    .min(8)
    .regex(/[A-Z]/)
    .regex(/[0-9]/),
  confirmPassword: z.string(),
  newsletter: z.boolean(),
  acceptTerms: z.literal(true),
}).refine(
  (d) =&gt; d.password === d.confirmPassword,
  { message: '...', path: ['confirmPassword'] },
);

type FormValues = z.infer&lt;typeof schema&gt;;</code></pre>
    </AppCard>
  </div>
</template>
