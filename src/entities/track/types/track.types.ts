export type TrackMood = 'Focus' | 'Energy' | 'Chill' | 'Sad' | 'Happy';

export interface Track {
  id: string; // generated ID or external trackId as string
  title: string;
  artist: string;
  album: string;
  durationMs: number; // Duration in milliseconds
  genre: string;
  artworkUrl: string;
  previewUrl: string; // url to audio track preview
  rating?: number; // 1 to 5 stars
  mood?: TrackMood; // mood category
  journalEntry?: string; // personal review notes
  addedAt?: string; // ISO date string of logging
  isLogged: boolean; // whether it's cataloged in the diary/library
}
