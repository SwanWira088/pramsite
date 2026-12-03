<script setup>
import { computed, ref, nextTick } from 'vue'
import { journalEntries } from '../data/journal'
const category = ref('Semua')
const query = ref('')
const categories = ['Semua', ...new Set(journalEntries.map(x => x.category))]
const entries = computed(() => journalEntries.filter(x => (category.value === 'Semua' || x.category === category.value) && `${x.title} ${x.description} ${x.date}`.toLowerCase().includes(query.value.trim().toLowerCase())))
const failed = ref({})
const selected = ref(null)
const dialog = ref(null)
const imageUrl = path => path ? `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}` : ''
const open = async entry => { selected.value = entry; await nextTick(); dialog.value?.showModal() }
const close = () => dialog.value?.close()
</script>
<template>
  <div class="journal-page">
    <header class="archive-hero" v-reveal>
      <div><p class="eyebrow">SWAN / Arsip visual</p><h1>Dokumentasi<br />Portofolio.</h1><p class="archive-lead">Pramudya Wira Andhara — potongan perjalanan, proses belajar, dan momen yang layak dikenang.</p></div>
      <div class="archive-number" v-glass><strong>{{ journalEntries.length }}</strong><span>ruang dokumentasi</span></div>
    </header>
    <div class="archive-toolbar" v-reveal>
      <div class="archive-tabs" role="group" aria-label="Kategori dokumentasi">
        <button v-for="item in categories" :key="item" class="chip-btn" :class="{active:category===item}" :aria-pressed="category===item" @click="category=item">{{ item }}</button>
      </div>
      <label class="search-box"><input v-model="query" type="search" placeholder="Cari dokumentasi" aria-label="Cari dokumentasi" /></label>
    </div>
    <p class="archive-count" aria-live="polite">{{ entries.length }} dokumentasi · {{ journalEntries.filter(x => x.image).length }} foto ditambahkan melalui source code</p>
    <div class="archive-grid">
      <article v-for="(entry,i) in entries" :key="entry.id" class="archive-card" v-reveal="(i%3)*55">
        <button v-if="entry.image && !failed[entry.id]" class="archive-image" @click="open(entry)" :aria-label="'Lihat foto '+entry.title">
          <img :src="imageUrl(entry.image)" :alt="entry.alt || entry.title" loading="lazy" @error="failed[entry.id]=true" />
          <span class="image-glass" aria-hidden="true" v-glass>↗</span>
        </button>
        <div v-else class="archive-image archive-placeholder" aria-label="Foto belum tersedia"><span class="placeholder-frame" aria-hidden="true">▧</span><span>{{ entry.image ? 'Foto tidak ditemukan' : 'Foto belum tersedia' }}</span></div>
        <div class="archive-copy"><div class="archive-meta"><span>{{ entry.category }}</span><time v-if="entry.date">{{ entry.date }}</time></div><h2>{{ entry.title }}</h2><p>{{ entry.description }}</p></div>
      </article>
    </div>
    <div v-if="!entries.length" class="empty-state"><h3>Dokumentasi tidak ditemukan</h3><p>Coba kata kunci atau kategori lain.</p><button class="btn btn-outline" @click="query='';category='Semua'">Lihat semua</button></div>
    <dialog ref="dialog" class="archive-dialog" @click.self="close" @close="selected=null">
      <div v-if="selected" class="dialog-inner"><button class="dialog-close" autofocus @click="close" aria-label="Tutup foto">×</button><img :src="imageUrl(selected.image)" :alt="selected.alt || selected.title"/><div class="archive-copy"><h2>{{ selected.title }}</h2><p>{{ selected.description }}</p></div></div>
    </dialog>
  </div>
</template>
