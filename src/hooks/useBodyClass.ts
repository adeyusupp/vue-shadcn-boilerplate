import { onMounted, onBeforeUnmount } from 'vue';

export function useBodyClass(className: string) {
  onMounted(() => document.body.classList.add(className));
  onBeforeUnmount(() => document.body.classList.remove(className));
}
