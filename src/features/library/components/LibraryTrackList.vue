<template>
  <div class="track-list">
    <div  
    v-for="track in tracks"
    :key="track.id"
    class="track-item"
    >
        <div class="track-info-section">
            <img
            :src="track.artworkUrl"
            :alt="track.title"
            referrerpolicy="no-referrer"
            class="artwork-img"
            />
            <div class="track-meta-box">
                <div class="title-row">
                    <h4 class="track-title" @click="$emit('details', track.id)">
                        {{ track.title }}
                    </h4>
                    <span
                      v-if="track.mood"
                      :class="['mood-badge', 'mood-' + track.mood.toLowerCase()]"
                    >
                      {{formatMood(track.mood) }}
                    </span>
                </div>
                <p class="artist-name">
                {{ track.artist }}
                </p>
                <div class="genres-duration-row">
            <span class="genre-badge">
              {{ track.genre }}
            </span>
            <span class="duration-stamp">
              {{ formatTrackDuration(track.durationMs) }}
            </span>
          </div>
            </div>
        </div>

         <div class="rating-review-section">
        <div class="stars-box">
          <StarIcon
            v-for="i in 5"
            :key="i"
            :class="[
              'star-svg',
              i <= (track.rating || 0) ? 'star-filled' : 'star-empty'
            ]"
          />
          <span v-if="!track.rating" class="unrated-label">Без оценки</span>
        </div>

         <div class="review-container">
          <p v-if="track.journalEntry" class="journal-snippet">
            "{{ track.journalEntry }}"
          </p>
          <p v-else class="no-journal-fallback">
           {{ i18nStore.t('library.noReviews') }}
          </p>
        </div>
        </div>
 <div class="actions-section">
        <div class="dropdown-wrapper">
          <button
            @click="togglePlaylistDropdown(track.id)"
            class="btn-add-playlist"
          >
            <PlusIcon class="plus-icon" />
            <span>В плейлист</span>
          </button>

          <Transition name="dropdown-slide">
            <div
              v-if="activePlaylistDropdownTrackId === track.id"
              class="playlist-dropdown"
            >
              <div class="dropdown-header">
                Выберите плейлист
              </div>
              
              <button
                v-for="playlist in playlists"
                :key="playlist.id"
                 @click="addTrack(playlist.id, track.id)"
                class="dropdown-item"
              >
                <span class="playlist-name-truncate">{{ playlist.name }}</span>
                <span v-if="playlist.trackIds.includes(track.id)" class="item-selected-check">✓</span>
              </button>

              <button
                @click="navigateToPlaylists"
                class="dropdown-empty"
              >
                + Создать плейлист
              </button>
            </div>
          </Transition>
        </div>

            <button
          @click="playerStore.toggleTrack(track)"
          class="btn-play-action"
          title="Воспроизвести"
        >
          <PlayIcon v-if="!isCurrentlyPlaying(track.id)" class="play-svg" />
          <PauseIcon v-else class="pause-svg animate-pulse" />
        </button>

        <button
          @click="$emit('details', track.id)"
          class="btn-details-action"
        >
          <Edit2Icon class="btn-detail-icon" />
          <span>Детали</span>
        </button>

        <button
          @click="$emit('remove', track.id)"
          class="btn-delete-action"
          title="Удалить из библиотеки"
        >
          <TrashIcon class="delete-svg" />
        </button>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { usePlayerStore } from '@/app/stores/playerStore';
import { usePlaylistsStore } from '@/app/stores/playlistsStore';
import { useI18nStore } from '@/app/stores/i18nStore';
import type { Track } from '@/entities/track/types/track.types';
import { formatTrackDuration } from '@/shared/utils/formatTrackDuration';
import {
  Star as StarIcon,
  Play as PlayIcon,
  Pause as PauseIcon,
  Plus as PlusIcon,
  Edit2 as Edit2Icon,
  Trash2 as TrashIcon
} from 'lucide-vue-next';import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';

defineProps<{
  tracks: Track[];
}>();


defineEmits<{
  (e: 'details', id: string): void;
  (e: 'remove', id: string): void;
}>();


const router = useRouter();
const playlistsStore = usePlaylistsStore();
const playerStore = usePlayerStore();
const i18nStore = useI18nStore();


const formatMood = (mood: string) => {
  const map: Record<string, string> = {
    'Focus': 'Фокус',
    'Energy': 'Энергия',
    'Chill': 'Чилл',
    'Sad': 'Грусть',
    'Happy': 'Радость'
  };
  return map[mood] || mood;
};


const playlists = computed(() => playlistsStore.playlists);


const addTrack = (playlistId: string, trackId: string) =>{
  playlistsStore.addTrackToPlaylist(playlistId, trackId);
  activePlaylistDropdownTrackId.value = null;
}


const activePlaylistDropdownTrackId = ref<string | null>(null)

  const togglePlaylistDropdown = (trackId: string) => {
  if (activePlaylistDropdownTrackId.value === trackId) {
    activePlaylistDropdownTrackId.value = null;
  } else {
    activePlaylistDropdownTrackId.value = trackId;
  }
};


const isCurrentlyPlaying = (trackId: string) => {
  return playerStore.isPlaying && playerStore.currentTrack?.id === trackId;
};



const handleOutsideClick = (e: MouseEvent) => {
  if (activePlaylistDropdownTrackId.value) {
    const target = e.target as HTMLElement;
    if (!target.closest('.dropdown-wrapper')) {
      activePlaylistDropdownTrackId.value = null;
    }
  }
};


const navigateToPlaylists = () => {
  router.push('/playlists');
};

onMounted(() => {
  window.addEventListener('click', handleOutsideClick);
});

onUnmounted(() => {
  window.removeEventListener('click', handleOutsideClick);
});
</script>

<style scoped lang="scss">
.track-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.track-item {
  background-color: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.02);
    border-color: rgba(255, 255, 255, 0.08);
  }

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
}

.track-info-section {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
  flex: 1;
}

.artwork-img {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 12px;
  border: 1px solid #000;
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
}

.track-meta-box {
  min-width: 0;
  flex: 1;
}

.title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.track-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    color: var(--color-violet-hover);
  }
}

.mood-badge {
  font-size: 9px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 6px;
  text-transform: uppercase;
  letter-spacing: 0.05em;

  &.mood-focus {
    border: 1px solid rgba(139, 92, 246, 0.4);
    color: #c084fc;
    background-color: rgba(139, 92, 246, 0.1);
  }
  &.mood-energy {
    border: 1px solid rgba(245, 158, 11, 0.4);
    color: #fbd38d;
    background-color: rgba(245, 158, 11, 0.1);
  }
  &.mood-chill {
    border: 1px solid rgba(6, 182, 212, 0.4);
    color: #67e8f9;
    background-color: rgba(6, 182, 212, 0.1);
  }
  &.mood-sad {
    border: 1px solid rgba(99, 102, 241, 0.4);
    color: #818cf8;
    background-color: rgba(99, 102, 241, 0.1);
  }
  &.mood-happy {
    border: 1px solid rgba(16, 185, 129, 0.4);
    color: #34d399;
    background-color: rgba(16, 185, 129, 0.1);
  }
}

.artist-name {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
  margin: 0 0 4px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.genres-duration-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.genre-badge {
  font-size: 9px;
  background-color: #000;
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: var(--font-mono);
  text-transform: uppercase;
}

.duration-stamp {
  font-size: 10px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}

.rating-review-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    width: 40%;
  }
}

.stars-box {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.star-svg {
  width: 14px;
  height: 14px;

  &.star-filled {
    color: #f59e0b;
    fill: #f59e0b;
  }

  &.star-empty {
    color: #1e293b;
    fill: #020617;
  }
}

.unrated-label {
  font-size: 10px;
  color: var(--text-muted);
  margin-left: 4px;
  font-style: italic;
}

.review-container {
  flex: 1;
  min-width: 0;
}

.journal-snippet {
  font-size: 11px;
  color: var(--text-secondary);
  line-height: 1.6;
  font-style: italic;
  margin: 0;
  border-left: 2px solid rgba(255, 255, 255, 0.08);
  padding-left: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.no-journal-fallback {
  font-size: 10px;
  color: var(--text-muted);
  font-style: italic;
  margin: 0;
  border-left: 2px solid rgba(255, 255, 255, 0.08);
  padding-left: 12px;
}

.actions-section {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  align-self: flex-end;

  @media (min-width: 768px) {
    align-self: auto;
  }
}

.dropdown-wrapper {
  position: relative;
}

.btn-add-playlist {
  background-color: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 600;
  font-family: inherit;
  border-radius: 12px;
  padding: 8px 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.05);
    color: var(--text-primary);
  }
}

.plus-icon {
  width: 14px;
  height: 14px;
}

.playlist-dropdown {
  position: absolute;
  right: 0;
  margin-top: 8px;
  width: 192px;
  background-color: #020617;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
  z-index: 30;
  overflow: hidden;
  padding: 4px 0;
}

.dropdown-header {
  padding: 6px 12px;
  font-size: 10px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
}

.dropdown-item {
  width: 100%;
  text-align: left;
  border: none;
  background: none;
  font-family: inherit;
  padding: 8px 14px;
  font-size: 0.75rem;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.15s ease;

  &:hover {
    background-color: rgba(139, 92, 246, 0.05);
    color: #fff;
  }
}

.playlist-name-truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  margin-right: 8px;
}

.item-selected-check {
  color: #34d399;
  font-size: 10px;
  font-weight: 700;
}

.dropdown-empty {
  width: 100%;
  text-align: center;
  border: none;
  background: none;
  font-family: inherit;
  padding: 12px;
  font-size: 11px;
  color: var(--text-muted);
  font-style: italic;
  cursor: pointer;
  transition: color 0.15s ease;

  &:hover {
    color: var(--text-secondary);
  }
}

.btn-play-action {
  width: 34px;
  height: 34px;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    background-color: rgba(255, 255, 255, 0.05);
    color: var(--color-violet-hover);
  }

  &:active {
    transform: scale(0.95);
  }
}

.play-svg {
  width: 14px;
  height: 14px;
}

.pause-svg {
  width: 14px;
  height: 14px;
  color: var(--color-violet);
}

.btn-details-action {
  background-color: rgba(139, 92, 246, 0.08);
  border: 1px solid rgba(139, 92, 246, 0.15);
  color: #c084fc;
  font-size: 12px;
  font-family: inherit;
  font-weight: 700;
  padding: 8px 14px;
  border-radius: 12px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(139, 92, 246, 0.15);
    border-color: rgba(139, 92, 246, 0.3);
  }
}

.btn-detail-icon {
  width: 12px;
  height: 12px;
}

.btn-delete-action {
  width: 34px;
  height: 34px;
  border-radius: 12px;
  background-color: rgba(244, 63, 94, 0.05);
  border: 1px solid rgba(244, 63, 94, 0.1);
  color: #fb7185;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    background-color: rgba(244, 63, 94, 0.15);
    border-color: rgba(244, 63, 94, 0.3);
  }

  &:active {
    transform: scale(0.95);
  }
}

.delete-svg {
  width: 14px;
  height: 14px;
}

</style>