import { useMutation } from '@tanstack/vue-query';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useToast } from '@/hooks/useToast';
import * as authApi from '@/api/auth';
import type { SignInPayload, SignUpPayload } from '@/types/user';

export function useAuth() {
  const store = useAuthStore();
  const router = useRouter();
  const route = useRoute();
  const toast = useToast();

  const signIn = useMutation({
    mutationFn: (payload: SignInPayload) => authApi.signIn(payload),
    onSuccess: (data) => {
      store.setSession(data);
      toast.success('Welcome back', { description: data.user.email });
      const raw = route.query.redirect;
      const redirect =
        typeof raw === 'string' ? raw : Array.isArray(raw) && typeof raw[0] === 'string' ? raw[0] : '/';
      void router.push(redirect);
    },
    onError: (err: Error) => toast.error('Sign in failed', { description: err.message }),
  });

  const signUp = useMutation({
    mutationFn: (payload: SignUpPayload) => authApi.signUp(payload),
    onSuccess: (data) => {
      store.setSession(data);
      toast.success('Account created', { description: data.user.email });
      void router.push('/');
    },
    onError: (err: Error) => toast.error('Sign up failed', { description: err.message }),
  });

  const forgotPassword = useMutation({
    mutationFn: (email: string) => authApi.forgotPassword(email),
    onSuccess: () => toast.success('Reset link sent', { description: 'Check your inbox' }),
    onError: (err: Error) => toast.error('Request failed', { description: err.message }),
  });

  function signOut() {
    store.clear();
    toast.info('Signed out');
    void router.push('/auth/sign-in');
  }

  return { signIn, signUp, forgotPassword, signOut };
}
