<script setup lang="ts">
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui-kit/form';

interface Props {
  name: string;
  label?: string;
  description?: string;
  required?: boolean;
}

defineProps<Props>();
</script>

<template>
  <FormField v-slot="{ componentField, value, handleChange, errorMessage, meta }" :name="name">
    <FormItem>
      <FormLabel v-if="label">
        {{ label }}
        <span v-if="required" class="text-destructive">*</span>
      </FormLabel>
      <FormControl>
        <slot
          v-bind="{ componentField, value, handleChange, errorMessage, meta }"
          :component-field="componentField"
        />
      </FormControl>
      <FormDescription v-if="description">{{ description }}</FormDescription>
      <FormMessage />
    </FormItem>
  </FormField>
</template>
