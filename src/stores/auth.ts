import { defineStore } from 'pinia';
import { computed } from 'vue';
import { useStorage } from '@vueuse/core';
import type { AuthUser } from '@/types/user';

export const useAuthStore = defineStore('auth', () => {
  const token = useStorage<string | null>('auth.token', null);
  const user = useStorage<AuthUser | null>('auth.user', null, localStorage, {
    serializer: {
      read: (raw) => (raw ? (JSON.parse(raw) as AuthUser) : null),
      write: (val) => JSON.stringify(val),
    },
  });

  const isAuthenticated = computed(() => !!token.value);

  function setSession(payload: { token: string; user: AuthUser }) {
    token.value = payload.token;
    user.value = payload.user;
  }

  function clear() {
    token.value = null;
    user.value = null;
  }

  return { token, user, isAuthenticated, setSession, clear };
});
