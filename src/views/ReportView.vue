<template>
  <div class="report-page personal-about">
    <header class="report-hero about-hero" v-reveal>
      <div class="report-hero-copy">
        <p class="eyebrow">SWAN · Personal Portfolio</p>
        <h1>Tentang</h1>
        <p class="about-subtitle">Pramudya Wira Andhara</p>
        <p>Sebuah catatan perjalanan pribadi tentang pendidikan, teknologi, pengalaman, dan proses menjadi versi diri yang lebih baik.</p>
        <div class="hero-chips">
          <span>Software Development</span><span>Web Development</span><span>Personal Growth</span>
        </div>
      </div>
      <figure class="about-portrait" v-reveal="100">
        <img src="../assets/potoprofilwira.png" alt="Pramudya Wira Andhara" />
        <figcaption v-glass class="about-glass">SWAN <small>Personal archive</small></figcaption>
      </figure>
    </header>

    <div class="report-layout">
      <aside class="sidebar">
        <div class="side-card" v-reveal>
          <h2 class="sidebar-title">Isi perjalanan</h2>
          <nav aria-label="Bagian tentang saya">
            <ul class="chapter-list">
              <li v-for="chapter in chapters" :key="chapter.id" :class="{ reading: activeChapter === chapter.id }">
                <button type="button" :aria-current="activeChapter === chapter.id ? 'location' : undefined" @click="scrollTo(chapter.id)">
                  <span class="chapter-num">{{ chapter.num }}</span><span>{{ chapter.title }}</span>
                </button>
              </li>
            </ul>
          </nav>
          <hr class="divider" />
          <button type="button" class="btn-scroll" :class="{ active: isScrolling }" :aria-pressed="isScrolling" @click="toggleAutoScroll">
            <span class="scroll-icon" aria-hidden="true">{{ isScrolling ? '❚❚' : '▶' }}</span>
            {{ isScrolling ? 'Jeda' : 'Scroll otomatis' }}
          </button>
          <div class="speed-control">
            <label for="about-speed">Kecepatan <span>{{ scrollSpeed }}</span></label>
            <input id="about-speed" v-model.number="scrollSpeed" type="range" min="1" max="10" />
          </div>
        </div>
      </aside>

      <section class="content" aria-label="Perjalanan pribadi">
        <article id="cerita" class="section" v-reveal>
          <div class="section-head"><span class="chapter-no">01</span><div><h2>Di balik nama Wira</h2><p class="section-sub">Perkenalan dan cerita singkat.</p></div></div>
          <div class="prose">
            <p>Saya Pramudya Wira Andhara, seorang siswa Pengembangan Perangkat Lunak dan Gim (PPLG) di SMK Yadika Soreang. Perjalanan saya dalam dunia teknologi berangkat dari proses belajar di sekolah, kemudian berkembang melalui pengalaman praktik dan pengembangan portofolio pribadi.</p>
            <p>Saya ingin menjadikan website ini sebagai ruang untuk menyimpan jejak perjalanan tersebut. Bukan hanya tentang hasil akhir, tetapi juga tentang apa yang saya pelajari, kesulitan yang saya hadapi, dan hal-hal yang ingin saya kembangkan selanjutnya.</p>
            <div class="identity-grid">
              <div v-for="fact in facts" :key="fact.label" class="identity-item"><span class="identity-label">{{ fact.label }}</span><strong class="identity-value">{{ fact.value }}</strong></div>
            </div>
          </div>
        </article>

        <article id="perjalanan" class="section" v-reveal>
          <div class="section-head"><span class="chapter-no">02</span><div><h2>Jejak perjalanan</h2><p class="section-sub">Dari pendidikan dasar menuju pengalaman kerja.</p></div></div>
          <div class="prose">
            <div class="timeline">
              <div v-for="step in journey" :key="step.title" class="timeline-item">
                <span class="timeline-dot">{{ step.label }}</span>
                <div class="timeline-body"><h3>{{ step.title }}</h3><p>{{ step.text }}</p></div>
              </div>
            </div>
            <router-link class="btn btn-outline" to="/school">Lihat riwayat pendidikan <span aria-hidden="true">↗</span></router-link>
          </div>
        </article>

        <article id="kemampuan" class="section" v-reveal>
          <div class="section-head"><span class="chapter-no">03</span><div><h2>Kemampuan &amp; keterampilan</h2><p class="section-sub">Teknologi yang dipelajari dan kemampuan yang dikembangkan.</p></div></div>
          <div class="prose">
            <h3>Technical skills</h3>
            <p>Fokus pembelajaran saya berada pada pengembangan web, mulai dari struktur halaman hingga logika aplikasi, desain antarmuka dan pengelolaan kode.</p>
            <div class="tech-grid">
              <div v-for="tech in technologies" :key="tech.name" class="tech-item"><span class="tech-dot" aria-hidden="true"></span><div><strong>{{ tech.name }}</strong><span>{{ tech.role }}</span></div></div>
            </div>
            <h3>Soft skills</h3>
            <div class="culture-grid">
              <div v-for="skill in softSkills" :key="skill.title" class="culture-item"><h4>{{ skill.title }}</h4><p>{{ skill.text }}</p></div>
            </div>
          </div>
        </article>

        <article id="pengalaman" class="section" v-reveal>
          <div class="section-head"><span class="chapter-no">04</span><div><h2>Belajar melalui pengalaman</h2><p class="section-sub">Menghubungkan pengetahuan dengan praktik.</p></div></div>
          <div class="prose">
            <h3>Praktik Kerja Lapangan</h3>
            <p>Pengalaman PKL di PT Cerebrum Edukanesia Nusantara menjadi salah satu bagian dari perjalanan saya mengenal dunia kerja teknologi. Di lingkungan ini, saya belajar memahami alur kerja pengembangan produk digital, beradaptasi dengan standar kerja tim, serta mengembangkan dan menguji antarmuka web.</p>
            <p>Proses tersebut juga mengajarkan pentingnya komunikasi dengan pembimbing, pengelolaan prioritas, membaca dokumentasi, dan mencari solusi ketika menemukan kendala teknis.</p>
            <div class="two-col">
              <div class="mini-card"><h4>Pengembangan web</h4><p>Mempelajari pembuatan komponen, tampilan responsif, integrasi data, dan pengujian bertahap.</p></div>
              <div class="mini-card"><h4>Pengalaman profesional</h4><p>Melatih kedisiplinan, kerja sama, tanggung jawab, serta kemampuan menerima masukan.</p></div>
            </div>
          </div>
        </article>

        <article id="portofolio" class="section" v-reveal>
          <div class="section-head"><span class="chapter-no">05</span><div><h2>SWAN &amp; ruang berkarya</h2><p class="section-sub">Sebuah arsip pribadi yang terus berkembang.</p></div></div>
          <div class="prose">
            <p>SWAN adalah website portofolio pribadi yang menjadi tempat saya merangkum identitas, pendidikan, pengalaman, dan dokumentasi perjalanan. Website ini juga menjadi ruang untuk mengeksplorasi desain antarmuka dan pengembangan web.</p>
            <div class="two-col about-links">
              <router-link to="/jurnal" class="mini-card"><h4>Dokumentasi Portofolio ↗</h4><p>Arsip foto, kegiatan, dan cerita di balik setiap momen.</p></router-link>
              <router-link to="/library" class="mini-card"><h4>Library ↗</h4><p>Ruang koleksi buku, film, komik, dan musik untuk menyimpan inspirasi.</p></router-link>
            </div>
          </div>
        </article>

        <article id="arah" class="section" v-reveal>
          <div class="section-head"><span class="chapter-no">06</span><div><h2>Langkah selanjutnya</h2><p class="section-sub">Arah pengembangan diri.</p></div></div>
          <div class="prose">
            <p>Perjalanan ini belum selesai. Saya ingin terus memperdalam keterampilan di bidang pengembangan perangkat lunak, membangun karya yang dapat digunakan, dan mendokumentasikan pengalaman secara jujur agar setiap proses belajar dapat menjadi bekal untuk langkah berikutnya.</p>
            <div class="closing-card"><p>Portofolio ini bukan sekadar catatan tentang apa yang telah saya capai, melainkan ruang untuk melihat bagaimana saya terus belajar dan bertumbuh.</p></div>
            <router-link class="btn btn-outline about-contact" to="/contact">Terhubung dengan saya <span aria-hidden="true">↗</span></router-link>
          </div>
        </article>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Edit narasi di template dan daftar berikut ketika ada pengalaman atau skill baru.
const chapters = [
  { id: 'cerita', num: '01', title: 'Di balik nama' },
  { id: 'perjalanan', num: '02', title: 'Jejak perjalanan' },
  { id: 'kemampuan', num: '03', title: 'Keterampilan' },
  { id: 'pengalaman', num: '04', title: 'Pengalaman' },
  { id: 'portofolio', num: '05', title: 'Ruang berkarya' },
  { id: 'arah', num: '06', title: 'Langkah selanjutnya' },
]
const facts = [
  { label: 'Nama lengkap', value: 'Pramudya Wira Andhara' },
  { label: 'Pendidikan', value: 'SMK Yadika Soreang' },
  { label: 'Bidang keahlian', value: 'Rekayasa Perangkat Lunak / PPLG' },
  { label: 'Fokus pembelajaran', value: 'Pengembangan web' },
]
const journey = [
  { label: 'SD', title: 'SDN 2 Soreang', text: 'Awal perjalanan pendidikan dan pembentukan dasar pengetahuan.' },
  { label: 'SMP', title: 'SMPN 1 Cangkuang', text: 'Melanjutkan pendidikan dan mempersiapkan diri menuju jenjang berikutnya.' },
  { label: 'SMK', title: 'SMK Yadika Soreang', text: 'Menempuh pendidikan kejuruan PPLG dan mempelajari pengembangan perangkat lunak.' },
  { label: 'PKL', title: 'Pengalaman dunia kerja', text: 'Mengenal lingkungan profesional melalui PKL di PT Cerebrum Edukanesia Nusantara.' },
  { label: 'NOW', title: 'SWAN — Portofolio pribadi', text: 'Menyusun ruang digital untuk menyimpan perjalanan belajar, karya, dan dokumentasi.' },
]
const technologies = [
  { name: 'HTML', role: 'Struktur halaman web' }, { name: 'CSS', role: 'Styling, layout, dan animasi' },
  { name: 'JavaScript', role: 'Logika dan interaksi halaman' }, { name: 'Vue.js', role: 'Komponen antarmuka web' },
  { name: 'PHP', role: 'Dasar logika server' }, { name: 'Laravel', role: 'Framework backend' },
  { name: 'Git', role: 'Pengelolaan versi kode' }, { name: 'Figma', role: 'Desain antarmuka' },
]
const softSkills = [
  { title: 'Komunikasi', text: 'Belajar menyampaikan pertanyaan, ide, dan hasil pekerjaan secara jelas.' },
  { title: 'Kolaborasi', text: 'Belajar bekerja sama serta menerima arahan dan masukan.' },
  { title: 'Pemecahan masalah', text: 'Mencari penyebab kendala melalui dokumentasi dan pengujian bertahap.' },
  { title: 'Manajemen waktu', text: 'Mengatur prioritas dan membangun kebiasaan kerja yang bertanggung jawab.' },
]
const scrollSpeed = ref(2)
const isScrolling = ref(false)
const activeChapter = ref(chapters[0].id)
let scrollInterval = null
const stopAutoScroll = () => {
  if (scrollInterval !== null) window.clearInterval(scrollInterval)
  scrollInterval = null
  isScrolling.value = false
}
const updateProgress = () => {
  let current = chapters[0].id
  for (const chapter of chapters) {
    const section = document.getElementById(chapter.id)
    if (section && section.getBoundingClientRect().top <= 180) current = chapter.id
  }
  activeChapter.value = current
}
const scrollTo = (id) => {
  stopAutoScroll()
  const element = document.getElementById(id)
  if (!element) return
  element.classList.add('is-visible')
  activeChapter.value = id
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' })
}
const toggleAutoScroll = () => {
  if (isScrolling.value) { stopAutoScroll(); return }
  isScrolling.value = true
  scrollInterval = window.setInterval(() => {
    window.scrollBy({ top: Number(scrollSpeed.value), behavior: 'instant' })
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) stopAutoScroll()
  }, 40)
}
const onKey = (event) => { if (event.key === 'Escape') stopAutoScroll() }
onMounted(() => {
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('wheel', stopAutoScroll, { passive: true })
  window.addEventListener('touchstart', stopAutoScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  updateProgress()
})
onUnmounted(() => {
  stopAutoScroll()
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('wheel', stopAutoScroll)
  window.removeEventListener('touchstart', stopAutoScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
.about-hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(160px, 240px); gap: clamp(24px, 5vw, 64px); align-items: center; }
.about-hero h1 { font-family: var(--font-display); font-size: clamp(3.2rem, 7vw, 6rem); line-height: 1; margin: 0; }
.about-hero .about-subtitle { font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2.4rem); color: var(--leather); }
.about-portrait { position: relative; margin: 0; overflow: hidden; border-radius: 18px; background: var(--ink); aspect-ratio: 4 / 5; }
.about-portrait img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .55s var(--ease); }
.about-portrait:hover img { transform: scale(1.035); }
.about-glass { position: absolute; inset: auto 12px 12px; padding: 12px; border-radius: 14px; text-align: center; color: var(--paper); text-shadow: 0 1px 4px var(--ink); font-family: var(--font-display); letter-spacing: .15em; }
.about-glass small { display: block; font: .7rem var(--font-body); letter-spacing: .05em; }
.sidebar-title { font-size: 1.2rem; }
.chapter-list li { padding: 0; }
.chapter-list button { display: flex; gap: 10px; width: 100%; min-height: 42px; align-items: center; padding: 8px 10px; background: transparent; border: 0; border-radius: inherit; font: inherit; color: inherit; cursor: pointer; text-align: left; }
.chapter-list li.reading .chapter-num { color: var(--paper); }
.chapter-list button:focus-visible { outline: 2px solid var(--leather); outline-offset: 3px; }
.content { min-width: 0; }
.timeline-body h3 { margin: 0 0 5px; font-size: 1.25rem; }
.timeline-dot { font-size: .72rem; }
.about-links .mini-card { display: block; text-decoration: none; color: var(--ink); }
.about-contact { margin-top: 24px; }
.section { scroll-margin-top: calc(var(--nav-h) + 38px); }
@media (max-width: 640px) { .about-hero { grid-template-columns: 1fr; } .about-portrait { width: min(100%, 230px); } }
@media (prefers-reduced-motion: reduce) { .about-portrait img { transition: none; } .about-portrait:hover img { transform: none; } }
</style>
