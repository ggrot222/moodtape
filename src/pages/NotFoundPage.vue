<template>
  <div class="max-w-md mx-auto py-20 px-4 text-center">
    <div class="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 text-slate-500 hover:text-slate-450 transition-colors flex items-center justify-center mx-auto mb-6">
      <HelpCircleIcon class="w-8 h-8" />
    </div>

    <h2 class="text-2xl font-bold text-slate-100 mb-2">Page Not Found</h2>
    <p class="text-xs text-slate-400 mb-8 max-w-xs mx-auto leading-relaxed">
      The page you are looking for does not exist. It may have been moved, renamed, or is temporarily unavailable.
    </p>

    <button
      @click="navigateToHome"
      class="px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-semibold text-white hover:from-violet-500 hover:to-indigo-500 rounded-xl shadow-md transition-all cursor-pointer inline-flex items-center gap-1.5 active:scale-98"
    >
      <HomeIcon class="w-4 h-4" />
      <span>Go to Homepage</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { HelpCircle as HelpCircleIcon, Home as HomeIcon } from 'lucide-vue-next';

const router = useRouter();

const navigateToHome = () => {
  router.push('/');
};
</script>
