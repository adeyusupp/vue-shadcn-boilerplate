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

const schema = toTypedSchema(z.object({ email: z.string().email('Email tidak valid') }));
const { handleSubmit } = useForm({ validationSchema: schema });
const { forgotPassword } = useAuth();
const onSubmit = handleSubmit((values) => forgotPassword.mutate(values.email));
</script>

<template>
  <AuthPanel title="Reset password" subtitle="We'll send you a link to reset your password.">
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
      <Button type="submit" class="w-full" :disabled="forgotPassword.isPending.value">
        {{ forgotPassword.isPending.value ? 'Sending…' : 'Send reset link' }}
      </Button>
    </form>
    <p class="text-center text-sm text-muted-foreground">
      <RouterLink to="/auth/sign-in" class="font-medium text-primary-600 hover:underline">
        Back to sign in
      </RouterLink>
    </p>
  </AuthPanel>
</template>
