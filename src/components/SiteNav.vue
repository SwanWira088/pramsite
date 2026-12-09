<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import ThemePicker from './ThemePicker.vue';
import { navigation } from '../router.js';
const installEvent = ref(null);
const installed = ref(false);
function offer(e) {
  e.preventDefault();
  installEvent.value = e;
}
function done() {
  installed.value = true;
  installEvent.value = null;
}
async function install() {
  if (installEvent.value) {
    await installEvent.value.prompt();
    installEvent.value = null;
  } else alert('Android: menu browser → Tambahkan ke layar utama. iPhone: Safari → Bagikan → Tambah ke Layar Utama.');
}
onMounted(() => {
  window.addEventListener('beforeinstallprompt', offer);
  window.addEventListener('appinstalled', done);
  installed.value = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
});
onUnmounted(() => {
  window.removeEventListener('beforeinstallprompt', offer);
  window.removeEventListener('appinstalled', done);
});
</script>
<template>
  <!-- KARTU NAVIGASI KACA -->
  <header class="nav glass">
    <RouterLink to="/" class="brand" aria-label="SWAN home">
      <span class="brand-mark">S</span>
      <span>
        SWAN
        <small>personal space</small>
      </span>
    </RouterLink>
    <nav aria-label="Menu utama">
      <RouterLink v-for="item in navigation" :key="item.to" :to="item.to">{{ item.label }}</RouterLink>
    </nav>
    <div class="nav-tools">
    <ThemePicker />
    <button
      v-if="!installed"
      class="icon-button install"
      @click="install"
      title="Pasang SWAN"
      aria-label="Pasang SWAN"
    >
      ↓
      <span>Install</span>
    </button>
    </div>
  </header>
</template>
