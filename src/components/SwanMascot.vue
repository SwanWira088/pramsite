<script setup>
import { computed, ref } from 'vue';
import { useRadio } from '../composables/useRadio.js';
import { useTimeTheme } from '../composables/useTimeTheme.js';
const { playing } = useRadio();
const { edition } = useTimeTheme();
const taps = ref(0), open = ref(false);
const pose = computed(() => playing.value ? 'listening' : edition.value.id === 'midnight' ? 'sleeping' : 'awake');
const lines = ['eh, halo.', 'jangan pencet terus dong.', 'mampir ke kamarku, yuk.', 'honk.'];
function greet() { if (open.value) taps.value++; open.value = true; }
</script>
<template>
  <!-- MASKOT: angsa kecil dengan tiga ekspresi; tidak mengumpulkan data. -->
  <aside class="mascot" :class="pose">
    <div v-if="open" class="mascot-bubble glass">
      <button class="mascot-close" @click="open=false" aria-label="Tutup pesan">×</button>
      <p aria-live="polite">{{ taps ? lines[taps % lines.length] : pose === 'sleeping' ? 'ssst… lagi bobo.' : pose === 'listening' ? 'lagunya enak.' : 'eh, halo.' }}</p>
      <RouterLink v-if="taps % 3 === 2" to="/room" @click="open=false">ke kamar ↗</RouterLink>
    </div>
    <button class="mascot-button" @click="greet" aria-label="Sapa angsa SWAN" :aria-expanded="open">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <ellipse cx="50" cy="88" rx="33" ry="5" fill="#111827" opacity=".17"/>
        <path d="M10 70 Q14 42 48 52 Q56 39 52 29 Q48 16 61 10 Q76 5 82 18 Q85 28 72 33 Q65 38 70 49 Q90 60 79 79 Q63 94 34 86 Q14 84 10 70Z" fill="#fff8e9" stroke="#a2a4a3" stroke-width="2"/>
        <path d="M16 67 Q40 45 63 68 Q49 82 28 78" fill="#e6ded0" stroke="#cdc4b7" stroke-width="1.4"/>
        <path d="M80 20 L94 26 L80 31Z" fill="#dca16a" stroke="#b87745" stroke-width="1.2"/>
        <path v-if="pose==='sleeping'" d="M68 22 q4 4 8 0" stroke="#25354a" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle v-else cx="74" cy="21" r="2.3" fill="#25354a"/>
        <g v-if="pose==='listening'" stroke="#753d49" stroke-width="5" fill="none"><path d="M55 23 C53 -1 85 -1 83 22"/><rect x="52" y="18" width="6" height="15" rx="3" fill="#753d49"/><rect x="82" y="17" width="6" height="15" rx="3" fill="#753d49"/></g>
        <text v-if="pose==='sleeping'" x="85" y="11" fill="#8c879a" font-size="12" font-weight="bold">z</text>
        <text v-if="pose==='listening'" x="12" y="30" fill="#b97866" font-size="17">♪</text>
      </svg>
    </button>
  </aside>
</template>
