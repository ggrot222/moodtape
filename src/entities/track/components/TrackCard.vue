<template>
  <div class="track-card">
    <div class="artwork-wrapper">
      <img
        :src="track.artworkUrl || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&auto=format&fit=crop&q=80'"
        :alt="track.title"
        referrerpolicy="no-referrer"
        class="artwork-image"
      />
      
      <div class="overlay-play">
        <button
          @click.stop="handlePreviewClick"
          class="overlay-play-btn"
        >
          <PlayIcon v-if="!isCurrentlyPlaying" class="play-svg-icon" />
          <PauseIcon v-else class="pause-svg-icon" />
        </button>
      </div>

      <!-- Quick duration tag -->
      <div class="duration-badge">
      </div>

      <!-- Spinner if loading this specific track preview -->
      <div v-if="isCurrentlyLoading" class="loading-spinner">
        <div class="spinner-ring"></div>
      </div>
    </div>

    <!-- Metadata -->
    <div class="track-info">
      <div>
        <div class="title-row">
          <h4 class="title-text" >
            {{ track.title }}
          </h4>
        </div>
        
        <p class="artist-text">
          {{ track.artist }}
        </p>
        
        <div class="genre-row">
          <span class="genre-tag">
            {{ track.genre }}
          </span>
          <span v-if="track.album" class="album-text">
            &bull; {{ track.album }}
          </span>
        </div>

        <!-- Rating and Mood (if logged into music diary) -->
        <div v-if="track.isLogged && (track.mood || track.rating)" class="diary-badge-row">
          <!-- Mood Tag -->
          <span
            v-if="track.mood"
            :class="[
              'mood-tag',
            ]"
          >
            {{ track.mood }}
          </span>

          <!-- Stars -->
          <div v-if="track.rating" class="stars-box">
            <StarIcon
              v-for="i in 5"
              :key="i"
              :class="[
                'star-icon',
                { 'is-filled': i <= (track.rating || 0) }
              ]"
            />
          </div>
        </div>

        <p v-if="track.isLogged && track.journalEntry" class="journal-preview">
          "{{ track.journalEntry }}"
        </p>
      </div>

      <div class="card-footer">
        <button
          @click="handlePreviewClick"
          class="footer-preview-btn"
        >
          <PlayIcon v-if="!isCurrentlyPlaying" class="btn-icon" />
          <PauseIcon v-else class="btn-icon active-icon" />
          <span>{{ isCurrentlyPlaying ? 'Pauseing' : 'Preview' }}</span>
        </button>

        <slot name="actions" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PauseIcon, PlayIcon, StarIcon } from 'lucide-vue-next';
import type { Track } from '../types/track.types';
import { useRouter } from 'vue-router';
import { usePlayerStore } from '@/app/stores/playerStore';
import { computed } from 'vue';
      
interface Props{
    track: Track;
    queue?: Track[];

}
const props = defineProps<Props>()
const router = useRouter()
const playerStore = usePlayerStore()


const isCurrentlyLoading = computed(() => {
  return playerStore.isLoading && playerStore.currentTrack?.id === props.track.id;
});

const isCurrentlyPlaying = computed(() => {
  return playerStore.isPlaying && playerStore.currentTrack?.id === props.track.id;
});
const handlePreviewClick = () => {
  playerStore.toggleTrack(props.track);
};

</script>

<style scoped lang="scss">
.track-card {
  background-color: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.03);
  border-radius: 16px;
  padding: 18px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);

  &:hover {
    background-color: rgba(24, 22, 45, 0.7);
    border-color: rgba(124, 58, 237, 0.15);
    transform: translateY(-2px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);

    .artwork-image {
      transform: scale(1.05);
    }
  }
}

.artwork-wrapper {
  position: relative;
  aspect-ratio: 1 / 1;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background-color: #09090e;
  margin-bottom: 16px;

  &:hover {
    .overlay-play {
      opacity: 1;
    }
    .overlay-play-btn {
      transform: scale(1);
    }
  }
}

.artwork-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.overlay-play {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(2px);
  opacity: 0;
  transition: opacity 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.overlay-play-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: var(--color-violet);
  color: #fff;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 16px rgba(124, 58, 237, 0.5);
  transform: scale(0.9);
  transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: pointer;

  &:hover {
    background-color: var(--color-violet-hover);
  }

  .play-svg-icon {
    width: 20px;
    height: 20px;
    fill: currentColor;
    margin-left: 2px;
  }

  .pause-svg-icon {
    width: 20px;
    height: 20px;
    fill: currentColor;
  }
}

.duration-badge {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background-color: rgba(13, 12, 27, 0.85);
  padding: 4px 8px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-secondary);
  letter-spacing: 0.05em;
}

.loading-spinner {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
}

.spinner-ring {
  width: 14px;
  height: 14px;
  border: 2px solid var(--color-violet);
  border-top-color: transparent;
  border-radius: 50%;
  animation: card-spin-anim 0.8s linear infinite;
}

@keyframes card-spin-anim {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.track-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.title-row {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 4px;
}

.title-text {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  line-clamp: 1;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: color 0.15s ease;

  &:hover {
    color: var(--color-violet-hover);
  }
}

.artist-text {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
  line-clamp: 1;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 2px;
}

.genre-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 14px;
}

.genre-tag {
  font-size: 10px;
  background-color: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-muted);
  padding: 2px 8px;
  border-radius: 6px;
  font-family: var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.album-text {
  font-size: 10px;
  color: var(--text-muted);
  font-style: italic;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.diary-badge-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  padding: 8px;
  background-color: rgba(0, 0, 0, 0.15);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.02);
}

.mood-tag {
  font-size: 9px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.mood-focus {
  background-color: rgba(124, 58, 237, 0.15);
  color: #a78bfa;
  border: 1px solid rgba(124, 58, 237, 0.2);
}
.mood-energy {
  background-color: rgba(245, 158, 11, 0.15);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.2);
}
.mood-chill {
  background-color: rgba(6, 182, 212, 0.15);
  color: #22d3ee;
  border: 1px solid rgba(6, 182, 212, 0.2);
}
.mood-sad {
  background-color: rgba(99, 102, 241, 0.15);
  color: #818cf8;
  border: 1px solid rgba(99, 102, 241, 0.2);
}
.mood-happy {
  background-color: rgba(16, 185, 129, 0.15);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.2);
}
.mood-default {
  background-color: rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
}

.stars-box {
  display: flex;
  align-items: center;
  gap: 2px;
}

.star-icon {
  width: 12px;
  height: 12px;
  color: rgba(255, 255, 255, 0.1);

  &.is-filled {
    color: var(--color-amber);
    fill: var(--color-amber);
  }
}

.journal-preview {
  font-size: 11px;
  color: var(--text-secondary);
  font-style: italic;
  line-height: 1.6;
  margin-bottom: 16px;
  padding: 8px;
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.04);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-footer {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.03);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.footer-preview-btn {
  flex: 1;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 12px;
  padding: 8px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.06);
    color: var(--text-primary);
  }

  &:active {
    transform: scale(0.98);
  }

  .btn-icon {
    width: 14px;
    height: 14px;

    &.active-icon {
      color: var(--color-violet-hover);
    }
  }
}
</style>
