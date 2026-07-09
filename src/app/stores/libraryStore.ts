import { defineStore } from "pinia";
import { ref, computed } from 'vue';
import { useToastStore } from "./toastStore";
import type { Track } from "@/entities/track/types/track.types";

export const useLibraryStore = defineStore('library', () => {

const tracks = ref<Track[]>([]);
const toastStore = useToastStore();
  

const loadFromStorage = () => {
    try {
        const saved = localStorage.getItem('moodtape_library');

        if(saved){
            tracks.value = JSON.parse(saved);
        }else{
            tracks.value = [];
    saveToStorage();
        }
        } catch (error) {
          console.error('Не удалось загрузить хранилище библиотеки:', error);

        }
    };

      const saveToStorage = () => {
    localStorage.setItem('moodtape_library', JSON.stringify(tracks.value));
  };
  
  const logTrack = (newTrack: Omit<Track, 'isLogged' | 'addedAt' >) =>{
    const exists = tracks.value.find(t => t.id === newTrack.id);
    if(exists){
        exists.isLogged = true;
        if (!exists.addedAt) exists.addedAt = new Date().toISOString();
    }else {
        tracks.value.push({
            ...newTrack,
            isLogged: true,
            addedAt: new Date().toISOString()
        });
    }
    saveToStorage();
      toastStore.showToast(`"${newTrack.title}" добавлена в библиотеку!`);
}

  const getTrackById = (id: string) => {
    return computed(() => tracks.value.find(t => t.id === id));

};

const updateTrack = (id: string, updates: Partial<Track>) => {
  const idx = tracks.value.findIndex(t => t.id === id);
  
  if (idx !== -1) {
    const currentTrack = tracks.value[idx];
    
    if (currentTrack) { 
      tracks.value[idx] = { 
        ...currentTrack, 
        ...updates, 
        id: currentTrack.id 
      };
      saveToStorage();
      toastStore.showToast('Дневник обновлен', 'success');
    }
  }
};


  const removeTrack = (id: string) => {
    const track = tracks.value.find(t => t.id === id);
    const title = track ? `"${track.title}"` : 'Песня / Track';
    tracks.value = tracks.value.filter(t => t.id !== id);
    saveToStorage();
    toastStore.showToast(`${title} удалена из библиотеки`, 'info');
  };


 loadFromStorage()
 return{
    tracks,
    logTrack,
    getTrackById,
    updateTrack,
    removeTrack,
 }

});
