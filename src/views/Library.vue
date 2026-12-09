<script setup>
import { computed, ref } from 'vue';
import { site } from '../lib/site.js';
import MediaCard from '../components/MediaCard.vue';
import MediaDialog from '../components/MediaDialog.vue';
const filter = ref('Semua'),
  selected = ref(null);
const categories = computed(() => ['Semua', ...new Set(site.library.map(x => x.category).filter(Boolean))]);
const items = computed(() => site.library.filter(x => filter.value === 'Semua' || x.category === filter.value));
</script>
<template>
  <section>
    <header class="page-head">
      <span class="eyebrow">03 / LIBRARY</span>
      <h1>Good stuff.</h1>
      <p>Yang lagi atau pernah gue suka.</p>
    </header>
    <!-- FILTER KOLEKSI -->
    <div class="chips filters">
      <button
        v-for="category in categories"
        :key="category"
        :class="{active:filter===category}"
        @click="filter=category"
      >{{ category }}</button>
    </div>
    <!-- KARTU COVER BUKU, FILM, KOMIK, MUSIK -->
    <div class="library-grid">
      <MediaCard v-for="item in items" :key="item.id" :item="item" kind="library" @open="selected=$event" />
    </div>
    <p v-if="!items.length" class="empty">Belum ada koleksi.</p>
    <MediaDialog :item="selected" @close="selected=null" />
  </section>
</template>
