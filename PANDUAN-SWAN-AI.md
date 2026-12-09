# SWAN 6 — Companion Intelligence

Upgrade untuk proyek SWAN V5. Tidak mengganti foto, data defaults.js, akun, musik, atau .env. Berisi versi lengkap maskot 5.1 + otak online, jadi 5.1 tidak wajib dipasang lebih dulu selama V5 (useRadio.js dan useTimeTheme.js) sudah ada. Backup file vercel.json jika sudah pernah kamu ubah manual: gabungkan pengecualian `api/` pada SPA rewrite, jangan hilangkan konfigurasi khususmu. App.vue harus sudah memakai SwanMascot.vue.

## 1. Coba lokal tanpa biaya

Ekstrak semua isi ZIP di root proyek, sejajar package.json. `npm run dev`, klik angsa → Ngobrol. Mode lokal tetap jalan, termasuk drag, petak umpet, ekspresi, jalan-jalan dan suara browser bila didukung. AI online belum bisa membalas bebas melalui Vite biasa (endpoint server belum berjalan).

## 2. Siapkan otak online sebelum deploy

1. Buka https://platform.openai.com/api-keys. Buat project/API key khusus SWAN, aktifkan billing API sesuai kebutuhan dan tetapkan budget/alerts. Langganan ChatGPT tidak termasuk pemakaian API. Jangan kirim key ke chat atau GitHub. Model default `gpt-4.1-mini` bisa diganti lewat environment variable ke model yang mendukung Responses API dan structured outputs serta tersedia pada project-mu.
2. Di Supabase project SWAN, buka SQL Editor, salin `supabase/swan-ai-quota.sql`, Run. SQL membuat satu tabel baru dan satu fungsi kuota; tidak mengubah tabel SWAN lain. Jangan beri akses function ke anon/authenticated. Ambil Project URL dan **legacy service_role JWT** dari pengaturan API (server saja). Kalau project tidak menyediakan legacy key, kode autentikasi REST harus disesuaikan untuk secret key baru; jangan menggantinya dengan anon key.
3. Untuk testing sebelum deployment, link proyek lokal dengan Vercel CLI (`npx vercel link`). Di Vercel Project → Settings → Environment Variables, masukkan variabel berikut ke environment Development, dan nanti Production bila sudah siap. Bisa juga memakai .env.local bila sesuai konfigurasi Vercel CLI. Jangan menambahkan awalan VITE_ pada secret mana pun. Jangan menimpa konfigurasi VITE_SUPABASE_URL/ANON_KEY yang lama.

```dotenv
SWAN_AI_ENABLED=true
OPENAI_API_KEY=ISI_KEY_OPENAI
SWAN_AI_MODEL=gpt-4.1-mini
SWAN_SUPABASE_URL=https://PROJECT-ID.supabase.co
SWAN_SUPABASE_SERVER_KEY=ISI_LEGACY_SERVICE_ROLE_KEY
SWAN_DAILY_LIMIT=100
SWAN_MINUTE_LIMIT=5
```

4. Jalankan `npx vercel dev` dari root proyek (bukan npm run dev saja). Jika Vercel CLI meminta login atau link, ikuti prompt dan pilih project pramsite. Buka URL localhost yang tampil. Klik angsa → Ngobrol → AI online. Coba “aku suka baca komik, ingat ya” lalu “tadi aku bilang suka apa?” dan “ayo lompat”. Jika pesan lokal muncul dengan status kesalahan, cek env Development, billing/model, dan SQL quota. `npx vercel dev` menjalankan dev server, bukan perintah publish produksi.
5. Coba mikrofon jika browser mendukung, cek teks hasil dikte lalu klik kirim. Aktifkan Suara supaya jawaban dibacakan. Suara bukan streaming realtime; browser bisa menolak autoplay atau tidak punya suara Indonesia/mikrofon. Jangan ucapkan data rahasia; penyedia browser bisa memproses dikte atau suara.
6. Jalankan `node --test tests/swan-brain.test.mjs tests/swan-ai.test.mjs` dan `npm run build`. Jangan deploy sebelum pengujian lokal dan pemeriksaan keamanan berikut berhasil.

## 3. Periksa biaya dan akses

Default 100 request AI per hari UTC untuk seluruh website dan 5 request per menit per identitas jaringan (IP di-hash dengan HMAC, berganti setiap hari). Angka bukan batas rupiah dan hanya berlaku pada endpoint ini; request yang gagal ke OpenAI tetap memakai satu slot. Reset hari pada 00:00 UTC. Pengunjung bisa menghabiskan kuota bersama; bukan autentikasi atau anti-DDoS lengkap. Untuk penggunaan pribadi, gunakan Vercel deployment protection bila tersedia, atau aktifkan API hanya di Development sampai siap. Gunakan proteksi/rate limit platform tambahan bila traffic meningkat. Kalau SQL gagal, endpoint menolak request, bukan meneruskan tanpa limit. Hapus data kuota kedaluwarsa dilakukan saat request berikutnya. Uji dengan limit rendah dahulu.

- Jangan pernah commit `.env`, `.env.local`, service role key, API key. `SWAN-AI-env.example` hanya placeholder.
- Endpoint POST `/api/swan-chat` menerima pesan max 600 karakter, max 8 pasangan riwayat, max 350 output tokens. Output terstruktur dibatasi daftar ekspresi, tindakan dan halaman publik. Tidak ada akses tool, private journal, profil asli, fungsi admin, atau eksekusi kode. API tidak mengambil isi Supabase selain panggilan RPC kuota.
- Mode online opt-in setiap reload. Pesan dan konteks yang dipilih (halaman publik, tema, musik/mood/statistik) dikirim ke OpenAI; `store:false` meminta tidak menyimpan response sebagai state API, bukan jaminan tidak ada retensi oleh provider. Riwayat lokal default di RAM; aktifkan Ingat chat untuk menyimpan 12 percakapan di browser; Hapus chat menghapus lokal, tidak menghapus data provider. Jangan gunakan pada perangkat bersama dengan memori aktif. Pengunjung bisa menonaktifkan online kapan saja. Chat tidak tersedia di Studio/Private.
- Mode suara opt-in, input dari mikrofon hanya setelah tombol ditekan. Tidak menyimak terus-menerus. Suara perangkat bisa memakai layanan online. Gerakan dasar terus berjalan tanpa API call dan tidak ada request AI otomatis.
- AI hanya menyimulasikan kepribadian dan mood. Tidak sadar, tidak merasa, tidak belajar melatih model sendiri; memori adalah konteks terbatas.

## 4. Deploy nanti (kalau sudah siap)

Set env Production di Vercel, cek `.gitignore`, `git status`, `npm run build`, commit dan push. Jangan push secret. Vercel rewrite harus mengecualikan `/api/`. Jika API hendak dimatikan, ubah SWAN_AI_ENABLED=false dan redeploy environment terkait. Data dan fitur V4/V5 tidak perlu direset.

## 5. Peta kode

- `src/components/SwanMascot.vue`: gerak, UI chat, ekspresi, suara.
- `src/composables/swanBrain.js`: perilaku lokal dan simulasi mood.
- `src/composables/swanIntelligence.js`: request dan memori chat.
- `src/styles/swan-pet.css`: animasi.
- `api/swan-chat.js`: endpoint server, kunci, kuota dan panggilan model.
- `server/swan-policy.mjs`: personality prompt, validasi data dan aksi.
- `supabase/swan-ai-quota.sql`: kuota atomic.

## Status pengujian paket

Kompilasi script dan template komponen Vue lolos menggunakan compiler dari proyek lama. 9 tes Node lulus termasuk mock endpoint (bukan request API nyata). Belum diuji SQL pada Supabase, model online nyata, Vercel dev, full Vite 8 build atau browser/HP. Tidak ada deployment atau perubahan repo GitHub dari paket ini.
