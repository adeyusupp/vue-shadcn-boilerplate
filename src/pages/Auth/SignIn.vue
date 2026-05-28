<script setup lang="ts">
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import * as z from 'zod';
import { RouterLink } from 'vue-router';

import AuthPanel from '@/components/auth/AuthPanel.vue';
import SocialButtons from '@/components/auth/SocialButtons.vue';
import DividerOr from '@/components/auth/DividerOr.vue';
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
    email: z.string().email('Email tidak valid'),
    password: z.string().min(8, 'Minimal 8 karakter'),
  }),
);

const { handleSubmit } = useForm({ validationSchema: schema });
const { signIn } = useAuth();

const onSubmit = handleSubmit((values) => signIn.mutate(values));
</script>

<template>
  <AuthPanel title="Welcome back" subtitle="Sign in to continue to your dashboard.">
    <SocialButtons />
    <DividerOr />
    <form class="space-y-4" @submit="onSubmit">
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
          <div class="flex items-center justify-between">
            <FormLabel>Password</FormLabel>
            <RouterLink
              to="/auth/forgot-password"
              class="text-xs text-primary-600 hover:underline"
            >
              Forgot password?
            </RouterLink>
          </div>
          <FormControl>
            <Input type="password" placeholder="••••••••" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <Button type="submit" class="w-full" :disabled="signIn.isPending.value">
        {{ signIn.isPending.value ? 'Signing in…' : 'Sign in' }}
      </Button>
    </form>
    <p class="text-center text-sm text-muted-foreground">
      Don't have an account?
      <RouterLink to="/auth/sign-up" class="font-medium text-primary-600 hover:underline">
        Sign up
      </RouterLink>
    </p>
  </AuthPanel>
</template>
