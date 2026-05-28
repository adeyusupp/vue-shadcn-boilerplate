import http from './axios';
import type { SignInPayload, SignUpPayload, AuthResponse } from '@/types/user';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

function mockAuth(email: string, name = 'Demo User'): AuthResponse {
  return {
    token: `mock-token-${Date.now()}`,
    user: {
      id: 'u-demo',
      email,
      name,
      role: 'admin',
    },
  };
}

export async function signIn(payload: SignInPayload): Promise<AuthResponse> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 400));
    return mockAuth(payload.email);
  }
  const res = await http.post<AuthResponse>('/auth/sign-in', payload);
  return res.data;
}

export async function signUp(payload: SignUpPayload): Promise<AuthResponse> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 400));
    return mockAuth(payload.email, payload.name);
  }
  const res = await http.post<AuthResponse>('/auth/sign-up', payload);
  return res.data;
}

export async function forgotPassword(email: string): Promise<{ ok: true }> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 400));
    return { ok: true };
  }
  await http.post('/auth/forgot-password', { email });
  return { ok: true };
}
