// RADIO: satu elemen audio untuk mini player, SWAN FM, dan maskot.
import { computed, nextTick, ref, watch } from 'vue';
import { site, safeUrl } from '../lib/site.js';
const audio = ref(null), index = ref(0), playing = ref(false), elapsed = ref(0), duration = ref(0), volume = ref(.75), error = ref('');
const track = computed(() => site.tracks[index.value] || site.tracks[0]);
const source = computed(() => safeUrl(track.value?.url, { media: true }));
watch(() => site.tracks.length, n => { if (index.value >= n) index.value = 0; });
watch(source, () => { playing.value = false; elapsed.value = 0; duration.value = 0; error.value = ''; });
watch([audio, volume], () => { if (audio.value) audio.value.volume = volume.value; });
async function play() {
  if (!audio.value || !source.value) return;
  try { error.value = ''; await audio.value.play(); } catch { error.value = 'Audio belum bisa diputar.'; }
}
function toggle() { if (audio.value?.paused) return play(); audio.value?.pause(); }
async function select(n, autoplay = true) {
  if (!site.tracks.length || n < 0 || n >= site.tracks.length) return;
  index.value = n;
  await nextTick();
  if (autoplay) await play();
}
function step(n, autoplay = playing.value) {
  const count = site.tracks.length;
  if (count) return select((index.value + n + count) % count, autoplay);
}
function seek(value) { if (duration.value && audio.value) audio.value.currentTime = Math.max(0, Math.min(duration.value, Number(value))); }
function ended() { if (site.tracks.length > 1) step(1, true); else playing.value = false; }
function timeLabel(seconds) { const s = Math.floor(Number(seconds) || 0); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
export function useRadio() { return { audio, index, playing, elapsed, duration, volume, error, track, source, toggle, select, step, seek, ended, timeLabel }; }
