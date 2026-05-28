<script setup lang="ts">
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import * as z from 'zod';
import { RouterLink } from 'vue-router';

import AuthPanel from '@/components/auth/AuthPanel.vue';
import { Button } from '@/components/ui-kit/button';
import { Input } from '@/components/ui-kit/input';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui-kit/form';
import { useAuth } from '@/hooks/useAuth';

const schema = toTypedSchema(
  z.object({
    name: z.string().min(2, 'Minimal 2 karakter'),
    email: z.string().email('Email tidak valid'),
    password: z.string().min(8, 'Minimal 8 karakter'),
  }),
);

const { handleSubmit } = useForm({ validationSchema: schema });
const { signUp } = useAuth();
const onSubmit = handleSubmit((values) => signUp.mutate(values));
</script>

<template>
  <AuthPanel title="Create account" subtitle="Get started with your new workspace.">
    <form class="space-y-4" @submit="onSubmit">
      <FormField v-slot="{ componentField }" name="name">
        <FormItem>
          <FormLabel>Full name</FormLabel>
          <FormControl>
            <Input placeholder="Jane Doe" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField v-slot="{ componentField }" name="email">
        <FormItem>
          <FormLabel>Email</FormLabel>
          <FormControl>
            <Input type="email" placeholder="you@example.com" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField v-slot="{ componentField }" name="password">
        <FormItem>
          <FormLabel>Password</FormLabel>
          <FormControl>
            <Input type="password" placeholder="••••••••" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <Button type="submit" class="w-full" :disabled="signUp.isPending.value">
        {{ signUp.isPending.value ? 'Creating…' : 'Create account' }}
      </Button>
    </form>
    <p class="text-center text-sm text-muted-foreground">
      Already have an account?
      <RouterLink to="/auth/sign-in" class="font-medium text-primary-600 hover:underline">
        Sign in
      </RouterLink>
    </p>
  </AuthPanel>
</template>
