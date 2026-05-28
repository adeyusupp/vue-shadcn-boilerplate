<script setup lang="ts">
import AppSidebar from '@/components/AppSidebar.vue';
import AppTopbar from '@/components/layout/AppTopbar.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import { SidebarInset, SidebarProvider } from '@/components/ui-kit/sidebar';
import { useBodyClass } from '@/hooks/useBodyClass';

useBodyClass('layout-default');
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <AppTopbar />
      <main class="flex-1 p-6">
        <slot />
      </main>
      <AppFooter />
    </SidebarInset>
  </SidebarProvider>
</template>
