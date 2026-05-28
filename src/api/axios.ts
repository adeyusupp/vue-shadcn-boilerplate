import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
});

http.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const { useAuthStore } = await import('@/stores/auth');
  const auth = useAuthStore();
  if (auth.token) {
    config.headers.set('Authorization', `Bearer ${auth.token}`);
  }
  return config;
});

http.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      const { useAuthStore } = await import('@/stores/auth');
      const { default: router } = await import('@/router');
      const auth = useAuthStore();
      auth.clear();
      const redirect = router.currentRoute.value.fullPath;
      void router.push({ path: '/auth/sign-in', query: { redirect } });
    }
    return Promise.reject(error);
  },
);

export default http;
