<template>
  <form @submit.prevent="handleSubmit" class="search-form">
    <div class="search-input-wrapper">
      <div class="search-icon-box">
        <SearchIcon class="search-svg" />
      </div>
      <input
        type="text"
        v-model="searchQuery"
        :placeholder="i18nStore.t('home.searchPlaceholder')"
        class="search-field"
      />
    </div>
    
    <button
      type="submit"
      :disabled="loading || !searchQuery.trim()"
      class="search-submit-btn"
    >
      <span v-if="loading" class="spinner-indicator"></span>
      <span>{{ loading ? i18nStore.t('home.searching') : i18nStore.t('home.searchBtn') }}</span>
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Search as SearchIcon } from 'lucide-vue-next';
import { useI18nStore } from '../../../app/stores/i18nStore';

interface Props {
  loading?: boolean;
}

defineProps<Props>();
const emit = defineEmits<{
  (e: 'search', query: string): void;
}>();

const i18nStore = useI18nStore();
const searchQuery = ref('');

const handleSubmit = () => {
  if (searchQuery.value.trim()) {
    emit('search', searchQuery.value);
  }
};
</script>

<style scoped lang="scss">
.search-form {
  width: 100%;
  max-width: 672px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 12px;
}

.search-input-wrapper {
  position: relative;
  flex: 1;
}

.search-icon-box {
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  pointer-events: none;
  display: flex;
  align-items: center;
}

.search-svg {
  width: 20px;
  height: 20px;
  color: var(--text-secondary);
}

.search-field {
  width: 100%;
  background-color: rgba(21, 19, 41, 0.6);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 14px 16px 14px 48px;
  font-size: 0.875rem;
  color: var(--text-primary);
  outline: none;
  transition: all 0.2s ease;
  font-family: inherit;

  &::placeholder {
    color: var(--text-muted);
  }

  &:hover {
    background-color: rgba(21, 19, 41, 0.9);
  }

  &:focus {
    border-color: var(--color-violet);
    box-shadow: 0 0 0 1px var(--color-violet);
    background-color: rgba(21, 19, 41, 0.95);
  }
}

.search-submit-btn {
  background: linear-gradient(90deg, var(--color-violet) 0%, var(--color-indigo) 100%);
  color: #fff;
  font-family: inherit;
  font-weight: 600;
  font-size: 0.875rem;
  border-radius: 16px;
  border: none;
  padding: 14px 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.35);

  &:hover:not(:disabled) {
    background: linear-gradient(90deg, var(--color-violet-hover) 0%, #4338ca 100%);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    box-shadow: none;
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }
}

.spinner-indicator {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: search-spin-anim 0.8s linear infinite;
}

@keyframes search-spin-anim {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
