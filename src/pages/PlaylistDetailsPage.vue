<template>
  <div class="playlist-details">
    <button
      @click="navigateToPlaylists"
      class="back-btn"
    >
      <ArrowLeftIcon class="back-icon" />
      <span>{{ i18nStore.t('playlist.backBtn') }}</span>
    </button>
    <div
      v-if="playlist"
      class="list-details-card"
    >
      <div class="card-radial-bg"></div>
      
      <div class="card-main-info">
        <div class="folder-icon-box">
          <FolderIcon class="folder-svg" />
        </div>
        
        <div class="text-meta-block">
          <h2 class="playlist-title">{{ playlist.name }}</h2>
          <p class="playlist-desc">
            {{ playlist.description || i18nStore.t('playlist.defaultDescription') }}
          </p>
          <div class="playlist-badges-row">
            <span>{{ i18nStore.t('playlist.createdLabel') }} {{ formattedDate }}</span>
            <span class="bullet-dot">&bull;</span>
            <span class="tracks-count-highlight">{{ i18nStore.t('playlists.playlistCount').replace('{count}', String(playlistTrackCount)) }}</span>
          </div>
        </div>
      </div>
      
      <button
        @click="deletePlaylist"
        class="btn-delete-list"
      >
        {{ i18nStore.t('playlist.deleteBtn') }}
      </button>
    </div>

    <div v-if="playlist">
      <div v-if="playlistTracks.length" class="playlist-tracks-stack">
        <div class="tracks-stack-title">
          {{ i18nStore.t('playlist.allTracks') }}
        </div>

        <div
          v-for="track in playlistTracks"
          :key="track.id"
          class="playlist-track-row"
        >
          <div class="track-meta-section">
            <img
              :src="track.artworkUrl"
              :alt="track.title"
              referrerpolicy="no-referrer"
              class="track-artwork"
            />
            <div class="text-info">
              <h4 class="track-title" @click="handleNavigateToTrack(track.id)">
                {{ track.title }}
              </h4>
              <p class="track-artist">{{ track.artist }}</p>
            </div>
          </div>

          <div class="track-rating-box">
            <StarIcon
              v-for="i in 5"
              :key="i"
              :class="[
                'detail-star-icon',
                i <= (track.rating || 0) ? 'star-active' : 'star-dark'
              ]"
            />
          </div>

          <div class="track-actions-row">
            <button
              @click="playerStore.toggleTrack(track)"
              class="btn-play"
            >
              <PlayIcon v-slot v-if="!isCurrentlyPlaying(track.id)" class="play-svg-details" />
              <PauseIcon v-slot v-else class="pause-svg-details animate-pulse" />
            </button>

            <button
              @click="handleNavigateToTrack(track.id)"
              class="btn-diary-redirect"
            >
              {{ i18nStore.t('search.diary') }}
            </button>

            <button
              @click="removeTrack(track.id)"
              class="btn-remove-track"
              :title="i18nStore.t('playlist.removeTrack')"
            >
              <TrashIcon class="trash-svg-details" />
            </button>
          </div>
        </div>
      </div>

      <div v-else class="empty-state-container">
        <BaseEmptyState
          :title="i18nStore.t('playlist.emptyTitle')"
          :description="i18nStore.t('playlist.emptyDesc')"
        >
          <template #icon>
            <FolderOpenIcon class="folder-empty-icon" />
          </template>
          
          <template #action>
            <button
              @click="navigateToLibrary"
              class="btn-go-library"
            >
              {{ i18nStore.t('playlist.toLibraryBtn') }}
            </button>
          </template>
        </BaseEmptyState>
      </div>
    </div>

    <div v-else class="empty-state-container">
      <BaseEmptyState
        title="Плейлист не найден"
        description="Запрашиваемый вами плейлист не существует или был удален."
      >
        <template #action>
          <button
            @click="navigateToPlaylists"
            class="btn-return-playlists"
          >
            Вернуться к плейлистам
          </button>
        </template>
      </BaseEmptyState>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePlaylistsStore } from '../app/stores/playlistsStore';
import { useLibraryStore } from '../app/stores/libraryStore';
import { usePlayerStore } from '../app/stores/playerStore';
import BaseEmptyState from '../shared/ui/BaseEmptyState.vue';
import {
  ArrowLeft as ArrowLeftIcon,
  Folder as FolderIcon,
  FolderOpen as FolderOpenIcon,
  Star as StarIcon,
  Play as PlayIcon,
  Pause as PauseIcon,
  Trash2 as TrashIcon
} from 'lucide-vue-next';
import { useI18nStore } from '@/app/stores/i18nStore.ts';

const route = useRoute();
const router = useRouter();
const playlistsStore = usePlaylistsStore();
const libraryStore = useLibraryStore();
const playerStore = usePlayerStore();
const i18nStore = useI18nStore();

const playlistId = computed(() => route.params.id as string);

const playlist = computed(() => {
  return playlistsStore.playlists.find(p => p.id === playlistId.value);
});

const playlistTrackCount = computed(() => {
  return playlist.value ? playlist.value.trackIds.length : 0;
});

const formattedDate = computed(() => {
  if (!playlist.value?.createdAt) return 'недавно';
  return new Date(playlist.value.createdAt).toLocaleDateString('ru-RU', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
});

const playlistTracks = computed(() => {
  if (!playlist.value) return [];
  return playlist.value.trackIds
    .map(id => libraryStore.tracks.find(t => t.id === id))
    .filter(Boolean) as any[];
});

const removeTrack = (trackId: string) => {
  playlistsStore.removeTrackFromPlaylist(playlistId.value, trackId);
};

const deletePlaylist = () => {
  const c = confirm('Вы уверены, что хотите полностью удалить этот плейлист?');
  if (c && playlist.value) {
    playlistsStore.deletePlaylist(playlist.value.id);
    router.replace('/playlists');
  }
};

const isCurrentlyPlaying = (trackId: string) => {
  return playerStore.isPlaying && playerStore.currentTrack?.id === trackId;
};

const handleNavigateToTrack = (trackId: string) => {
  router.push(`/track/${trackId}`);
};

const navigateToPlaylists = () => {
  router.push('/playlists');
};

const navigateToLibrary = () => {
  router.push('/library');
};
</script>

<style scoped lang="scss">
.playlist-details {
  width: 100%;
  max-width: 896px;
  margin: 0 auto;
  padding: 32px 16px;

  @media (min-width: 768px) {
    padding: 48px 16px;
  }
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s ease;
  margin-bottom: 24px;

  &:hover {
    color: var(--text-primary);
  }
}

.back-icon {
  width: 16px;
  height: 16px;
}

.list-details-card {
  background: linear-gradient(90deg, rgba(92, 33, 237, 0.08) 0%, var(--bg-card) 100%);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 24px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.35);

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    padding: 32px;
  }
}

.card-radial-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 10% 10%, rgba(139, 92, 246, 0.03) 0%, transparent 60%);
  pointer-events: none;
}

.card-main-info {
  display: flex;
  align-items: center;
  gap: 20px;
  min-width: 0;
}

.folder-icon-box {
  padding: 18px;
  border-radius: 16px;
  background-color: rgba(139, 92, 246, 0.15);
  color: #a78bfa;
  border: 1px solid rgba(139, 92, 246, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.folder-svg {
  width: 32px;
  height: 32px;
}

.text-meta-block {
  min-width: 0;
}

.playlist-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 6px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (min-width: 768px) {
    font-size: 1.5rem;
  }
}

.playlist-desc {
  font-size: 0.75rem;
  color: var(--text-secondary);
  line-height: 1.6;
  font-weight: 500;
  margin: 0 0 12px 0;
  max-width: 576px;
}

.playlist-badges-row {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 10px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-family: var(--font-mono);
}

.bullet-dot {
  font-size: 12px;
}

.tracks-count-highlight {
  color: var(--color-violet-hover);
}

.btn-delete-list {
  background-color: rgba(244, 63, 94, 0.08);
  border: 1px solid rgba(244, 63, 94, 0.15);
  color: #fb7185;
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 8px 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
  align-self: flex-start;

  &:hover {
    background-color: rgba(244, 63, 94, 0.15);
    border-color: rgba(244, 63, 94, 0.3);
  }

  &:active {
    transform: scale(0.98);
  }

  @media (min-width: 768px) {
    align-self: auto;
  }
}

.playlist-tracks-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tracks-stack-title {
  font-size: 10px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding-bottom: 4px;
  padding-left: 16px;
  margin-top: 24px;

}

.playlist-track-row {
  background-color: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  padding: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.02);
  }
}

.track-meta-section {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  flex: 1;
}

.track-artwork {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.5);
  flex-shrink: 0;
}

.text-info {
  min-width: 0;
}

.track-title {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;

  &:hover {
    color: var(--color-violet-hover);
  }
}

.track-artist {
  font-size: 11px;
  color: var(--text-secondary);
  margin: 2px 0 0 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.track-rating-box {
  display: none;

  @media (min-width: 640px) {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
}

.detail-star-icon {
  width: 12px;
  height: 12px;

  &.star-active {
    color: #f59e0b;
    fill: #f59e0b;
  }
  &.star-dark {
    color: #1e293b;
  }
}

.track-actions-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.btn-play {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: rgba(0, 0, 0, 0.35);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.04);
    color: var(--color-violet);
  }
}

.play-svg-details {
  width: 14px;
  height: 14px;
}

.pause-svg-details {
  width: 14px;
  height: 14px;
  color: var(--color-violet);
}

.btn-diary-redirect {
  font-family: inherit;
  font-size: 10px;
  font-weight: 700;
  color: var(--text-secondary);
  background-color: rgba(0, 0, 0, 0.35);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 6px 10px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: var(--text-primary);
    background-color: rgba(255, 255, 255, 0.04);
  }
}

.btn-remove-track {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: none;
  border: none;
  color: #fb7185;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(244, 63, 94, 0.08);
    color: #fb7185;
  }
}

.trash-svg-details {
  width: 14px;
  height: 14px;
}

.empty-state-container {
  padding: 24px 0;
}

.folder-empty-icon {
  width: 24px;
  height: 24px;
  color: var(--text-muted);
}

.btn-go-library {
  padding: 10px 20px;
  background: linear-gradient(90deg, var(--color-violet) 0%, var(--color-indigo) 100%);
  color: #fff;
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.25);

  &:hover {
    background: linear-gradient(90deg, var(--color-violet-hover) 0%, #4338ca 100%);
  }
}

.btn-return-playlists {
  padding: 10px 20px;
  background-color: var(--bg-card);
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.04);
    color: var(--text-primary);
  }
}
</style>
