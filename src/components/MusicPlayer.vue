<script setup>
import { safeUrl } from '../lib/site.js';
import { useRadio } from '../composables/useRadio.js';
const { audio, playing, elapsed, duration, error, track, source, toggle, step, seek, ended } = useRadio();
</script>
<template>
  <!-- AUDIO UTAMA: tidak dibuat ulang saat pindah halaman. -->
  <audio ref="audio" :src="source || undefined" preload="metadata"
    @play="playing=true" @pause="playing=false" @ended="ended"
    @timeupdate="elapsed=audio.currentTime" @loadedmetadata="duration=Number.isFinite(audio.duration)?audio.duration:0"
    @error="error=source?'Audio belum bisa dimuat.':''" />
  <!-- KARTU PLAYER MINI: kontrol yang sama dengan SWAN FM. -->
  <aside v-if="track" class="player glass" aria-label="Music player">
    <RouterLink to="/fm" aria-label="Buka SWAN FM" class="mini-record">
      <img :src="safeUrl(track.image,{media:true}) || '/demo/record.svg'" alt="" :class="{spinning:playing}" />
    </RouterLink>
    <div class="track-info">
      <RouterLink to="/fm"><strong>{{ track.title }}</strong></RouterLink>
      <small>{{ error || track.artist }}</small>
      <input aria-label="Posisi lagu" type="range" min="0" :max="duration || 1" step="0.1" :value="elapsed" :disabled="!duration" @input="seek($event.target.value)" />
    </div>
    <button class="icon-button transport" @click="step(-1)" aria-label="Lagu sebelumnya">‹</button>
    <button class="play-button" @click="toggle" :aria-label="playing?'Jeda':'Putar'">{{ playing ? 'Ⅱ' : '▶' }}</button>
    <button class="icon-button transport" @click="step(1)" aria-label="Lagu berikutnya">›</button>
  </aside>
</template>
