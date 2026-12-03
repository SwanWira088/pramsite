<template>
  <div class="home">
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow" v-reveal>SWAN · Praktik Kerja Lapangan 2025/2026</p>
        <h1 class="title" v-reveal="100">Catatan belajar di dunia kerja teknologi pendidikan</h1>
        <p class="subtitle" v-reveal="200">
          Halaman ini merangkum Praktik Kerja Lapangan saya di PT Cerebrum Edukanesia Nusantara:
          profil perusahaan, kegiatan, teknologi yang dipakai, dan hasil yang saya dapat. Dibuat
          untuk sidang laporan PKL.
        </p>

        <div class="action-buttons" v-reveal="300">
          <button class="btn btn-primary" @click="startPresentation">Mulai presentasi</button>
          <button class="btn btn-outline" @click="router.push('/jurnal')">Buka jurnal foto</button>
        </div>

        <div class="hero-meta" v-reveal="400">
          <div>
            <span class="meta-label">Peserta</span>
            <strong>Pramudya Wira Andhara</strong>
            <small>XI PPLG 2 · SMK Yadika Soreang</small>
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
          <div class="portrait-glass" v-glass aria-hidden="true"><span>SWAN</span><small>Personal archive</small></div>
        </div>
        <figcaption>Pramudya Wira Andhara, peserta PKL</figcaption>
      </figure>
    </section>

    <section class="index" aria-labelledby="isi-website">
      <h2 id="isi-website" v-reveal>Isi website</h2>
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
  { to: '/profile', title: 'Data Diri', text: 'Identitas singkat, perkembangan PKL, dan teknologi yang sedang dipelajari.' },
  { to: '/school', title: 'Sekolah', text: 'Riwayat pendidikan dari SD, SMP, hingga SMK Yadika Soreang.' },
  { to: '/class', title: 'Kelas', text: 'Daftar teman sekelas XI PPLG 2, lengkap dengan kolom pencarian.' },
  { to: '/tentang', title: 'Tentang', text: 'Tentang PKL dan tempat pelaksanaannya.' },
  { to: '/jurnal', title: 'Jurnal Portofolio', text: 'Dokumentasi foto dan catatan perjalanan PKL.' },
  { to: '/library', title: 'Library', text: 'Rak buku, film, komik, dan musik yang membentuk cara pandang.' },
  { to: '/contact', title: 'Kontak', text: 'Instagram, WhatsApp, dan TikTok untuk bertanya atau berkolaborasi.' },
]

const startPresentation = () => router.push('/tentang')
</script>
