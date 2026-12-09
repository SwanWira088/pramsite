// Setelah Vite build: buat service worker dengan daftar aset versi build ini.
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
const files = (await readdir('dist/assets')).sort().map(name=>'/assets/'+name)
const shell=['/index.html','/manifest.webmanifest','/icons/swan.svg','/icons/icon-192.png','/icons/icon-512.png','/icons/maskable-512.png',...files]
const hash=createHash('sha256');for(const path of shell)hash.update(await readFile('dist'+path));const version=hash.digest('hex').slice(0,12)
await writeFile('dist/sw.js',`// SWAN PWA: cache aset publik saja, bukan respons API atau catatan privat.
const CACHE='swan-shell-${version}';
const SHELL=${JSON.stringify(shell)};
self.addEventListener('install', event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('swan-shell-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).catch(()=>caches.match('/index.html')));return;}
 if(SHELL.includes(url.pathname)||url.pathname.startsWith('/demo/')){event.respondWith(caches.open(CACHE).then(async cache=>{const cached=await cache.match(req);if(cached)return cached;const response=await fetch(req);if(response.ok&&response.status===200&&!req.headers.has('range'))await cache.put(req,response.clone());return response;}));}
});`)
console.log('PWA ready:',version)
