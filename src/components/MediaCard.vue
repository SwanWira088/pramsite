<script setup>
import { safeUrl } from '../lib/site.js';
defineProps({
  item: {
    type: Object,
    required: true
  },
  kind: {
    type: String,
    default: 'journal'
  }
});
defineEmits(['open']);
</script>
<template>
  <!-- KARTU FOTO / COVER: klik buat lihat ukuran besar dan catatan -->
  <button class="media-card glass" @click="$emit('open',item)">
    <img
      :src="safeUrl(item.image,{media:true}) || '/demo/blue.svg'"
      :alt="item.title"
      loading="lazy"
      @error="e => { if (!e.target.src.endsWith('/demo/blue.svg')) e.target.src='/demo/blue.svg' }"
    />
    <span class="media-caption">
      <span>
        <small>{{ kind === 'journal' ? item.date : item.category }}</small>
        <strong>{{ item.title }}</strong>
      </span>
      <span aria-hidden="true">↗</span>
    </span>
  </button>
</template>
