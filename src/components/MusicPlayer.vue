<script setup>
import { computed, ref, watch, nextTick } from 'vue';
import { site, safeUrl } from '../lib/site.js';
const audio = ref(null),
  index = ref(0),
  playing = ref(false),
  elapsed = ref(0),
  duration = ref(0),
  error = ref('');
const track = computed(() => site.tracks[index.value] || site.tracks[0]);
const source = computed(() => safeUrl(track.value?.url, {
  media: true
}));
watch(source, () => {
  playing.value = false;
  elapsed.value = 0;
  duration.value = 0;
  error.value = '';
});
async function play() {
  if (!audio.value || !source.value) return;
  try {
    error.value = '';
    await audio.value.play();
  } catch {
    error.value = 'Audio belum bisa diputar.';
  }
}
function toggle() {
  if (audio.value?.paused) play();else audio.value?.pause();
}
async function step(n, autoplay = playing.value) {
  if (!site.tracks.length) return;
  index.value = (index.value + n + site.tracks.length) % site.tracks.length;
  await nextTick();
  if (autoplay) play();
}
function seek(e) {
  if (duration.value && audio.value) audio.value.currentTime = Number(e.target.value);
}
function ended() {
  if (site.tracks.length > 1) step(1, true);else playing.value = false;
}
</script>
<template>
  <!-- PEMUTAR MUSIK MINI: tidak autoplay, kontrol sepenuhnya di pengunjung -->
  <aside v-if="track" class="player glass" aria-label="Music player">
    <audio
      ref="audio"
      :src="source || undefined"
      preload="metadata"
      @play="playing=true"
      @pause="playing=false"
      @ended="ended"
      @timeupdate="elapsed=audio.currentTime"
      @loadedmetadata="duration=Number.isFinite(audio.duration)?audio.duration:0"
      @error="error='Audio belum bisa dimuat.'"
    />
    <img :src="safeUrl(track.image,{media:true}) || '/demo/record.svg'" alt="" :class="{spinning:playing}" />
    <div class="track-info">
      <strong>{{ track.title }}</strong>
      <small>{{ error || track.artist }}</small>
      <input
        aria-label="Posisi lagu"
        type="range"
        min="0"
        :max="duration || 1"
        step="0.1"
        :value="elapsed"
        :disabled="!duration"
        @input="seek"
      />
    </div>
    <button class="icon-button transport" @click="step(-1)" aria-label="Lagu sebelumnya">‹</button>
    <button class="play-button" @click="toggle" :aria-label="playing?'Jeda':'Putar'">{{ playing ? 'Ⅱ' : '▶' }}</button>
    <button class="icon-button transport" @click="step(1)" aria-label="Lagu berikutnya">›</button>
  </aside>
</template>
