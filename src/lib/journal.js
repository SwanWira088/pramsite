const DB = 'swan-portfolio-journal-v1'
let dbPromise
function database() {
  if (!dbPromise) dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore('photos', { keyPath: 'id' })
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  }).catch(error => { dbPromise = undefined; throw error })
  return dbPromise
}
async function request(mode, fn) {
  const db = await database()
  return new Promise((resolve, reject) => {
    const tx = db.transaction('photos', mode)
    const req = fn(tx.objectStore('photos'))
    tx.oncomplete = () => resolve(req.result)
    tx.onerror = () => reject(tx.error || req.error)
    tx.onabort = () => reject(tx.error || new Error('Transaksi dibatalkan'))
  })
}
export const listPhotos = () => request('readonly', store => store.getAll())
export const putPhoto = photo => request('readwrite', store => store.put(photo))
export const deletePhoto = id => request('readwrite', store => store.delete(id))
export async function thumbnail(file) {
  let url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const scale = Math.min(1, 640 / Math.max(img.width, img.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(img.width * scale))
    canvas.height = Math.max(1, Math.round(img.height * scale))
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
    return await new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('Thumbnail gagal')), 'image/jpeg', .82))
  } finally { URL.revokeObjectURL(url) }
}
