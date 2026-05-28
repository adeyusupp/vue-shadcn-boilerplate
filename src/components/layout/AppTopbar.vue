<script setup lang="ts">
import { Button } from '@/components/ui-kit/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui-kit/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui-kit/avatar';
import { SidebarTrigger } from '@/components/ui-kit/sidebar';
import { ChevronRight, LogOut, User, Sun, Moon } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const auth = useAuthStore();
const { signOut } = useAuth();
const { isDark, toggle } = useTheme();
const route = useRoute();

const initials = computed(() => {
  const name = auth.user?.name ?? '';
  return name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase() || 'P';
});

const segmentLabels: Record<string, string> = {
  users: 'Users',
  starwars: 'Star Wars',
  characters: 'Characters',
  profile: 'Profile',
  auth: 'Auth',
  examples: 'Examples',
  button: 'Button',
  toast: 'Toast',
  dialog: 'Dialog',
  form: 'Form',
  'date-picker': 'Date Picker',
  combobox: 'Combobox',
  input: 'Input',
  select: 'Select',
  card: 'Card',
  'confirm-dialog': 'Confirm Dialog',
  'sign-in': 'Sign In',
  'sign-up': 'Sign Up',
  'forgot-password': 'Forgot Password',
};

function labelFor(segment: string): string {
  if (segmentLabels[segment]) return segmentLabels[segment];
  return segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

interface Crumb {
  label: string;
  to: string;
  current: boolean;
}

const crumbs = computed<Crumb[]>(() => {
  const segments = route.path.split('/').filter(Boolean);
  const list: Crumb[] = [{ label: 'Home', to: '/', current: segments.length === 0 }];
  segments.forEach((seg, i) => {
    list.push({
      label: labelFor(seg),
      to: '/' + segments.slice(0, i + 1).join('/'),
      current: i === segments.length - 1,
    });
  });
  return list;
});

const pageTitle = computed(() => {
  const fromMeta = route.meta.title as string | undefined;
  if (fromMeta) return fromMeta;
  const last = crumbs.value.at(-1);
  return last?.label ?? 'Dashboard';
});

const userRole = computed(() => auth.user?.role ?? 'Petugas');
const userUnit = computed(() => 'KC Jakarta Sudirman');
</script>

<template>
  <header
    class="sticky top-0 z-30 flex items-center gap-4 border-b bg-background px-6 py-4 backdrop-blur"
  >
    <SidebarTrigger class="size-10 text-muted-foreground" />

    <div class="min-w-0 flex-1">
      <h1 class="truncate text-xl font-bold tracking-tight text-primary-700">
        {{ pageTitle }}
      </h1>
      <nav class="mt-0.5 flex flex-wrap items-center gap-1 text-xs text-primary-600">
        <template v-for="(crumb, i) in crumbs" :key="crumb.to">
          <ChevronRight v-if="i > 0" class="size-3 text-primary-400" aria-hidden="true" />
          <RouterLink
            v-if="!crumb.current"
            :to="crumb.to"
            class="hover:underline"
          >
            {{ crumb.label }}
          </RouterLink>
          <span v-else class="text-primary-700 font-medium">{{ crumb.label }}</span>
        </template>
      </nav>
    </div>

    <div class="ml-auto flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        class="size-10 text-muted-foreground"
        @click="toggle()"
      >
        <Sun v-if="isDark" class="size-5" />
        <Moon v-else class="size-5" />
      </Button>
      <div class="mx-2 h-8 w-px bg-border" aria-hidden="true" />

      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" class="h-12 gap-2.5 px-2">
            <Avatar class="size-9">
              <AvatarFallback class="bg-primary-100 font-semibold text-primary-700">
                {{ initials }}
              </AvatarFallback>
            </Avatar>
            <div class="hidden text-left leading-tight md:block">
              <p class="text-sm font-semibold capitalize text-foreground">{{ userRole }}</p>
              <p class="text-xs text-muted-foreground">{{ userUnit }}</p>
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" class="w-56">
          <DropdownMenuLabel>{{ auth.user?.email }}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <User class="mr-2 size-4" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem @click="signOut()">
            <LogOut class="mr-2 size-4" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </header>
</template>
