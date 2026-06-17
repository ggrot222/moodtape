import { createRouter, createWebHashHistory } from 'vue-router';
import HomePage from '../../pages/HomePage.vue';
// import LibraryPage from '../../pages/LibraryPage.vue';
// import PlaylistsPage from '../../pages/PlaylistsPage.vue';
// import PlaylistDetailsPage from '../../pages/PlaylistDetailsPage.vue';
// import TrackDetailsPage from '../../pages/TrackDetailsPage.vue';
// import StatsPage from '../../pages/StatsPage.vue';
// import NotFoundPage from '../../pages/NotFoundPage.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  // {
  //   path: '/library',
  //   name: 'Library',
  //   component: LibraryPage
  // },
  // {
  //   path: '/playlists',
  //   name: 'Playlists',
  //   component: PlaylistsPage
  // },
  // {
  //   path: '/playlist/:id',
  //   name: 'PlaylistDetails',
  //   component: PlaylistDetailsPage
  // },
  // {
  //   path: '/track/:id',
  //   name: 'TrackDetails',
  //   component: TrackDetailsPage
  // },
  // {
  //   path: '/stats',
  //   name: 'Stats',
  //   component: StatsPage
  // },
  // {
  //   path: '/:pathMatch(.*)*',
  //   name: 'NotFound',
  //   component: NotFoundPage
  // }
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});
