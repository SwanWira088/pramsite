<script setup>
import { onMounted, onUnmounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import SiteNav from './components/SiteNav.vue';
import MusicPlayer from './components/MusicPlayer.vue';
import SwanMascot from './components/SwanMascot.vue';
import { startTimeTheme } from './composables/useTimeTheme.js';
import { site, initSite, cloudError } from './lib/site.js';
const route = useRoute();
let stopTheme;
onMounted(() => { stopTheme = startTimeTheme(); initSite(); });
onUnmounted(() => stopTheme?.());
watch(() => route.meta.title, title => {
  document.title = title === 'Home' ? 'SWAN' : `${title} — SWAN`;
}, {
  immediate: true
});
</script>
<template>
  <!-- NAVIGASI DAN LATAR WEBSITE -->
  <a class="skip" href="#main">Ke konten</a>
  <SiteNav />
  <main id="main" class="shell">
    <p v-if="cloudError" class="notice" role="status">Cloud belum kebaca. Lagi nampilin data contoh. {{ cloudError }}</p>
    <!-- AREA KONTEN: ganti halaman tanpa mematikan music player -->
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
    <footer class="footer">
      <span>SWAN © {{ new Date().getFullYear() }} · {{ site.profile.name }}</span>
      <div>
        <RouterLink to="/private">Private</RouterLink>
        <RouterLink to="/studio">Studio ↗</RouterLink>
      </div>
    </footer>
  </main>
  <!-- MUSIC PLAYER: tetap hidup ketika pindah halaman -->
  <MusicPlayer />
  <SwanMascot />
</template>
