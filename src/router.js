import { createRouter, createWebHistory } from 'vue-router';
import Home from './views/Home.vue';
import About from './views/About.vue';
import Journal from './views/Journal.vue';
import Library from './views/Library.vue';
import Studio from './views/Studio.vue';
import PrivateJournal from './views/PrivateJournal.vue';
export const navigation = [{
  to: '/',
  label: 'Home'
}, {
  to: '/about',
  label: 'About'
}, {
  to: '/journal',
  label: 'Journal'
}, {
  to: '/library',
  label: 'Library'
}];
export default createRouter({
  history: createWebHistory(),
  routes: [{
    path: '/',
    component: Home,
    meta: {
      title: 'Home'
    }
  }, {
    path: '/about',
    component: About,
    meta: {
      title: 'About'
    }
  }, {
    path: '/journal',
    component: Journal,
    meta: {
      title: 'Journal'
    }
  }, {
    path: '/library',
    component: Library,
    meta: {
      title: 'Library'
    }
  }, {
    path: '/studio',
    component: Studio,
    meta: {
      title: 'Studio'
    }
  }, {
    path: '/private',
    component: PrivateJournal,
    meta: {
      title: 'Private'
    }
  }, {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }],
  scrollBehavior: () => ({
    top: 0
  })
});
