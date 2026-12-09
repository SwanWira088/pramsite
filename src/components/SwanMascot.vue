<script setup>
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useRadio } from '../composables/useRadio.js';
import { useTimeTheme } from '../composables/useTimeTheme.js';
import { readMemory, saveMemory, changeMemory, moodOf, replyTo, pageLines, places, pick } from '../composables/swanBrain.js';
import { readChat, writeChat, askSwan, publicPlaces } from '../composables/swanIntelligence.js';
import '../styles/swan-pet.css';

// STATE: satu angsa tetap hidup karena App.vue tidak dibuat ulang saat pindah halaman.
const route = useRoute();
const { playing } = useRadio();
const { edition } = useTimeTheme();
let storage;
try { storage = window.localStorage; } catch { /* penyimpanan bisa dinonaktifkan */ }
const { memory: initial, first } = readMemory(storage);
const memory = reactive(initial);
const pos = reactive({ x: 12, y: 130 });
const pet = ref(null), panel = ref(null), ready = ref(false);
const open = ref(false), hidden = ref(false), moving = ref(false), dragging = ref(false);
const resting = ref(false), chatting = ref(false), reduced = ref(false), blink = ref(false);
const expression = ref(''), speech = ref(''), question = ref(''), direction = ref(1);
// OTAK ONLINE: opt-in, riwayat tersimpan hanya jika pengguna memilihnya.
const promptHistory = ref(readChat(storage));
const rememberChat = ref(promptHistory.value.length > 0), online = ref(false), voice = ref(false);
const busy = ref(false), listening = ref(false), speaking = ref(false), chatStatus = ref(''), suggestedPage = ref('');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const canListen = !!SpeechRecognition, canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let recognition = null, request = null;
const suggestedPlace = computed(() => places.find(p => p.to === suggestedPage.value));
const mood = computed(() => expression.value || moodOf(memory, { playing: playing.value, night: edition.value.id === 'midnight', resting: resting.value }));
const moodLabel = computed(() => ({ awake: 'santai', curious: 'penasaran', happy: 'senang', sleeping: 'ngantuk', listening: 'dengerin musik', grumpy: 'ngambek', surprised: 'kaget', eating: 'ngemil' }[mood.value] || 'santai'));
const viewport = reactive({ w: window.innerWidth, h: window.innerHeight });
const flipPanel = computed(() => pos.y > (viewport.h - size()) / 2);
const panelOffset = computed(() => {
  const w = Math.min(270, viewport.w - 22);
  return Math.max(10 - pos.x, Math.min(0, viewport.w - 10 - pos.x - w));
});
const panelHeight = computed(() => Math.max(50, Math.min(340, flipPanel.value ? pos.y - 16 : viewport.h - pos.y - size() - 16)));
const quietPage = computed(() => route.path === '/private' || route.path === '/studio');
const destinations = computed(() => places.filter(p => p.to !== route.path));
let drag = null, clickBlockedUntil = 0, lastTap = 0, fastTaps = 0, lastActivity = Date.now(), lastMove = 0, mounted = false;
let moveTimer, speechTimer, hideTimer, restTimer, faceTimer, blinkTimer, blinkOffTimer, tickTimer;
let mediaQuery;

// POSISI: area aman di dalam viewport, termasuk ruang untuk navbar dan mini player.
function size() { return pet.value?.offsetWidth || (window.innerWidth <= 700 ? 62 : 84); }
function bounds() {
  const w = window.innerWidth, h = window.innerHeight, s = size();
  return { minX: 8, maxX: Math.max(8, w - s - 8), minY: Math.min(110, Math.max(8, h - s - 8)), maxY: Math.max(Math.min(110, Math.max(8, h - s - 8)), h - s - 105) };
}
function clampPosition(x, y) {
  const b = bounds();
  return { x: Math.max(b.minX, Math.min(b.maxX, x)), y: Math.max(b.minY, Math.min(b.maxY, y)) };
}
function positionAt(nx, ny) {
  const b = bounds();
  return { x: b.minX + (b.maxX - b.minX) * nx, y: b.minY + (b.maxY - b.minY) * ny };
}
function rememberPosition() {
  const b = bounds();
  memory.position = { x: (pos.x - b.minX) / (b.maxX - b.minX || 1), y: (pos.y - b.minY) / (b.maxY - b.minY || 1) };
  save();
}
function save() { saveMemory(storage, memory); }
function moveTo(x, y, animate = true) {
  const p = clampPosition(x, y);
  const distance = Math.hypot(p.x - pos.x, p.y - pos.y);
  if (Math.abs(p.x - pos.x) > 4) direction.value = p.x >= pos.x ? 1 : -1;
  clearTimeout(moveTimer);
  moving.value = animate && !reduced.value && distance > 10;
  Object.assign(pos, p);
  if (moving.value) moveTimer = setTimeout(() => { moving.value = false; }, 1050);
  lastMove = Date.now();
}
function wander() {
  if (hidden.value || open.value || dragging.value || resting.value || memory.paused || reduced.value || quietPage.value) return;
  const b = bounds();
  const dx = pick([-145, -90, 90, 145]);
  const dy = pick([-75, -35, 35, 75]);
  // Jika mentok, balik arah. Tidak mengejar kursor atau menutup konten dengan overlay.
  moveTo(pos.x + (pos.x + dx < b.minX || pos.x + dx > b.maxX ? -dx : dx), pos.y + (pos.y + dy < b.minY || pos.y + dy > b.maxY ? -dy : dy));
}

// GESTUR: drag mouse, sentuhan HP, atau panah keyboard. Klik biasa membuka percakapan.
function pointerDown(e) {
  if (e.button !== 0 || drag) return;
  clearTimeout(moveTimer);
  // Ambil posisi yang sedang terlihat jika animasi jalan belum selesai.
  const r = e.currentTarget.parentElement.getBoundingClientRect();
  moving.value = false;
  Object.assign(pos, clampPosition(r.left, r.top));
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false };
  e.currentTarget.setPointerCapture(e.pointerId);
}
function pointerMove(e) {
  if (!drag || drag.id !== e.pointerId) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 6) return;
  if (!drag.moved) { drag.moved = true; dragging.value = true; open.value = false; chatting.value = false; }
  moveTo(drag.px + dx, drag.py + dy, false);
}
function pointerEnd(e) {
  if (!drag || drag.id !== e.pointerId) return;
  const moved = drag.moved;
  drag = null; dragging.value = false;
  if (moved) { clickBlockedUntil = Date.now() + 350; lastActivity = Date.now(); changeMemory(memory, 'drag'); rememberPosition(); face('surprised', 900); }
}
function keyMove(e) {
  const delta = { ArrowLeft: [-25, 0], ArrowRight: [25, 0], ArrowUp: [0, -25], ArrowDown: [0, 25] }[e.key];
  if (!delta) return;
  e.preventDefault(); moveTo(pos.x + delta[0], pos.y + delta[1], false); lastActivity = Date.now(); rememberPosition();
}

// EKSPRESI DAN BUBBLE: reaksi pendek, tidak ada suara otomatis atau akses data pribadi.
function face(value, ms = 2200) {
  clearTimeout(faceTimer); expression.value = value;
  faceTimer = setTimeout(() => { expression.value = ''; }, ms);
}
function say(text, duration = 4000) {
  clearTimeout(speechTimer); speech.value = text;
  if (duration) speechTimer = setTimeout(() => { if (!open.value) speech.value = ''; }, duration);
}
function closePanel() { cancelConversation(); open.value = false; chatting.value = false; speech.value = ''; question.value = ''; nextTick(() => pet.value?.focus()); }
function greet() {
  if (Date.now() < clickBlockedUntil) return;
  lastActivity = Date.now();
  if (hidden.value) { reveal(); return; }
  fastTaps = Date.now() - lastTap < 700 ? fastTaps + 1 : 0; lastTap = Date.now();
  if (fastTaps >= 3) { fastTaps = 0; face('grumpy'); open.value = true; say('woy, pelan-pelan dong!', 0); return; }
  open.value = !open.value;
  if (open.value) {
    const lines = resting.value ? ['zz…', 'lima menit lagi.'] : playing.value ? ['lagunya enak!', 'aku lagi joget nih.'] : ['eh, halo.', 'ada apa bos?', 'honk. mau main?', 'aku lagi keliling.'];
    say(pick(lines), 0);
  } else { cancelConversation(); chatting.value = false; speech.value = ''; }
}
function act(action) {
  lastActivity = Date.now();
  changeMemory(memory, action); save();
  if (action !== 'sleep') { resting.value = false; clearTimeout(restTimer); }
  if (action === 'pet') { face('happy'); say(pick(['hehe ♡', 'enak juga dielus.', 'honk honk!']), 0); }
  if (action === 'feed') { face('eating'); say(pick(['nyam nyam.', 'makasih camilannya!', 'sisain dikit buat nanti.']), 0); }
  if (action === 'sleep') { clearTimeout(restTimer); resting.value = true; face('sleeping', 1200); say('bobo dulu ya…', 0); restTimer = setTimeout(() => { resting.value = false; changeMemory(memory, 'sleep'); save(); if (!open.value) say('udah bangun.'); }, 20000); }
  if (action === 'play') { face('happy'); say('ayo main!', 0); }
}
function togglePause() {
  memory.paused = !memory.paused; save();
  if (memory.paused) { clearTimeout(moveTimer); moving.value = false; clearTimeout(hideTimer); if (hidden.value) reveal(false); }
  say(memory.paused ? 'oke, aku diem di sini.' : 'boleh keliling lagi!', 0);
}

// PETAK UMPET: tidak bisa tahu riwayat browser dihapus. Kunjungan tanpa memory dianggap baru.
function hide() {
  if (memory.paused) { say('aktifin jalan-jalan dulu ya.', 0); return; }
  cancelConversation(); clearTimeout(hideTimer); open.value = false; chatting.value = false; speech.value = '';
  hidden.value = true; resting.value = false; clearTimeout(restTimer);
  moveTo(Math.random() < .5 ? bounds().minX : bounds().maxX, pick([bounds().minY, bounds().maxY]), false);
  hideTimer = setTimeout(() => reveal(), 18000);
}
function reveal(found = true) {
  clearTimeout(hideTimer); hidden.value = false; lastActivity = Date.now();
  if (found) { changeMemory(memory, 'find'); save(); face('happy'); say(pick(['ketemu! hehe.', 'yah, ketahuan.', 'surprise!'])); }
}
// SUARA: mikrofon hanya aktif setelah tombol ditekan; tidak menyimak di latar.
function stopVoice() {
  try { recognition?.abort(); } catch {} recognition = null; listening.value = false;
  if (canSpeak && (speaking.value || window.speechSynthesis.pending)) window.speechSynthesis.cancel(); speaking.value = false;
}
function cancelConversation() { request?.abort(); request = null; busy.value = false; stopVoice(); }
function talk(text) {
  if (!voice.value || !canSpeak || !open.value || quietPage.value) return;
  stopVoice();
  const utterance = new SpeechSynthesisUtterance(text); utterance.lang = 'id-ID'; utterance.rate = 1.05; utterance.pitch = 1.15;
  const voices = window.speechSynthesis.getVoices(); const local = voices.find(v => v.lang.toLowerCase().startsWith('id') && v.localService);
  if (local) utterance.voice = local;
  utterance.onstart = () => { speaking.value = true; };
  utterance.onend = utterance.onerror = () => { speaking.value = false; };
  try { window.speechSynthesis.speak(utterance); } catch { speaking.value = false; }
}
function listen() {
  if (!canListen || busy.value || quietPage.value) return;
  if (listening.value) { stopVoice(); return; }
  stopVoice(); const r = new SpeechRecognition(); recognition = r;
  r.lang = 'id-ID'; r.continuous = false; r.interimResults = false;
  r.onstart = () => { if (recognition === r) listening.value = true; };
  r.onresult = e => { if (recognition === r) question.value = String(e.results[0][0].transcript).slice(0,600); };
  r.onerror = () => { if (recognition === r) chatStatus.value = 'Mikrofon tidak tersedia. Coba ketik aja.'; };
  r.onend = () => { if (recognition === r) { listening.value = false; recognition = null; } };
  try { r.start(); } catch { chatStatus.value = 'Mikrofon belum bisa dipakai.'; recognition = null; }
}
function clearChat() { cancelConversation(); promptHistory.value = []; suggestedPage.value = ''; pendingAction.value = ''; writeChat(storage, [], false); chatStatus.value = 'Riwayat chat lokal dihapus.'; }
function toggleRemember() { rememberChat.value = !rememberChat.value; writeChat(storage,promptHistory.value,rememberChat.value); }
function toggleOnline() { cancelConversation(); online.value = !online.value; chatStatus.value = ''; }
function toggleVoice() { voice.value = !voice.value; if (!voice.value) stopVoice(); }
// AKSI AI: whitelist. Tidak menjalankan kode, tidak mengubah data, tidak redirect sendiri.
function performAI(result) {
  const moods = ['awake','happy','curious','grumpy','sleeping','listening','surprised','eating'];
  if (moods.includes(result.mood)) face(result.mood, 3000);
  suggestedPage.value = publicPlaces.includes(result.destination) ? result.destination : '';
  if (memory.paused || quietPage.value || reduced.value || dragging.value) return;
  if (result.action === 'hop') face('happy');
  if (result.action === 'sleep') { resting.value = true; clearTimeout(restTimer); restTimer = setTimeout(() => { resting.value = false; }, 12000); }
  // Gerakan yang menutup chat hanya ditawarkan, tidak dijalankan paksa saat ngobrol.
  if (result.action === 'hide' || result.action === 'wander') pendingAction.value = result.action;
}
const pendingAction = ref('');
function playSuggestedAction() {
  const action = pendingAction.value; pendingAction.value = '';
  if (memory.paused || reduced.value || quietPage.value) return;
  if (action === 'hide') hide();
  if (action === 'wander') { closePanel(); wander(); }
}
async function send() {
  const text = question.value.trim().slice(0,600);
  if (!text || busy.value || quietPage.value) return;
  lastActivity = Date.now(); stopVoice(); question.value = ''; chatStatus.value = ''; pendingAction.value = ''; suggestedPage.value = '';
  let answer, result;
  if (online.value) {
    const controller = new AbortController(); request = controller; busy.value = true;
    const timeout = setTimeout(() => controller.abort(), 27000);
    try {
      result = await askSwan(text,promptHistory.value,{page:route.path,theme:edition.value.id,playing:playing.value,mood:mood.value,energy:memory.energy,affection:memory.affection,curiosity:memory.curiosity},controller.signal);
      if (request !== controller) return;
      answer = result.reply;
    } catch (err) {
      if (request !== controller) return;
      chatStatus.value = (err.name === 'AbortError' ? 'Koneksi AI terlalu lama.' : err.message) + ' · mode lokal.';
    } finally { clearTimeout(timeout); if (request === controller) { request = null; busy.value = false; } }
    if (!open.value || !chatting.value || quietPage.value) return;
  }
  if (!answer) answer = replyTo(text,{playing:playing.value,mood:moodLabel.value});
  promptHistory.value = [...promptHistory.value,{question:text,answer}].slice(-12);
  writeChat(storage,promptHistory.value,rememberChat.value);
  if (result) performAI(result); say(answer,0); talk(answer);
  nextTick(() => { const el = panel.value?.querySelector('.pet-chat-log'); if (el) el.scrollTop = el.scrollHeight; });
}
function visit() { cancelConversation(); open.value = false; chatting.value = false; speech.value = ''; }
watch(chatting, value => { if (!value) cancelConversation(); });

// PERILAKU OTOMATIS: bereaksi hanya terhadap route, tema, dan status musik.
// Tidak membaca isi halaman, tombol yang diklik, form, riwayat web, atau chat privat.
watch(() => route.path, path => {
  if (!mounted) return;
  cancelConversation(); open.value = false; chatting.value = false; speech.value = ''; question.value = ''; suggestedPage.value = ''; pendingAction.value = '';
  if (quietPage.value || memory.paused) return;
  if (hidden.value) return; // tetap sembunyi saat pindah halaman
  changeMemory(memory, 'explore'); save();
  const p = positionAt(path === '/room' ? .74 : path === '/fm' ? .68 : .12, path === '/room' ? .55 : .85);
  moveTo(p.x, p.y, true);
  if (pageLines[path]) say(pick(pageLines[path]));
});
watch(playing, value => {
  if (!mounted || memory.paused || hidden.value || quietPage.value) return;
  if (value) { resting.value = false; clearTimeout(restTimer); face('listening', 1400); if (!open.value) say('eh, musik! ♪'); }
  else if (!open.value) say('udah selesai?');
});
function tick() {
  if (document.hidden || memory.paused || quietPage.value || hidden.value || dragging.value || open.value || document.querySelector('dialog[open]')) return;
  if (resting.value) return;
  const active = document.activeElement;
  if (active?.matches('input,textarea,select,[contenteditable=true]')) return;
  changeMemory(memory, mood.value === 'sleeping' ? 'sleep' : 'tick'); save();
  if (mood.value === 'sleeping' || playing.value || Date.now() - lastActivity < 10000 || Date.now() - lastMove < 10000 || pet.value === active) return;
  const n = Math.random();
  if (n < .55) wander();
  else if (n < .72 && !reduced.value) { face('curious'); say(pick(['hmm…', 'aku mau keliling.', 'ada yang baru nggak ya?'])); }
  else if (n < .78 && !reduced.value) hide();
}
function resize() { viewport.w = window.innerWidth; viewport.h = window.innerHeight; moving.value = false; Object.assign(pos, clampPosition(pos.x, pos.y)); }
function syncMotion() { reduced.value = mediaQuery.matches; if (reduced.value) { moving.value = false; if (hidden.value) reveal(false); } }
function visibility() { if (!document.hidden) lastActivity = Date.now(); }
function escape(e) { if (e.key === 'Escape' && open.value && panel.value?.contains(document.activeElement)) closePanel(); }
onMounted(() => {
  mounted = true; memory.visits = Math.min(memory.visits + 1, 999999);
  mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)'); syncMotion(); mediaQuery.addEventListener?.('change', syncMotion);
  const p = memory.position ? positionAt(memory.position.x, memory.position.y) : positionAt(0, 1);
  moveTo(p.x, p.y, false); ready.value = true; save();
  // Saat storage baru/kosong, angsa mulai dengan petak umpet. Tidak ada fingerprint.
  if (first && !reduced.value && !memory.paused && !quietPage.value) hide();
  else if (!memory.paused && !quietPage.value) say(pick(['eh, balik lagi.', 'honk!', 'aku masih di sini.']));
  tickTimer = setInterval(tick, 11000);
  blinkTimer = setInterval(() => { if (!document.hidden && !reduced.value) { blink.value = true; clearTimeout(blinkOffTimer); blinkOffTimer = setTimeout(() => { blink.value = false; }, 130); } }, 4900);
  window.addEventListener('resize', resize); document.addEventListener('visibilitychange', visibility); document.addEventListener('keydown', escape);
});
onUnmounted(() => {
  mounted = false; cancelConversation();
  [moveTimer, speechTimer, hideTimer, restTimer, faceTimer, blinkOffTimer].forEach(clearTimeout); [blinkTimer, tickTimer].forEach(clearInterval);
  window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', visibility); document.removeEventListener('keydown', escape); mediaQuery?.removeEventListener?.('change', syncMotion);
});
</script>

<template>
  <!-- MASKOT: hanya area tombol dan menu yang menangkap klik; halaman tetap bisa dipakai. -->
  <aside v-show="ready" class="swan-pet" :class="[mood, { moving, dragging, hidden, 'pet-paused': memory.paused, 'panel-up': flipPanel, 'pet-speaking': speaking, 'pet-thinking': busy }]" :style="{ '--pet-x': pos.x + 'px', '--pet-y': pos.y + 'px', '--pet-direction': direction, '--pet-panel-offset': panelOffset + 'px', '--pet-panel-height': panelHeight + 'px' }" aria-label="Swan, maskot website">
    <!-- PESAN / MENU: buka dengan klik, tidak muncul otomatis saat pet bergerak. -->
    <section v-if="open && !hidden" ref="panel" class="pet-panel" aria-label="Menu Swan">
      <header class="pet-head"><div><strong>Swan.</strong><small>lagi {{ moodLabel }}</small></div><button type="button" class="pet-close" @click="closePanel" aria-label="Tutup menu Swan">×</button></header>
      <p class="pet-speech" aria-live="polite">{{ speech || 'honk.' }}</p>
      <div class="pet-actions">
        <button type="button" @click="act('pet')">♡ Elus</button><button type="button" @click="act('feed')">✦ Camilan</button>
        <button type="button" @click="act('sleep')">☾ Tidur</button><button type="button" @click="hide">◉ Petak umpet</button>
        <button type="button" @click="chatting = !chatting" :disabled="quietPage" :aria-expanded="chatting">✎ Ngobrol</button><button type="button" @click="togglePause" :aria-pressed="memory.paused">{{ memory.paused ? '▶ Jalan lagi' : 'Ⅱ Diam dulu' }}</button>
      </div>
      <!-- CHAT AI: persetujuan online, memori opsional, input suara, dan saran aksi. -->
      <div v-if="chatting && !quietPage" class="pet-chat">
        <div class="pet-ai-settings">
          <button type="button" @click="toggleOnline" :aria-pressed="online">{{ online ? '✦ AI online' : '○ AI online' }}</button>
          <button type="button" @click="toggleRemember" :aria-pressed="rememberChat">{{ rememberChat ? '✓ Ingat chat' : '○ Ingat chat' }}</button>
          <button v-if="canSpeak" type="button" @click="toggleVoice" :aria-pressed="voice">{{ voice ? '♪ Suara aktif' : '♪ Suara mati' }}</button>
          <button type="button" @click="clearChat">Hapus chat</button>
        </div>
        <small v-if="online">Chat dan 8 percakapan terakhir dikirim ke OpenAI. Jangan masukkan data rahasia.</small>
        <small v-else>Mode lokal · aktifkan AI online untuk ngobrol bebas.</small>
        <small v-if="rememberChat">12 percakapan terakhir disimpan di browser ini.</small>
        <div v-if="promptHistory.length" class="pet-chat-log" role="log" aria-live="polite"><div v-for="(entry,i) in promptHistory" :key="i"><p class="pet-user-line">{{ entry.question }}</p><p>{{ entry.answer }}</p></div></div>
        <p v-if="busy" role="status" class="pet-ai-status">Swan lagi mikir…</p>
        <p v-if="chatStatus" role="status" class="pet-ai-status">{{ chatStatus }}</p>
        <form class="pet-chat-form" @submit.prevent="send"><input v-model="question" maxlength="600" placeholder="ngobrol sama Swan…" aria-label="Pesan untuk Swan" :disabled="busy"/><button v-if="canListen" type="button" @click="listen" :disabled="busy" :aria-pressed="listening" aria-label="Dikte suara">{{ listening ? '■' : '🎙' }}</button><button type="submit" :disabled="busy || !question.trim()" aria-label="Kirim pesan">↗</button></form>
        <small v-if="canListen">Mikrofon: dikte browser, bisa diproses penyedia browser. Cek teks sebelum kirim.</small>
        <small v-if="voice && canSpeak">Suara memakai mesin suara perangkat; beberapa suara memakai layanan online.</small>
        <div v-if="suggestedPlace || pendingAction" class="pet-ai-settings"><RouterLink v-if="suggestedPlace" :to="suggestedPlace.to" @click="visit">{{ suggestedPlace.label }} ↗</RouterLink><button v-if="pendingAction" type="button" @click="playSuggestedAction">{{ pendingAction === 'hide' ? 'Main petak umpet' : 'Ayo keliling' }}</button></div>
      </div>
      <!-- AJAKAN PINDAH HALAMAN: pengunjung yang memilih, angsa tidak memaksa redirect. -->
      <div class="pet-destinations"><small>ikut aku ke…</small><div><RouterLink v-for="place in destinations" :key="place.to" :to="place.to" @click="visit">{{ place.label }} ↗</RouterLink></div></div>
      <small class="pet-tip">tahan & geser angsanya · atau pakai tombol panah</small>
    </section>
    <div v-else-if="speech && !hidden" class="pet-whisper" aria-hidden="true">{{ speech }}</div>

    <!-- ANGSA SVG: kaki, sayap, leher, mata, paruh, headphone, dan aksesori emosional. -->
    <button ref="pet" type="button" class="pet-body" :aria-label="hidden ? 'Cari Swan, ada yang mengintip' : 'Sapa Swan, tahan dan geser untuk pindah posisi'" :aria-expanded="open" @click="greet" @pointerdown="pointerDown" @pointermove="pointerMove" @pointerup="pointerEnd" @pointercancel="pointerEnd" @lostpointercapture="pointerEnd" @keydown="keyMove">
      <span v-if="hidden" class="pet-peek-label">psst…</span>
      <svg viewBox="0 0 120 120" aria-hidden="true" class="pet-art">
        <ellipse class="pet-shadow" cx="55" cy="107" rx="36" ry="5" fill="#111827" opacity=".18"/>
        <g class="pet-character">
          <g class="pet-legs" stroke="#b77a48" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="#e5a66d"><path class="pet-foot-one" d="M43 87 L42 101 35 105 48 105 49 101 50 87Z"/><path class="pet-foot-two" d="M66 87 L66 101 59 105 73 105 73 101 73 87Z"/></g>
          <path d="M17 72 Q18 48 53 55 Q62 49 57 33 Q51 17 64 10 Q81 2 92 17 Q97 31 80 38 Q75 41 78 52 Q98 63 91 82 Q79 102 48 96 Q23 98 17 72Z" fill="#fff8e9" stroke="#a2a4a3" stroke-width="2.2" stroke-linejoin="round"/>
          <path class="pet-wing" d="M23 72 Q40 50 68 73 Q54 90 33 84 Q26 83 23 72Z" fill="#e8ded0" stroke="#cdc4b7" stroke-width="1.5"/>
          <path class="pet-beak" d="M91 20 L109 28 L91 34Z" fill="#dca16a" stroke="#b87745" stroke-width="1.2"/>
          <path v-if="mood === 'sleeping' || blink || mood === 'happy'" d="M77 23 q4 -4 9 0" stroke="#25354a" stroke-width="2" fill="none" stroke-linecap="round" :transform="mood === 'sleeping' ? 'rotate(180 81.5 23)' : ''"/>
          <circle v-else cx="82" cy="23" :r="mood === 'surprised' ? 3.4 : 2.5" fill="#25354a"/>
          <path v-if="mood === 'grumpy'" d="M76 17 L86 21" stroke="#25354a" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse v-if="mood === 'happy' || mood === 'eating'" cx="79" cy="32" rx="5" ry="2.6" fill="#e6a2a0" opacity=".85"/>
          <g v-if="playing && !resting" stroke="#753d49" stroke-width="5" fill="none"><path d="M62 24 C59 -1 92 -2 92 23"/><rect x="58" y="19" width="7" height="15" rx="3" fill="#753d49"/><rect x="89" y="18" width="7" height="15" rx="3" fill="#753d49"/></g>
        </g>
        <text v-if="mood === 'sleeping'" class="pet-float" x="100" y="11" fill="#a7a2b8" font-size="14" font-weight="bold">z</text>
        <text v-if="playing && !resting" class="pet-float" x="15" y="32" fill="#b97866" font-size="21">♪</text>
        <text v-else-if="mood === 'happy'" class="pet-float" x="13" y="30" fill="#c36e79" font-size="18">♡</text>
        <text v-else-if="mood === 'curious' || mood === 'surprised'" class="pet-float" x="14" y="30" fill="#b97866" font-size="18">{{ mood === 'surprised' ? '!' : '?' }}</text>
        <g v-if="mood === 'eating'" fill="#bd8c53"><circle cx="107" cy="41" r="3"/><circle cx="112" cy="49" r="2"/><circle cx="100" cy="49" r="2.5"/></g>
      </svg>
    </button>
  </aside>
</template>
