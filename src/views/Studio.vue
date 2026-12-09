<script setup>
import { computed, ref, watch } from 'vue';
import { cloudEnabled, session, signOut } from '../lib/cloud.js';
import { snapshot, publish, loading, cloudReady } from '../lib/site.js';
import { freshDefaults } from '../data/defaults.js';
import LoginForm from '../components/LoginForm.vue';
import MediaField from '../components/MediaField.vue';
const tab = ref('profile'),
  draft = ref(snapshot()),
  saving = ref(false),
  uploads = ref(0),
  message = ref(''),
  error = ref('');
const allowed = computed(() => !cloudEnabled || !!session.value);
watch(loading, v => {
  if (!v) draft.value = snapshot();
});
watch(session, () => {
  draft.value = snapshot();
  message.value = '';
  error.value = '';
});
const tabs = [['profile', 'Profil'], ['journal', 'Journal'], ['library', 'Library'], ['tracks', 'Musik']];
const profileFields = [['name', 'Nama'], ['tagline', 'Tagline'], ['bio', 'Bio singkat'], ['location', 'Kota'], ['mood', 'Mood'], ['interests', 'Hobi (pisah pakai koma)'], ['instagram', 'Link Instagram'], ['github', 'Link GitHub'], ['spotify', 'Link Spotify'], ['email', 'Email publik']];
function add() {
  const id = globalThis.crypto?.randomUUID?.() || `item-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  draft.value[tab.value].unshift(tab.value === 'journal' ? {
    id,
    title: '',
    date: new Date().toISOString().slice(0, 10),
    image: '',
    note: ''
  } : tab.value === 'library' ? {
    id,
    title: '',
    category: 'Buku',
    image: '',
    note: ''
  } : {
    id,
    title: '',
    artist: '',
    url: '',
    image: ''
  });
}
function remove(i) {
  if (confirm('Hapus item ini?')) draft.value[tab.value].splice(i, 1);
}
async function save() {
  saving.value = true;
  error.value = '';
  message.value = '';
  try {
    await publish(JSON.parse(JSON.stringify(draft.value)));
    message.value = cloudEnabled ? 'Udah tayang.' : 'Tersimpan di browser ini.';
  } catch (e) {
    error.value = e.message;
  } finally {
    saving.value = false;
  }
}
function reset() {
  if (confirm('Balikin draft ke contoh? Belum disimpan sampai kamu klik Simpan.')) draft.value = freshDefaults();
}
</script>
<template>
  <section>
    <header class="page-head">
      <span class="eyebrow">SWAN / STUDIO</span>
      <h1>Behind the scenes.</h1>
    </header>
    <LoginForm v-if="!allowed" />
    <template v-else>
      <div class="notice">{{cloudEnabled?'Mode cloud · perubahan yang disimpan jadi publik.':'Mode demo lokal · perubahan cuma di browser ini. Sambungkan Supabase buat sinkron dan login.'}}</div>
      <div class="studio-toolbar">
        <div class="chips filters">
          <button
            v-for="item in tabs"
            :key="item[0]"
            :class="{active:tab===item[0]}"
            :disabled="uploads>0||saving"
            @click="tab=item[0]"
          >{{item[1]}}</button>
        </div>
        <button v-if="cloudEnabled" class="secondary" @click="signOut">Keluar</button>
      </div>
      <!-- FORM EDIT DATA DIRI -->
      <form @submit.prevent="save" class="studio-form">
        <div v-if="tab==='profile'" class="glass form-panel">
          <div class="fields">
            <label v-for="field in profileFields" :key="field[0]">
              {{field[1]}}
              <input v-model="draft.profile[field[0]]" :required="field[0]==='name'" />
            </label>
          </div>
          <MediaField v-model="draft.profile.avatar" label="Foto profil" @busy="uploads+=$event"/>
          <MediaField v-model="draft.profile.cover" label="Foto hero" @busy="uploads+=$event"/>
        </div>
        <!-- FORM TAMBAH / EDIT / HAPUS KARTU -->
        <template v-else>
          <button type="button" class="secondary" :disabled="uploads>0" @click="add">+ Tambah item</button>
          <div v-for="(item,i) in draft[tab]" :key="item.id" class="glass form-panel">
            <div class="form-top">
              <h2>{{item.title || 'Item baru'}}</h2>
              <button type="button" class="danger" :disabled="uploads>0" @click="remove(i)">Hapus</button>
            </div>
            <label>
              Judul
              <input v-model="item.title" required/>
            </label>
            <label v-if="tab==='journal'">
              Tanggal
              <input v-model="item.date" type="date" required/>
            </label>
            <label v-if="tab==='library'">
              Kategori
              <input v-model="item.category" required/>
            </label>
            <label v-if="tab==='tracks'">
              Artis
              <input v-model="item.artist"/>
            </label>
            <MediaField v-model="item.image" :label="tab==='journal'?'Foto':'Cover'" @busy="uploads+=$event"/>
            <MediaField v-if="tab==='tracks'" v-model="item.url" label="Link audio" kind="audio" @busy="uploads+=$event"/>
            <label v-else>
              Catatan
              <textarea v-model="item.note" rows="2"/>
            </label>
          </div>
        </template>
        <div class="save-bar glass">
          <span role="status" :class="{error}">{{error||message}}</span>
          <button type="button" class="secondary" :disabled="saving||uploads>0" @click="reset">Reset draft</button>
          <button class="primary" :disabled="saving||loading||uploads>0||!cloudReady">{{saving?'Nyimpen…':'Simpan perubahan'}}</button>
        </div>
      </form>
    </template>
  </section>
</template>
