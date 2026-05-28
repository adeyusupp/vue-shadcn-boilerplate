import { useDark, useToggle } from '@vueuse/core';

const isDark = useDark({
  storageKey: 'theme.dark',
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: '',
});

const toggle = useToggle(isDark);

export function useTheme() {
  return { isDark, toggle };
}
