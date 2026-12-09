// OTAK SWAN: simulasi emosi dan dialog lokal, bukan LLM atau kesadaran sungguhan.
export const MEMORY_KEY = 'swan-pet-memory-v2';
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const fresh = () => ({ affection: 35, energy: 75, curiosity: 60, visits: 0, pets: 0, paused: false, position: null });
export function readMemory(storage) {
  const initial = fresh();
  try {
    const saved = JSON.parse(storage.getItem(MEMORY_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return { memory: initial, first: true };
    for (const key of ['affection', 'energy', 'curiosity']) {
      if (Number.isFinite(saved[key])) initial[key] = clamp(saved[key], 0, 100);
    }
    for (const key of ['visits', 'pets']) if (Number.isFinite(saved[key])) initial[key] = clamp(Math.floor(saved[key]), 0, 999999);
    initial.paused = saved.paused === true;
    if (Number.isFinite(saved.position?.x) && Number.isFinite(saved.position?.y)) initial.position = { x: clamp(saved.position.x, 0, 1), y: clamp(saved.position.y, 0, 1) };
    return { memory: initial, first: false };
  } catch { return { memory: initial, first: true }; }
}
export function saveMemory(storage, memory) {
  try { storage.setItem(MEMORY_KEY, JSON.stringify(memory)); } catch { /* masih bisa dimainkan tanpa penyimpanan */ }
}
export const pick = (items, rng = Math.random) => items[Math.min(items.length - 1, Math.floor(rng() * items.length))];
export const pageLines = {
  '/': ['akhirnya pulang.', 'aku di sini dulu ya.', 'rumah sendiri emang paling enak.'],
  '/about': ['eh, lagi kenalan?', 'aku juga penghuni sini, btw.'],
  '/journal': ['lihat-lihat foto yuk.', 'aku mau ikut masuk frame.'],
  '/library': ['aku pilih buku yang sampulnya bagus.', 'ada buku tentang angsa nggak?'],
  '/room': ['nah, ini kamarku.', 'jangan duduk di tempat favoritku.', 'aku mau dekat jendela.'],
  '/fm': ['putar sesuatu dong.', 'aku siap joget.', 'radio hari ini punya kita.'],
};
export const places = [ { label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Journal', to: '/journal' }, { label: 'Library', to: '/library' }, { label: 'My Room', to: '/room' }, { label: 'SWAN FM', to: '/fm' } ];
export function changeMemory(memory, action) {
  const effects = { pet: [5, 2, 0], feed: [3, 22, 0], play: [4, -8, 10], sleep: [0, 18, -5], find: [6, -3, 5], drag: [0, -2, 3], explore: [0, -2, 7], tick: [0, -1, 2] };
  const [a, e, c] = effects[action] || [0, 0, 0];
  memory.affection = clamp(memory.affection + a, 0, 100);
  memory.energy = clamp(memory.energy + e, 0, 100);
  memory.curiosity = clamp(memory.curiosity + c, 0, 100);
  if (action === 'pet') memory.pets = Math.min(999999, memory.pets + 1);
}
export function moodOf(memory, { playing = false, night = false, resting = false } = {}) {
  if (resting) return 'sleeping';
  if (playing) return 'listening';
  if (memory.energy < 22 || (night && memory.energy < 55)) return 'sleeping';
  if (memory.affection > 73) return 'happy';
  if (memory.curiosity > 68) return 'curious';
  return 'awake';
}
// DIALOG: pencocokan kata sederhana. Tidak mengirim chat ke server atau menyimpan teks.
export function replyTo(raw, context = {}, rng = Math.random) {
  const text = String(raw).toLowerCase().trim();
  const has = re => re.test(text);
  if (has(/\b(siapa|nama|who)\b/)) return 'aku Swan. angsa yang numpang hidup di website ini.';
  if (has(/\b(halo|hai|hey|hello|hi|pagi|siang|sore|malam)\b/)) return pick(['hai juga!', 'eh, ketemu lagi.', 'honk! lagi ngapain?'], rng);
  if (has(/\b(sedih|capek|lelah|galau|bad|tired)\b/)) return pick(['sini, duduk bareng aku dulu.', 'mau dengerin lagu? kita santai aja.'], rng);
  if (has(/\b(makan|lapar|food|feed)\b/)) return 'ada camilan di tombol kasih makan. aku suka yang itu.';
  if (has(/\b(lagu|musik|radio|fm|music)\b/)) return context.playing ? 'lagi diputar tuh. enak kan?' : 'ke SWAN FM yuk. pilih lagu yang kamu suka.';
  if (has(/\b(tidur|bobo|ngantuk|sleep)\b/)) return 'aku bisa tidur kok. pencet tombol tidur ya.';
  if (has(/\b(kamar|room|rumah)\b/)) return 'kamarku di My Room. jangan berantakin ya.';
  if (has(/\b(suka|sayang|imut|lucu|cute|love)\b/)) return pick(['ih, bisa aja.', 'honk honk ♡', 'aku pura-pura nggak denger deh.'], rng);
  if (has(/\b(sembunyi|hide|petak)\b/)) return 'mau main? ada tombol petak umpet. cari aku nanti.';
  if (has(/\b(apa kabar|gimana|perasaan|mood)\b/)) return `aku lagi ${context.mood || 'santai'}. kamu gimana?`;
  if (has(/\b(ai|robot|hidup|manusia|sadar)\b/)) return 'aku karakter digital. mood dan jawabanku pakai aturan di kode, bukan perasaan sungguhan.';
  if (has(/\b(makasih|terima kasih|thanks)\b/)) return 'sama-sama. honk!';
  return pick(['aku belum ngerti yang itu. tapi aku dengerin kok.', 'hmm… aku cuma angsa kecil. coba tanya soal lagu atau kamarku.', 'aku belum belajar jawab itu. mau main atau jalan-jalan aja?'], rng);
}
