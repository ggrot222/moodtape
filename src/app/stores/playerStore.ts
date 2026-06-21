import { defineStore } from 'pinia'; 
import { ref } from 'vue'; 
import type { Track } from '../../entities/track/types/track.types';

export const usePlayerStore = defineStore('player', () => {
  const currentTrack = ref<Track | null>(null);
  const isPlaying = ref(false);
  let audioInstance: HTMLAudioElement | null = null;

  // Остановить текущее аудио полностью
  const stop = () => {
    if (audioInstance) {
      audioInstance.pause();
      audioInstance.src = '';
      audioInstance.load();
      audioInstance = null;
    }
    isPlaying.value = false;
  };

  // Основной метод управления воспроизведением
  const toggleTrack = (track: Track) => {
    if (!track.previewUrl) return;

    // Сценарий 1: Кликнули на тот же самый трек, который уже выбран
    if (currentTrack.value?.id === track.id) {
      if (isPlaying.value) {
        audioInstance?.pause();
        isPlaying.value = false;
      } else {
        audioInstance?.play().catch((e) => console.error('Ошибка воспроизведения:', e));
        isPlaying.value = true;
      }
      return;
    }

    // Сценарий 2: Кликнули на совершенно другой трек (или первый запуск)
    stop(); // Сбрасываем старый трек, если он был
    currentTrack.value = track;

    audioInstance = new Audio(track.previewUrl);
    
    audioInstance.addEventListener('ended', () => {
      isPlaying.value = false;
    });

    audioInstance.play()
      .then(() => {
        isPlaying.value = true;
      })
      .catch((e) => {
        console.error('Ошибка при старте нового трека:', e);
        isPlaying.value = false;
      });
  };

  return {
    currentTrack,
    isPlaying,
    stop,
    toggleTrack,
  };
});