<template>
  <div class='app-layout'>
    <div class="glow-sphere glow-1"></div>
    <div class="glow-sphere glow-2"></div>
  </div>

  <AppHeader class="app-header-instance" />


  <main class='app-content'>
    <router-view v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </router-view>
  </main>


  <ToastNotifications />
</template>

<script setup lang="ts">
  import AppHeader from '../AppHeader/AppHeader.vue';
  import { useThemeStore } from '../../app/stores/themeStore.ts';
  import ToastNotifications from '../Toast/ToastNotifications.vue';

</script>

<style scoped>

</style>
