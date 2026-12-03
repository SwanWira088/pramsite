<template>
  <div class="report-page">
    <header class="report-hero" v-reveal>
      <div class="report-hero-copy">
        <p class="eyebrow">Praktik Kerja Lapangan 2025/2026</p>
        <h2>Tentang</h2>
        <p class="about-subtitle">Tentang PKL dan Tempat Pelaksanaan PKL</p>
        <p>
          Catatan perjalanan Praktik Kerja Lapangan di
          <strong>PT Cerebrum Edukanesia Nusantara</strong> — perusahaan teknologi
          pendidikan yang membangun ekosistem bimbel online di Indonesia.
        </p>
      </div><div class="hero-chips">
        <span>PT Cerebrum Edukanesia Nusantara</span>
        <span>EdTech · Kab. Bandung</span>
        <span>Web Development</span>
      </div>
    </header>

    <div class="report-layout">
      <aside class="sidebar">
        <div class="side-card">
          <h4 class="sidebar-title">Kontrol presentasi</h4>

          <button @click="toggleAutoScroll" class="btn-scroll" :class="{ active: isScrolling }">
            <span class="scroll-icon">{{ isScrolling ? '❚❚' : '▶' }}</span>
            {{ isScrolling ? 'Jeda' : 'Gulir otomatis' }}
          </button>

          <div class="speed-control">
            <label for="speed">Kecepatan <span>{{ scrollSpeed }}</span></label>
            <input id="speed" type="range" v-model="scrollSpeed" min="1" max="10" />
          </div>

          <hr class="divider" />

          <ul class="chapter-list">
            <li
              v-for="chapter in chapters"
              :key="chapter.id"
              :class="{ reading: activeChapter === chapter.id }"
              @click="scrollTo(chapter.id)"
            >
              <span class="chapter-num">{{ chapter.num }}</span>
              <span>{{ chapter.title }}</span>
            </li>
          </ul>

          <p class="side-note">Pilih bab untuk langsung berpindah ke bagian yang ingin dibaca.</p>
        </div>
      </aside>

      <section class="content">
        <article id="bab1" class="section" v-reveal>
          <div class="section-head">
            <span class="chapter-no">01</span>
            <div>
              <h2>Pendahuluan</h2>
              <p class="section-sub">Latar belakang, tujuan, dan manfaat PKL.</p>
            </div>
          </div>

          <div class="prose">
            <h3>1.1 Latar Belakang</h3>
            <p>
              Laporan ini disusun sebagai bukti portofolio pelaksanaan Praktik Kerja
              Lapangan (PKL) sekaligus salah satu syarat kelulusan pada Kompetensi
              Keahlian Pengembangan Perangkat Lunak dan Gim di SMK Yadika Soreang.
              PKL menjadi jembatan antara pembelajaran di sekolah dan kebutuhan nyata
              dunia kerja, terutama di industri teknologi yang bergerak sangat cepat.
            </p>
            <p>
              Melalui PKL, siswa tidak hanya dituntut menguasai teknis pemrograman,
              tetapi juga belajar berkomunikasi, bekerja dalam tim, mengelola waktu,
              dan beradaptasi dengan budaya kerja profesional.
            </p>

            <h3>1.2 Tujuan PKL</h3>
            <ul class="point-list">
              <li>Mengenalkan siswa pada lingkup kerja nyata di industri pendidikan.</li>
              <li>Melatih keterampilan teknis dan non-teknis yang relevan dengan jurusan.</li>
              <li>Mempersiapkan mental serta kesiapan siswa setelah lulus sekolah.</li>
              <li>Menumbuhkan sikap disiplin, tanggung jawab, dan kemandirian.</li>
            </ul>

            <div class="two-col">
              <div class="mini-card">
                <h4>Manfaat untuk Siswa</h4>
                <p>
                  Mendapat pengalaman langsung, membangun portofolio, dan memahami
                  standar kerja industri sebelum benar-benar masuk dunia profesional.
                </p>
              </div>
              <div class="mini-card">
                <h4>Manfaat untuk Sekolah</h4>
                <p>
                  Menjadi sarana evaluasi kurikulum agar kompetensi yang diajarkan
                  tetap selaras dengan kebutuhan industri.
                </p>
              </div>
            </div>
          </div>
        </article>

        <article id="bab2" class="section" v-reveal>
          <div class="section-head">
            <span class="chapter-no">02</span>
            <div>
              <h2>Profil Perusahaan</h2>
              <p class="section-sub">Mengenal PT Cerebrum Edukanesia Nusantara.</p>
            </div>
          </div>

          <div class="prose">
            <h3>2.1 Identitas Perusahaan</h3>
            <div class="identity-grid">
              <div v-for="fact in companyFacts" :key="fact.label" class="identity-item">
                <span class="identity-label">{{ fact.label }}</span>
                <span class="identity-value">{{ fact.value }}</span>
              </div>
            </div>

            <h3>2.2 Sejarah Singkat</h3>
            <p>
              PT Cerebrum Edukanesia Nusantara berdiri sejak tahun 2018 dengan semangat
              memperluas akses pendidikan berkualitas bagi masyarakat Indonesia.
              Berawal dari platform bimbingan belajar online, Cerebrum tumbuh menjadi
              ekosistem pendidikan digital yang menaungi berbagai platform persiapan
              seleksi, seperti UTBK, CPNS, PPPK, BUMN, sekolah kedinasan, TNI-Polri,
              TOEFL, beasiswa, hingga TPA.
            </p>
            <p>
              Selama lebih dari delapan tahun, perusahaan terus mengembangkan produk,
              memperkuat tim, serta berkolaborasi bersama tutor, mentor, dan kontributor
              digital untuk menghadirkan pengalaman belajar yang lebih mudah diakses.
            </p>

            <div class="stat-strip">
              <div class="stat-item">
                <strong>2018</strong>
                <span>Tahun Berdiri</span>
              </div>
              <div class="stat-item">
                <strong>8+</strong>
                <span>Tahun Pengalaman</span>
              </div>
              <div class="stat-item">
                <strong>10+</strong>
                <span>Platform Digital</span>
              </div>
              <div class="stat-item">
                <strong>50–200</strong>
                <span>Karyawan</span>
              </div>
            </div>

            <h3>2.3 Visi dan Misi</h3>
            <div class="two-col">
              <div class="mini-card accent-card">
                <h4>Visi</h4>
                <p>
                  Menjadi ekosistem pendidikan digital yang adaptif, relevan, dan
                  berdampak bagi masyarakat Indonesia.
                </p>
              </div>
              <div class="mini-card">
                <h4>Misi</h4>
                <ul class="point-list compact">
                  <li>Memperluas akses belajar berkualitas.</li>
                  <li>Mengembangkan teknologi pembelajaran yang inovatif.</li>
                  <li>Mendukung siswa, guru, dan orang tua dalam proses belajar.</li>
                </ul>
              </div>
            </div>

            <h3>2.4 Produk dan Platform</h3>
            <p>
              Ekosistem Cerebrum menghadirkan berbagai platform pembelajaran digital
              yang dilengkapi materi, latihan soal, tryout, pembahasan, live class,
              serta evaluasi progres belajar.
            </p>
            <div class="product-chips">
              <span v-for="product in products" :key="product" class="product-chip">
                {{ product }}
              </span>
            </div>

            <h3>2.5 Budaya Kerja</h3>
            <div class="culture-grid">
              <div v-for="culture in cultures" :key="culture.title" class="culture-item">
                <div>
                  <h4>{{ culture.title }}</h4>
                  <p>{{ culture.text }}</p>
                </div>
              </div>
            </div>
          </div>
        </article>

        <article id="bab3" class="section" v-reveal>
          <div class="section-head">
            <span class="chapter-no">03</span>
            <div>
              <h2>Pembahasan</h2>
              <p class="section-sub">Kegiatan, teknologi, kendala, dan hasil PKL.</p>
            </div>
          </div>

          <div class="prose">
            <h3>3.1 Gambaran Kegiatan PKL</h3>
            <p>
              Selama PKL, saya ditempatkan pada lingkungan kerja yang berfokus pada
              pengembangan produk digital. Kegiatan dimulai dari adaptasi budaya kerja,
              memahami produk dan alur kerja tim, kemudian berlanjut pada pengerjaan
              tugas-tugas pengembangan web sesuai arahan pembimbing lapangan.
            </p>

            <div class="timeline">
              <div v-for="(step, index) in timeline" :key="step.title" class="timeline-item">
                <span class="timeline-dot">{{ String(index + 1).padStart(2, '0') }}</span>
                <div class="timeline-body">
                  <h4>{{ step.title }}</h4>
                  <p>{{ step.text }}</p>
                </div>
              </div>
            </div>

            <h3>3.2 Teknologi yang Digunakan</h3>
            <p>
              Beberapa teknologi yang dipelajari dan digunakan selama proses PKL
              antara lain:
            </p>
            <div class="tech-grid">
              <div v-for="tech in technologies" :key="tech.name" class="tech-item">
                <span class="tech-dot"></span>
                <div>
                  <strong>{{ tech.name }}</strong>
                  <span>{{ tech.role }}</span>
                </div>
              </div>
            </div>

            <h3>3.3 Kendala dan Solusi</h3>
            <div class="two-col">
              <div class="mini-card">
                <h4>Kendala</h4>
                <ul class="point-list compact">
                  <li>Adaptasi dengan alur kerja dan standar kode tim.</li>
                  <li>Menyesuaikan diri dengan tenggat pekerjaan.</li>
                  <li>Menemukan penyebab bug pada integrasi data.</li>
                </ul>
              </div>
              <div class="mini-card accent-card">
                <h4>Solusi</h4>
                <ul class="point-list compact">
                  <li>Bertanya dan berdiskusi aktif dengan pembimbing.</li>
                  <li>Mencatat prioritas pekerjaan secara terstruktur.</li>
                  <li>Membaca dokumentasi dan melakukan pengujian bertahap.</li>
                </ul>
              </div>
            </div>

            <h3>3.4 Hasil yang Dicapai</h3>
            <ul class="point-list">
              <li>Memahami alur kerja pengembangan produk digital di industri.</li>
              <li>Mampu membangun antarmuka web yang responsif dan interaktif.</li>
              <li>Terbiasa menggunakan Git dan kolaborasi kode dalam tim.</li>
              <li>Memiliki portofolio serta pengalaman kerja nyata.</li>
            </ul>
          </div>
        </article>

        <article id="bab4" class="section" v-reveal>
          <div class="section-head">
            <span class="chapter-no">04</span>
            <div>
              <h2>Penutup</h2>
              <p class="section-sub">Kesimpulan dan saran.</p>
            </div>
          </div>

          <div class="prose">
            <h3>4.1 Kesimpulan</h3>
            <p>
              Praktik Kerja Lapangan di PT Cerebrum Edukanesia Nusantara memberikan
              pengalaman berharga dalam memahami dunia kerja, khususnya industri
              teknologi pendidikan. Selain meningkatkan kemampuan teknis, PKL juga
              melatih kedisiplinan, komunikasi, dan tanggung jawab.
            </p>

            <h3>4.2 Saran</h3>
            <ul class="point-list">
              <li>Untuk sekolah: terus jalin kerja sama dengan industri teknologi.</li>
              <li>Untuk siswa: manfaatkan PKL untuk membangun portofolio nyata.</li>
              <li>Untuk perusahaan: pertahankan pembimbingan yang suportif bagi peserta PKL.</li>
            </ul>

            <div class="closing-card">
              <p>
                Terima kasih kepada PT Cerebrum Edukanesia Nusantara, pembimbing,
                guru, dan semua pihak yang telah mendukung pelaksanaan PKL ini.
              </p>
            </div>
          </div>
        </article>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrollSpeed = ref(2)
const isScrolling = ref(false)
const activeChapter = ref('bab1')
const isComponentActive = ref(true)
let scrollInterval = null

const chapters = [
  { id: 'bab1', num: '01', title: 'Pendahuluan' },
  { id: 'bab2', num: '02', title: 'Profil Perusahaan' },
  { id: 'bab3', num: '03', title: 'Pembahasan' },
  { id: 'bab4', num: '04', title: 'Penutup' },
]

const companyFacts = [
  { label: 'Nama Perusahaan', value: 'PT Cerebrum Edukanesia Nusantara' },
  { label: 'Bidang Usaha', value: 'Teknologi Pendidikan / Bimbel Online' },
  { label: 'Tahun Berdiri', value: '2018' },
  { label: 'Pendiri', value: 'Alif Towe & Aditya' },
  { label: 'Kantor Pusat', value: 'Margahurip, Banjaran, Kab. Bandung, Jawa Barat 40377' },
  { label: 'Jumlah Karyawan', value: '50–200 orang' },
  { label: 'Website', value: 'cerebrumcorp.id · cerebrum.id' },
  { label: 'Instagram', value: '@allaboutcere' },
  { label: 'Email', value: 'office@cerebrum.id' },
]

const products = [
  'Cerebrum',
  'JadiASN',
  'JadiBUMN',
  'JadiSEKDIN',
  'JadiPOLISI',
  'JadiPRAJURIT',
  'JagoTPA',
  'TOEFL Academy',
  'JadiBEASISWA',
  'JadiPPPK',
  'JadiPCPM',
]

const cultures = [
  {
    title: 'Belajar dan Berkembang',
    text: 'Tim didorong meningkatkan skill melalui pelatihan, diskusi, dan evaluasi.',
  },
  {
    title: 'Kolaborasi Tim yang Solid',
    text: 'Budaya kerja terbuka, suportif, dan saling membantu.',
  },
  {
    title: 'Sehat, Aktif, dan Seimbang',
    text: 'Aktivitas gym, mini soccer, dan voli untuk menjaga energi tim.',
  },
  {
    title: 'Ruang Ide dan Inovasi',
    text: 'Setiap tim diberi ruang mencoba pendekatan baru untuk produk.',
  },
]

const timeline = [
  {
    title: 'Orientasi dan Adaptasi',
    text: 'Mengenal lingkungan kerja, aturan, tools, serta alur komunikasi tim.',
  },
  {
    title: 'Mempelajari Produk dan Stack',
    text: 'Memahami produk Cerebrum dan teknologi yang digunakan untuk pengembangan.',
  },
  {
    title: 'Pengembangan Antarmuka',
    text: 'Mengerjakan komponen dan halaman web yang responsif serta interaktif.',
  },
  {
    title: 'Integrasi dan Pengujian',
    text: 'Menghubungkan tampilan dengan data serta memastikan fitur berjalan baik.',
  },
  {
    title: 'Evaluasi dan Dokumentasi',
    text: 'Mereview hasil pekerjaan bersama pembimbing dan menyusun dokumentasi.',
  },
]

const technologies = [
  { name: 'HTML', role: 'Struktur halaman', color: '#e34c26' },
  { name: 'CSS', role: 'Styling dan animasi', color: '#264de4' },
  { name: 'JavaScript', role: 'Interaksi halaman', color: '#f7df1e' },
  { name: 'Vue.js', role: 'Framework antarmuka', color: '#42b883' },
  { name: 'Laravel', role: 'Backend framework', color: '#bd34fe' },
  { name: 'PHP', role: 'Logika server', color: '#8892bf' },
  { name: 'Git', role: 'Version control', color: '#f05032' },
  { name: 'Figma', role: 'Desain antarmuka', color: '#a259ff' },
]

const updateProgress = () => {
  if (!isComponentActive.value) return

  const sections = chapters
    .map((chapter) => document.getElementById(chapter.id))
    .filter(Boolean)

  let current = chapters[0].id

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 180) {
      current = section.id
    }
  })

  activeChapter.value = current
}

const scrollTo = (id) => {
  const element = document.getElementById(id)
  if (element) {
    if (isScrolling.value) toggleAutoScroll()
    element.classList.add('is-visible')
    const y = element.getBoundingClientRect().top + window.scrollY - 140
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

const toggleAutoScroll = () => {
  if (isScrolling.value) {
    if (scrollInterval) clearInterval(scrollInterval)
    isScrolling.value = false
    return
  }

  isScrolling.value = true
  scrollInterval = setInterval(() => {
    if (!isComponentActive.value) {
      if (scrollInterval) clearInterval(scrollInterval)
      return
    }

    window.scrollBy({ top: Number(scrollSpeed.value), behavior: 'instant' })

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 10) {
      if (scrollInterval) clearInterval(scrollInterval)
      isScrolling.value = false
    }
  }, 50)
}

onMounted(() => {
  isComponentActive.value = true
  window.addEventListener('scroll', updateProgress, { passive: true })
  updateProgress()
})

onUnmounted(() => {
  isComponentActive.value = false
  if (scrollInterval) clearInterval(scrollInterval)
  window.removeEventListener('scroll', updateProgress)
})
</script>
