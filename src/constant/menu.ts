import type { Component } from 'vue';
import {
  LayoutDashboard,
  Users,
  Rocket,
  UserCircle,
  Bell,
  MessageSquare,
  ClipboardList,
  CalendarDays,
  Search,
  Sparkles,
  MousePointerClick,
  Type,
  ListChecks,
  LayoutGrid,
  CircleAlert,
} from 'lucide-vue-next';

export interface MenuItem {
  title: string;
  icon?: Component;
  path?: string;
  children?: MenuItem[];
}

export const sidebarMenu: MenuItem[] = [
  { title: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { title: 'Users', icon: Users, path: '/users' },
  {
    title: 'Examples',
    icon: Sparkles,
    children: [
      { title: 'Button', icon: MousePointerClick, path: '/examples/button' },
      { title: 'Input', icon: Type, path: '/examples/input' },
      { title: 'Select', icon: ListChecks, path: '/examples/select' },
      { title: 'Card', icon: LayoutGrid, path: '/examples/card' },
      { title: 'Toast', icon: Bell, path: '/examples/toast' },
      { title: 'Dialog', icon: MessageSquare, path: '/examples/dialog' },
      { title: 'Confirm Dialog', icon: CircleAlert, path: '/examples/confirm-dialog' },
      { title: 'Form', icon: ClipboardList, path: '/examples/form' },
      { title: 'Date Picker', icon: CalendarDays, path: '/examples/date-picker' },
      { title: 'Combobox', icon: Search, path: '/examples/combobox' },
    ],
  },
  { title: 'Star Wars', icon: Rocket, path: '/starwars/characters' },
  { title: 'Public Profile', icon: UserCircle, path: '/profile' },
];

export const topbarMenu: MenuItem[] = [
  { title: 'Help', path: '/help' },
  { title: 'Docs', path: '/docs' },
];
