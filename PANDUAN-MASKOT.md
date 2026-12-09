# SWAN — Living Mascot / 5.1

Upgrade khusus maskot untuk SWAN V5. Tidak ada dependency npm baru, API eksternal, atau perubahan database. Nama fitur ini versi upgrade maskot, bukan perubahan versi package.json.

## Pasang

1. Backup/commit proyek `pramsite` dulu. Pastikan SWAN V5 sudah terpasang (`src/composables/useRadio.js`, `useTimeTheme.js`, dan `SwanMascot.vue` sudah ada).
2. Ekstrak isi ZIP ke root proyek, sejajar dengan `package.json`. Ganti hanya `src/components/SwanMascot.vue`; dua file src lainnya baru. File panduan dan tes opsional, boleh ikut ditaruh di root.
3. Dari PowerShell: `npm run dev`. Buka localhost yang ditampilkan.
4. Coba `npm run build`. Kalau sukses, `git add .`, `git commit -m "Living Swan mascot"`, `git push origin main`.
5. Vercel akan redeploy jika Git integration masih aktif. Reload PWA setelah deployment.

## Yang bisa dilakukan

- Klik angsa untuk buka/tutup menu. Klik cepat berkali-kali memicu ekspresi ngambek.
- Tahan dan geser dengan mouse/sentuhan, atau fokus angsa lalu pakai tombol panah. Posisi manual terakhir diingat dalam area layar aman; angsa bisa keliling lagi setelah jeda.
- Elus, camilan, tidur, petak umpet, ngobrol, dan diam dulu/jalan lagi.
- Pada kunjungan tanpa data maskot di localStorage, angsa bersembunyi di posisi acak di tepi. Klik yang mengintip, atau tunggu sampai keluar sendiri sekitar 18 detik. Tidak bisa membedakan pengguna baru dan penghapusan penyimpanan. Menghapus daftar riwayat saja belum tentu menghapus localStorage.
- Secara berkala (tiap 11 detik saat halaman aktif) angsa mengecek keadaan sebelum memilih respons. Tidak selalu berjalan; mood, musik, mode diam, form aktif, dan reduced motion memengaruhi perilaku. Tidak meniru emosi manusia sungguhan.
- Pindah halaman: angsa ikut berpindah posisi dan memberi komentar pada halaman umum. Menu angsa punya link ke Home, About, Journal, Library, My Room dan SWAN FM. Tidak melakukan redirect otomatis. Perilaku otomatis dibatasi pada Studio/Private, tidak membaca konten halaman atau catatan pribadi.
- Headphone dan animasi mengikuti status musik SWAN FM. Tema malam memengaruhi rasa ngantuk.
- Chat lokal berbasis kata kunci, bukan LLM. Empat pasang tanya-jawab terakhir berada di RAM dan direset ketika pindah halaman. Pesan tidak disimpan ke localStorage, Supabase, atau dikirim ke API.
- localStorage `swan-pet-memory-v2` hanya menyimpan statistik simulasi, jumlah kunjungan/elusan, posisi manual, dan mode diam. Tidak ada identifier, histori chat, atau pelacakan lintas perangkat. Mode diam bertahan setelah reload; reset dengan menghapus key itu saja jika perlu.

## Peta kode

- `src/components/SwanMascot.vue`: state, drag, timer, interaksi, menu, gambar SVG.
- `src/composables/swanBrain.js`: model energi, mood, dialog, komentar halaman, localStorage. Tambahkan variasi bahasa di sini.
- `src/styles/swan-pet.css`: posisi, panel, animasi kaki, sayap, mata, ekspresi; dukungan prefers-reduced-motion.
- `tests/swan-brain.test.mjs`: tes logika tanpa browser. Jalankan `node --test tests/swan-brain.test.mjs` dari root proyek (package.json V5 sudah type module).

## Checklist uji di laptop dan HP

- Buka dalam incognito, cari angsa yang mengintip. Klik untuk menemukan, klik lagi untuk menu.
- Drag ke kiri/kanan/atas/bawah, pastikan tidak melewati batas. Coba touch dan tombol panah.
- Coba semua menu dan chat (mis. “siapa kamu”, “lagu”, “apa kabar”).
- Pindah Room, Journal, FM. Putar/pause lagu dan ubah tema malam.
- Pilih diam dulu; reload dan periksa status. Coba perangkat dengan reduced motion.
- Tes private/studio, pastikan maskot tidak mengganggu input dan tidak membaca konten pribadi.
- Tes `npm run build` dan Vercel preview sebelum production.

## Batas pengujian

Kompilasi komponen Vue berhasil; lima tes logika Node lulus. Uji browser lokal terblokir oleh kebijakan lingkungan pengujian. Build produksi utuh dan drag/touch visual belum diverifikasi; paket ini belum di-push atau di-deploy. Tidak mengubah data pribadi, App.vue, router, Supabase, atau package.json. Untuk AI generatif sebenarnya diperlukan backend, key server-only dan aturan biaya/privasi; versi ini sengaja offline tanpa API.
