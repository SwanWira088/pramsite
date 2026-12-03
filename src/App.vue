<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { to: '/', label: 'Beranda' },
  { to: '/profile', label: 'Data Diri' },
  { to: '/school', label: 'Sekolah' },
  { to: '/class', label: 'Kelas' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/jurnal', label: 'Jurnal' },
  { to: '/library', label: 'Library' },
  { to: '/contact', label: 'Kontak' },
]

const currentIndex = computed(() => navItems.findIndex((item) => item.to === route.path))
const prevPage = computed(() => (currentIndex.value > 0 ? navItems[currentIndex.value - 1] : null))
const nextPage = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < navItems.length - 1
    ? navItems[currentIndex.value + 1]
    : null,
)

const isMenuOpen = ref(false)
const scrollProgress = ref(0)
const isScrolled = ref(false)
const showTop = ref(false)

const closeMenu = () => {
  isMenuOpen.value = false
}

const focusContent = () => document.getElementById('konten')?.focus()

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

const handleScroll = () => {
  const top = window.scrollY || document.documentElement.scrollTop
  const max = document.documentElement.scrollHeight - document.documentElement.clientHeight
  scrollProgress.value = max > 0 ? Math.min(top / max, 1) : 0
  isScrolled.value = top > 20
  showTop.value = top > 480
}

const handleKey = (event) => {
  if (event.key === 'Escape') closeMenu()
}

watch(isMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

watch(
  () => route.path,
  (path) => {
    closeMenu()
    window.scrollTo({ top: 0, behavior: 'instant' })
    const page = navItems.find((item) => item.to === path)
    document.title = page && path !== '/' ? `${page.label} — Pramudya Wira` : 'SWAN — Portofolio PKL'
  },
)

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKey)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="scroll-progress" :style="{ transform: `scaleX(${scrollProgress})` }" aria-hidden="true"></div>
  <a class="skip-link" href="#konten" @click.prevent="focusContent">Lewati ke konten</a>

  <header v-glass class="nav-shell" :class="{ scrolled: isScrolled }">
    <router-link to="/" class="brand" aria-label="Pramudya Wira, kembali ke beranda" @click="closeMenu">
      <span v-glass class="brand-mark" aria-hidden="true"><span>SWAN</span></span>
      <span class="brand-text">Pramudya Wira</span>
    </router-link>

    <nav class="nav-links" aria-label="Navigasi utama">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="nav-link"
        :class="{ 'is-active': route.path === item.to }"
        :aria-current="route.path === item.to ? 'page' : undefined"
      >
        {{ item.label }}
      </router-link>
    </nav>

    <button
      class="menu-toggle"
      :class="{ open: isMenuOpen }"
      :aria-expanded="isMenuOpen"
      aria-controls="menu-mobile"
      aria-label="Buka menu navigasi"
      @click="isMenuOpen = !isMenuOpen"
    >
      <span></span>
      <span></span>
    </button>
  </header>

  <div id="menu-mobile" class="mobile-menu" :class="{ open: isMenuOpen }">
    <router-link v-for="item in navItems" :key="item.to" :to="item.to" class="mobile-link" @click="closeMenu">
      {{ item.label }}
    </router-link>
    <p class="mobile-note">PKL 2025/2026 · PT Cerebrum Edukanesia Nusantara</p>
  </div>

  <main id="konten" class="main-content" tabindex="-1">
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" :key="route.path" v-page-motion />
      </transition>
    </router-view>

    <nav v-if="currentIndex >= 0" v-reveal class="pager" aria-label="Halaman sebelum dan sesudah">
      <router-link v-if="prevPage" :to="prevPage.to" class="pager-link">
        <small>Sebelumnya</small>
        <span>{{ prevPage.label }}</span>
      </router-link>
      <router-link v-if="nextPage" :to="nextPage.to" class="pager-link pager-next">
        <small>Berikutnya</small>
        <span>{{ nextPage.label }}</span>
      </router-link>
    </nav>
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-grid" v-reveal>
        <div>
          <span class="footer-brand">Pramudya Wira Andhara</span>
          <p>
            Website portofolio Praktik Kerja Lapangan di PT Cerebrum Edukanesia Nusantara,
            disusun oleh siswa XI PPLG 2 SMK Yadika Soreang.
          </p>
        </div>
        <div>
          <h4>Jelajahi</h4>
          <ul class="footer-links">
            <li v-for="item in navItems" :key="item.to">
              <router-link :to="item.to">{{ item.label }}</router-link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Informasi</h4>
          <ul class="footer-links">
            <li>PKL 2025/2026</li>
            <li>SMK Yadika Soreang</li>
            <li>Kabupaten Bandung, Jawa Barat</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom" v-reveal>
        <span>© 2026 Pramudya Wira Andhara</span>
        <span>Portofolio PKL · SWAN</span>
      </div>
    </div>
  </footer>

  <button class="to-top" :class="{ show: showTop }" aria-label="Kembali ke atas" @click="scrollToTop">↑</button>
</template>
