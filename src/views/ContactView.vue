<template>
  <div class="contact-page">
    <header class="contact-head" v-reveal>
      <p class="eyebrow">Kontak dan media sosial</p>
      <h2>Mari terhubung</h2>
      <p>
        Ada pertanyaan tentang PKL, ingin berkolaborasi, atau sekadar menyapa?
        Pilih kanal yang paling nyaman untuk Anda.
      </p>
    </header>

    <div class="contact-layout">
      <section class="social-panel" aria-label="Daftar sosial media">
        <article
          v-for="(social, index) in socials"
          :key="social.id"
          class="social-card"
          :class="social.accent"
          v-reveal="index * 70"
        >
          <div class="social-icon">{{ social.short }}</div>

          <div class="social-copy">
            <h3>{{ social.name }}</h3>
            <p>{{ social.desc }}</p>
            <span class="handle">{{ social.handle }}</span>
          </div>

          <div class="social-actions">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="social-open"
            >
              Buka
            </a>
            <button class="copy-btn" @click="copyText(social.handle, social.id)">
              {{ copied === social.id ? 'Tersalin' : 'Salin' }}
            </button>
          </div>
        </article>

        <div class="contact-meta" v-reveal="220">
          <div class="meta-block">
            <span class="meta-label">Lokasi</span>
            <span class="meta-value">Kab. Bandung, Jawa Barat</span>
          </div>
          <div class="meta-block">
            <span class="meta-label">Status</span>
            <span class="meta-value status-value">
              <span class="status-dot"></span> Terbuka untuk kolaborasi
            </span>
          </div>
        </div>
      </section>

      <aside class="message-card" v-reveal="140">

        <h3>Kirim pesan</h3>
        <p class="message-sub">Pesan akan dibuka di WhatsApp, lalu Anda tinggal menekan kirim.</p>

        <form @submit.prevent="sendMessage">
          <label class="field">
            <span>Nama</span>
            <input v-model="form.name" type="text" placeholder="Nama lengkap" />
          </label>

          <label class="field">
            <span>Pesan</span>
            <textarea
              v-model="form.message"
              rows="4"
              placeholder="Tulis pesan atau pertanyaan Anda"
            ></textarea>
          </label>

          <p v-if="error" class="form-error">{{ error }}</p>

          <button class="btn btn-primary send-btn" type="submit">
            Kirim lewat WhatsApp
          </button>
        </form>

        <div class="wa-number">
          <span class="wa-label">Nomor WhatsApp</span>
          <button class="wa-copy" @click="copyText('0895-2863-3287', 'wa-number')">
            {{ copied === 'wa-number' ? 'Nomor tersalin!' : '0895-2863-3287' }}
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const socials = [
  {
    id: 'ig',
    name: 'Instagram',
    short: 'IG',
    handle: '@swanwira',
    url: 'https://instagram.com/swanwira',
    desc: 'Cerita sehari-hari, proses PKL, dan potongan project yang sedang dikerjakan.',
    accent: 'social-pink',
  },
  {
    id: 'wa',
    name: 'WhatsApp',
    short: 'WA',
    handle: '0895-2863-3287',
    url: 'https://wa.me/6289528633287',
    desc: 'Kanal paling cepat untuk tanya-tanya, diskusi, atau kerja sama.',
    accent: 'social-navy',
  },
  {
    id: 'tt',
    name: 'TikTok',
    short: 'TT',
    handle: '@prmwira2',
    url: 'https://www.tiktok.com/@prmwira2',
    desc: 'Konten ringan, dokumentasi kegiatan, dan sisi lain dari proses belajar.',
    accent: 'social-white',
  },
]

const form = reactive({
  name: '',
  message: '',
})

const error = ref('')
const copied = ref('')
let copyTimer = null

const markCopied = (id) => {
  copied.value = id
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = ''
  }, 1800)
}

const copyText = async (text, id) => {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const helper = document.createElement('textarea')
    helper.value = text
    helper.style.position = 'fixed'
    helper.style.opacity = '0'
    document.body.appendChild(helper)
    helper.select()
    document.execCommand('copy')
    document.body.removeChild(helper)
  }

  markCopied(id)
}

const sendMessage = () => {
  error.value = ''

  if (!form.name.trim() || !form.message.trim()) {
    error.value = 'Isi nama dan pesan terlebih dahulu.'
    return
  }

  const text = `Halo Pramudya! Saya ${form.name.trim()}.\n\n${form.message.trim()}`
  window.open(`https://wa.me/6289528633287?text=${encodeURIComponent(text)}`, '_blank')
}
</script>
