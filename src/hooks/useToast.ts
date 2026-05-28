import { toast } from 'vue-sonner';

export type ToastKind = 'success' | 'error' | 'info' | 'warning';

export interface ToastOptions {
  description?: string;
  duration?: number;
  action?: { label: string; onClick: () => void };
}

function show(kind: ToastKind, message: string, opts: ToastOptions = {}) {
  return toast[kind](message, opts);
}

export function useToast() {
  return {
    success: (msg: string, opts?: ToastOptions) => show('success', msg, opts),
    error: (msg: string, opts?: ToastOptions) => show('error', msg, opts),
    info: (msg: string, opts?: ToastOptions) => show('info', msg, opts),
    warning: (msg: string, opts?: ToastOptions) => show('warning', msg, opts),
    dismiss: (id?: string | number) => toast.dismiss(id),
  };
}
