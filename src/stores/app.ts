import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAppStore = defineStore('app', () => {
  const sidebarOpen = ref(true);
  const pageTitle = ref('');

  function toggleSidebar() {
    sidebarOpen.value = !sidebarOpen.value;
  }

  function setPageTitle(title: string) {
    pageTitle.value = title;
  }

  return { sidebarOpen, pageTitle, toggleSidebar, setPageTitle };
});
