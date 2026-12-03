<template>
  <div class="profile-page">
    <header class="page-head" v-reveal>
      <p class="eyebrow">Data Wiya</p>
      <h2>CALLYSTA INDHIRA</h2>
      <p>
        Seorang Wiya lagi menjalani PKL di perusahaan
        Cerebrum, sambil memperdalam pengembangan web nya.
      </p>
    </header>

    <div class="profile-layout">
      <figure class="portrait" v-reveal="80">
        <div class="portrait-frame">
          <img src="../assets/potoprofilwira.png" alt="Foto Pramudya Wira Andhara" />
        </div>
        <figcaption>Peserta Surga Firdaus (AAMIIN)</figcaption>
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
          <p class="progress-note">ini progres nyata dan jujur, ini sama dengan absensi.</p>
        </div>

        <div>
          <h3>Skill yang dimiliki</h3>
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
  { label: 'NISN', value: '0081756602' },
  { label: 'Sekolah', value: 'SMK yonglet' },
  { label: 'Jurusan', value: 'RPL' },
  { label: 'Tempat PKL', value: 'PT Cerebrum Edukanesia Nusantara' },
]

const techSkills = ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'Laravel', 'PHP', 'Vercel', 'Github', 'Editing Video', 'Editing Design', 'Vibe coding', 'Prompter', 'Brainstormer', 'Housekeeping', 'Sisa nya kontak aja']

onMounted(() => {
  progressTimer = setTimeout(() => {
    shownProgress.value = pklProgress.value
  }, 400)
})

onUnmounted(() => {
  if (progressTimer) clearTimeout(progressTimer)
})
</script>
