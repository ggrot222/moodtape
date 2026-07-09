<template>
  <div class="mood-select">
    <span class="mood-label">
      Настроение
    </span>
    <div class="mood-buttons-grid">
      <button
        v-for="moodItem in moods"
        :key="moodItem.value"
        type="button"
        @click="selectMood(moodItem.value)"
        :class="[
          'mood-btn',
          'mood-' + moodItem.value.toLowerCase(),
          { active: model === moodItem.value }
        ]"
      >
        <span>{{ moodItem.icon }}</span>
        <span>{{ moodItem.label }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TrackMood } from '../../../entities/track/types/track.types';

const model = defineModel<TrackMood | undefined>();

interface MoodListItem {
  value: TrackMood;
  label: string;
  icon: string;
}

const moods: MoodListItem[] = [
  { value: 'Focus', label: 'Фокус', icon: '💜' },
  { value: 'Energy', label: 'Энергия', icon: '⚡' },
  { value: 'Chill', label: 'Чилл', icon: '🌊' },
  { value: 'Sad', label: 'Грусть', icon: '🌧️' },
  { value: 'Happy', label: 'Радость', icon: '😊' }
];

const selectMood = (mood: TrackMood) => {
  if (model.value === mood) {
    model.value = undefined; // Deselect if already selected
  } else {
    model.value = mood;
  }
};
</script>

<style scoped lang="scss">
.mood-select {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mood-label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  letter-spacing: 0.05em;
}

.mood-buttons-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.mood-btn {
  padding: 8px 16px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  background-color: var(--bg-input);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: inherit;

  &:hover {
    color: var(--text-primary);
    border-color: var(--color-violet-hover);
  }

  &:active {
    transform: scale(0.98);
  }

  &.active {
    &.mood-focus {
      background-color: rgba(139, 92, 246, 0.08);
      border-color: rgba(139, 92, 246, 0.5);
      color: #c084fc;
      box-shadow: 0 4px 12px rgba(139, 92, 246, 0.15);
    }

    &.mood-energy {
      background-color: rgba(245, 158, 11, 0.08);
      border-color: rgba(245, 158, 11, 0.5);
      color: #fbbf24;
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.15);
    }

    &.mood-chill {
      background-color: rgba(6, 182, 212, 0.08);
      border-color: rgba(6, 182, 212, 0.5);
      color: #22d3ee;
      box-shadow: 0 4px 12px rgba(6, 182, 212, 0.15);
    }

    &.mood-sad {
      background-color: rgba(99, 102, 241, 0.08);
      border-color: rgba(99, 102, 241, 0.5);
      color: #818cf8;
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.15);
    }

    &.mood-happy {
      background-color: rgba(16, 185, 129, 0.08);
      border-color: rgba(16, 185, 129, 0.5);
      color: #34d399;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.15);
    }
  }
}
</style>

