<template>
    <div class="loader-container">
        <div class="spinner-wrapper">
            <div class="loader-track"></div>
            <div class="loader-sping"></div>
        </div>
            <span v-if="text" class="loader-text">{{ text }}</span>
    </div>
</template>

<script setup lang="ts">
import { withDefaults, defineProps } from 'vue';

interface Props {
  text?: string;
}

withDefaults(defineProps<Props>(), {
  text: 'Загрузка...'
});


</script>

<style scoped lang="scss">
.loader-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  text-align: center;
}

.spinner-wrapper {
  position: relative;
  width: 48px;
  height: 48px;
}

.ring-track {
  position: absolute;
  inset: 0;
  border: 4px solid rgba(124, 58, 237, 0.1);
  border-radius: 50%;
}

.ring-spin {
  position: absolute;
  inset: 0;
  border: 4px solid var(--color-violet);
  border-top-color: transparent;
  border-radius: 50%;
  animation: loader-spin-anim 0.8s linear infinite;
}

.loader-text {
  margin-top: 16px;
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-weight: 500;
}

@keyframes loader-spin-anim {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
