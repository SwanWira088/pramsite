// STATE WEBSITE — satu sumber data untuk semua halaman.
import { reactive, ref } from 'vue';
import { freshDefaults } from '../data/defaults.js';
import { cloudEnabled, loadPublic, savePublic } from './cloud.js';
const localKey = 'swan-public-v1';
export const site = reactive(freshDefaults());
export const loading = ref(true);
export const cloudError = ref('');
export const cloudReady = ref(!cloudEnabled);
function merge(data) {
  if (!data || typeof data !== 'object') return;
  Object.assign(site, {
    profile: {
      ...freshDefaults().profile,
      ...data.profile
    },
    journal: Array.isArray(data.journal) ? data.journal : [],
    library: Array.isArray(data.library) ? data.library : [],
    tracks: Array.isArray(data.tracks) ? data.tracks : []
  });
}
export async function initSite() {
  try {
    if (cloudEnabled) {
      merge(await loadPublic());
      cloudReady.value = true;
    } else {
      const value = localStorage.getItem(localKey);
      if (value) merge(JSON.parse(value));
    }
  } catch (e) {
    cloudError.value = e.message;
  } finally {
    loading.value = false;
  }
}
export async function publish(data) {
  if (cloudEnabled) {
    if (!cloudReady.value) throw new Error('Data cloud belum berhasil dimuat. Muat ulang halaman.');
    await savePublic(data);
  } else localStorage.setItem(localKey, JSON.stringify(data));
  merge(data);
}
export const snapshot = () => JSON.parse(JSON.stringify(site));
export function safeUrl(value, {
  media = false,
  email = false
} = {}) {
  if (!value) return '';
  if (media && /^\/(?!\/)[\w./%-]+$/.test(value)) return value;
  try {
    const u = new URL(value);
    return u.protocol === 'https:' || u.protocol === 'http:' || email && u.protocol === 'mailto:' ? u.href : '';
  } catch {
    return '';
  }
}
