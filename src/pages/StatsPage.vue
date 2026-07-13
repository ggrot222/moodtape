<template>
  <div class="stats-page animate-fade-in">
    <div class="stats-header">
      <h2 class="stats-title">Статистика</h2>
      <p class="stats-subtitle">
        {{ i18nStore.t('stats.subtitle') }}
      </p>
    </div>

    <div class="stats-widgets-grid">
      <div class="widget-card">
        <div class="icon-box-violet">
          <DiscIcon class="disc-icon-animated" />
        </div>
        <div>
          <div class="widget-value">{{ totalTracksCount }}</div>
          <div class="widget-label">{{ i18nStore.t('stats.savedTracks') }}</div>
        </div>
      </div>

      <div class="widget-card">
        <div class="icon-box-indigo">
          <ListMusicIcon class="widget-icon" />
        </div>
        <div>
          <div class="widget-value">{{ totalPlaylistsCount }}</div>
          <div class="widget-label">{{ i18nStore.t('stats.playlistsCreated') }}</div>
        </div>
      </div>

      <div class="widget-card">
        <div class="icon-box-amber">
          <StarIcon class="widget-icon star-highlight" />
        </div>
        <div>
          <div class="widget-value">{{ averageRating }}</div>
          <div class="widget-label">{{ i18nStore.t('stats.avgRating') }}</div>
        </div>
      </div>
    </div>

    <div class="bento-layout-grid">
      <div class="bento-card">
        <div class="bento-header">
          <TrophyIcon class="trophy-svg" />
          <h3 class="bento-title">{{ i18nStore.t('stats.popularArtists') }}</h3>
        </div>

        <div v-if="topArtists.length" class="leaderboard-stack">
          <div
            v-for="(item, idx) in topArtists"
            :key="item.artist"
            class="leaderboard-item"
          >
            <div class="item-primary-meta">
              <span class="leaderboard-index">
                {{ idx + 1 }}
              </span>
              <span class="leaderboard-artist">{{ item.artist }}</span>
            </div>
            
            <span class="leaderboard-count">
              {{ item.count }} {{ formatTrackWord(item.count) }}
            </span>
          </div>
        </div>

        <div v-else class="empty-stats-fallback">
          {{ i18nStore.t('stats.noArtistData') }}
        </div>
      </div>

      <div class="bento-card">
        <div class="bento-header">
          <LaughIcon class="moods-svg" />
          <h3 class="bento-title">{{ i18nStore.t('stats.moodDistribution') }}</h3>
        </div>

        <div class="mood-breakdown-box">
          <div v-for="mood in moodStats" :key="mood.name" class="mood-row">
            <div class="mood-meta-line">
              <div class="mood-name-box">
                <span>{{ mood.icon }}</span>
                <span>{{ mood.label }}</span>
              </div>
              <span class="mood-count-badge">
                {{ mood.count }} {{ formatTrackWord(mood.count) }}
              </span>
            </div>

            <div class="progress-track">
              <div
                :class="['progress-fill', 'fill-' + mood.name.toLowerCase()]"
                :style="{ width: `${mood.percentage}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="adventure-banner">
      <div class="banner-overlay"></div>
      
      <div class="banner-info-row">
        <div class="banner-icon-holder">
          <CompassIcon class="compass-svg" />
        </div>
        <div>
          <h4 class="banner-title">{{ i18nStore.t('stats.bannerTitle') }}</h4>
          <p class="banner-desc">
            {{ i18nStore.t('stats.bannerDesc') }}
          </p>
        </div>
      </div>

      <button
        @click="navigateToHome"
        class="btn-explore"
      >
        {{ i18nStore.t('stats.searchTracks') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useLibraryStore } from '../app/stores/libraryStore';
import { useI18nStore } from '@/app/stores/i18nStore';
import { usePlaylistsStore } from '../app/stores/playlistsStore';
import type { TrackMood } from '../entities/track/types/track.types';
import {
  Disc as DiscIcon,
  ListMusic as ListMusicIcon,
  Star as StarIcon,
  Trophy as TrophyIcon,
  Laugh as LaughIcon,
  Compass as CompassIcon
} from 'lucide-vue-next';

const router = useRouter();
const libraryStore = useLibraryStore();
const playlistsStore = usePlaylistsStore();
const i18nStore = useI18nStore();

const totalTracksCount = computed(() => {
  return libraryStore.tracks.length;
});

const totalPlaylistsCount = computed(() => {
  return playlistsStore.playlists.length;
});

const formatTrackWord = (count: number) => {
  if (i18nStore.currentLocale === 'en') {
    return count === 1 ? 'track' : 'tracks';
  }
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod100 >= 11 && mod100 <= 19) {
    return 'треков';
  }
  if (mod10 === 1) {
    return 'трек';
  }
  if (mod10 >= 2 && mod10 <= 4) {
    return 'трека';
  }
  return 'треков';
};

const averageRating = computed(() => {
  const rated = libraryStore.tracks.filter(t => t.rating && t.rating > 0);
  if (!rated.length) return '0.0';
  const sum = rated.reduce((acc, t) => acc + (t.rating || 0), 0);
  return (sum / rated.length).toFixed(1);
});

const topArtists = computed(() => {
  const artistCounts: Record<string, number> = {};
  
  libraryStore.tracks.forEach(track => {
    if (track.artist) {
      artistCounts[track.artist] = (artistCounts[track.artist] || 0) + 1;
    }
  });

  return Object.entries(artistCounts)
    .map(([artist, count]) => ({ artist, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5); // display top 5
});

const moodStats = computed(() => {
  const counts: Record<TrackMood, number> = {
    Focus: 0,
    Energy: 0,
    Chill: 0,
    Sad: 0,
    Happy: 0
  };

  let maxMoodCount = 0;
  libraryStore.tracks.forEach(track => {
    if (track.mood && track.mood in counts) {
      counts[track.mood]++;
      if (counts[track.mood] > maxMoodCount) {
        maxMoodCount = counts[track.mood];
      }
    }
  });

  const moodSpecs: { name: TrackMood; label: string; icon: string }[] = [
    { name: 'Focus', label: i18nStore.t('mood.Focus'), icon: '' },
    { name: 'Energy', label: i18nStore.t('mood.Energy'), icon: '' },
    { name: 'Chill', label: i18nStore.t('mood.Chill'), icon: '' },
    { name: 'Sad', label: i18nStore.t('mood.Sad'), icon: '' },
    { name: 'Happy', label: i18nStore.t('mood.Happy'), icon: '' }
  ];

  const totalWithMoods = Object.values(counts).reduce((acc, c) => acc + c, 0);

  return moodSpecs.map(spec => {
    const count = counts[spec.name];
    const percentage = totalWithMoods > 0 ? (count / totalWithMoods) * 100 : 0;
    
    return {
      name: spec.name,
      label: spec.label,
      icon: spec.icon,
      count,
      percentage
    };
  });
});

const navigateToHome = () => {
  router.push('/');
};
</script>

<style scoped lang="scss">
.stats-page {
  width: 100%;
  max-width: 1152px;
  margin: 0 auto;
  padding: 32px 16px;

  @media (min-width: 768px) {
    padding: 48px 16px;
  }
}

.stats-header {
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.stats-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.stats-subtitle {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: 4px;
  margin-bottom: 0;
}

.stats-widgets-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 20px;
  margin-bottom: 32px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.widget-card {
  background-color: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 18px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.icon-box-violet {
  padding: 12px;
  background-color: rgba(139, 92, 246, 0.08);
  color: #c084fc;
  border: 1px solid rgba(139, 92, 246, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-box-indigo {
  padding: 12px;
  background-color: rgba(99, 102, 241, 0.08);
  color: #818cf8;
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-box-amber {
  padding: 12px;
  background-color: rgba(245, 158, 11, 0.08);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.widget-icon {
  width: 24px;
  height: 24px;
}

.star-highlight {
  color: #fbbf24;
  fill: rgba(245, 158, 11, 0.06);
}

.disc-icon-animated {
  width: 24px;
  height: 24px;
  animation: spin 5s linear infinite;
}

.widget-value {
  font-size: 1.5rem;
  font-weight: 900;
  color: var(--text-primary);
  line-height: 1.2;
}

.widget-label {
  font-size: 9px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-top: 4px;
}

.bento-layout-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 32px;
  margin-bottom: 32px;
  align-items: start;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.bento-card {
  background-color: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.bento-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
}

.trophy-svg {
  width: 16px;
  height: 16px;
  color: #fbbf24;
  flex-shrink: 0;
}

.moods-svg {
  width: 16px;
  height: 16px;
  color: #c084fc;
  flex-shrink: 0;
}

.bento-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-family: var(--font-mono);
  margin: 0;
}

.leaderboard-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.leaderboard-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  background-color: rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: rgba(255, 255, 255, 0.06);
  }
}

.item-primary-meta {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.leaderboard-index {
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background-color: rgba(0, 0, 0, 0.35);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 750;
  color: var(--text-muted);
  flex-shrink: 0;
}

.leaderboard-artist {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.leaderboard-count {
  font-size: 10px;
  font-weight: 700;
  color: #c084fc;
  background-color: rgba(139, 92, 246, 0.08);
  border: 1px solid rgba(139, 92, 246, 0.05);
  padding: 4px 10px;
  border-radius: 8px;
  flex-shrink: 0;
}

.empty-stats-fallback {
  padding: 32px 0;
  text-align: center;
  font-size: 0.75rem;
  color: var(--text-muted);
  font-style: italic;
}

.mood-breakdown-box {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mood-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mood-meta-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.75rem;
  font-weight: 500;
}

.mood-name-box {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-secondary);
}

.mood-count-badge {
  font-size: 10px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}

.progress-track {
  height: 8px;
  background-color: rgba(0, 0, 0, 0.35);
  border: 1px solid var(--border-color);
  border-radius: 9999px;
  position: relative;
  overflow: hidden;
}

.progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  border-radius: 9999px;
  transition: all 0.5s ease;

  &.fill-focus {
    background-color: #8b5cf6;
  }
  &.fill-energy {
    background-color: #f59e0b;
  }
  &.fill-chill {
    background-color: #06b6d4;
  }
  &.fill-sad {
    background-color: #6366f1;
  }
  &.fill-happy {
    background-color: #10b981;
  }
}

.adventure-banner {
  background: linear-gradient(90deg, rgba(92, 33, 237, 0.08) 0%, rgba(0, 0, 0, 0.3) 100%);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 24px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
  }
}

.banner-overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(139, 92, 246, 0.015);
  pointer-events: none;
}

.banner-info-row {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
  position: relative;
  z-index: 10;
}

.banner-icon-holder {
  padding: 12px;
  background-color: rgba(139, 92, 246, 0.12);
  color: #a78bfa;
  border: 1px solid rgba(139, 92, 246, 0.05);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.compass-svg {
  width: 24px;
  height: 24px;
}

.banner-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 4px 0;
}

.banner-desc {
  font-size: 0.75rem;
  color: var(--text-secondary);
  max-width: 448px;
  line-height: 1.6;
  margin: 0;
}

.btn-explore {
  background: linear-gradient(90deg, var(--color-violet) 0%, var(--color-indigo) 100%);
  color: #fff;
  font-family: inherit;
  font-weight: 700;
  font-size: 0.75rem;
  border: none;
  border-radius: 12px;
  padding: 12px 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.25);
  flex-shrink: 0;
  align-self: flex-start;

  &:hover {
    background: linear-gradient(90deg, var(--color-violet-hover) 0%, #4338ca 100%);
  }

  &:active {
    transform: scale(0.98);
  }

  @media (min-width: 640px) {
    align-self: auto;
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>

