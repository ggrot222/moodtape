<template>
  <div class="search-results-section">
    <!-- Headers -->
    <div class="results-header">
      <div class="results-meta">
        <h3 class="results-title">Результаты поиска</h3>
        <p class="results-subtitle">Лучшие песни по запросу «{{ query }}»</p>
      </div>
      <button
        v-if="tracks.length"
        @click="$emit('clear')"
        class="clear-btn"
      >
        Сбросить поиск
      </button>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="loader-wrapper">
      <BaseLoader text="Ищем треки в музыкальном реестре..." />
    </div>

    <!-- Empty state -->
    <div v-else-if="!tracks.length" class="empty-wrapper">
      <BaseEmptyState
        title="Ничего не найдено"
        description="Попробуйте изменить запрос или поискать других известных исполнителей (например, 'Linkin Park')"
      >
        <template #icon>
          <svg class="fallback-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </template>
      </BaseEmptyState>
    </div>

    <!-- Tracks bento grid -->
    <div v-else class="tracks-grid">
      <TrackCard
        v-for="track in localStateTracks"
        :key="track.id"
        :track="track"
        :queue="localStateTracks"
      >
        <template #actions>
          <!-- Logged - View Diary -->
          <button
            v-if="isAlreadyLogged(track.id)"
            @click="navigateToDiary(track.id)"
            class="diary-tag-btn"
          >
            <span>Дневник</span>
            <ChevronRightIcon class="chevron-icon" />
          </button>
          
          <!-- Not Logged - Add to diary -->
          <button
            v-else
            @click="handleAddToDiary(track)"
            class="add-diary-btn"
          >
            <PlusIcon class="plus-icon" />
            <span>+ Дневник</span>
          </button>
        </template>
      </TrackCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useLibraryStore } from '../../../app/stores/libraryStore';
import type { Track } from '../../../entities/track/types/track.types';
import TrackCard from '../../../entities/track/components/TrackCard.vue';
import BaseLoader from '../../../shared/ui/BaseLoader.vue';
import BaseEmptyState from '../../../shared/ui/BaseEmptyState.vue';
import { ChevronRight as ChevronRightIcon, Plus as PlusIcon } from 'lucide-vue-next';

interface Props {
  tracks: Track[];
  loading?: boolean;
  query: string;
}

const props = defineProps<Props>();
defineEmits<{
  (e: 'clear'): void;
}>();

const router = useRouter();
const libraryStore = useLibraryStore();

// Safely match raw search results with what's loaded inside local store
const getTrackWithLocalState = (track: Track) => {
  const localMatch = libraryStore.tracks.find(t => t.id === track.id);
  if (localMatch) {
    return { ...track, ...localMatch };
  }
  return track;
};

const localStateTracks = computed(() => {
  return props.tracks.map(t => getTrackWithLocalState(t));
});

const isAlreadyLogged = (trackId: string) => {
  return libraryStore.tracks.some(t => t.id === trackId && t.isLogged);
};

const handleAddToDiary = (track: Track) => {
  // Add element to diary with default values
  libraryStore.logTrack({
    ...track,
    rating: 5, // default star
    mood: 'Focus', // default mood
    journalEntry: '' // default comment
  });
};

const navigateToDiary = (trackId: string) => {
  router.push(`/track/${trackId}`);
};
</script>

<style scoped lang="scss">
.search-results-section {
  margin-top: 32px;
}

.results-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.results-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.results-subtitle {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: 4px;
  margin-bottom: 0;
}

.clear-btn {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 0.75rem;
  border-radius: 12px;
  padding: 8px 14px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: var(--text-primary);
    background-color: rgba(255, 255, 255, 0.04);
  }
}

.loader-wrapper {
  padding: 64px 0;
}

.empty-wrapper {
  padding: 24px 0;
}

.fallback-icon {
  width: 24px;
  height: 24px;
  color: var(--text-muted);
}

// Grid layout mapping
.tracks-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 24px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

// Action slot button stylings
.diary-tag-btn {
  background-color: rgba(6, 78, 59, 0.2);
  color: #34d399;
  border: 1px solid rgba(6, 78, 59, 0.3);
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 8px 14px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(6, 78, 59, 0.3);
  }

  &:active {
    transform: scale(0.98);
  }
}

.chevron-icon {
  width: 14px;
  height: 14px;
}

.add-diary-btn {
  background: linear-gradient(90deg, var(--color-violet) 0%, var(--color-indigo) 100%);
  color: #fff;
  border: none;
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 8px 14px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(124, 58, 237, 0.2);
  flex-shrink: 0;

  &:hover {
    background: linear-gradient(90deg, var(--color-violet-hover) 0%, #4338ca 100%);
  }

  &:active {
    transform: scale(0.98);
  }
}

.plus-icon {
  width: 14px;
  height: 14px;
}
</style>
