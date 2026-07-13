<template>
  <header class="app-header">
    <!-- Brand logo -->
    <router-link to="/" class="brand-link">
      <div class="logo-box">
        <MusicIcon class="logo-icon" />
      </div>
      <div class="brand-text">
        <h1 class="brand-name">
          Moodtape
        </h1>
        <span class="brand-tag">
          {{ i18nStore.t('brand.tag') }}
        </span>
      </div>
    </router-link>
    <nav class="desktop-nav">
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        v-slot="{ isActive }"
      >
        <button
          :class="[
            'nav-button',
            { 'is-active': isActive }
          ]"
        >
          <component :is="item.icon" class="nav-icon" />
          <span>{{ item.label }}</span>
        </button>
      </router-link>
    </nav>
    <div class="header-actions">
      <button
        @click="i18nStore.toggleLocale"
        class="lang-toggle"
        :title="i18nStore.t('header.switchLanguage')"
      >
        <GlobeIcon class="toggle-icon-svg" />
        <span class="lang-text">{{ i18nStore.currentLocale.toUpperCase() }}</span>
      </button>
      <button
        @click="themeStore.toggleTheme"
        class="theme-toggle"
        :title="themeStore.theme === 'dark' ? 'Переключить на светлую тему' : 'Переключить на темную тему'"
      >
        <SunIcon v-if="themeStore.theme === 'dark'" class="toggle-icon-svg" />
        <MoonIcon v-else class="toggle-icon-svg" />
      </button>
    </div>
    <button
      @click="mobileOpen = !mobileOpen"
      class="mobile-toggle"
    >
      <MenuIcon v-if="!mobileOpen" class="toggle-icon" />
      <XIcon v-else class="toggle-icon" />
    </button>
    <div
      v-if="mobileOpen"
      class="mobile-menu"
    >
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        @click="mobileOpen = false"
        v-slot="{ isActive }"
        class="mobile-link"
      >
        <button
          :class="[
            'mobile-nav-button',
            { 'is-active': isActive }
          ]"
        >
          <component :is="item.icon" class="nav-icon" />
          <span>{{ item.label }}</span>
        </button>
      </router-link>
      <button
        @click="i18nStore.toggleLocale"
        class="mobile-nav-button mobile-lang-btn"
      >
        <GlobeIcon class="nav-icon" />
        <span>{{ i18nStore.t('header.languageLabel') }}</span>
      </button>
      <button
        @click="themeStore.toggleTheme"
        class="mobile-nav-button mobile-theme-btn"
      >
        <SunIcon v-if="themeStore.theme === 'dark'" class="nav-icon" />
        <MoonIcon v-else class="nav-icon" />
        <span>{{ themeStore.theme === 'dark' ? 'Светлая тема' : 'Темная тема' }}</span>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  Music as MusicIcon,
  Home as HomeIcon,
  Library as LibraryIcon,
  ListMusic as PlaylistsIcon,
  BarChart3 as StatsIcon,
  Menu as MenuIcon,
  X as XIcon,
  Sun as SunIcon,
  Moon as MoonIcon,
  Globe as GlobeIcon
} from 'lucide-vue-next';
import { useThemeStore } from '../../app/stores/themeStore';
import { useI18nStore } from '../../app/stores/i18nStore';

const themeStore = useThemeStore();
const i18nStore = useI18nStore();
const mobileOpen = ref(false);

interface NavItem {
  label: string;
  path: string;
  icon: any;
}

const navItems = computed<NavItem[]>(() => [
  { label: i18nStore.t('nav.home'), path: '/', icon: HomeIcon },
  { label: i18nStore.t('nav.library'), path: '/library', icon: LibraryIcon },
  { label: i18nStore.t('nav.playlists'), path: '/playlists', icon: PlaylistsIcon },
  { label: i18nStore.t('nav.stats'), path: '/stats', icon: StatsIcon }
]);
</script>

<style scoped lang="scss">
.app-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background-color: var(--header-bg);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-color);
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 768px) {
    padding: 14px 32px;
  }
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
  user-select: none;
  cursor: pointer;
  
  &:hover {
    .logo-box {
      transform: scale(1.03);
    }
    .brand-name {
      color: var(--color-violet-hover);
    }
  }
}

.logo-box {
  padding: 10px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--color-violet) 0%, var(--color-indigo) 100%);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.2);
  transition: transform 0.2s ease;
}

.logo-icon {
  width: 20px;
  height: 20px;
  fill: currentColor;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 1rem;
  font-weight: 900;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: -0.02em;
  margin: 0;
  line-height: 1;
  transition: color 0.15s ease;
}

.brand-tag {
  font-size: 9px;
  font-weight: 700;
  color: var(--text-muted);
  font-family: var(--font-mono);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-top: 2px;
}

.desktop-nav {
  display: none;

  @media (min-width: 768px) {
    display: flex;
    align-items: center;
    gap: 8px;
  }
}

.nav-button {
  background: transparent;
  border: none;
  outline: none;
  padding: 8px 16px;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: var(--text-primary);
    background-color: rgba(255, 255, 255, 0.04);
  }

  &.is-active {
    background-color: var(--color-violet);
    color: #fff;
    box-shadow: 0 4px 12px rgba(124, 58, 237, 0.25);
  }
}

.nav-icon {
  width: 14px;
  height: 14px;
}

.mobile-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 12px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: var(--text-primary);
    background-color: rgba(255, 255, 255, 0.04);
  }

  @media (min-width: 768px) {
    display: none;
  }
}

.toggle-icon {
  width: 16px;
  height: 16px;
}

.mobile-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: var(--mobile-bg);
  border-bottom: 1px solid var(--border-color);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 50;

  @media (min-width: 768px) {
    display: none;
  }
}

.mobile-link {
  display: block;
  text-decoration: none;
}

.mobile-nav-button {
  width: 100%;
  text-align: left;
  border: none;
  outline: none;
  background: transparent;
  padding: 12px 16px;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: var(--text-primary);
    background-color: rgba(255, 255, 255, 0.03);
  }

  &.is-active {
    background-color: var(--color-violet);
    color: #fff;
  }
}

.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 9999px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);

  &:hover {
    color: var(--text-primary);
    background-color: var(--bg-input);
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
}

.toggle-icon-svg {
  width: 15px;
  height: 15px;
  transition: transform 0.3s ease;
}

.theme-toggle:hover .toggle-icon-svg {
  transform: rotate(15deg);
}

.mobile-theme-btn {
  border: 1px solid var(--border-color);
  margin-top: 6px;
  background-color: rgba(255, 255, 255, 0.02);
}

.header-actions {
  display: none;

  @media (min-width: 768px) {
    display: flex;
    align-items: center;
    gap: 10px;
  }
}

.lang-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 9999px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);

  &:hover {
    color: var(--text-primary);
    background-color: var(--bg-input);
    transform: scale(1.05);
    border-color: var(--color-violet);
  }

  &:active {
    transform: scale(0.95);
  }
}

.lang-text {
  font-size: 10px;
  font-family: var(--font-mono);
  font-weight: 700;
  letter-spacing: 0.05em;
}

.mobile-lang-btn {
  border: 1px solid var(--border-color);
  margin-top: 6px;
  background-color: rgba(255, 255, 255, 0.02);
}
</style>
