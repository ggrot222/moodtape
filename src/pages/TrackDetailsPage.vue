<template>
  <div class="track-details animate-fade-in">
    <button @click="navigateToLibrary" class="back-btn">
      <ArrowLeftIcon class="back-icon" />
      <span>Назад в библиотеку</span> 
    </button>
    
    <div v-if="track">
      <div class="details-container">
        <div class="details-grid">
          
          <div class="artwork-col">
            <div class="artwork-preview-box">
              <img 
                :src="track.artworkUrl" 
                :alt="track.title" 
                referrerpolicy="no-referrer"
                class="artwork-img" 
              />
              <div v-if="isCurrentlyPlaying" class="playing-indicator">
                <span class="ping-dot"></span>
                <span>Играет</span>
              </div>
            </div>
            
            <button @click="playerStore.toggleTrack(track)" class="btn-play-preview">
              <PlayIcon v-if="!isCurrentlyPlaying" class="play-svg" />
              <PauseIcon v-else class="pause-svg" />
              <span>{{ isCurrentlyPlaying ? 'Пауза' : 'Слушать превью' }}</span>
            </button>    
          </div> <div class="metadata-col">
            <div class="meta-header">
              <span class="genre-tag">{{ track.genre }}</span>

              <h2 class="track-title">{{ track.title }}</h2>

              <p class="track-artist">{{ track.artist }}</p>
              
              <div class="durations-line">
                <span v-if="track.album" class="album-name">{{ track.album }}</span>
                <span class="separator" v-if="track.album">&bull;</span>
                <span class="duration-stamp">{{ formattedDuration }}</span>
              </div>
            </div>
            
            <TrackRating v-model="rating" />

            <TrackMoodSelect v-model="mood" />

            <div class="journal-group">
              <span class="journal-label">
                <BookOpenIcon class="journal-label-icon" />
                <span>Заметка в дневнике</span>
              </span>
              <textarea
                v-model="journalEntry"
                placeholder="Напишите свой отзыв, воспоминания, почему вы сохранили эту песню или какие чувства она у вас вызывает..."
                rows="4"
                class="textarea-journal"
              ></textarea>
            </div>
            
            <div class="journal-group">
              <span class="journal-label">
                <LinkIcon class="journal-label-icon" />
                <span>Источник аудио</span>
              </span>
              <input
                type="url"
                v-model="previewUrl"
                placeholder="https://example.com/song.mp3 (Введите прямую ссылку на аудиофайл для полной версии)"
                class="input-audio-url"
              />
              <p class="field-help font-mono">
                * По умолчанию API iTunes предоставляет превью 30 сек. Вы можете вставить сюда прямую ссылку на любой аудиофайл (.mp3 / .wav / .ogg), чтобы слушать его полностью!
              </p>
            </div>
            
            <div class="button-actions">
              <button @click="saveDiaryEntry" class="btn-save">
                <div v-if="saving" class="spinner-svg"></div>
                <CheckIcon v-else class="check-svg" />
                <span>Сохранить в дневник</span>
              </button>
            </div>
          </div> 
        </div> 
      </div> 
      </div> 
    <div v-else class="empty-state-fallback-wrapper">
      <BaseEmptyState
        title="Запись о треке не найдена"
        description="Запрашиваемый музыкальный трек отсутствует в вашей активной библиотеке-дневнике."
      >
        <template #action>
          <button @click="navigateToLibrary" class="btn-return-library">
            Перейти в библиотеку
          </button>
        </template>
      </BaseEmptyState>
    </div>
    
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';
import { useLibraryStore } from '@/app/stores/libraryStore';
import { usePlayerStore } from '@/app/stores/playerStore';
import { ArrowLeftIcon, PauseIcon, PlayIcon, BookOpenIcon, CheckIcon, LinkIcon } from 'lucide-vue-next';
import { useRoute, useRouter } from 'vue-router';
import type { TrackMood } from '@/entities/track/types/track.types';
import { formatTrackDuration } from '@/shared/utils/formatTrackDuration';
import BaseEmptyState from '@/shared/ui/BaseEmptyState.vue';
import TrackRating from '@/features/track-rating/components/TrackRating.vue';
import TrackMoodSelect from '@/features/track-mood/components/TrackMoodSelect.vue';

const route = useRoute();
const router = useRouter();
const libraryStore = useLibraryStore();
const playerStore = usePlayerStore();

const trackId = computed(() => route.params.id as string);

const track = computed(() => {
    return libraryStore.tracks.find(track => track.id === trackId.value);
})
 

const rating = ref(0);
const mood = ref<TrackMood | undefined>(undefined);
const journalEntry = ref('');
const previewUrl = ref('');
const saving = ref(false);

const initializeState = () => {
  if (track.value) {
    rating.value = track.value.rating || 0;
    mood.value = track.value.mood;
    journalEntry.value = track.value.journalEntry || '';
    previewUrl.value = track.value.previewUrl || '';
  }
};

onMounted(() => {
  initializeState();
});

watch(track, () => {
  initializeState();
}, { immediate: true });

const formattedDuration = computed(() => {
  if (!track.value) return '0:00';
  return formatTrackDuration(track.value.durationMs);
});

const isCurrentlyPlaying = computed(() => {
  return playerStore.isPlaying && playerStore.currentTrack?.id === trackId.value;
});

const saveDiaryEntry = () => {
  if (!track.value) return;
  
  saving.value = true;
  
  // Simulate database save cycle for visual feedback
  setTimeout(() => {
    libraryStore.updateTrack(trackId.value, {
      rating: rating.value,
      mood: mood.value,
      journalEntry: journalEntry.value,
      previewUrl: previewUrl.value
    });
    saving.value = false;
    // Route back to the Library page to see updated logs
    router.push('/library');
  }, 400);
};

const navigateToLibrary = () => {
  router.push('/library');
};
</script>

<style scoped lang="scss">
.track-details {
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
  transition: color 0.15s ease;
  margin-bottom: 24px;

  &:hover {
    color: var(--text-primary);
  }
}

.back-icon {
  width: 16px;
  height: 16px;
}

.details-container {
  background-color: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 24px;
  padding: 26px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.35);
  position: relative;

  @media (min-width: 768px) {
    padding: 32px;
  }
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 32px;
  align-items: start;

  @media (min-width: 768px) {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
}

.artwork-col {
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (min-width: 768px) {
    grid-column: span 5 / span 5;
  }
}

.artwork-preview-box {
  position: relative;
  aspect-ratio: 1 / 1;
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background-color: #020617;
  border: 1px solid var(--border-color);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
}

.artwork-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.playing-indicator {
  position: absolute;
  bottom: 12px;
  left: 12px;
  background-color: var(--color-violet);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  display: flex;
  align-items: center;
  gap: 4px;
}

.ping-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background-color: #fff;
  animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.btn-play-preview {
  width: 100%;
  background-color: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-size: 0.75rem;
  font-weight: 700;
  font-family: inherit;
  padding: 14px 16px;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.05);
    color: var(--text-primary);
  }

  &:active {
    transform: scale(0.98);
  }
}

.play-svg {
  width: 16px;
  height: 16px;
  color: var(--color-violet-hover);
  fill: currentColor;
}

.pause-svg {
  width: 16px;
  height: 16px;
  color: var(--color-violet-hover);
  fill: currentColor;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.metadata-col {
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (min-width: 768px) {
    grid-column: span 7 / span 7;
  }
}

.meta-header {
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

.genre-tag {
  font-size: 9px;
  font-family: var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 700;
  color: #c4b5fd;
  background-color: rgba(139, 92, 246, 0.12);
  border: 1px solid rgba(139, 92, 246, 0.08);
  padding: 2px 8px;
  border-radius: 4px;
  display: inline-block;
}

.track-title {
  font-size: 1.25rem;
  font-weight: 900;
  color: var(--text-primary);
  letter-spacing: -0.02em;
  margin: 12px 0 4px 0;

  @media (min-width: 768px) {
    font-size: 1.5rem;
  }
}

.track-artist {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-secondary);
  margin: 0 0 8px 0;
}

.durations-line {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.album-name {
  font-style: italic;
}

.duration-stamp {
  font-family: var(--font-mono);
}

.journal-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.journal-label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  letter-spacing: 0.05em;
  display: flex;
  align-items: center;
  gap: 6px;
}

.journal-label-icon {
  width: 14px;
  height: 14px;
}

.textarea-journal {
  width: 100%;
  background-color: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 14px 16px;
  font-size: 0.75rem;
  color: var(--text-primary);
  font-family: inherit;
  font-weight: 500;
  line-height: 1.6;
  outline: none;
  resize: none;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  &::placeholder {
    color: var(--text-muted);
    opacity: 0.6;
  }

  &:hover {
    border-color: var(--color-violet-hover);
  }

  &:focus {
    border-color: var(--color-violet);
    box-shadow: 0 0 0 2px var(--border-focus);
    background-color: var(--bg-card);
  }
}

.button-actions {
  padding-top: 8px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn-save {
  flex: 1;
  background: linear-gradient(90deg, var(--color-violet) 0%, var(--color-indigo) 100%);
  color: #fff;
  font-weight: 700;
  font-size: 0.75rem;
  font-family: inherit;
  border: none;
  border-radius: 12px;
  padding: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.25);

  &:hover {
    background: linear-gradient(90deg, var(--color-violet-hover) 0%, #4338ca 100%);
  }

  &:active {
    transform: scale(0.98);
  }
}

.check-svg {
  width: 16px;
  height: 16px;
}

.spinner-svg {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  animation: spin 0.6s linear infinite;
}

.empty-state-fallback-wrapper {
  padding: 48px 0;
}

.btn-return-library {
  padding: 10px 20px;
  background-color: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.04);
    color: var(--text-primary);
  }
}

@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.input-audio-url {
  width: 100%;
  background-color: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 0.75rem;
  color: var(--text-primary);
  font-family: inherit;
  font-weight: 500;
  outline: none;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  &::placeholder {
    color: var(--text-muted);
    opacity: 0.6;
  }

  &:hover {
    border-color: var(--color-violet-hover);
  }

  &:focus {
    border-color: var(--color-violet);
    box-shadow: 0 0 0 2px var(--border-focus);
    background-color: var(--bg-card);
  }
}

.field-help {
  font-size: 10px;
  color: var(--text-muted);
  line-height: 1.4;
  margin-top: 2px;
  opacity: 0.8;
}



</style>
