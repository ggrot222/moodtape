<template>
  <div class="empty-state">
    <div class="icon-container">
      <slot name="icon">
        <svg class="fallback-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </slot>
    </div>
    
    <h3 class="empty-title">{{ title }}</h3>
    <p class="empty-description">{{ description }}</p>
    
    <div v-if="$slots.action" class="action-container">
      <slot name="action" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { withDefaults, defineProps } from 'vue';

interface Props {
  title: string;
  description: string;
}

withDefaults(defineProps<Props>(), {
  title: 'No Data',
  description: 'There is no data to display here.'
});
</script>

<style scoped lang="scss">
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  text-align: center;
  background-color: rgba(19, 17, 36, 0.4);
  border: 1px dashed rgba(255, 255, 255, 0.08);
  border-radius: 16px;
}

.icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  background-color: rgba(0, 0, 0, 0.3);
  color: var(--text-muted);
  border-radius: 16px;
  margin-bottom: 18px;
  border: 1px solid var(--border-color);
}

.fallback-icon {
  width: 24px;
  height: 24px;
}

.empty-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.empty-description {
  font-size: 0.75rem;
  color: var(--text-secondary);
  max-width: 320px;
  line-height: 1.6;
  margin-bottom: 20px;
}

.action-container {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
