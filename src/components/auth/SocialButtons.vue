<script setup lang="ts">
import { Button } from '@/components/ui-kit/button';
import { Github, Mail } from 'lucide-vue-next';
</script>

<template>
  <div class="grid grid-cols-2 gap-2">
    <Button variant="outline" type="button">
      <Github class="mr-2 size-4" />
      GitHub
    </Button>
    <Button variant="outline" type="button">
      <Mail class="mr-2 size-4" />
      Google
    </Button>
  </div>
</template>
