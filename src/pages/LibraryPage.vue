<template>
  <div class="library-page">
    <div class="library-header">
      <div>
        <h2 class="library-title">
          <span>{{ i18nStore.t('library.title') }}</span>
        </h2>
        <p class="library-subtitle">
          {{ i18nStore.t('library.subtitle') }}
        </p>
      </div>
      <div class="total-badge">
        {{ i18nStore.t('library.totalTracks') }}<span class="badge-total-num">{{ libraryStore.tracks.length }}</span>
      </div>
    </div>
    <div v-if="libraryStore.tracks.length" class="filters-section">
      <LibraryFilters
        v-model="filters"
        :unique-genres="uniqueGenres"
      />
    </div>
    <div v-if="libraryStore.tracks.length">
      <div v-if="filteredTracks.length" class="tracks-list-container">
        <div class="table-header">
          <span>{{ i18nStore.t('library.trackInfo') }}</span>
          <div class="table-header-meta">
            <span>{{ i18nStore.t('library.ratingReview') }}</span>
            <span>{{ i18nStore.t('library.actions') }}</span>
          </div>
        </div>
        <LibraryTrackList
          :tracks="filteredTracks"
          @details="handleDetails"
          @remove="handleRemove"
        />
      </div>
      <div v-else class="empty-state-padding">
        <BaseEmptyState
          :title="i18nStore.t('library.noFilteredTracks')"
          :description="i18nStore.t('library.noFilteredDesc')"
        >
          <template #icon>
            <svg class="fallback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" fill-opacity="0.15" stroke-width="2" />
              <circle cx="8" cy="10" r="1.5" fill="currentColor" stroke="none" />
              <circle cx="16" cy="10" r="1.5" fill="currentColor" stroke="none" />
              <path d="M8.5 16 Q12 13 15.5 16" stroke-width="2" />
            </svg>
          </template>
          <template #action>
            <button
              @click="resetFilters"
              class="btn-reset"
            >
              {{ i18nStore.t('library.resetFilters') }}
            </button>
          </template>
        </BaseEmptyState>
      </div>
    </div>
    <div v-else class="empty-state-padding">
      <BaseEmptyState
        :title="i18nStore.t('library.emptyTitle')"
        :description="i18nStore.t('library.emptyDesc')"
      >
        <template #icon>
          <svg class="fallback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" fill-opacity="0.15" stroke-width="2" />
            <circle cx="8" cy="10" r="1.5" fill="currentColor" stroke="none" />
            <circle cx="16" cy="10" r="1.5" fill="currentColor" stroke="none" />
            <path d="M8.5 16 Q12 13 15.5 16" stroke-width="2" />
          </svg>
        </template>
        <template #action>
          <button
            @click="navigateToSearch"
            class="btn-search"
          >
            {{ i18nStore.t('library.searchTracksBtn') }}
          </button>
        </template>
      </BaseEmptyState>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useLibraryStore } from '../app/stores/libraryStore';
import LibraryFilters from '../features/library/components/LibraryFilters.vue';
import LibraryTrackList from '../features/library/components/LibraryTrackList.vue';
import BaseEmptyState from '../shared/ui/BaseEmptyState.vue';
import { useI18nStore } from '@/app/stores/i18nStore.ts';

const router = useRouter();
const libraryStore = useLibraryStore();
const i18nStore = useI18nStore();

interface FilterType {
  genre: string;
  mood: string;
  sortBy: 'newest' | 'oldest' | 'rating' | 'duration';
}

const filters = ref<FilterType>({
  genre: 'All',
  mood: 'All',
  sortBy: 'newest'
});

const uniqueGenres = computed(() => {
  const genres = libraryStore.tracks.map(t => t.genre);
  return [...new Set(genres)].filter(Boolean) as string[];
});

const filteredTracks = computed(() => {
  let list = [...libraryStore.tracks];


  if (filters.value.genre !== 'All') {
    list = list.filter(t => t.genre === filters.value.genre);
  }


  if (filters.value.mood !== 'All') {
    list = list.filter(t => t.mood === filters.value.mood);
  }


  list.sort((a, b) => {
    if (filters.value.sortBy === 'newest') {
      const dateA = a.addedAt ? new Date(a.addedAt).getTime() : 0;
      const dateB = b.addedAt ? new Date(b.addedAt).getTime() : 0;
      return dateB - dateA;
    }
    if (filters.value.sortBy === 'oldest') {
      const dateA = a.addedAt ? new Date(a.addedAt).getTime() : 0;
      const dateB = b.addedAt ? new Date(b.addedAt).getTime() : 0;
      return dateA - dateB;
    }
    if (filters.value.sortBy === 'rating') {
      const rA = a.rating || 0;
      const rB = b.rating || 0;
      return rB - rA;
    }
    if (filters.value.sortBy === 'duration') {
      return b.durationMs - a.durationMs;
    }
    return 0;
  });

  return list;
});

const handleDetails = (id: string) => {
  router.push(`/track/${id}`);
};

const handleRemove = (id: string) => {
  libraryStore.removeTrack(id);
};

const resetFilters = () => {
  filters.value.genre = 'All';
  filters.value.mood = 'All';
  filters.value.sortBy = 'newest';
};

const navigateToSearch = () => {
  router.push('/');
};
</script>

<style scoped lang="scss">
.library-page {
  width: 100%;
  max-width: 1152px;
  margin: 0 auto;
  padding: 32px 16px;

  @media (min-width: 768px) {
    padding: 48px 16px;
  }
}

.library-header {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.library-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.library-subtitle {
  font-size: 0.75rem;
  color: var(--text-secondary);
  line-height: 1.6;
  max-width: 576px;
  margin: 4px 0 0 0;
}

.total-badge {
  align-self: flex-start;
  padding: 6px 16px;
  border-radius: 9999px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  font-size: 10px;
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;

  @media (min-width: 768px) {
    align-self: auto;
  }
}

.badge-total-num {
  color: var(--text-primary);
  margin-left: 4px;
}

.filters-section {
  margin-bottom: 32px;
}

.tracks-list-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding-left: 16px;
  margin-bottom: 8px;
}

.table-header-meta {
  display: none;

  @media (min-width: 768px) {
    display: flex;
    gap: 160px;
    padding-right: 128px;
  }
}

.empty-state-padding {
  padding: 48px 0;
}

.btn-reset {
  padding: 10px 20px;
  background-color: var(--bg-card);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.04);
  }
}

.fallback-icon {
  width: 24px;
  height: 24px;
  color: inherit;
}

.btn-search {
  padding: 10px 20px;
  background: linear-gradient(90deg, var(--color-violet) 0%, var(--color-indigo) 100%);
  color: #fff;
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.25);
  transition: all 0.2s ease;

  &:hover {
    background: linear-gradient(90deg, var(--color-violet-hover) 0%, #4338ca 100%);
  }
}
</style>

