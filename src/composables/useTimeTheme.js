// TEMA: jam lokal pengunjung, bukan lokasi atau data pribadi.
import { computed, ref } from 'vue';
export const editions = [
  { id: 'morning', label: 'Morning', icon: '☀', greeting: 'Pagi!', hours: '05.00–11.00' },
  { id: 'daylight', label: 'Daylight', icon: '☼', greeting: 'Siang!', hours: '11.00–16.00' },
  { id: 'golden', label: 'Golden hour', icon: '◒', greeting: 'Sore!', hours: '16.00–19.00' },
  { id: 'midnight', label: 'Midnight', icon: '☾', greeting: 'Malam!', hours: '19.00–05.00' },
];
export function editionAt(hour) {
  return hour >= 5 && hour < 11 ? 'morning' : hour >= 11 && hour < 16 ? 'daylight' : hour >= 16 && hour < 19 ? 'golden' : 'midnight';
}
const now = ref(new Date());
const choice = ref('auto');
const edition = computed(() => editions.find(e => e.id === (choice.value === 'auto' ? editionAt(now.value.getHours()) : choice.value)) || editions[0]);
const clock = computed(() => now.value.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':'));
function setChoice(value) {
  if (value !== 'auto' && !editions.some(e => e.id === value)) return;
  choice.value = value;
  try { localStorage.setItem('swan-theme-v1', value); } catch { /* tema tetap bisa dipakai */ }
  apply();
}
function apply() {
  now.value = new Date();
  document.documentElement.dataset.edition = edition.value.id;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim();
}
export function startTimeTheme() {
  try { const stored = localStorage.getItem('swan-theme-v1'); if (stored === 'auto' || editions.some(e => e.id === stored)) choice.value = stored; } catch { /* mode otomatis */ }
  apply();
  const timer = window.setInterval(apply, 15000);
  document.addEventListener('visibilitychange', apply);
  return () => { clearInterval(timer); document.removeEventListener('visibilitychange', apply); };
}
export function useTimeTheme() { return { edition, choice, clock, setChoice }; }
