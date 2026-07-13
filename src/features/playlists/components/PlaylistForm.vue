<template>
  <div class="playlist-form">
    <div class="form-header">
      <div class="icon-box">
        <FolderPlusIcon class="folder-svg" />
      </div>
      <div>
        <h3 class="form-title">{{ i18nStore.t('playlists.createNew') }}</h3>
        <p class="form-subtitle">{{ i18nStore.t('playlists.newCollection') }}</p>
      </div>
    </div>

    <form @submit.prevent="handleSubmit" class="form-body">
      <div class="form-group">
        <label class="input-label">
          {{ i18nStore.t('playlists.formDesc') }}
        </label>
        <input
          type="text"
          v-model="name"
          :placeholder="i18nStore.t('playlists.formDescPlaceholder')"
          required
          class="text-input"
        />
      </div>

      <div class="form-group">
        <label class="input-label">
          Описание (необязательно)
        </label>
        <textarea
          v-model="description"
          :placeholder="i18nStore.t('playlists.formDescPlaceholder')"
          rows="3"
          class="text-area"
        ></textarea>
      </div>

      <button
        type="submit"
        :disabled="!name.trim()"
        class="submit-btn"
      >
        <PlusIcon class="plus-icon" />
        <span>{{ i18nStore.t('playlists.formSubmit') }}</span>
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FolderPlusIcon, PlusIcon } from 'lucide-vue-next';
import { useI18nStore } from '../../../app/stores/i18nStore';

const i18nStore = useI18nStore();

const emit = defineEmits<{
  (e: 'create', data:{name: string; description: string}): void;
}>();
const name = ref('');
const description = ref('');

const handleSubmit = () => {
    if(name.value.trim()){
        emit('create', {
        name: name.value, 
        description: description.value
    });
    name.value = '';
    description.value = '';
}
};
</script>

<style scoped lang="scss">
.playlist-form {
  background-color: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.form-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

.icon-box {
  padding: 8px;
  border-radius: 8px;
  background-color: rgba(139, 92, 246, 0.06);
  color: #c084fc;
  border: 1px solid rgba(139, 92, 246, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.folder-svg {
  width: 20px;
  height: 20px;
}

.form-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.form-subtitle {
  font-size: 10px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-family: var(--font-mono);
  margin: 2px 0 0 0;
}

.form-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.input-label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
}

.text-input {
  width: 100%;
  background-color: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 0.75rem;
  color: var(--text-primary);
  font-family: inherit;
  outline: none;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  &::placeholder {
    color: var(--text-muted);
    opacity: 0.5;
  }

  &:hover {
    border-color: var(--color-violet-hover);
  }

  &:focus {
    border-color: var(--color-violet);
    box-shadow: 0 0 0 2px var(--border-focus);
    background-color: var(--bg-card);
  }
}

.text-area {
  width: 100%;
  background-color: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 0.75rem;
  color: var(--text-primary);
  font-family: inherit;
  outline: none;
  resize: none;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  &::placeholder {
    color: var(--text-muted);
    opacity: 0.5;
  }

  &:hover {
    border-color: var(--color-violet-hover);
  }

  &:focus {
    border-color: var(--color-violet);
    box-shadow: 0 0 0 2px var(--border-focus);
    background-color: var(--bg-card);
  }
}

.submit-btn {
  width: 100%;
  background: linear-gradient(90deg, var(--color-violet) 0%, var(--color-indigo) 100%);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  font-family: inherit;
  border: none;
  border-radius: 12px;
  padding: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.25);

  &:hover {
    background: linear-gradient(90deg, var(--color-violet-hover) 0%, #4338ca 100%);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: var(--border-color);
    box-shadow: none;
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }
}

.plus-icon {
  width: 16px;
  height: 16px;
}
</style>

