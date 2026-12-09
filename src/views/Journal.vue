<script setup>
import { ref, computed } from 'vue';
import { site } from '../lib/site.js';
import MediaCard from '../components/MediaCard.vue';
import MediaDialog from '../components/MediaDialog.vue';
const selected = ref(null);
const entries = computed(() => [...site.journal].sort((a, b) => (b.date || '').localeCompare(a.date || '')));
</script>
<template>
  <section>
    <header class="page-head">
      <span class="eyebrow">02 / JOURNAL</span>
      <h1>Camera roll.</h1>
      <p>Potongan hari yang pengen disimpan.</p>
    </header>
    <!-- GRID FOTO: isi dari data journal -->
    <div class="photo-grid">
      <MediaCard v-for="item in entries" :key="item.id" :item="item" @open="selected=$event" />
    </div>
    <p v-if="!entries.length" class="empty">Belum ada foto.</p>
    <MediaDialog :item="selected" @close="selected=null" />
  </section>
</template>
