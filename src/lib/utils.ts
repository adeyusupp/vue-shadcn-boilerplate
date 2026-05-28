import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function valueUpdater<T extends ((val: T) => unknown) | unknown>(
  updaterOrValue: T,
  ref: { value: unknown },
) {
  ref.value = typeof updaterOrValue === 'function'
    ? (updaterOrValue as (val: unknown) => unknown)(ref.value)
    : updaterOrValue;
}
