# SWAN — Edition III / Portofolio Pramudya Wira Andhara

Website Vue 3 + Vue Router + Vite, dengan 8 halaman. Warna permanen: Ink Navy `#1f2d46`, Parchment `#f4ecdc`, Burgundy Leather `#6b2d3a`. Tidak ada pemilih tema/warna. Permukaan solid matte, kaca transparan memakai backdrop blur, rim specular netral dan highlight yang mengikuti pointer. Kaca bukan implementasi shader Apple asli; tampilannya bergantung browser. Font menggunakan stack serif Baskerville/Palatino/Georgia dan sans-serif Avenir/Segoe UI; font aktual bergantung perangkat.

## Menjalankan

Node.js versi 18+ (disarankan 22). Ekstrak ZIP, buka folder yang berisi package.json, lalu:

```sh
npm install
npm run dev
```

Untuk produksi: `npm run build` dan deploy folder `dist/`. Router memakai hash sehingga bisa dipakai pada hosting statis.

## Mengisi dokumentasi (pemilik source code)

1. Simpan foto di `public/journal/`, misalnya `pkl-01.jpg`.
2. Buka `src/data/journal.js` dan ubah objek yang diinginkan.

```js
{ id: 'j01', image: 'journal/pkl-01.jpg', title: 'Judul dokumentasi', date: '2026-12-03', category: 'Kegiatan PKL', description: 'Tulis deskripsi kegiatan yang sebenarnya.', alt: 'Deskripsi visual foto' },
```

Tersedia 24 slot awal. Tambahkan objek baru dengan ID unik sebanyak yang diperlukan. Foto tidak diunggah lewat browser; tidak ada database, fitur edit, hapus, upload, atau penyimpanan lokal. Pengunjung hanya melihat, mencari, memfilter dan memperbesar foto. Slot kosong ditampilkan secara eksplisit. Untuk menyembunyikan slot yang tidak digunakan, hapus objeknya dari array. Foto yang dipublikasikan akan dapat diakses pengunjung hosting; hindari foto privat atau yang belum mendapat izin.

## Mengisi Library

Simpan cover di `public/library/`. Edit `src/data/library.js` dengan data karya, kreator, kutipan dan ulasan pribadi satu paragraf. Contoh:

```js
{ id: 'l01', category: 'Novel', title: 'Judul novel', creator: 'Nama penulis', cover: 'library/cover.jpg', quote: 'Kutipan singkat yang diizinkan', review: 'Tulis ulasan pribadi di sini.', example: false },
```

Kategori: Novel, Film, Komik, Playlist. 8 slot awal, termasuk 4 contoh editorial (bukan preferensi pribadi terkonfirmasi) dan 4 slot kosong. Kutipan favorit belum diisi agar tidak mengarang. Tambahkan atau hapus objek dan set `example: false` setelah mengisi. Cover belum disediakan; gunakan gambar yang berhak dipublikasikan. Jika cover kosong, kartu tipografi otomatis ditampilkan.

## Struktur

- `src/assets/theme.css`: palet, layout, glass, animasi, responsive CSS.
- `src/directives/`: reveal blur-in, motion konten, highlight kaca.
- `src/views/`: 8 halaman.
- `src/data/`: data dokumentasi dan media.
- `public/`: ikon dan aset publik.

Tidak ada library animasi tambahan; mengikuti prefers-reduced-motion. Foto referensi tekstur logo asli belum tersedia, sehingga wordmark SWAN dibuat memakai tipografi serif dan material bening netral.


## V3.0.1 — Perbaikan build Vercel
Salin seluruh file ke root repo, termasuk ketiga tsconfig dan vercel.json. Ganti konfigurasi tsconfig lama (termasuk referensi @tsconfig/node24). Hapus konfigurasi template yang tidak dipakai, dan perbarui package-lock.json dengan npm install apabila lockfile lama masih ada. Commit dan push ke main. Framework Vite, build npm run build, output dist.

## Edition IV — 3D Liquid Glass

Revisi berdasarkan `pramsite 2.rar`, bukan ZIP V3 lama. Data, foto jurnal, Library, halaman Tentang, dan navigasi dipertahankan. `src/assets/liquid-glass.css` adalah lapisan material global setelah `theme.css`; `src/directives/liquidGlass.ts` mengelola highlight mengikuti pointer dan tilt maksimal 4 derajat pada kartu. Foto asli tidak diberi filter warna. Palet tetap Ink Navy #1f2d46, Parchment #f4ecdc, Burgundy Leather #6b2d3a, dengan highlight putih transparan. Glass menggunakan CSS backdrop-filter, highlight, dan bayangan berlapis; bukan shader refraction asli Apple. Gerakan tilt dinonaktifkan untuk touch / reduced motion.

### Instalasi ulang (penting)
`package-lock.json` dari arsip lama merujuk pada Vite 8 dan konfigurasi dependency berbeda dengan package.json Vite 6. File lock tersebut tidak disertakan. Jika menyalin ZIP ke repository lama, **hapus `package-lock.json` lama** secara manual, lalu jalankan `npm install` untuk membuat lock yang sesuai. Gunakan `npm run build` sebelum push. Jangan mengunggah node_modules atau folder .git dari arsip lama. Vercel: Vite, `npm run build`, output `dist`, Node 24.x.

Pemeriksaan: kompilasi SFC Vue dan transpile TS offline berhasil dengan compiler dari arsip; build Vite penuh tidak dapat dilakukan karena DNS registry npm. Pengujian Chromium melalui URL lokal tidak dapat dilakukan karena diblokir kebijakan lingkungan. 
