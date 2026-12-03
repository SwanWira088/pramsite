<template>
  <div class="school-page">
    <header class="page-head" v-reveal>
      <p class="eyebrow">Jejak pendidikan</p>
      <h2>Identitas sekolah</h2>
      <p>3 jenjang pendidikan yang telah mengubah banyak untuk Wiya.</p>
    </header>

    <div class="tabs" role="tablist" aria-label="Jenjang pendidikan" v-reveal="60">
      <button
        v-for="(school, index) in schoolData"
        :key="school.level"
        class="tab"
        :class="{ active: selectedIndex === index }"
        role="tab"
        :aria-selected="selectedIndex === index"
        @click="selectedIndex = index"
      >
        <strong>{{ school.level }}</strong>
        <span>{{ school.name }}</span>
      </button>
    </div>

    <transition name="swap" mode="out-in">
      <article :key="selectedIndex" class="school-panel" role="tabpanel">
        <div>
          <h3>{{ current.name }}</h3>
          <p>{{ current.deskripsi }}</p>
        </div>

        <dl class="fact-list">
          <div class="fact-row">
            <dt>Alamat</dt>
            <dd>{{ current.alamat }}</dd>
          </div>
          <div class="fact-row">
            <dt>Kepala sekolah</dt>
            <dd>{{ current.kepsek }}</dd>
          </div>
          <div v-if="current.pembimbing" class="fact-row">
            <dt>Pembimbing</dt>
            <dd>{{ current.pembimbing }}</dd>
          </div>
          <div class="fact-row">
            <dt>{{ current.fiturLabel }}</dt>
            <dd>
              <ul class="chip-list">
                <li v-for="item in current.fitur" :key="item" :class="{ on: item === current.highlight }">{{ item }}</li>
              </ul>
            </dd>
          </div>
        </dl>
      </article>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const selectedIndex = ref(2)

const schoolData = [
  {
    level: 'SD',
    name: 'SDN 2 S',
    deskripsi:
      'Menanamkan fondasi karakter, kreativitas, dan ilmu pengetahuan sejak usia dini dalam lingkungan belajar yang menyenangkan.',
    alamat: 'Jl. Terusan Cipatik No.44, Desa Pamekaran, Kecamatan Soreang, Kabupaten Bandung.',
    kepsek: 'Bu Teti Roswati',
    pembimbing: 'Wali kelas 1 sampai 6',
    fiturLabel: 'Akreditasi',
    fitur: ['A (Sangat Baik)'],
  },
  {
    level: 'SMP',
    name: 'SMPN 1 C',
    deskripsi:
      'Membentuk karakter siswa yang unggul dan berprestasi, serta menyiapkan mereka untuk jenjang pendidikan berikutnya.',
    alamat: 'Jl. Tenjolaya RT 06/RW 07, Dusun Ciluncat, Desa Ciluncat, Kec. Cangkuang, Kab. Bandung.',
    kepsek: 'Bu Nenden Surtini',
    pembimbing: 'Wali kelas 7, 8, dan 9',
    fiturLabel: 'Ekstrakurikuler',
    fitur: ['Pramuka', 'Paskibra', 'PMR', 'Futsal', 'Voli', 'Taekwondo'],
  },
  {
    level: 'SMK',
    name: 'SMK Y',
    deskripsi:
      'Tempat Wiya menempuh pendidikan, perjalanan, susah, senang, terpuruk, bangkit, usaha, dan doa dan mendalami nya alhamdulillah mendapatakan banyak Experience nyata yang berat maupun ringan. Laporan ini disusun sebagai salah satu syarat ketuntasan Praktik Kerja Lapangan (PKL).',
    alamat: 'Jl. Bojo, Kp. KA, RT 0/0, Cincin, Kec. S, Kabupaten, Barat.',
    kepsek: 'Ibu Y N',
    pembimbing: '',
    fiturLabel: 'Jurusan',
    fitur: ['Perhotelan', 'RPL', 'Akuntansi'],
    highlight: 'RPL',
  },
]

const current = computed(() => schoolData[selectedIndex.value])
</script>
