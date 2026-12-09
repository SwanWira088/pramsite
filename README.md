# SWAN — Living Room / 5.0

Personal website buat naruh foto, hal-hal yang disuka, musik, dan sedikit cerita. Bukan web CV. Nama, lokasi, foto ilustrasi, koleksi, dan audio bawaan semuanya contoh.

## 1. Nyalain di laptop (Windows)

Pakai Node.js 22.12 atau lebih baru (disarankan Node 22/24 LTS). Ekstrak ZIP ke folder baru, jangan timpa proyek lama. Buka folder `SWAN-personal` di VS Code, lalu buka Terminal → New Terminal (PowerShell):

```powershell
npm ci
npm run dev
```

Buka alamat yang muncul, biasanya `http://localhost:5173`. Untuk berhenti, Ctrl+C. Kalau mau tes build produksi:

```powershell
npm run build
npm run preview
```

PWA hanya aktif di build produksi, pada localhost atau HTTPS. `npm run dev` untuk ngoding, bukan untuk tes instalasi PWA.

## 2. Edit tanpa database (langsung bisa dicoba)

- Klik Studio di bawah halaman atau buka `/studio`.
- Pilih Profil, Journal, Library, atau Musik. Tambah, edit, hapus item, lalu klik **Simpan perubahan**.
- Dalam mode demo, data publik disimpan di localStorage browser itu saja. Tidak tersinkron antar-HP/laptop, tidak ada login, dan tidak ada upload cloud. Private Journal sengaja dikunci.
- Jika mau mengganti data bawaan untuk semua pengunjung tanpa cloud, edit `src/data/defaults.js`, taruh aset milikmu di `public/`, lalu build/deploy lagi. Data lokal yang pernah disimpan akan mengalahkan default di browser tersebut. Hapus site data browser atau gunakan Reset draft dan Simpan untuk kembali ke default.
- Misalnya `public/foto/profil.jpg` dipanggil sebagai `/foto/profil.jpg`. Untuk URL media, pakai alamat HTTPS langsung ke file gambar/audio, bukan link halaman Spotify atau YouTube. Gunakan foto/audio yang kamu punya hak untuk publikasikan.

## 3. Aktifkan Supabase (admin, cloud storage, private journal)

1. Buat project baru di https://supabase.com/dashboard. Jangan pakai database produksi yang sudah punya data atau policy lain.
2. Di SQL Editor, buat query baru, salin isi `supabase/schema.sql`, lalu Run **sekali**. Schema membuat tabel dan RLS; menjalankan ulang seluruh script akan menghasilkan error policy sudah ada.
3. Buka Authentication → Users, buat user pemilik memakai email dan passwordmu. Pastikan email sudah confirmed. Matikan public signup di pengaturan Authentication jika web ini hanya untuk kamu.
4. Salin UUID user tersebut. Di SQL Editor, jalankan query berikut (ganti UUID contoh):

```sql
insert into public.site_owners (user_id)
values ('00000000-0000-0000-0000-000000000000');
```

5. Di Project Settings/API keys, salin Project URL dan **legacy anon key** (bukan service_role / secret key). Buat `.env` dari contoh:

```powershell
Copy-Item .env.example .env
```

Isi `.env`:

```dotenv
VITE_SUPABASE_URL=https://PROJECT-ID.supabase.co
VITE_SUPABASE_ANON_KEY=ISI_ANON_KEY
```

6. Restart `npm run dev`. Buka `/studio`, login. Simpan perubahan pertama untuk membuat row `main` pada database. Data demo browser lama **tidak otomatis dipindah** ke cloud; masukkan ulang atau edit default sebelum penyimpanan pertama.
7. Upload foto/audio lewat Studio (maksimal 10 MB/file). Link yang dihasilkan publik. Menghapus kartu tidak otomatis menghapus file cloud; bersihkan file yang tidak terpakai lewat Storage Dashboard jika perlu.
8. Buka `/private` untuk catatan teks pribadi (tambah/edit/hapus). Login yang sama dipakai. Sesi berakhir saat token kedaluwarsa atau tab ditutup; login ulang jika perlu. Catatan tidak disimpan di localStorage, tidak masuk konten publik, dan tidak dicache oleh service worker. Private Journal versi ini belum mendukung foto privat atau enkripsi end-to-end.

**Sebelum isi data asli:** test dengan browser incognito tanpa login, login sebagai pemilik, dan (jika perlu) user lain yang tidak terdaftar di `site_owners`. Publik hanya boleh membaca site_content, bukan private_entries; akun lain harus gagal mengedit atau upload. Verifikasi RLS lewat dashboard. Jangan taruh catatan rahasia dalam profil, foto, library, atau bucket `swan-media`, karena semua itu memang publik. Jangan masukkan password/key secret ke source atau GitHub. Admin memakai auth + RLS, bukan password yang ditulis di Vue.

## 4. Deploy GitHub + Vercel (tanpa USB)

Buat repo GitHub baru, lebih baik private. Jangan upload `.env`, `node_modules`, `dist`, atau repo lama yang masih berisi data pribadi. Dari folder ini:

```powershell
git init
git add .
git commit -m "SWAN personal website"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

Buat proyek di https://vercel.com/new, import repo GitHub. Pilih Vite, Build Command `npm run build`, Output Directory `dist`. Bila pakai Supabase, tambah dua environment variable seperti di `.env` pada Vercel, lalu Deploy. File `vercel.json` sudah ada untuk routing dan build.

Setiap push ke branch produksi yang terhubung akan memicu deployment baru selama Git integration aktif dan build berhasil. Perubahan konten via Studio cloud langsung disimpan ke database, tidak perlu commit/push. Pengunjung mendapatkan data baru saat membuka/muat ulang halaman; belum ada realtime subscription. Jika dua tab admin mengedit bersamaan, simpan terakhir menang (seluruh snapshot publik disimpan sekaligus).

## 5. Pasang di HP

Buka URL HTTPS Vercel. Android Chrome: menu titik tiga → Install app / Tambahkan ke layar utama. iPhone Safari: Share/Bagikan → Tambah ke Layar Utama. Tombol Install di navbar membuka prompt jika browser mendukungnya, atau petunjuk manual.

Pembaruan source code: push ke GitHub, deployment baru berhasil, buka lagi app dan reload jika perlu. Service worker mengecek versi baru saat halaman dibuka/aktif lagi. Tidak perlu kabel USB atau APK. Mode offline terbatas pada shell dan aset demo yang sudah dicache; data cloud dan musik streaming butuh internet. Instalasi persisnya bergantung pada browser/OS.

## 6. Peta source code

```text
SWAN-personal/
  public/                 ikon, manifest PWA, foto & audio contoh
  scripts/pwa.mjs          generator service worker setelah build
  src/
    components/           navbar, kartu media, dialog foto, music player, form
    data/defaults.js      semua data contoh publik
    lib/cloud.js          autentikasi, API Supabase, upload, private journal
    lib/site.js           state publik dan penyimpanan lokal/cloud
    styles/base.css       warna, font, glass, reset
    styles/layout.css     grid, navbar, layout HP
    styles/components.css hero, kartu, player, form
    views/                Home, About, Journal, Library, Studio, PrivateJournal
    router.js             daftar halaman
    App.vue               kerangka halaman
    main.js               entry point
  supabase/schema.sql     tabel, permission, RLS, storage policy
  .env.example            contoh konfigurasi cloud
  vercel.json             konfigurasi deployment
```

## 7. Status pengujian

- SFC Vue dikompilasi dengan compiler Vue dari dependensi proyek asal; pemeriksaan sintaks dilakukan secara lokal.
- Lockfile diselaraskan dengan package.json menggunakan npm offline.
- Build Vite produksi penuh dan pengujian browser interaktif belum terverifikasi di lingkungan pembuat ZIP: instalasi paket native Linux/akses registry dan navigasi browser dibatasi. Jalankan langkah 1 pada laptopmu.
- Login, RLS, upload, sinkronisasi, deploy Vercel, dan instalasi PWA di perangkat fisik harus diuji setelah akun dan proyekmu dikonfigurasi.
- Source ini adalah hasil rombak terpisah, bukan salinan repo lama. Foto profil dan jurnal asli, dokumen Word, identitas, Git history, node_modules, serta isi kegiatan lama tidak disertakan.

## 8. V5 — Living Room

- Tema otomatis mengikuti jam perangkat pengunjung, bukan WIB tetap: 05–11 Morning, 11–16 Daylight, 16–19 Golden hour, 19–05 Midnight. Pilihan manual disimpan di browser; pilih Auto untuk kembali otomatis. Edit `src/composables/useTimeTheme.js` dan `src/styles/living.css` untuk mengatur jam/warna.
- Angsa di kiri bawah bisa disapa, tidur di Midnight, pakai headphone saat musik diputar. Edit `src/components/SwanMascot.vue`.
- `/room`: klik benda di kamar untuk membuka Library, Journal, SWAN FM, About, atau Private. Ilustrasi SVG dan koordinat hotspot ada di `src/views/MyRoom.vue`. Ini ilustrasi 2D interaktif, bukan engine 3D. Private tetap mengikuti autentikasi lama.
- `/fm`: radio dan mini player memakai satu audio yang tetap hidup saat pindah halaman. Tambahkan lagu lewat Studio → Musik; gunakan file audio yang boleh kamu publikasikan. Radio adalah playlist personal, bukan siaran FM/live. Meter animasi bersifat dekoratif. Volume dapat dibatasi oleh browser mobile.
- Tidak ada perubahan schema Supabase, data default, bucket, atau environment variable. Tidak perlu mengulang konfigurasi Supabase.
- Untuk upgrade repo yang sudah aktif, pakai ZIP upgrade berisi hanya file yang berubah, atau patch Git. Jangan timpa data/aset yang sudah kamu edit.
