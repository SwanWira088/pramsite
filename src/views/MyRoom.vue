<script setup>
import { useTimeTheme } from '../composables/useTimeTheme.js';
const { edition } = useTimeTheme();
// HOTSPOT KAMAR: koordinat persentase mengikuti gambar 900 × 540.
const spots = [
  { name: 'Rak buku', to: '/library', x: 18, y: 32, hint: 'Library' },
  { name: 'Foto', to: '/journal', x: 48, y: 28, hint: 'Journal' },
  { name: 'Radio', to: '/fm', x: 72, y: 55, hint: 'SWAN FM' },
  { name: 'Meja', to: '/about', x: 49, y: 69, hint: 'About me' },
  { name: 'Laci', to: '/private', x: 85, y: 77, hint: 'Private' },
];
</script>
<template>
  <section class="room-page">
    <header class="page-head"><small>06 / COME IN</small><h1>My room.</h1><p>masuk aja, nggak usah ketuk.</p></header>
    <!-- ILUSTRASI KAMAR: SVG ringan; jendela mengikuti tema. -->
    <div class="room-scene glass" :data-room-edition="edition.id">
      <svg viewBox="0 0 900 540" role="img" aria-label="Kamar dengan rak buku, foto, meja, radio, dan laci">
        <defs>
          <linearGradient id="room-wall" x2="0" y2="1"><stop stop-color="var(--room-wall)"/><stop offset="1" stop-color="var(--room-wall-bottom)"/></linearGradient>
          <linearGradient id="room-sky" x2="0" y2="1"><stop stop-color="var(--sky-top)"/><stop offset="1" stop-color="var(--sky-bottom)"/></linearGradient>
          <linearGradient id="room-floor" x2="0" y2="1"><stop stop-color="#99816b"/><stop offset="1" stop-color="#655043"/></linearGradient>
          <pattern id="woodlines" width="120" height="42" patternUnits="userSpaceOnUse"><path d="M0 41 H120 M60 0 V42" stroke="#493b31" stroke-opacity=".22" fill="none"/></pattern>
          <radialGradient id="lamp-light"><stop stop-color="#ffedbe" stop-opacity=".65"/><stop offset="1" stop-color="#ffedbe" stop-opacity="0"/></radialGradient>
        </defs>
        <rect width="900" height="540" fill="#51473f"/>
        <path d="M0 0 H900 V370 H0Z" fill="url(#room-wall)"/>
        <path d="M0 370 H900 V540 H0Z" fill="url(#room-floor)"/><path d="M0 370 H900 V540 H0Z" fill="url(#woodlines)"/>
        <path d="M0 366 H900 V378 H0Z" fill="#6e5545"/>
        <!-- JENDELA DAN LANGIT -->
        <rect x="600" y="34" width="233" height="202" rx="8" fill="#574b43"/>
        <rect x="611" y="45" width="211" height="180" rx="3" fill="url(#room-sky)"/>
        <g v-if="edition.id==='midnight'" fill="#fff3cf"><circle cx="776" cy="81" r="19"/><circle v-for="n in 12" :key="n" :cx="620+n*15" :cy="53+(n*23%80)" r="1.7"/></g>
        <circle v-else :cx="edition.id==='morning'?652:777" :cy="edition.id==='golden'?151:83" r="23" fill="#ffe4ac"/>
        <path d="M611 179 L651 129 691 180 746 143 822 190 V225 H611Z" fill="var(--sky-hill)"/><path d="M611 201 Q700 158 822 199 V225 H611Z" fill="#52685e"/>
        <path d="M716 45 V225 M611 135 H822" stroke="#574b43" stroke-width="8"/>
        <path d="M584 28 H849" stroke="#675144" stroke-width="7" stroke-linecap="round"/>
        <path d="M587 32 H630 L615 245 H572Z M808 32 H847 L862 245 H814Z" fill="#b78678"/><path d="M604 40 L591 228 M833 40 L845 228" stroke="#e0b6a0" opacity=".7" stroke-width="5"/>
        <!-- RAK BUKU -->
        <rect x="66" y="62" width="205" height="293" rx="5" fill="#513d33"/><rect x="79" y="76" width="179" height="266" fill="#81614d"/>
        <g v-for="row in 3" :key="row"><rect x="79" :y="row*88+74" width="179" height="8" fill="#4e3c32"/><g v-for="n in 7" :key="n"><rect :x="86+n*21" :y="row*88+74-(35+(n*19+row*11)%38)" width="18" :height="35+(n*19+row*11)%38" rx="2" :fill="['#a65e59','#d1b282','#506779','#839184','#e2c5a2','#6b4250','#9a7d6e'][n-1]"/><path :d="`M${90+n*21} ${row*88+65} h10`" stroke="#fff4d2" opacity=".65"/></g></g>
        <!-- FOTO DI DINDING -->
        <g transform="rotate(-6 360 132)"><rect x="303" y="77" width="114" height="123" rx="3" fill="#f7e8d3"/><rect x="313" y="87" width="94" height="91" fill="#9aa6a5"/><circle cx="381" cy="108" r="13" fill="#efcf9c"/><path d="M313 155 L340 119 365 153 390 130 407 156 V178 H313Z" fill="#647d77"/></g>
        <g transform="rotate(7 467 149)"><rect x="424" y="99" width="91" height="112" fill="#f7e8d3"/><rect x="433" y="108" width="73" height="81" fill="#5d687a"/><circle cx="470" cy="139" r="18" fill="#e7c59b"/><path d="M433 178 Q470 150 506 178 V189 H433Z" fill="#a37d70"/></g>
        <!-- MEJA, LAMPU, RADIO DAN LACI -->
        <ellipse cx="574" cy="468" rx="280" ry="39" fill="#382b25" opacity=".21"/>
        <path d="M316 326 H811 L839 358 H290Z" fill="#ac8060"/><rect x="290" y="358" width="549" height="19" rx="4" fill="#684d3b"/><path d="M307 377 H329 V470 H307Z M795 377 H817 V470 H795Z" fill="#4d3c31"/>
        <ellipse v-if="edition.id==='midnight'" cx="354" cy="277" rx="132" ry="110" fill="url(#lamp-light)"/>
        <path d="M340 325 H378 M360 325 V260 L345 242" stroke="#443b36" stroke-width="6" stroke-linecap="round"/><path d="M313 249 L331 214 H354 L375 249Z" fill="#dfbd8d" stroke="#7e5d49" stroke-width="3"/>
        <rect x="395" y="296" width="115" height="24" rx="2" fill="#d8c2a0"/><rect x="407" y="277" width="107" height="18" rx="2" fill="#6b4250"/><path d="M410 299 H490" stroke="#95806c"/>
        <path d="M558 312 L580 228" stroke="#554f49" stroke-width="3"/>
        <rect x="540" y="266" width="161" height="76" rx="12" fill="#654739" stroke="#3c302c" stroke-width="3"/><rect x="549" y="275" width="77" height="58" rx="6" fill="#b39b78"/><path v-for="n in 8" :key="n" :d="`M555 ${279+n*6} h65`" stroke="#5f5344" stroke-width="2"/><rect x="634" y="278" width="57" height="18" rx="3" fill="#c6d0ab"/><circle cx="649" cy="315" r="9" fill="#e3cfb0"/><circle cx="677" cy="315" r="9" fill="#e3cfb0"/>
        <rect x="727" y="377" width="87" height="91" rx="3" fill="#a67f62"/><path d="M727 407 H814 M727 438 H814" stroke="#5e4839" stroke-width="3"/><path d="M760 392 H782 M760 422 H782 M760 452 H782" stroke="#e6cb9f" stroke-width="4" stroke-linecap="round"/>
        <!-- KURSI DAN KARPET -->
        <ellipse cx="476" cy="478" rx="155" ry="35" fill="#a87871" opacity=".85"/><ellipse cx="476" cy="478" rx="136" ry="26" fill="none" stroke="#e9c4a4" stroke-width="2" stroke-dasharray="4 7"/>
        <rect x="431" y="383" width="98" height="66" rx="14" fill="#687b78" stroke="#435653" stroke-width="4"/><path d="M441 448 L433 489 M519 448 L527 489" stroke="#40352c" stroke-width="7" stroke-linecap="round"/><rect x="423" y="434" width="114" height="22" rx="9" fill="#8a9a8d"/>
        <path d="M105 416 H166 L157 469 H115Z" fill="#9f6655"/><g stroke="#3e6558" stroke-width="5" fill="none"><path d="M135 418 Q100 381 103 342 M135 418 Q159 369 181 353 M135 418 V339"/></g><g fill="#739382"><ellipse cx="103" cy="349" rx="12" ry="25" transform="rotate(-27 103 349)"/><ellipse cx="181" cy="354" rx="12" ry="25" transform="rotate(40 181 354)"/><ellipse cx="135" cy="343" rx="12" ry="24"/></g>
      </svg>
      <!-- TOMBOL OBJEK: HTML asli, bisa dipakai keyboard dan layar sentuh. -->
      <RouterLink v-for="spot in spots" :key="spot.to" :to="spot.to" class="room-hotspot" :style="{left:spot.x+'%', top:spot.y+'%'}" :aria-label="spot.name+' — '+spot.hint"><span>+</span><b>{{ spot.name }}</b></RouterLink>
      <span class="room-edition">{{ edition.icon }} {{ edition.label }}</span>
    </div>
    <div class="room-shortcuts" aria-label="Pintu kamar"><RouterLink v-for="spot in spots" :key="spot.to" :to="spot.to" class="glass"><small>{{ spot.name }}</small><strong>{{ spot.hint }} ↗</strong></RouterLink></div>
  </section>
</template>
