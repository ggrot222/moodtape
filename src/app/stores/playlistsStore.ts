import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useToastStore } from './toastStore';
import type { Playlist } from '../../entities/playlist/types/playlist.types';
import { generateId } from '../../shared/utils/generateId';

export const usePlaylistsStore = defineStore('playlists', () => {
  const playlists = ref<Playlist[]>([]);
  const toastStore = useToastStore();

  const loadFromStorage = () => {
    try {
      const saved = localStorage.getItem('moodtape_playlists');
      if (saved) {
        playlists.value = JSON.parse(saved);
      } else {
        playlists.value = [];
        saveToStorage();
      }
    } catch (e) {
      console.error('Failed to load playlists store:', e);
    }
  };

  const saveToStorage = () => {
    localStorage.setItem('moodtape_playlists', JSON.stringify(playlists.value));
  };


  const createPlaylist = (name: string, description: string = ''): Playlist => {
    const newPlaylist: Playlist = {
      id: generateId(),
      name,
      description,
      trackIds: [],
      createdAt: new Date().toISOString()
    };
    playlists.value.push(newPlaylist);
    saveToStorage();
    toastStore.showToast(`Плейлист "${name}" создан! / Playlist "${name}" created!`, 'success');
    return newPlaylist;
  };

  const addTrackToPlaylist = (playlistId: string, trackId: string) => {
    const reqPlayList = playlists.value.find(p => p.id === playlistId)
    if(reqPlayList){
      if(!reqPlayList.trackIds.includes(trackId)){
        reqPlayList.trackIds.push(trackId);
        saveToStorage();
          toastStore.showToast('Добавлено в плейлист / Added to playlist', 'success');
      } else {
        toastStore.showToast('Уже в плейлисте / Already in playlist', 'warning');
      }
    }
  }


    const removeTrackFromPlaylist = (playlistId: string, trackId: string) => {
    const reqPlaylist = playlists.value.find(p => p.id === playlistId);
    if (reqPlaylist) {
      reqPlaylist.trackIds = reqPlaylist.trackIds.filter(id => id !== trackId);
      saveToStorage();
      toastStore.showToast('Удалено из плейлиста / Removed from playlist', 'info');
    }
  };


  const deletePlaylist = (id: string) => {
    playlists.value = playlists.value.filter(p => p.id !== id);
    saveToStorage();
    toastStore.showToast('Плейлист удален / Playlist deleted', 'info');
  };
  loadFromStorage();

  return {
    playlists,
    createPlaylist,
    deletePlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
  };
});
