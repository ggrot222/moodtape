import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useToastStore } from './toastStore';

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<'light' | 'dark'>('dark');

  const initTheme = () => {
    const saved = localStorage.getItem('moodtape_theme') as 'light' | 'dark' | null;
    if (saved) {
      theme.value = saved;
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      theme.value = prefersDark ? 'dark' : 'light';
    }
    applyTheme();
  };

  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
    localStorage.setItem('moodtape_theme', theme.value);
    applyTheme();

    const toastStore = useToastStore();
    if (theme.value === 'dark') {
      toastStore.showToast('Темная тема включена', 'info');
    } else {
      toastStore.showToast('Светлая тема включена', 'info');
    }
  };

  const applyTheme = () => {
    const root = document.documentElement;
    if (theme.value === 'light') {
      root.setAttribute('data-theme', 'light');
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.setAttribute('data-theme', 'dark');
      root.classList.add('dark');
      root.classList.remove('light');
    }
  };

  return {
    theme,
    toggleTheme,
    initTheme
  };
});
