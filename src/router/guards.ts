import type { NavigationGuardWithThis } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

export const authGuard: NavigationGuardWithThis<undefined> = (to) => {
  const auth = useAuthStore();
  const layout = (to.meta.layout as string | undefined) ?? 'default';

  if (layout === 'default' && !auth.isAuthenticated) {
    return { path: '/auth/sign-in', query: { redirect: to.fullPath } };
  }
  if (layout === 'auth' && auth.isAuthenticated) {
    return { path: '/' };
  }
  return true;
};
