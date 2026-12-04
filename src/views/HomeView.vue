<template>
  <div class="home">
    <section class="hero">
      <div class="hero-copy">
      <p class="eyebrow" v-reveal>CALLYSTA INDHIRA / SWAN INDI REZA / PRAMUDYA WIRA ANDHARA</p>
        <h1 class="title" v-reveal="100">Portofolio Wiya dan kenangan kalo wiya udah gaada</h1>
        <p class="subtitle" v-reveal="200">
          Halaman ini merangkum Tentang saya & PT Cerebrum Edukanesia Nusantara:
          profil perusahaan, kegiatan, teknologi yang dipakai, dan hasil yang saya dapat, dan saya. Dibuat
          untuk kenangan aja.
        </p>

        <div class="action-buttons" v-reveal="300">
          <button class="btn btn-primary" @click="startPresentation">Lihat Tentang</button>
          <button class="btn btn-outline" @click="router.push('/jurnal')">Foto - Foto Wiya</button>
        </div>

        <div class="hero-meta" v-reveal="400">
          <div>
            <span class="meta-label">Peserta</span>
            <strong>Pramudya Wira Andhara</strong>
            <small>12 RPL 2 · Harvard United</small>
          </div>
          <div>
            <span class="meta-label">Tempat PKL</span>
            <strong>PT Cerebrum Edukanesia Nusantara</strong>
            <small>Teknologi pendidikan · Kab. Bandung</small>
          </div>
        </div>
      </div>

      <figure class="portrait" v-reveal="250">
        <div class="portrait-frame">
          <img src="../assets/potoprofilwira.png" alt="Foto Pramudya Wira Andhara" />
          <div class="portrait-glass" v-glass aria-hidden="true"><span>SWAN</span><small>Personal Ganteng (MASYAALLAH )</small></div>
        </div>
        <figcaption>Pramudya Wira Andhara V</figcaption>
      </figure>
    </section>

    <section class="index" aria-labelledby="isi-website">
      <h2 id="isi-website" v-reveal>Isi website (bagian atas tuh)</h2>
      <ul class="index-list">
        <li v-for="(entry, i) in entries" :key="entry.to" v-reveal="i * 70">
          <router-link :to="entry.to" class="index-item">
            <h3>{{ entry.title }}</h3>
            <p>{{ entry.text }}</p>
          </router-link>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const entries = [
  { to: '/profile', title: 'Data Diri', text: 'Identitas Wiya, perkembangan PKL, dan fasilitas software & hardware yang Wiya pakai.' },
  { to: '/school', title: 'Sekolah', text: 'Riwayat pendidikan SD, SMP, sampe Wiya SMK Yadika Soreang.' },
  { to: '/class', title: 'Kelas', text: 'Temen Temen sekelas.' },
  { to: '/tentang', title: 'Tentang', text: 'Perjalanan pribadi, keterampilan, dan pengalaman Wiya.' },
  { to: '/jurnal', title: 'Jurnal Portofolio', text: 'Galeri Wiya.' },
  { to: '/library', title: 'Library', text: 'Perpustakaan digital Wiya.' },
  { to: '/contact', title: 'Kontak', text: 'Instagram, WhatsApp, dan TikTok biar bisa stalk.' },
]

const startPresentation = () => router.push('/tentang')
</script>
