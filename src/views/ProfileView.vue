<template>
  <div class="profile-page">
    <header class="page-head" v-reveal>
      <p class="eyebrow">Data diri</p>
      <h2>Pramudya Wira Andhara</h2>
      <p>
        Siswa Pengembangan Perangkat Lunak dan Gim yang sedang menjalani PKL di perusahaan
        teknologi pendidikan, sambil memperdalam pengembangan web.
      </p>
    </header>

    <div class="profile-layout">
      <figure class="portrait" v-reveal="80">
        <div class="portrait-frame">
          <img src="../assets/potoprofilwira.png" alt="Foto Pramudya Wira Andhara" />
        </div>
        <figcaption>Peserta PKL 2025/2026</figcaption>
      </figure>

      <div class="profile-body" v-reveal="160">
        <dl class="fact-list">
          <div v-for="row in facts" :key="row.label" class="fact-row">
            <dt>{{ row.label }}</dt>
            <dd>{{ row.value }}</dd>
          </div>
        </dl>

        <div>
          <div class="progress-head">
            <span>Perkembangan PKL</span>
            <span>{{ pklProgress }}%</span>
          </div>
          <div class="progress-bar-bg" role="progressbar" :aria-valuenow="pklProgress" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-bar-fill" :style="{ width: shownProgress + '%' }"></div>
          </div>
          <p class="progress-note">Terus bertumbuh, sedikit demi sedikit.</p>
        </div>

        <div>
          <h3>Teknologi yang dipelajari</h3>
          <ul class="chip-list">
            <li v-for="tech in techSkills" :key="tech">{{ tech }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const pklProgress = ref(28.33)
const shownProgress = ref(0)
let progressTimer = null

const facts = [
  { label: 'NIS / NISN', value: '0081756602' },
  { label: 'Sekolah', value: 'SMK Yadika Soreang' },
  { label: 'Jurusan', value: 'Rekayasa Perangkat Lunak (PPLG)' },
  { label: 'Tempat PKL', value: 'PT Cerebrum Edukanesia Nusantara' },
]

const techSkills = ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'Laravel', 'PHP']

onMounted(() => {
  progressTimer = setTimeout(() => {
    shownProgress.value = pklProgress.value
  }, 400)
})

onUnmounted(() => {
  if (progressTimer) clearTimeout(progressTimer)
})
</script>
