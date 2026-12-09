<script setup>
import { ref, watch, onUnmounted } from 'vue';
import { cloudEnabled, session, signOut, listPrivate, addPrivate, updatePrivate, deletePrivate } from '../lib/cloud.js';
import LoginForm from '../components/LoginForm.vue';
const entries = ref([]),
  title = ref(''),
  body = ref(''),
  editing = ref(null),
  error = ref(''),
  busy = ref(false);
let generation = 0;
function clear() {
  entries.value = [];
  title.value = '';
  body.value = '';
  editing.value = null;
  error.value = '';
}
async function refresh() {
  const run = ++generation;
  try {
    const rows = await listPrivate();
    if (run === generation && session.value) entries.value = rows || [];
  } catch (e) {
    if (run === generation) error.value = e.message;
  }
}
watch(session, value => {
  generation++;
  clear();
  if (value) refresh();
}, {
  immediate: true
});
onUnmounted(() => {
  generation++;
  clear();
});
function cancel() {
  title.value = '';
  body.value = '';
  editing.value = null;
}
function edit(item) {
  editing.value = item.id;
  title.value = item.title;
  body.value = item.body;
}
async function save() {
  busy.value = true;
  error.value = '';
  try {
    if (editing.value) await updatePrivate(editing.value, title.value, body.value);else await addPrivate(title.value, body.value);
    cancel();
    await refresh();
  } catch (e) {
    error.value = e.message;
  } finally {
    busy.value = false;
  }
}
async function remove(id) {
  if (!confirm('Hapus catatan ini?')) return;
  busy.value = true;
  error.value = '';
  try {
    await deletePrivate(id);
    if (editing.value === id) cancel();
    await refresh();
  } catch (e) {
    error.value = e.message;
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <section>
    <header class="page-head">
      <span class="eyebrow">SWAN / PRIVATE</span>
      <h1>For my eyes only.</h1>
    </header>
    <!-- CATATAN PRIVAT: disimpan di tabel terpisah, hanya pemilik -->
    <div v-if="!cloudEnabled" class="glass form-panel">
      <h2>Masih dikunci.</h2>
      <p>Hubungkan Supabase dulu. Catatan rahasia nggak disimpan di mode demo.</p>
    </div>
    <LoginForm v-else-if="!session"/>
    <template v-else>
      <button class="secondary" @click="signOut">Keluar</button>
      <p v-if="error" class="error" role="alert">{{error}}</p>
      <form class="glass form-panel" @submit.prevent="save">
        <h2>{{editing?'Edit catatan':'Tulis sesuatu.'}}</h2>
        <label>
          Judul
          <input v-model="title" required maxlength="120"/>
        </label>
        <label>
          Catatan
          <textarea v-model="body" rows="5" required/>
        </label>
        <div class="form-top">
          <button v-if="editing" type="button" class="secondary" @click="cancel">Batal</button>
          <button class="primary" :disabled="busy">Simpan</button>
        </div>
      </form>
      <article v-for="item in entries" :key="item.id" class="glass private-note">
        <small>{{new Date(item.created_at).toLocaleDateString('id-ID')}}</small>
        <h2>{{item.title}}</h2>
        <p>{{item.body}}</p>
        <div class="form-top">
          <button class="secondary" :disabled="busy" @click="edit(item)">Edit</button>
          <button class="danger" :disabled="busy" @click="remove(item.id)">Hapus</button>
        </div>
      </article>
      <p v-if="!entries.length" class="empty">Belum ada catatan.</p>
    </template>
  </section>
</template>
