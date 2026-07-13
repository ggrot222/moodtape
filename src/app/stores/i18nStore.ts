import { useToastStore } from "./toastStore";
import { defineStore } from 'pinia';
import { ref } from 'vue';


const translations = {
  ru: {
    // Navigation
    'nav.home': 'Главная',
    'nav.library': 'Библиотека',
    'nav.playlists': 'Плейлисты',
    'nav.stats': 'Статистика',
    'brand.tag': 'Музыкальный Дневник',
    'header.switchLanguage': 'Switch to English',
    'header.languageLabel': 'English (EN)',

    // Home Page
    'home.badge': 'Ваш Музыкальный Дневник',
    'home.title1': 'Создайте свой',
    'home.title2': 'музыкальный',
    'home.title3': 'дневник',
    'home.desc': 'Ищите любимые песни, слушайте их полностью, добавляйте в личную медиатеку с оценками, настроениями и текстовыми отзывами, а также создавайте уникальные плейлисты.',
    'home.searchPlaceholder': 'Введите исполнителя, трек или альбом (например, Linkin Park)...',
    'home.searchBtn': 'Найти',
    'home.searching': 'Поиск...',
    'home.welcomeTitle': 'Начните с любимого исполнителя',
    'home.welcomeDesc': 'Находите музыку, нажимайте на воспроизведение и добавляйте треки в дневник, чтобы поставить им оценку и сохранить свои впечатления.',
    'home.notFoundTitle': 'Ничего не найдено',
    'home.notFoundDesc': "Попробуйте изменить запрос или поискать других известных исполнителей (например, 'Linkin Park')",

    // Search Results Section
    'search.resultsTitle': 'Результаты поиска',
    'search.resultsSubtitle': 'Лучшие песни по запросу «{query}»',
    'search.clearSearch': 'Сбросить поиск',
    'search.loaderText': 'Ищем треки в музыкальном реестре...',
    'search.notFoundTitle': 'Ничего не найдено',
    'search.notFoundDesc': "Попробуйте изменить запрос или поискать других известных исполнителей (например, 'Linkin Park')",
    'search.diary': 'Дневник',
    'search.addDiary': '+ Дневник',

    // Library Page
    'library.title': 'Моя Библиотека',
    'library.subtitle': 'Просматривайте свои песни, оценивайте их и пишите личные отзывы для сохранения музыкальных воспоминаний.',
    'library.totalTracks': 'Всего треков: ',
    'library.filterGenre': 'Жанр',
    'library.filterMood': 'Настроение',
    'library.allGenres': 'Все жанры',
    'library.allMoods': 'Все настроения',
    'library.sortBy': 'Сортировка',
    'library.sortNewest': 'Сначала новые',
    'library.sortOldest': 'Сначала старые',
    'library.sortRating': 'По оценке',
    'library.sortDuration': 'По длительности',
    'library.trackInfo': 'Информация о треке',
    'library.ratingReview': 'Оценка и отзыв',
    'library.actions': 'Действия',
    'library.noFilteredTracks': 'Нет треков, соответствующих фильтрам',
    'library.noFilteredDesc': 'Попробуйте сбросить фильтр жанра или настроения, чтобы найти нужные треки.',
    'library.resetFilters': 'Сбросить фильтры',
    'library.emptyTitle': 'Ваша музыкальная библиотека пуста',
    'library.emptyDesc': 'Ищите любимые треки на Главной странице и добавляйте их в свой музыкальный дневник, чтобы оценивать и вести архив.',
    'library.searchTracksBtn': 'Искать треки',
    'library.noReviews': 'Отзывов еще нет...',
    'library.unrated': 'Без оценки',
    'library.addToPlaylist': 'В плейлист',
    'library.selectPlaylist': 'Выберите плейлист',
    'library.createPlaylist': '+ Создать плейлист',
    'library.play': 'Воспроизвести',
    'library.details': 'Детали',
    'library.deleteTrack': 'Удалить из библиотеки',
        
    // Playlists Page
    'playlists.title': 'Мои Плейлисты',
    'playlists.subtitle': 'Создавайте тематические коллекции под любое настроение, событие или сезон.',
    'playlists.createNew': 'Создать плейлист',
    'playlists.newCollection': 'НОВАЯ КОЛЛЕКЦИЯ',
    'playlists.customCollections': 'Пользовательские коллекции',
    'playlists.formName': 'Название плейлиста',
    'playlists.formNamePlaceholder': 'Например, Осенняя грусть или Тренировка',
    'playlists.formDesc': 'Описание плейлиста',
    'playlists.formDescPlaceholder': 'Например, Песни для вечерних прогулок по городу...',
    'playlists.formSubmit': 'Создать плейлист',
    'playlists.formEmptyNameErr': 'Пожалуйста, введите название плейлиста',
    'playlists.playlistCount': 'треков: {count}',
    'playlists.emptyTitle': 'Плейлистов пока нет',
    'playlists.emptyDesc': 'Создайте свою первую коллекцию, введя название и описание в форме слева.',
    'playlists.deleteConfirm': 'Вы уверены, что хотите удалить этот плейлист?',

    // Playlist Details
    'playlist.backBtn': 'Назад к плейлистам',
    'playlist.emptyTitle': 'Этот плейлист пуст',
    'playlist.emptyDesc': 'Вернитесь в Вашу Библиотеку, нажмите «В плейлист» у любого трека и добавьте его в эту подборку.',
    'playlist.notFoundTitle': 'Плейлист не найден',
    'playlist.notFoundDesc': 'Запрашиваемый вами плейлист не существует или был удален.',
    'playlist.toLibraryBtn': 'В Библиотеку',
    'playlist.allTracks': 'Список треков',
    'playlist.playAll': 'Слушать все',
    'playlist.deleteBtn': 'Удалить плейлист',
    'playlist.removeTrack': 'Удалить из плейлиста',
    'playlist.defaultDescription': 'Пользовательский плейлист без описания.',
    'playlist.createdLabel': 'Создан',
    'playlist.recently': 'недавно',
    'playlist.fullDeleteConfirm': 'Вы уверены, что хотите полностью удалить этот плейлист?',
    'playlist.open': 'Открыть',
    'playlist.delete': 'Удалить подборку',

    // Track Details Page
    'track.backBtn': 'Назад в Библиотеку',
    'track.album': 'Альбом',
    'track.genre': 'Жанр',
    'track.duration': 'Длительность',
    'track.addedAt': 'Добавлено в дневник',
    'track.deleteBtn': 'Удалить из Библиотеки',
    'track.journalTitle': 'Мой дневник',
    'track.ratingLabel': 'Ваша оценка трека',
    'track.moodLabel': 'Ваше настроение от прослушивания',
    'track.reviewLabel': 'Ваши воспоминания и отзывы о песне',
    'track.reviewPlaceholder': 'С какими событиями, людьми или моментами у вас ассоциируется эта песня? Опишите ваши чувства...',
    'track.saveBtn': 'Сохранить запись',
    'track.savedToast': 'Запись в дневнике сохранена!',
    'track.addToPlaylist': 'В плейлист',
    'track.selectPlaylist': 'Выберите плейлист:',
    'track.alreadyInPlaylist': 'Уже в плейлисте',
    'track.addedToPlaylistToast': 'Трек добавлен в плейлист "{name}"',
    'track.removedFromPlaylistToast': 'Трек удален из плейлиста',
    'track.playing': 'Играет',
    'track.pause': 'Пауза',
    'track.listenPreview': 'Слушать превью',
    'track.isCurrentlyPlaying': 'Воспроизводится',
    'track.journalEntry': 'Заметка в дневнике',
    'track.journalEntryPlaceholder': 'Напишите свой отзыв, воспоминания, почему вы сохранили эту песню или какие чувства она у вас вызывает...',
    'track.audioSource': 'Источник аудио',
    'track.audioSourcePlaceholder': 'https://example.com/song.mp3 (Введите прямую ссылку на аудиофайл для полной версии)',
    'track.audioSourceHelp': '* По умолчанию API iTunes предоставляет превью 30 сек. Вы можете вставить сюда прямую ссылку на любой аудиофайл (.mp3 / .wav / .ogg), чтобы слушать его полностью!',
    'track.saveToDiary': 'Сохранить в дневник',
    'track.notFoundTitle': 'Запись о треке не найдена',
    'track.notFoundDesc': 'Запрашиваемый музыкальный трек отсутствует в вашей активной библиотеке-дневнике.',
    'track.goToLibrary': 'Перейти в библиотеку',

    // Stats Page
    'stats.title': 'Музыкальная аналитика',
    'stats.subtitle': 'Исследуйте свои вкусы на основе оценок, настроений и истории добавления треков.',
    'stats.totalTracks': 'Всего в архиве',
    'stats.avgRating': 'Средняя оценка',
    'stats.favGenre': 'Любимый жанр',
    'stats.favMood': 'Преобладающее настроение',
    'stats.moodDistribution': 'Распределение по настроениям',
    'stats.addedHistory': 'Динамика добавления треков',
    'stats.genreDistribution': 'Популярные жанры',
    'stats.topRated': 'Ваши шедевры (Оценка 5/5)',
    'stats.emptyTitle': 'Недостаточно данных для аналитики',
    'stats.emptyDesc': 'Добавьте хотя бы несколько треков в Библиотеку и поставьте им оценки, чтобы мы могли составить ваш музыкальный профиль.',
    'stats.savedTracks': 'Треков сохранено',
    'stats.playlistsCreated': 'Плейлистов создано',
    'stats.popularArtists': 'Популярные исполнители',
    'stats.noArtistData': 'Нет данных для анализа исполнителей.',
    'stats.bannerTitle': 'Хотите открыть новые горизонты?',
    'stats.bannerDesc': 'Изучайте новые жанры и любимые композиции, чтобы дополнить свой музыкальный дневник.',
    'stats.searchTracks': 'Искать треки',

    // Common/Shared
    'empty.title': 'Пусто',
    'empty.desc': 'Нет доступных элементов',
    'toast.themeDark': 'Темная тема включена',
    'toast.themeLight': 'Светлая тема включена',
    'toast.trackAdded': 'Трек добавлен в Библиотеку!',
    'toast.trackRemoved': 'Трек удален из Библиотеки',
    'toast.playlistCreated': 'Плейлист "{name}" создан!',
    'toast.playlistDeleted': 'Плейлист удален',
    'toast.langSwitched': 'Язык переключен на русский',

    // Moods Translation
    'mood.Focus': 'Фокус 💜',
    'mood.Energy': 'Энергия ⚡',
    'mood.Chill': 'Чилл 🌊',
    'mood.Sad': 'Грусть 🌧️',
    'mood.Happy': 'Радость 😊',
    'mood.happy': 'Радостное 😊',
    'mood.sad': 'Грустное 😢',
    'mood.energetic': 'Энергичное ⚡',
    'mood.calm': 'Спокойное 🌌',
    'mood.romantic': 'Романтичное ❤️',
    'mood.nostalgic': 'Ностальгическое 🕰️',
    'mood.none': 'Не выбрано 🎵'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.library': 'Library',
    'nav.playlists': 'Playlists',
    'nav.stats': 'Stats',
    'brand.tag': 'Music Journal',
    'header.switchLanguage': 'Переключить на русский',
    'header.languageLabel': 'Русский (RU)',

    // Home Page
    'home.badge': 'Your Music Journal',
    'home.title1': 'Create your',
    'home.title2': 'personal music',
    'home.title3': 'journal',
    'home.desc': 'Search for your favorite tracks, listen to them, and add them to your personal archive with ratings, listening moods, custom reviews, and curated playlists.',
    'home.searchPlaceholder': 'Enter artist, track, or album (e.g., Linkin Park)...',
    'home.searchBtn': 'Search',
    'home.searching': 'Searching...',
    'home.welcomeTitle': 'Start with your favorite artist',
    'home.welcomeDesc': 'Discover new and favorite music, listen to previews, and add tracks to your diary to rate them and record your memories.',
    'home.notFoundTitle': 'Nothing Found',
    'home.notFoundDesc': "Try changing your search query or searching for other well-known artists (e.g., 'Linkin Park')",

    // Search Results Section
    'search.resultsTitle': 'Search Results',
    'search.resultsSubtitle': 'Top songs matching "{query}"',
    'search.clearSearch': 'Clear Search',
    'search.loaderText': 'Searching tracks in the music registry...',
    'search.notFoundTitle': 'No Results Found',
    'search.notFoundDesc': 'Try changing your query or search for other famous artists (e.g., "Linkin Park")',
    'search.diary': 'Journal',
    'search.addDiary': '+ Journal',

    // Library Page
    'library.title': 'My Library',
    'library.subtitle': 'Browse your tracks, rate them, and write personal reviews to keep your musical memories alive.',
    'library.totalTracks': 'Total tracks: ',
    'library.filterGenre': 'Genre',
    'library.filterMood': 'Mood',
    'library.allGenres': 'All genres',
    'library.allMoods': 'All moods',
    'library.sortBy': 'Sort by',
    'library.sortNewest': 'Newest first',
    'library.sortOldest': 'Oldest first',
    'library.sortRating': 'Highest rated',
    'library.sortDuration': 'Longest first',
    'library.trackInfo': 'Track Info',
    'library.ratingReview': 'Rating & Review',
    'library.actions': 'Actions',
    'library.noFilteredTracks': 'No tracks match filters',
    'library.noFilteredDesc': 'Try resetting your genre or mood filter to find the tracks you need.',
    'library.resetFilters': 'Reset Filters',
    'library.emptyTitle': 'Your music library is empty',
    'library.emptyDesc': 'Search for your favorite tracks on the Home page and add them to your music journal to rate and keep an archive.',
    'library.searchTracksBtn': 'Search tracks',
    'library.noReviews': 'No reviews yet...',
    'library.addToPlaylist': 'To playlist',
    'library.selectPlaylist': 'Select playlist',
    'library.createPlaylist': '+ Create playlist',
    'library.play': 'Play',
    'library.details': 'Details',
    'library.deleteTrack': 'Remove from library',
    // Playlists Page
    'playlists.title': 'My Playlists',
    'playlists.subtitle': 'Create themed collections for any mood, event, or season.',
    'playlists.createNew': 'Create Playlist',
    'playlists.newCollection': 'NEW COLLECTION',
    'playlists.customCollections': 'Custom Collections',
    'playlists.formName': 'Playlist Name',
    'playlists.formNamePlaceholder': 'e.g., Autumn Melancholy or Workout',
    'playlists.formDesc': 'Playlist Description',
    'playlists.formDescPlaceholder': 'e.g., Songs for late-night city walks...',
    'playlists.formSubmit': 'Create Playlist',
    'playlists.formEmptyNameErr': 'Please enter a playlist name',
    'playlists.playlistCount': '{count} tracks',
    'playlists.emptyTitle': 'No playlists yet',
    'playlists.emptyDesc': 'Create your first collection by entering a name and description in the form on the left.',
    'playlists.deleteConfirm': 'Are you sure you want to delete this playlist?',

    // Playlist Details
    'playlist.backBtn': 'Back to playlists',
    'playlist.emptyTitle': 'This playlist is empty',
    'playlist.emptyDesc': 'Go back to your Library, click "To Playlist" on any track, and add it to this collection.',
    'playlist.notFoundTitle': 'Playlist Not Found',
    'playlist.notFoundDesc': 'The requested playlist does not exist or has been deleted.',
    'playlist.toLibraryBtn': 'Go to Library',
    'playlist.allTracks': 'Track list',
    'playlist.playAll': 'Play All',
    'playlist.deleteBtn': 'Delete Playlist',
    'playlist.removeTrack': 'Remove from playlist',
    'playlist.defaultDescription': 'Custom playlist without description.',
    'playlist.createdLabel': 'Created',
    'playlist.fullDeleteConfirm': 'Are you sure you want to fully delete this playlist?',

    // Track Details Page
    'track.backBtn': 'Back to Library',
    'track.album': 'Album',
    'track.genre': 'Genre',
    'track.duration': 'Duration',
    'track.addedAt': 'Added to journal',
    'track.deleteBtn': 'Remove from Library',
    'track.journalTitle': 'My Journal',
    'track.ratingLabel': 'Your Track Rating',
    'track.moodLabel': 'Your listening mood',
    'track.reviewLabel': 'Your memories and review of the song',
    'track.reviewPlaceholder': 'What events, people, or moments do you associate this song with? Describe your feelings...',
    'track.saveBtn': 'Save Entry',
    'track.savedToast': 'Journal entry saved successfully!',
    'track.addToPlaylist': 'To Playlist',
    'track.selectPlaylist': 'Select playlist:',
    'track.alreadyInPlaylist': 'Already in playlist',
    'track.addedToPlaylistToast': 'Track added to playlist "{name}"',
    'track.removedFromPlaylistToast': 'Track removed from playlist',
    'track.playing': 'Playing',
    'track.pause': 'Pause',
    'track.listenPreview': 'Listen Preview',
    'track.isCurrentlyPlaying': 'Playing',
    'track.journalEntry': 'Journal Entry',
    'track.journalEntryPlaceholder': 'Write your review, memories, why you saved this song, or what feelings it evokes...',
    'track.audioSource': 'Audio Source',
    'track.audioSourcePlaceholder': 'https://example.com/song.mp3 (Enter direct link to audio file for full version)',
    'track.audioSourceHelp': '* By default, the iTunes API provides a 30-sec preview. You can insert a direct link to any audio file (.mp3 / .wav / .ogg) here to listen to it in full!',
    'track.saveToDiary': 'Save to Journal',
    'track.notFoundTitle': 'Track entry not found',
    'track.notFoundDesc': 'The requested music track is not in your active library-diary.',
    'track.goToLibrary': 'Go to Library',

    // Stats Page
    'stats.title': 'Music Analytics',
    'stats.subtitle': 'Explore your tastes based on ratings, moods, and track additions history.',
    'stats.totalTracks': 'Total in archive',
    'stats.avgRating': 'Average Rating',
    'stats.favGenre': 'Favorite Genre',
    'stats.favMood': 'Dominant Mood',
    'stats.moodDistribution': 'Mood Distribution',
    'stats.addedHistory': 'Track Additions History',
    'stats.genreDistribution': 'Popular Genres',
    'stats.topRated': 'Your Masterpieces (5/5 Rating)',
    'stats.emptyTitle': 'Insufficient analytics data',
    'stats.emptyDesc': 'Add at least a few tracks to your Library and rate them so we can build your music profile.',
    'stats.savedTracks': 'Tracks saved',
    'stats.playlistsCreated': 'Playlists created',
    'stats.popularArtists': 'Popular artists',
    'stats.noArtistData': 'No data to analyze artists.',
    'stats.bannerTitle': 'Want to discover new horizons?',
    'stats.bannerDesc': 'Explore new genres and favorite songs to expand your music journal.',
    'stats.searchTracks': 'Search tracks',

    // Common/Shared
    'empty.title': 'Empty',
    'empty.desc': 'No elements available',
    'toast.themeDark': 'Dark theme enabled',
    'toast.themeLight': 'Light theme enabled',
    'toast.trackAdded': 'Track added to Library!',
    'toast.trackRemoved': 'Track removed from Library',
    'toast.playlistCreated': 'Playlist "{name}" created!',
    'toast.playlistDeleted': 'Playlist deleted',
    'toast.langSwitched': 'Language switched to English',

    // Moods Translation
    'mood.Focus': 'Focus 💜',
    'mood.Energy': 'Energy ⚡',
    'mood.Chill': 'Chill 🌊',
    'mood.Sad': 'Sad 🌧️',
    'mood.Happy': 'Happy 😊',
    'mood.happy': 'Happy 😊',
    'mood.sad': 'Sad 😢',
    'mood.energetic': 'Energetic ⚡',
    'mood.calm': 'Calm 🌌',
    'mood.romantic': 'Romantic ❤️',
    'mood.nostalgic': 'Nostalgic 🕰️',
    'mood.none': 'Not Selected 🎵'
  }
};

export const useI18nStore = defineStore('i18n', () => {
  const currentLocale = ref<'ru' | 'en'>('ru');

  const initLocale = () => {
    const saved = localStorage.getItem('moodtape_locale') as 'ru' | 'en' | null;
    if (saved === 'ru' || saved === 'en') {
      currentLocale.value = saved;
    } else {
      // Detect browser language or default to Russian as requested
      const navLang = navigator.language.toLowerCase();
      if (navLang.startsWith('en')) {
        currentLocale.value = 'en';
      } else {
        currentLocale.value = 'ru';
      }
    }
  };

  const setLocale = (locale: 'ru' | 'en') => {
    currentLocale.value = locale;
    localStorage.setItem('moodtape_locale', locale);
    
    const toastStore = useToastStore();
    toastStore.showToast(t('toast.langSwitched'), 'info');
  };

  const toggleLocale = () => {
    const target = currentLocale.value === 'ru' ? 'en' : 'ru';
    setLocale(target);
  };

  const t = (key: string, params?: Record<string, string | number>): string => {
    const localeDict = translations[currentLocale.value] || translations['ru'];
    let translatedValue = localeDict[key as keyof typeof localeDict] || translations['ru'][key as keyof (typeof translations)['ru']] || key;
    
    if (params) {
      Object.entries(params).forEach(([paramKey, paramVal]) => {
        translatedValue = translatedValue.replace(`{${paramKey}}`, String(paramVal));
      });
    }
    
    return translatedValue;
  };

  return {
    currentLocale,
    initLocale,
    setLocale,
    toggleLocale,
    t
  };
});