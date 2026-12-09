<script setup>
import { site, safeUrl } from '../lib/site.js';
</script>
<template>
  <section class="home">
    <!-- HERO: foto besar + nama, tanpa paragraf panjang -->
    <div class="hero glass">
      <img class="hero-image" :src="safeUrl(site.profile.cover,{media:true}) || '/demo/coast.svg'" alt=""/>
      <div class="hero-shade"></div>
      <div class="hero-content">
        <span class="eyebrow light">
          <i class="status-dot"></i>
          MY LITTLE CORNER
        </span>
        <h1>
          Hi, I'm
          <br/>
          <em>{{ site.profile.name }}.</em>
        </h1>
        <p>{{ site.profile.tagline }}</p>
        <RouterLink class="pill light-pill" to="/about">Kenalan yuk ↗</RouterLink>
      </div>
      <span class="hero-index">SWAN / 04</span>
    </div>
    <!-- BENTO: kartu profil, foto terbaru, koleksi, dan mood -->
    <div class="bento">
      <RouterLink to="/about" class="glass bento-profile tile">
        <img :src="safeUrl(site.profile.avatar,{media:true}) || '/demo/avatar.svg'" alt="Foto profil"/>
        <div>
          <small>01 / ME</small>
          <h2>{{ site.profile.name }}</h2>
          <span>{{ site.profile.location }}</span>
        </div>
        <b class="tile-arrow">↗</b>
      </RouterLink>
      <RouterLink to="/journal" class="glass bento-journal tile">
        <img :src="safeUrl(site.journal[0]?.image,{media:true}) || '/demo/forest.svg'" alt=""/>
        <div class="tile-overlay">
          <small>02 / JOURNAL</small>
          <h2>Camera roll.</h2>
          <span>{{ site.journal.length }} moments</span>
        </div>
        <b class="tile-arrow">↗</b>
      </RouterLink>
      <RouterLink to="/library" class="glass bento-library tile">
        <div>
          <small>03 / LIBRARY</small>
          <h2>Good stuff.</h2>
          <span>{{ site.library.length }} finds</span>
        </div>
        <div class="cover-stack">
          <img
            v-for="item in site.library.slice(0,3)"
            :key="item.id"
            :src="safeUrl(item.image,{media:true}) || '/demo/book.svg'"
            alt=""
          />
        </div>
        <b class="tile-arrow">↗</b>
      </RouterLink>
      <div class="glass bento-mood tile">
        <small>04 / CURRENT MOOD</small>
        <span class="mood-star" aria-hidden="true">✳</span>
        <h2>{{ site.profile.mood }}</h2>
        <span>hari ini.</span>
      </div>
    </div>
  </section>
</template>
