<template>
    <div class="app-header">
        <router-link to='/' class="header-link">
          <div class="logo">
            <MusicIcon class="logo-icon" />
          </div>
          <div class="header-text-box">
            <h1 clas="header-logo-name">
              Moodtape
            </h1>
            <span class='header-title'>
              Музыкальный Дневник
            </span>
          </div>
        </router-link>
        <nav class='desktop-nav'>
            <router-link
            v-for='item in navItems'
            :key='item.path'
            :to='item.path'
            v-slot={isActive}
            >
            <button
            :class="[
                `nav-button`,
                {'is-active': isActive}
            ]"
            >
            <component :is='item.icon' class='nav-icon'/>
            <span>{{ item.label }}</span>
            </button>
            </router-link>
        </nav>
 <button
      @click="themeStore.toggleTheme"
      class="theme-toggle"
      :title="themeStore.theme === 'dark' ? 'Переключить на светлую тему' : 'Переключить на темную тему'"
    >
      <SunIcon v-if="themeStore.theme === 'dark'" class="toggle-icon-svg" />
      <MoonIcon v-else class="toggle-icon-svg" />
    </button>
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
        </div>
     </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import {
Music as MusicIcon,
  Home as HomeIcon,
  Library as LibraryIcon,
  ListMusic as PlaylistsIcon,
  BarChart3 as StatsIcon,
  Menu as MenuIcon,
  X as XIcon,
  Sun as SunIcon,
  Moon as MoonIcon } from 'lucide-vue-next';
import { useThemeStore } from '@/app/stores/themeStore';

const mobileOpen = ref(false);
const themeStore = useThemeStore();

interface NavItem {
label: string;
path: string;
icon: any;
}

const navItems: NavItem[] = [
  { label: 'Главная', path: '/', icon: HomeIcon },
  { label: 'Библиотека', path: '/library', icon: LibraryIcon },
  { label: 'Плейлисты', path: '/playlists', icon: PlaylistsIcon },
  { label: 'Статистика', path: '/stats', icon: StatsIcon }
];
</script>

<style scoped lang='scss'>
.app-header {
position: stiky;
top: 0;
z-index: 40;
background: var(--header-bg);
backdrop-filter: blur(12px); //!"!!!"
border-bottom: 1px solid var(--border-color);
padding: 14px 16px;
display: flex;
align-items: center;
justify-content: space-between;

@media(min-width: 768px){
padding: 14px 16px;
}
}
.header-link{
 display: flex;
 align-items:center;
 gap:14px;
 text-decoration:none; //!"!!!"
 user-select: none; //!"!!!"
 cursor: pointer;
   &:hover{
    .logo-box{
      transform: scale(1.03);
    }
    .header-logo-name{
      color:var(--color-violet-hover);
    }
 }
}
.logo{
padding:10px;
border-radius:12px;
background: linear-gradient(135deg, var(--color-violet) 0%, var(--color-indigo) 100%);
color: #fff;
display: flex;
align-items:center;
justify-content:center;
box-shadow: 0 4px 12px rgba(124, 54, 237, 0.2);
transition: transform 02s ease;
}


.header-text-box{
display:flex;
flex-direction: column;
color: #fff;

}

.header-logo-name{
  font-size: 1rem;
  font-weight: 900;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: -0.02em;
  margin: 0;
  line-height: 1;
  transition: color 0.15s ease;
}

.header-title{
  font-size: 9px;
  font-weight: 700;
  color: var(--text-muted);
  font-family: var(--font-mono);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-top: 2px;
}
.desktop-nav{
    display: none;
@media (min-width:768px){
    display:flex;
    align-items: center;
    gap: 8px
  }
}

.nav-button{
  background: transparent;
  border: none;
  padding: 8px 16px;
    font-size: 0.75rem;

  font-weight: 600;
  border-radius: 100px;
  display: flex;
  align-items:center;
  gap: 6px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover{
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

.mobile-menu{
  position: absolute;
  align-items: center;
  justify-content: center;
  top: 100%;
  left: 0;
  right: 0;
  background-color: var(--mobile-bg);
  border-bottom: 1px solid var(--border-color);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
   z-index: 10;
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
</style>