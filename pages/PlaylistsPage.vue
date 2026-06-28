<template>
  <div class="playlists-page">
    
    <div class="playlists-header">    
        <h2 class="playlists-title">Плейлисты</h2>
        <p class="playlists-subtitle">
            Организуйте свои оцененные треки в коллекции по настроению.
        </p>
    </div>

    <div class="playlists-grid">
      <div class="form-col">
        <PlaylistForm @create="handleCreatePlaylist" />
      </div>

        <div class="display-col">
          <div v-if="playlistsStore.playlists.length ">
            <div class="display-header">
               Пользовательские коллекции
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
              title="Плейлистов пока нет"
              description="Создайте свою первую коллекцию, введя название и описание в форме слева."
            >
              <template #icon>
                <svg class="empty-folder-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" />
                </svg>
              </template>
            </BaseEmptyState>
          </div>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import PlaylistCard from '../features/playlists/components/PlaylistCard.vue';
import { usePlaylistsStore } from '../app/stores/playlistsStore'; 
import PlaylistForm from '@/features/playlists/components/PlaylistForm.vue';

const router = useRouter();
const playlistsStore = usePlaylistsStore();


const handleCreatePlaylist = (data: { name: string; description: string }) => {
  playlistsStore.createPlaylist(data.name, data.description);
};

const handleExplorePlaylist = (id: string) => {
  router.push(`/playlist/${id}`);
};

const handleDeletePlaylist = (id: string) => {
  const c = confirm('Вы уверены, что хотите удалить этот плейлист?');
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
  color: var(--text-muted);
}
</style>

