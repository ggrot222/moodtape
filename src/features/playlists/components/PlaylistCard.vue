<template>
    <div
    @click="$emit('click', playlist.id)"
    class="playlist-card"
  >
          <div class='playlist-icon-container'>
          <MusicIcon class='music-icon'/>
          <span class="track-count-badge">
         {{ playlist.trackIds.length }}
          </span>
        </div>
        <div class="playlist-details">
      <h4 class="playlist-title">
        {{ playlist.name }}
      </h4>
      <p class="playlist-desc">
        {{ playlist.description || i18nStore.t('playlist.defaultDescription') }}
      </p>
      
      <div class="playlist-footer">
        <span class="playlist-date">
          {{ i18nStore.t('playlist.createdLabel') }} {{ formattedDate }}
        </span>
        
        <span class="explore-badge">
          <span>{{ i18nStore.t('playlist.open') }}</span>
          <ChevronRightIcon class="chevron-right-svg" />
        </span>
      </div>
    </div>
    <button
      @click.stop="$emit('delete', playlist.id)"
      class="btn-delete-playlist"
      :title="i18nStore.t('playlist.delete')"
    >
      <TrashIcon class="trash-icon" />
    </button>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { MusicIcon, ChevronRightIcon, TrashIcon } from 'lucide-vue-next';
import type { Playlist } from '../../../entities/playlist/types/playlist.types.ts';
import { useI18nStore } from '../../../app/stores/i18nStore';


const props = defineProps<{
     playlist: Playlist;
}>();


defineEmits<{
  (e: 'click', id: string): void;
  (e: 'delete', id: string): void;
}>();

const i18nStore = useI18nStore();

const formattedDate = computed(() => {
  if (!props.playlist.createdAt) return i18nStore.t('playlist.recently');
  const d = new Date(props.playlist.createdAt);
  const localeCode = i18nStore.currentLocale === 'ru' ? 'ru-RU' : 'en-US';
  return d.toLocaleDateString(localeCode, { month: 'short', day: 'numeric', year: 'numeric' });
});

</script>

<style scoped lang="scss">
.playlist-card {
  background-color: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: start;
  gap: 16px;
  cursor: pointer;
  position: relative;

  &:hover {
    background-color: rgba(22, 20, 44, 0.7);
    border-color: rgba(139, 92, 246, 0.2);

    .playlist-icon-container {
      background-color: rgba(139, 92, 246, 0.12);
    }

    .playlist-title {
      color: #c084fc;
    }

    .explore-badge {
      transform: translateX(6px);
    }

    .btn-delete-playlist {
      opacity: 1;
    }
  }
}

.playlist-icon-container {
  position: relative;
  padding: 16px;
  background-color: rgba(139, 92, 246, 0.06);
  border: 1px solid rgba(139, 92, 246, 0.1);
  border-radius: 12px;
  color: #c084fc;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background-color 0.2s ease;
}

.music-icon {
  width: 24px;
  height: 24px;
}

.track-count-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  background-color: var(--color-violet);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 9999px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

.playlist-details {
  min-width: 0;
  flex: 1;
}

.playlist-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin: 0 0 4px 0;
  transition: color 0.15s ease;
}

.playlist-desc {
  font-size: 0.75rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0 0 12px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.playlist-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.playlist-date {
  font-size: 9px;
  font-family: inherit;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
}

.explore-badge {
  font-size: 11px;
  color: #a78bfa;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 2px;
  transition: transform 0.2s ease;
}

.chevron-right-svg {
  width: 14px;
  height: 14px;
}

.btn-delete-playlist {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 6px;
  border-radius: 8px;
  background-color: rgba(0, 0, 0, 0.4);
  border: 1px solid var(--border-color);
  color: var(--text-muted);
  opacity: 0;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: rgba(225, 29, 72, 0.1);
    border-color: rgba(225, 29, 72, 0.2);
    color: #f43f5e;
  }
}

.trash-icon {
  width: 14px;
  height: 14px;
}
</style>
