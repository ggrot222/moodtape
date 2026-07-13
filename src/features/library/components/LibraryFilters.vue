<template>
  <div class="filter-row">
    <div class="filter-col">
      <label class="filter-label">
      {{ i18nStore.t('library.filterGenre') }}
      </label>
      <div class="select-wrapper" ref="genreWrapper">
        <button
          type="button"
          @click="toggleDropdown('genre')"
          class="custom-select-trigger"
          :class="{ 'is-active': openDropdown === 'genre' }"
        >
          <span>{{ currentGenreLabel }}</span>
          <ChevronDownIcon class="select-chevron" :class="{ 'rotate': openDropdown === 'genre' }" />
        </button>
        
        <Transition name="dropdown-slide">
          <div v-if="openDropdown === 'genre'" class="custom-dropdown-menu">
            <button
              type="button"
              @click="setFilter('genre', 'All')"
              class="dropdown-option"
              :class="{ 'selected': filters.genre === 'All' }"
            >
              {{ i18nStore.t('library.allGenres') }}
            </button>
            <button
              v-for="genre in uniqueGenres"
              :key="genre"
              type="button"
              @click="setFilter('genre', genre)"
              class="dropdown-option"
              :class="{ 'selected': filters.genre === genre }"
            >
              {{ genre }}
            </button>
          </div>
        </Transition>
      </div>
    </div>

    <div class="filter-col">
      <label class="filter-label">
        {{ i18nStore.t('library.filterMood') }}
      </label>
      <div class="select-wrapper" ref="moodWrapper">
        <button
          type="button"
          @click="toggleDropdown('mood')"
          class="custom-select-trigger"
          :class="{ 'is-active': openDropdown === 'mood' }"
        >
          <span>{{ currentMoodLabel }}</span>
          <ChevronDownIcon class="select-chevron" :class="{ 'rotate': openDropdown === 'mood' }" />
        </button>
        
        <Transition name="dropdown-slide">
          <div v-if="openDropdown === 'mood'" class="custom-dropdown-menu">
            <button
              v-for="option in moodOptions"
              :key="option.value"
              type="button"
              @click="setFilter('mood', option.value)"
              class="dropdown-option"
              :class="{ 'selected': filters.mood === option.value }"
            >
              {{ option.label }}
            </button>
          </div>
        </Transition>
      </div>
    </div>

    <div class="filter-col">
      <label class="filter-label">
        {{ i18nStore.t('library.sortBy') }}
      </label>
      <div class="select-wrapper" ref="sortByWrapper">
        <button
          type="button"
          @click="toggleDropdown('sortBy')"
          class="custom-select-trigger"
          :class="{ 'is-active': openDropdown === 'sortBy' }"
        >
          <span>{{ currentSortByLabel }}</span>
          <ChevronDownIcon class="select-chevron" :class="{ 'rotate': openDropdown === 'sortBy' }" />
        </button>
        
        <Transition name="dropdown-slide">
          <div v-if="openDropdown === 'sortBy'" class="custom-dropdown-menu">
            <button
              v-for="option in sortByOptions"
              :key="option.value"
              type="button"
              @click="setFilter('sortBy', option.value)"
              class="dropdown-option"
              :class="{ 'selected': filters.sortBy === option.value }"
            >
              {{ option.label }}
            </button>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { ChevronDown as ChevronDownIcon } from 'lucide-vue-next';
import { useI18nStore } from '@/app/stores/i18nStore';


const i18nStore = useI18nStore();

interface Filters {
  genre: string;
  mood: string;
  sortBy: 'newest' | 'oldest' | 'rating' | 'duration';
}

const props = defineProps<{
  uniqueGenres: string[];
}>();

const filters = defineModel<Filters>({
  default: () => ({
    genre: 'All',
    mood: 'All',
    sortBy: 'newest'
  })
});

const openDropdown = ref<string | null>(null);

const genreWrapper = ref<HTMLElement | null>(null);
const moodWrapper = ref<HTMLElement | null>(null);
const sortByWrapper = ref<HTMLElement | null>(null);

const moodOptions = computed(() => [
  { value: 'All', label: i18nStore.t('library.allMoods') },
  { value: 'Focus', label: i18nStore.t('mood.Focus') },
  { value: 'Energy', label: i18nStore.t('mood.Energy') },
  { value: 'Chill', label: i18nStore.t('mood.Chill') },
  { value: 'Sad', label: i18nStore.t('mood.Sad') },
  { value: 'Happy', label: i18nStore.t('mood.Happy') }
]);

const sortByOptions = computed(() => [
  { value: 'newest', label: i18nStore.t('library.sortNewest') },
  { value: 'oldest', label: i18nStore.t('library.sortOldest') },
  { value: 'rating', label: i18nStore.t('library.sortRating') },
  { value: 'duration', label: i18nStore.t('library.sortDuration') }
]);

const currentGenreLabel = computed(() => {
  return filters.value.genre === 'All' ? i18nStore.t('library.allGenres') : filters.value.genre;
});

const currentMoodLabel = computed(() => {
  const match = moodOptions.value.find(o => o.value === filters.value.mood);
  return match ? match.label : i18nStore.t('library.allMoods');
});

const currentSortByLabel = computed(() => {
  const match = sortByOptions.value.find(o => o.value === filters.value.sortBy);
  return match ? match.label : i18nStore.t('library.sortBy');
});


const toggleDropdown = (key: string) => {
  if (openDropdown.value === key) {
    openDropdown.value = null;
  } else {
    openDropdown.value = key;
  }
};

const setFilter = (key: keyof Filters, value: any) => {
  filters.value[key] = value;
  openDropdown.value = null;
};

const handleDocumentClick = (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  const inGenre = genreWrapper.value?.contains(target);
  const inMood = moodWrapper.value?.contains(target);
  const inSortBy = sortByWrapper.value?.contains(target);

  if (!inGenre && !inMood && !inSortBy) {
    openDropdown.value = null;
  }
};

onMounted(() => {
  document.addEventListener('mousedown', handleDocumentClick);
});

onUnmounted(() => {
  document.removeEventListener('mousedown', handleDocumentClick);
});
</script>

<style scoped lang="scss">
.filter-row {
  background-color: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
}

.filter-col {
  flex: 1;
  min-width: 200px;
}

.filter-label {
  display: block;
  margin-bottom: 6px;
  font-size: 10px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.select-wrapper {
  position: relative;
  width: 100%;
}

.custom-select-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: var(--bg-input);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  border-radius: 12px;
  padding: 10px 16px;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: left;

  &:hover {
    border-color: var(--color-violet-hover);
    background-color: rgba(255, 255, 255, 0.02);
  }

  &.is-active {
    border-color: var(--color-violet);
    box-shadow: 0 0 0 2px var(--border-focus);
    background-color: var(--bg-card);
  }
}

.select-chevron {
  width: 16px;
  height: 16px;
  color: var(--text-secondary);
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;

  &.rotate {
    transform: rotate(180deg);
  }
}

.custom-dropdown-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  width: 100%;
  max-height: 240px;
  overflow-y: auto;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.3);
  z-index: 50;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  backdrop-filter: blur(8px);

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 99px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.2);
  }
}

.dropdown-option {
  width: 100%;
  padding: 8px 12px;
  font-size: 0.75rem;
  font-weight: 500;
  text-align: left;
  border-radius: 8px;
  color: var(--text-secondary);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.05);
    color: var(--text-primary);
    padding-left: 14px;
  }

  &.selected {
    background-color: rgba(139, 92, 246, 0.15);
    color: var(--color-violet-hover);
    font-weight: 600;
  }
}
</style>
