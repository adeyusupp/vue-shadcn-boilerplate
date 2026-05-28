import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { authGuard } from './guards';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/pages/Dashboard.vue'),
    meta: { layout: 'default', title: 'Dashboard' },
  },
  {
    path: '/users',
    name: 'users',
    component: () => import('@/pages/Users/List.vue'),
    meta: { layout: 'default', title: 'Users' },
  },
  {
    path: '/examples/button',
    name: 'example-button',
    component: () => import('@/pages/Examples/Button.vue'),
    meta: { layout: 'default', title: 'Button Examples' },
  },
  {
    path: '/examples/toast',
    name: 'example-toast',
    component: () => import('@/pages/Examples/Toast.vue'),
    meta: { layout: 'default', title: 'Toast Examples' },
  },
  {
    path: '/examples/dialog',
    name: 'example-dialog',
    component: () => import('@/pages/Examples/Dialog.vue'),
    meta: { layout: 'default', title: 'Dialog Examples' },
  },
  {
    path: '/examples/form',
    name: 'example-form',
    component: () => import('@/pages/Examples/Form.vue'),
    meta: { layout: 'default', title: 'Form Examples' },
  },
  {
    path: '/examples/date-picker',
    name: 'example-date-picker',
    component: () => import('@/pages/Examples/DatePicker.vue'),
    meta: { layout: 'default', title: 'Date Picker Examples' },
  },
  {
    path: '/examples/combobox',
    name: 'example-combobox',
    component: () => import('@/pages/Examples/Combobox.vue'),
    meta: { layout: 'default', title: 'Combobox Examples' },
  },
  {
    path: '/examples/input',
    name: 'example-input',
    component: () => import('@/pages/Examples/Input.vue'),
    meta: { layout: 'default', title: 'Input Examples' },
  },
  {
    path: '/examples/select',
    name: 'example-select',
    component: () => import('@/pages/Examples/Select.vue'),
    meta: { layout: 'default', title: 'Select Examples' },
  },
  {
    path: '/examples/card',
    name: 'example-card',
    component: () => import('@/pages/Examples/Card.vue'),
    meta: { layout: 'default', title: 'Card Examples' },
  },
  {
    path: '/examples/confirm-dialog',
    name: 'example-confirm-dialog',
    component: () => import('@/pages/Examples/ConfirmDialog.vue'),
    meta: { layout: 'default', title: 'Confirm Dialog Examples' },
  },
  {
    path: '/starwars/characters',
    name: 'starwars-characters',
    component: () => import('@/pages/Starwars/Characters.vue'),
    meta: { layout: 'default', title: 'Star Wars Characters' },
  },
  {
    path: '/auth/sign-in',
    name: 'sign-in',
    component: () => import('@/pages/Auth/SignIn.vue'),
    meta: { layout: 'auth', title: 'Sign in' },
  },
  {
    path: '/auth/sign-up',
    name: 'sign-up',
    component: () => import('@/pages/Auth/SignUp.vue'),
    meta: { layout: 'auth', title: 'Sign up' },
  },
  {
    path: '/auth/forgot-password',
    name: 'forgot-password',
    component: () => import('@/pages/Auth/ForgotPassword.vue'),
    meta: { layout: 'auth', title: 'Forgot password' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFound.vue'),
    meta: { layout: 'default', title: 'Not found' },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(authGuard);

router.afterEach((to) => {
  const base = 'Vue Shadcn';
  document.title = to.meta.title ? `${to.meta.title} • ${base}` : base;
});

export default router;
