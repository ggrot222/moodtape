<template>
  <div class="search-results-section">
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

    <div v-if="loading" class="loader-wrapper">
      <BaseLoader text="Ищем треки в музыкальном реестре..." />
    </div>

    <div v-else-if="!tracks.length" class="empty-wrapper">
      <BaseEmptyState
        title="Ничего не найдено"
        description="Попробуйте изменить запрос или поискать других известных исполнителей (например, 'Linkin Park')"
      >
        <template #icon>
          <svg class="fallback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <!-- закругленное квадратное лицо -->
            <rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" fill-opacity="0.15" stroke-width="2" />
            <!-- Грустные глаза -->
            <circle cx="8" cy="10" r="1.5" fill="currentColor" stroke="none" />
            <circle cx="16" cy="10" r="1.5" fill="currentColor" stroke="none" />
            <!-- Грустный рот хмурое выражение -->
            <path d="M8.5 16 Q12 13 15.5 16" stroke-width="2" />
          </svg>
        </template>
      </BaseEmptyState>
    </div>

    <div v-else class="tracks-grid">
      <TrackCard
        v-for="track in localStateTracks"
        :key="track.id"
        :track="track"
        :queue="localStateTracks"
      >
        <template #actions>
          <button
            v-if="isAlreadyLogged(track.id)"
            @click="navigateToDiary(track.id)"
            class="diary-tag-btn"
          >
            <span>Дневник</span>
          </button>
          
          <button
            v-else
            @click="handleAddToDiary(track)"
            class="add-diary-btn"
          >
            <PlusIcon class="plus-icon" />
            <span>Дневник</span>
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
  libraryStore.logTrack({
    ...track,
    rating: 5, 
    mood: 'Focus', 
    journalEntry: '' 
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
  color: inherit;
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