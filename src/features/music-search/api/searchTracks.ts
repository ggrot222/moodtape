import { get } from '../../../shared/api/http';
import type { Track } from '../../../entities/track/types/track.types';

export interface iTunes{
  trackId: number;
  trackName?: string;
  artistName?: string;
  collectionName?: string;
  trackTimeMillis?: number;
  primaryGenreName?: string;
  artworkUrl100?: string;
  previewUrl?: string;
}

export interface iTunesSearchResponse {
  resultCount: number;
  results: iTunes[];
}


export async function searchTracks(query:string):Promise<Track[]> {
    if(!query || !query.trim()) return[];
    try{
        const encoded = encodeURIComponent(query.trim());
        const response = await get<iTunesSearchResponse>(
        `https://itunes.apple.com/search?term=${encoded}&limit=24&entity=song`
        );
    return response.results.map(item =>{
          const hdArtwork = item.artworkUrl100
            ? item.artworkUrl100.replace('100x100bb', '600x600bb')
            : 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80';
            return{
        id: String(item.trackId),
        title: item.trackName || 'Без названия',
        artist: item.artistName || 'Неизвестный исполнитель',
        album: item.collectionName || 'Сингл / Альбом',
        durationMs: item.trackTimeMillis || 180000,
        genre: item.primaryGenreName || 'Музыка',
        artworkUrl: hdArtwork,
        previewUrl: item.previewUrl || '',
        isLogged: false
            };
        });
    }catch(error){
    console.error('Не удалось выполнить поиск треков:', error);
    return [];
    }
}