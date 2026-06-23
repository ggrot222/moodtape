<template>
  <div class='home-page'>
    <div class='hero-header'>
      <div class='badge-sparkle'>
        <SparklesIcon class='sparkle-icon' />
        <span class='badge-span'>Ваш Музыкальный Дневник</span>
      </div>
     <h1 class="hero-title">
        Создайте свой <span class="title-gradient-music">музыкальный</span>
        <span class="title-gradient-diary">дневник</span>
      </h1>

      <p class='hero-p'>
        Ищите любимые песни, слушайте их полностью, добавляйте в личную медиатеку с оценками, настроениями и текстовыми отзывами, а также создавайте уникальные плейлисты.
      </p>
    </div>

        <SearchInput :loading="searchLoading" @search="handleSearch" class="search-input-offset" />

<Transition name="fade" mode="out-in">
  <div>
    <!-- Состояние поиска -->
    <div v-if="searchActive " class="search-results-wrapper">
      <SearchResults
        :tracks="searchResults"
        :loading="searchLoading"
        :query="currentQuery"
        @clear="handleClearSearch"
      />
    </div>

    <!-- Остальной контент, если поиска нет -->
    <div v-else class='container'>
      <div class='container-card'>
        <div class='card-wrapper'> 
          <div class='card-overlay'></div>
          <div class='card-content'>
            <div class='card-icon-box'>
              <MusicIcon class='card-icon' />
            </div>
            <h3 class='card-title'>Начните с любимого исполнителя</h3>
            <p class='card-p'>
              Находите музыку, нажимайте на воспроизведение и добавляйте треки в дневник, чтобы поставить им оценку и сохранить свои впечатления.
            </p>
            <div class='artist-name'>
              <button 
                v-for='artist in artistTags'
                :key="artist"
                @click="handleSearch(artist)"
                class='artist-button'>{{artist}}</button>   
                     
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</Transition>  
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Sparkles as SparklesIcon, Music as MusicIcon } from 'lucide-vue-next';
import { searchTracks } from '../features/music-search/api/searchTracks';
import type { Track } from '@/entities/track/types/track.types.ts';
import SearchResults from '../features/music-search/components/SearchResults.vue';
import SearchInput from '@/features/music-search/components/SearchInput.vue';


const searchResults = ref<Track[]>([]);
const searchLoading = ref(false);
const searchActive = ref(false);
const currentQuery = ref('');
   
const artistTags = [
  'Linkin Park',
  'The Weeknd',
  'Queen',
  'Arctic Monkeys',
  'Muse',
  'Billie Eilish'
]


const handleSearch = async (query: string) =>{
  if (!query || !query.trim()) return

  searchActive.value = true
  searchLoading.value = true
  currentQuery.value = query
  
  try {
    const results = await searchTracks(query);
    searchResults.value = results;      
  } catch (error) {
    console.error('Search failed:', error);
  } finally {
    searchLoading.value = false;
  }
}
const handleClearSearch = () => {
  searchResults.value = [];
  searchActive.value = false;
  currentQuery.value = '';
};

</script>


<style scoped lang="scss">
.home-page{
width: 100%;
max-width: 1152px;
margin: 0 auto;
padding: 32px 16px;
@media (min-width: 768px) {
  padding: 56px 16px;
  }
}

.hero-header{
text-align: center;
margin-bottom: 40px; 
max-width: 672px;
margin-left: auto;
margin-right: auto;

}

.badge-sparkle{
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background-color: rgba(92, 33, 237, 0.15);
  border: 1px solid rgba(124, 58, 237, 0.1);
  margin-bottom: 16px;

}

@keyframes float-sparkle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

.sparkle-icon{
  width: 14px;
  height: 14px;
  color: #a78bfa;
}

.badge-span{
  font-size: 10px;
  font-weight: 700;
  color: #a78bfa;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-family: var(--font-mono);
}
.hero-title{
  font-size: 2rem;
  font-weight: 900;
  color:var(--color-primary);
  line-height: 1.15;
  latter-spacing: -0.02em;
  text-transform: uppercase;
  margin:0;

  @media(min-width: 768px) {
    font-size: 3rem;
  }
    @media(min-width: 1024px) {
    font-size: 3.5rem;
  }
}
.title-gradient-music{
  background: linear-gradient(90deg, #a78bfa, #818cf8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.title-gradient-diary{
  background: linear-gradient(90deg,var(--color-violet) 0%, #d946ef 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
    display: block;
  margin-top: 4px;
}
.hero-p{
  font-size: 1rem;
  color: var(--color-secondary);
  font-weight: 500;
  margin-top: 18px;
  margin-bottom: 0;
  @media(min-width: 768px) {
    font-size: 1rem;
  }
}
.container{
max-width: 672px;
margin: 0 auto;
}
.container-card{
background-color: var(--bg--card);
border: 1px solid rgba(255, 255, 255, 0.04);
border-radius: 24px;
padding: 34px;
text-align: center;
position: relative;
overflow: hidden;
box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.card-overlay{
position: absolute;
inset: 0;
background: radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.04) 0%, transparent 70%);
poiner-events: none;
}
.card-content {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.card-icon-box{
width: 48px;
height: 48px;
border-radius: 12px;
background-color: rgba(127,58,237, 0.1);
border: 1px solid rgba(127,58,237, 0.15);
color: #a78bfa;
display: flex;
align-items: center;
justify-content: center;
margin-bottom: 18px;
}

.card-icon{
  width: 20px;
  height: 20px;
}

.card-title{
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-primary);
  margin-top: 0;
  margin-bottom: 6px;
}

.search-input-offset {
  margin-bottom: 40px;
}

.card-p {
  font-size: 11px;
  color: var(--text-secondary);
  line-height: 1.6;
  max-width: 320px;
  margin-top: 0;
  margin-bottom: 24px;
}

.artist-name{
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: center;
}


.artist-button{
  background-color: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.03);
  color: var(--text-secondary);
  font-size: 10px;
  font-weight: 600;
  border-radius: 12px;
  padding: 8px 12px;
  cursor: pointer;
  transition: all 0.2s ease;
&:hover {
    background-color: #000;
    border-color: rgba(124, 58, 237, 0.2);
    color: var(--text-primary);
  }

  &:active {
    transform: scale(0.95);
  }
}

</style>