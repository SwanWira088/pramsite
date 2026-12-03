<template>
  <div class="class-page">
    <header class="class-head" v-reveal>
      <div>
        <p class="eyebrow">XI PPLG 2 · SMK Yadika Soreang</p>
        <h2>Daftar teman sekelas</h2>
        <p>Satu kelas, banyak cerita. Cari nama teman dengan kolom pencarian, lalu urutkan sesuai kebutuhan.</p>
      </div>

      <div class="class-stat">
        <strong>{{ students.length }}</strong>
        <span>siswa dalam satu kelas</span>
      </div>
    </header>

    <div class="toolbar" v-reveal="60">
      <label class="search-box">
        <input v-model="query" type="search" placeholder="Cari nama teman" aria-label="Cari nama teman" />
        <button v-if="query" class="clear-btn" @click="query = ''" aria-label="Hapus pencarian">×</button>
      </label>

      <button class="chip-btn" @click="toggleSort">
        Urutkan {{ sortMode === 'za' ? 'Z–A' : 'A–Z' }}
      </button>

      <button class="chip-btn chip-shuffle" :class="{ active: sortMode === 'random' }" @click="shuffleStudents">
        Acak
      </button>
    </div>

    <div v-if="filteredStudents.length" class="student-grid">
      <article
        v-for="(student, index) in filteredStudents"
        :key="student.id"
        class="student-card"
        v-reveal="(index % 12) * 28"
      >
        <span class="student-avatar" aria-hidden="true">{{ initials(student.nama) }}</span>
        <h4 :title="student.nama">{{ student.nama }}</h4>
      </article>
    </div>

    <div v-else class="empty-state" v-reveal>
            <h3>Nama tidak ditemukan</h3>
      <p>Periksa ejaan nama, atau hapus pencarian untuk melihat semua teman.</p>
      <button class="btn btn-primary" @click="query = ''">Tampilkan semua</button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const query = ref('')
const sortMode = ref('az')

const students = ref([
  { id: 1, nama: 'Alifa Aprilyanti W' },
  { id: 2, nama: 'Arvin Ferdian' },
  { id: 3, nama: 'Azwar Nurul H' },
  { id: 4, nama: 'D saefulloh' },
  { id: 5, nama: 'Dhiyya Ayu Maisaan' },
  { id: 6, nama: 'Dicky Abdul R' },
  { id: 7, nama: 'Farhan Al-Farizi' },
  { id: 8, nama: 'Fauzan Seva N' },
  { id: 9, nama: 'Gio Maulana' },
  { id: 10, nama: 'Kahfi Rahmatulloh' },
  { id: 11, nama: 'Kanzi Cibil P' },
  { id: 12, nama: 'Midza Prada Al G' },
  { id: 13, nama: 'Muhammad Abdul' },
  { id: 14, nama: 'Muhammad Luthfi' },
  { id: 15, nama: 'Muhammad Nabil' },
  { id: 16, nama: 'Muhammad Rizqy' },
  { id: 17, nama: 'Muhammad Yogi P' },
  { id: 18, nama: 'Muhammad Adeng' },
  { id: 20, nama: 'Nabil Ramdan A' },
  { id: 21, nama: 'Nazwa Nurahma F' },
  { id: 22, nama: 'Nizam Fauzan' },
  { id: 23, nama: 'Nur Fitri K' },
  { id: 24, nama: 'Pramudya Wira A' },
  { id: 25, nama: 'Rafly Rodiansyah' },
  { id: 26, nama: 'Rahmat Rizal Alfauzi' },
  { id: 27, nama: 'Rahmi Nurfazriah' },
  { id: 28, nama: 'Raissa Adhi Pratama' },
  { id: 29, nama: 'Reditya Adha Y' },
  { id: 30, nama: 'Reisya Mutiara R' },
  { id: 31, nama: 'Rika Riski Nopiani' },
  { id: 32, nama: 'Salsa Nur Afifah R' },
  { id: 33, nama: 'Teddy Heryawan' },
  { id: 34, nama: 'Topik Hermawan' },
])

const filteredStudents = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  const list = students.value.filter((student) =>
    student.nama.toLowerCase().includes(keyword),
  )

  if (sortMode.value === 'random') return list

  return [...list].sort((a, b) =>
    sortMode.value === 'za'
      ? b.nama.localeCompare(a.nama, 'id')
      : a.nama.localeCompare(b.nama, 'id'),
  )
})

const toggleSort = () => {
  sortMode.value = sortMode.value === 'za' ? 'az' : 'za'
}

const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

const shuffleStudents = () => {
  const list = [...students.value]
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  students.value = list
  sortMode.value = 'random'
}
</script>
