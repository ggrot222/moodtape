export type TrackMood = 'Focus' | 'Energy' | 'Chill' | 'Sad' | 'Happy';

export interface Track {
  id: string; 
  title: string;
  artist: string;
  album: string;
  durationMs: number; 
  genre: string;
  artworkUrl: string;
  previewUrl: string; 
  rating?: number;
  mood?: TrackMood; 
  journalEntry?: string; 
  addedAt?: string; 
  isLogged: boolean; 
}
