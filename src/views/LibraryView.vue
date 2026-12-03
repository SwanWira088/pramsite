<script setup>
import { computed, ref } from 'vue'
import { libraryEntries } from '../data/library'
const category = ref('Semua')
const categories = ['Semua','Novel','Film','Komik','Playlist']
const entries = computed(() => libraryEntries.filter(x => category.value==='Semua' || x.category===category.value))
const failed = ref({})
const coverUrl = path => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
</script>
<template>
  <div class="library-page">
    <header class="archive-hero library-hero" v-reveal>
      <div><p class="eyebrow">SWAN / The personal shelf</p><h1>Rak Buku<br />&amp; Media.</h1><p class="archive-lead">Ruang untuk cerita, sinema, seni visual, dan musik yang membuka perspektif baru.</p></div>
      <div class="shelf-mark" aria-hidden="true"><span></span><span></span><span></span><span></span><div class="shelf-label" v-glass>THE SHELF</div></div>
    </header>
    <div class="archive-toolbar" v-reveal><div class="archive-tabs" role="group" aria-label="Kategori media"><button v-for="item in categories" :key="item" class="chip-btn" :class="{active:category===item}" :aria-pressed="category===item" @click="category=item">{{ item }}</button></div></div>
    <p v-if="libraryEntries.some(x=>x.example)" class="archive-count">Koleksi contoh editorial — belum merupakan daftar favorit Pramudya Wira Andhara.</p>
    <div class="library-grid">
      <article v-for="(item,i) in entries" :key="item.id" class="shelf-card" v-reveal="(i%2)*70">
        <div class="shelf-cover" :class="'cover-'+item.category.toLowerCase()">
          <img v-if="item.cover && !failed[item.id]" :src="coverUrl(item.cover)" :alt="'Sampul '+item.title" loading="lazy" @error="failed[item.id]=true" />
          <div v-else class="shelf-cover-type"><span>{{ item.category }}</span><strong>{{ item.title }}</strong><small>{{ item.creator || 'SWAN / Library' }}</small></div>
          <span class="shelf-cover-label" v-glass>{{ item.category }}</span>
        </div>
        <div class="shelf-copy"><p class="eyebrow">{{ item.example ? 'Contoh · ' : '' }}{{ item.category }}</p><h2>{{ item.title }}</h2><p v-if="item.creator" class="shelf-creator">{{ item.creator }}</p><div class="shelf-quote"><span>Kutipan favorit</span><blockquote>{{ item.quote || 'Belum diisi.' }}</blockquote></div><p class="shelf-review">{{ item.review || 'Ulasan pribadi belum diisi.' }}</p></div>
      </article>
    </div>
  </div>
</template>
