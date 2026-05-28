<script setup lang="ts">
import { computed } from 'vue';
import type { SidebarProps } from '@/components/ui-kit/sidebar';
import { Box } from '@lucide/vue';
import { RouterLink } from 'vue-router';

import NavMain from '@/components/NavMain.vue';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui-kit/sidebar';

import { sidebarMenu } from '@/constant/menu';
import { useRoute } from 'vue-router';

const props = withDefaults(defineProps<SidebarProps>(), {
  collapsible: 'icon',
});

const route = useRoute();

function pathMatches(path: string | undefined): boolean {
  if (!path) return false;
  if (path === '/') return route.path === '/';
  return route.path === path || route.path.startsWith(`${path}/`);
}

const navMain = computed(() =>
  sidebarMenu.map((item) => ({
    title: item.title,
    url: item.path ?? '#',
    icon: item.icon as never,
    isActive: item.children?.length
      ? item.children.some((c) => pathMatches(c.path))
      : pathMatches(item.path),
    items: item.children?.map((c) => ({
      title: c.title,
      url: c.path ?? '#',
      isActive: pathMatches(c.path),
    })),
  })),
);

</script>

<template>
  <Sidebar v-bind="props">
    <SidebarHeader>
      <RouterLink
        to="/"
        class="flex h-12 items-center gap-3 rounded-md px-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
      >
        <div
          class="bg-sidebar-primary text-sidebar-primary-foreground grid size-8 shrink-0 place-items-center rounded-lg"
        >
          <Box class="size-4" />
        </div>
        <div
          class="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden"
        >
          <span class="truncate font-semibold">Vue Shadcn</span>
          <span class="truncate text-xs opacity-80">Boilerplate</span>
        </div>
      </RouterLink>
    </SidebarHeader>
    <SidebarContent>
      <NavMain :items="navMain" />
    </SidebarContent>
    <SidebarRail />
  </Sidebar>
</template>
