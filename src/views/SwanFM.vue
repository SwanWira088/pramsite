<script setup>
import { site, safeUrl } from '../lib/site.js';
import { useRadio } from '../composables/useRadio.js';
const { index, playing, elapsed, duration, volume, error, track, toggle, select, step, seek, timeLabel } = useRadio();
</script>
<template>
  <section class="fm-page">
    <header class="page-head"><small>05 / ON AIR</small><h1>SWAN FM<span>.</span></h1><p>lagu buat nemenin hari.</p></header>
    <!-- RADIO: cover, dial waktu, tombol dan volume. -->
    <div class="radio-body" v-if="track">
      <div class="radio-top"><span>SWAN / PERSONAL RADIO</span><span :class="['on-air', { live: playing }]">● {{ playing ? 'ON AIR' : 'STANDBY' }}</span></div>
      <div class="radio-main">
        <div class="vinyl" :class="{ 'vinyl-playing': playing }"><img :src="safeUrl(track.image,{media:true}) || '/demo/record.svg'" alt="Sampul lagu"/><i></i></div>
        <div class="radio-display">
          <small>NOW PLAYING · {{ String(index+1).padStart(2,'0') }}</small><h2>{{ track.title }}</h2><p>{{ track.artist }}</p>
          <div class="radio-meter" aria-hidden="true" :class="{active:playing}"><i v-for="n in 29" :key="n" :style="{'--bar': `${15+(n*17%36)}px`, '--delay': `${n*-.07}s`}"></i></div>
          <label class="radio-seek"><span class="sr-only">Posisi lagu</span><input type="range" min="0" :max="duration || 1" step=".1" :value="elapsed" :disabled="!duration" @input="seek($event.target.value)"/></label>
          <div class="radio-time"><span>{{ timeLabel(elapsed) }}</span><span>{{ timeLabel(duration) }}</span></div>
          <p v-if="error" role="status">{{ error }}</p>
        </div>
      </div>
      <div class="radio-controls">
        <button @click="step(-1)" aria-label="Lagu sebelumnya">‹</button><button class="radio-play" @click="toggle" :aria-label="playing?'Jeda':'Putar'">{{ playing ? 'Ⅱ' : '▶' }}</button><button @click="step(1)" aria-label="Lagu berikutnya">›</button>
        <label class="volume">VOL <input type="range" min="0" max="1" step=".01" v-model.number="volume" aria-label="Volume"/></label>
      </div>
    </div>
    <div v-else class="glass empty">Belum ada lagu.</div>
    <!-- DAFTAR LAGU: sumbernya sama dengan tab Musik di Studio. -->
    <div class="fm-list glass"><h2>Tracklist.</h2>
      <button v-for="(song,i) in site.tracks" :key="song.id || i" class="fm-track" :class="{selected: i===index}" @click="i===index?toggle():select(i)" :aria-pressed="i===index && playing">
        <span>{{ String(i+1).padStart(2,'0') }}</span><img :src="safeUrl(song.image,{media:true}) || '/demo/record.svg'" alt=""/><span><strong>{{ song.title }}</strong><small>{{ song.artist }}</small></span><span>{{ i===index && playing ? 'Ⅱ' : '▶' }}</span>
      </button>
    </div>
  </section>
</template>
