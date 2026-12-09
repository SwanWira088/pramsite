// DATA CONTOH — ganti isi di sini atau lewat halaman Studio.
// Semua nama, foto ilustrasi, tulisan, dan tautan adalah contoh.
export const defaults = {
  profile: {
    name: 'Nama Kamu',
    tagline: 'lagi menikmati hidup.',
    bio: 'Suka jalan sore, lagu lama, dan motret apa aja.',
    location: 'Kota kamu',
    mood: 'slow days',
    avatar: '/demo/avatar.svg',
    cover: '/demo/coast.svg',
    interests: 'Fotografi, Musik, Film, Kopi',
    instagram: '',
    github: '',
    spotify: '',
    email: ''
  },
  journal: [{
    id: 'j1',
    title: 'Sore yang tenang',
    date: '2026-10-12',
    image: '/demo/coast.svg',
    note: 'Pengen balik lagi ke sini.'
  }, {
    id: 'j2',
    title: 'Jalan tanpa tujuan',
    date: '2026-11-03',
    image: '/demo/city.svg',
    note: 'Niatnya cuma keluar bentar.'
  }, {
    id: 'j3',
    title: 'Di antara pepohonan',
    date: '2026-11-19',
    image: '/demo/forest.svg',
    note: 'Udara enak banget.'
  }, {
    id: 'j4',
    title: 'Kopi dulu',
    date: '2026-12-01',
    image: '/demo/coffee.svg',
    note: 'Hari ini cukup segini.'
  }],
  library: [{
    id: 'l1',
    title: 'Interstellar',
    category: 'Film',
    image: '/demo/space.svg',
    note: 'Masih kepikiran ending-nya.'
  }, {
    id: 'l2',
    title: 'The Little Prince',
    category: 'Buku',
    image: '/demo/book.svg',
    note: 'Bacaan sebelum tidur.'
  }, {
    id: 'l3',
    title: 'Blue Period',
    category: 'Komik',
    image: '/demo/blue.svg',
    note: 'Suka banget visualnya.'
  }, {
    id: 'l4',
    title: 'Late night mix',
    category: 'Musik',
    image: '/demo/record.svg',
    note: 'Teman begadang.'
  }],
  tracks: [{
    id: 't1',
    title: 'Quiet hours',
    artist: 'SWAN • demo instrumental',
    url: '/demo/quiet-hours.wav',
    image: '/demo/record.svg'
  }]
};
export const freshDefaults = () => JSON.parse(JSON.stringify(defaults));
