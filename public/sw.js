/* Cache only app files. Family entries never enter this worker or a request. */
const cacheName = `media-garden-shell-backup-v3:${self.registration.scope}`
const atHome = file => new URL(file, self.registration.scope).href
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    const home = atHome('./')
    const response = await fetch(home, { cache: 'reload' })
    if (!response.ok) throw new Error('시작 화면을 준비할 수 없어요.')
    const html = await response.clone().text()
    await cache.put(home, response)
    const listed = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
      .map(match => new URL(match[1], home))
      .filter(url => url.origin === self.location.origin && /\.(js|css|woff2|png|webmanifest)$/.test(url.pathname))
      .map(url => url.href)
    const files = [...new Set([...listed, atHome('icon-192.png'), atHome('icon-512.png'), atHome('manifest.webmanifest')])]
    await cache.addAll(files)
    for (const stylesheet of files.filter(url => url.endsWith('.css'))) {
      const css = await (await cache.match(stylesheet)).text()
      const fonts = [...css.matchAll(/url\(["']?([^)'"\s]+\.woff2)["']?\)/g)].map(match => new URL(match[1], stylesheet))
      await cache.addAll(fonts.filter(url => url.origin === self.location.origin).map(url => url.href))
    }
    await self.skipWaiting()
  })())
})
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim())
})
self.addEventListener('fetch', event => {
  const req = event.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.includes('/api/')) return
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(async () => {
      const cache = await caches.open(cacheName)
      return await cache.match(atHome('./')) || Response.error()
    }))
    return
  }
  if (!/\.(js|css|woff2|png|webmanifest)$/.test(url.pathname)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const cached = await cache.match(req)
    if (cached) return cached
    const res = await fetch(req)
    if (res.ok) await cache.put(req, res.clone())
    return res
  })())
})
