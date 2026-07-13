<template>
  <div class="playlists-page">
    <div class="playlists-header">
      <h2 class="playlists-title">{{ i18nStore.t('playlists.title') }}</h2>
      <p class="playlists-subtitle">
        {{ i18nStore.t('playlists.subtitle') }}
      </p>
    </div>
    <div class="playlists-grid">
      <div class="form-col">
        <PlaylistForm @create="handleCreatePlaylist" />
      </div>
      <div class="display-col">
        <div v-if="playlistsStore.playlists.length">
          <div class="display-header">
            {{ i18nStore.t('playlists.customCollections') }}
          </div>
          <div class="cards-grid">
            <PlaylistCard
              v-for="playlist in playlistsStore.playlists"
              :key="playlist.id"
              :playlist="playlist"
              @click="handleExplorePlaylist"
              @delete="handleDeletePlaylist"
            />
          </div>
        </div>
        <div v-else>
          <BaseEmptyState
            :title="i18nStore.t('playlists.emptyTitle')"
            :description="i18nStore.t('playlists.emptyDesc')"
          >
            <template #icon>
              <svg class="empty-folder-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" fill-opacity="0.15" stroke-width="2" />
                <circle cx="8" cy="10" r="1.5" fill="currentColor" stroke="none" />
                <circle cx="16" cy="10" r="1.5" fill="currentColor" stroke="none" />
                <path d="M8.5 16 Q12 13 15.5 16" stroke-width="2" />
              </svg>
            </template>
          </BaseEmptyState>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlaylistsStore } from '../app/stores/playlistsStore';
import { useRouter } from 'vue-router';
import PlaylistForm from '../features/playlists/components/PlaylistForm.vue';
import PlaylistCard from '../features/playlists/components/PlaylistCard.vue';
import BaseEmptyState from '../shared/ui/BaseEmptyState.vue';
import { useI18nStore } from '@/app/stores/i18nStore.ts';

const router = useRouter();
const playlistsStore = usePlaylistsStore();
const i18nStore = useI18nStore();

const handleCreatePlaylist = (data: { name: string; description: string }) => {
  playlistsStore.createPlaylist(data.name, data.description);
};

const handleExplorePlaylist = (id: string) => {
  router.push(`/playlist/${id}`);
};

const handleDeletePlaylist = (id: string) => {
  const c = confirm(i18nStore.t('playlists.deleteConfirm'));
  if (c) {
    playlistsStore.deletePlaylist(id);
  }
};
</script>

<style scoped lang="scss">
.playlists-page {
  width: 100%;
  max-width: 1152px;
  margin: 0 auto;
  padding: 32px 16px;

  @media (min-width: 768px) {
    padding: 48px 16px;
  }
}

.playlists-header {
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.playlists-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.playlists-subtitle {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: 4px;
  margin-bottom: 0;
}

.playlists-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 32px;
  align-items: start;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.form-col {
  @media (min-width: 1024px) {
    grid-column: span 4 / span 4;
  }
}

.display-col {
  @media (min-width: 1024px) {
    grid-column: span 8 / span 8;
  }
}

.display-header {
  font-size: 10px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding-left: 16px;
  margin-bottom: 16px;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 18px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.empty-folder-svg {
  width: 24px;
  height: 24px;
  color: inherit;
}
</style>

