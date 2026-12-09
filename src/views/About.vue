<script setup>
import { computed } from 'vue';
import { site, safeUrl } from '../lib/site.js';
const interests = computed(() => (site.profile.interests || '').split(',').map(s => s.trim()).filter(Boolean));
const links = computed(() => [{
  label: 'Instagram',
  url: site.profile.instagram
}, {
  label: 'GitHub',
  url: site.profile.github
}, {
  label: 'Spotify',
  url: site.profile.spotify
}, {
  label: 'Email',
  url: site.profile.email ? 'mailto:' + site.profile.email : ''
}].map(x => ({
  ...x,
  url: safeUrl(x.url, {
    email: true
  })
})).filter(x => x.url));
</script>
<template>
  <section>
    <header class="page-head">
      <span class="eyebrow">01 / ABOUT</span>
      <h1>That's me.</h1>
    </header>
    <!-- FOTO PROFIL -->
    <div class="about-grid">
      <div class="glass portrait">
        <img :src="safeUrl(site.profile.avatar,{media:true}) || '/demo/avatar.svg'" alt="Foto profil"/>
        <span>{{ site.profile.location }}</span>
      </div>
      <!-- KARTU BIODATA RINGKAS -->
      <div class="glass about-copy">
        <small>HEY THERE ✳</small>
        <h2>{{ site.profile.name }}</h2>
        <p>{{ site.profile.bio }}</p>
        <div class="chips">
          <span v-for="interest in interests" :key="interest">{{ interest }}</span>
        </div>
        <div v-if="links.length" class="socials">
          <a v-for="link in links" :key="link.label" :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }} ↗</a>
        </div>
      </div>
    </div>
  </section>
</template>
