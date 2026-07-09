<template>
  <div class="toast-container">
    <TransitionGroup name="toast">
      <div
        v-for="toast in toastStore.toasts"
        :key="toast.id"
        :class="['toast-item', `toast-${toast.type}`]"
      >
        <div class="toast-icon-wrapper">
          <CheckCircleIcon v-if="toast.type === 'success'" class="toast-icon text-success" />
          <AlertCircleIcon v-else-if="toast.type === 'error'" class="toast-icon text-danger" />
          <AlertTriangleIcon v-else-if="toast.type === 'warning'" class="toast-icon text-warning" />
          <InfoIcon v-else class="toast-icon text-info" />
        </div>
        
        <div class="toast-message">
          {{ toast.message }}
        </div>

        <button @click="toastStore.removeToast(toast.id)" class="toast-close-btn">
          <XIcon class="close-icon" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useToastStore } from '../../app/stores/toastStore';
import {
  CheckCircle as CheckCircleIcon,
  AlertCircle as AlertCircleIcon,
  AlertTriangle as AlertTriangleIcon,
  Info as InfoIcon,
  X as XIcon
} from 'lucide-vue-next';

const toastStore = useToastStore();
</script>

<style scoped lang="scss">
.toast-container {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 380px;
  pointer-events: none;
}

.toast-item {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  color: var(--text-primary);
  font-size: 0.825rem;
  font-weight: 500;
  backdrop-filter: blur(12px);
  position: relative;
  overflow: hidden;

  &.toast-success {
    border-left: 4px solid var(--color-success);
  }

  &.toast-error {
    border-left: 4px solid var(--color-danger);
  }

  &.toast-warning {
    border-left: 4px solid #f59e0b;
  }

  &.toast-info {
    border-left: 4px solid var(--color-violet);
  }
}

.toast-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.toast-icon {
  width: 18px;
  height: 18px;
    color: var(--color-violet);
}

.text-info {
  color: var(--color-violet);
}

.text-success {
  color: #22c55e;
}

.text-danger {
  color: #ef4444;
}

.text-warning {
  color: #f59e0b;
}

.text-info {
  color: #3b82f6;
}

.toast-message {
  flex: 1;
  line-height: 1.4;
}

.toast-close-btn {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.15s ease;

  &:hover {
    color: var(--text-primary);
    background-color: rgba(255, 255, 255, 0.05);
  }
}

.close-icon {
  width: 14px;
  height: 14px;
}
.text-info{
    color: var(--color-violet);
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(30px) scale(0.95);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(30px) translateY(-10px);
}
</style>
