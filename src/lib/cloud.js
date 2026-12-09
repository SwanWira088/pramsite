// KONEKSI CLOUD — hanya public/anon key. Hak akses diatur oleh RLS database.
import { ref } from 'vue';
const base = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
export const cloudEnabled = Boolean(base && key);
const storageKey = 'swan-session-v1';
function readSession() {
  try {
    const s = JSON.parse(sessionStorage.getItem(storageKey));
    return s?.expires_at > Date.now() / 1000 ? s : null;
  } catch {
    return null;
  }
}
export const session = ref(cloudEnabled ? readSession() : null);
let expiryTimer;
function scheduleExpiry() {
  clearTimeout(expiryTimer);
  if (session.value) expiryTimer = setTimeout(() => signOut(), Math.max(0, session.value.expires_at * 1000 - Date.now()));
}
function setSession(value) {
  session.value = value;
  if (value) sessionStorage.setItem(storageKey, JSON.stringify(value));else sessionStorage.removeItem(storageKey);
  scheduleExpiry();
}
export function signOut() {
  setSession(null);
}
scheduleExpiry();
document.addEventListener('visibilitychange', () => {
  if (session.value?.expires_at <= Date.now() / 1000) signOut();
});
async function request(path, {
  auth = false,
  headers = {},
  ...options
} = {}) {
  if (!cloudEnabled) throw new Error('Cloud belum disambungkan.');
  if (auth && (!session.value || session.value.expires_at <= Date.now() / 1000)) {
    signOut();
    throw new Error('Login lagi ya, sesi habis.');
  }
  const response = await fetch(base + path, {
    ...options,
    cache: 'no-store',
    headers: {
      apikey: key,
      Authorization: `Bearer ${auth ? session.value.access_token : key}`,
      ...headers
    }
  });
  const raw = await response.text();
  let data = null;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    data = raw;
  }
  if (!response.ok) {
    if (auth && response.status === 401) signOut();
    throw new Error(data?.message || data?.msg || data?.error_description || `Cloud error (${response.status})`);
  }
  return data;
}
const json = {
  'Content-Type': 'application/json'
};
export async function signIn(email, password) {
  const data = await request('/auth/v1/token?grant_type=password', {
    method: 'POST',
    headers: json,
    body: JSON.stringify({
      email,
      password
    })
  });
  setSession({
    access_token: data.access_token,
    user: data.user,
    expires_at: data.expires_at || Math.floor(Date.now() / 1000) + data.expires_in
  });
  try {
    const rows = await request('/rest/v1/site_owners?select=user_id', {
      auth: true
    });
    if (!rows?.some(row => row.user_id === data.user.id)) throw new Error('Akun ini bukan pemilik SWAN.');
  } catch (e) {
    signOut();
    throw e;
  }
}
export async function loadPublic() {
  const rows = await request('/rest/v1/site_content?id=eq.main&select=content');
  return rows?.[0]?.content || null;
}
export function savePublic(content) {
  return request('/rest/v1/site_content?on_conflict=id', {
    auth: true,
    method: 'POST',
    headers: {
      ...json,
      Prefer: 'resolution=merge-duplicates,return=minimal'
    },
    body: JSON.stringify({
      id: 'main',
      content
    })
  });
}
// PRIVATE JOURNAL — tidak pernah dimasukkan ke data publik atau cache offline.
export function listPrivate() {
  return request('/rest/v1/private_entries?select=id,title,body,created_at&order=created_at.desc', {
    auth: true
  });
}
export function addPrivate(title, body) {
  return request('/rest/v1/private_entries', {
    auth: true,
    method: 'POST',
    headers: json,
    body: JSON.stringify({
      title,
      body,
      owner_id: session.value?.user?.id
    })
  });
}
export function updatePrivate(id, title, body) {
  return request(`/rest/v1/private_entries?id=eq.${encodeURIComponent(id)}`, {
    auth: true,
    method: 'PATCH',
    headers: json,
    body: JSON.stringify({
      title,
      body
    })
  });
}
export function deletePrivate(id) {
  return request(`/rest/v1/private_entries?id=eq.${encodeURIComponent(id)}`, {
    auth: true,
    method: 'DELETE'
  });
}
// UPLOAD MEDIA PUBLIK — jangan upload foto atau audio rahasia ke bucket ini.
export async function uploadMedia(file) {
  const types = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/mp4', 'audio/x-wav'];
  if (!types.includes(file.type) || file.size > 10 * 1024 * 1024) throw new Error('Pilih gambar/audio yang didukung, maksimal 10 MB.');
  if (!session.value) throw new Error('Login dulu.');
  const ext = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'audio/mpeg': 'mp3',
    'audio/wav': 'wav',
    'audio/x-wav': 'wav',
    'audio/ogg': 'ogg',
    'audio/mp4': 'm4a'
  }[file.type];
  const path = `${session.value.user.id}/${crypto.randomUUID()}.${ext}`;
  await request(`/storage/v1/object/swan-media/${path}`, {
    auth: true,
    method: 'POST',
    headers: {
      'Content-Type': file.type
    },
    body: file
  });
  return `${base}/storage/v1/object/public/swan-media/${path}`;
}
