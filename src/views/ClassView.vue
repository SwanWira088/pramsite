<template>
  <div class="class-page">
    <header class="class-head" v-reveal>
      <div>
        <p class="eyebrow">12 RPL 2· SMK</p>
        <h2>Daftar kls</h2>
        <p>Satu kelas, cari sesuai kebutuhan.</p>
      </div>

      <div class="class-stat">
        <strong>{{ students.length }}</strong>
        <span>murid</span>
      </div>
    </header>

    <div class="toolbar" v-reveal="60">
      <label class="search-box">
        <input v-model="query" type="search" placeholder="Cari" aria-label="Cari nama teman" />
        <button v-if="query" class="clear-btn" @click="query = ''" aria-label="Hapus pencarian">×</button>
      </label>

      <button class="chip-btn" @click="toggleSort">
        Urutkan {{ sortMode === 'za' ? 'Z – A' : 'A – Z' }}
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
            <h3>gaada</h3>
      <p>Cari yg ada, atau hapus namanya.</p>
      <button class="btn btn-primary" @click="query = ''">Tampilkan semua</button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const query = ref('')
const sortMode = ref('az')

const students = ref([
  { id: 1, nama: 'Alifa' },
  { id: 2, nama: 'Arvin' },
  { id: 3, nama: 'Azwar' },
  { id: 4, nama: 'D saef' },
  { id: 5, nama: 'Dhiyya' },
  { id: 6, nama: 'Dicky' },
  { id: 7, nama: 'Farhan' },
  { id: 8, nama: 'Fauzan' },
  { id: 9, nama: 'Gio' },
  { id: 10, nama: 'Kahfi' },
  { id: 11, nama: 'Kanzi' },
  { id: 12, nama: 'Midza' },
  { id: 13, nama: 'Gani' },
  { id: 14, nama: 'Lutfi' },
  { id: 15, nama: 'Ibra' },
  { id: 16, nama: 'Rizqy' },
  { id: 17, nama: 'Yogi' },
  { id: 18, nama: 'Adeng' },
  { id: 20, nama: 'Nabil' },
  { id: 21, nama: 'Nazwa' },
  { id: 22, nama: 'Nizam' },
  { id: 23, nama: 'Fitri' },
  { id: 24, nama: 'Pramudya Wira Andhara' },
  { id: 25, nama: 'Rafly' },
  { id: 26, nama: 'Rahmat' },
  { id: 27, nama: 'Rahmi' },
  { id: 28, nama: 'Manca' },
  { id: 29, nama: 'Reditya' },
  { id: 30, nama: 'Reisya' },
  { id: 31, nama: 'Rika' },
  { id: 32, nama: 'Caca' },
  { id: 33, nama: 'Teddy' },
  { id: 34, nama: 'Topik' },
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
