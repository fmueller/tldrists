// Service worker for the installable app (specs/v0.1.0.md, "App feel and
// installation"). Pages come from the network first, so a reader never sees
// stale HTML while online; visited pages and hashed assets are kept for
// offline reading, and the offline page answers everything else.

const VERSION = 'v1'
const PAGES = `tldrists-pages-${VERSION}`
const ASSETS = `tldrists-assets-${VERSION}`
const OFFLINE = { en: '/offline/', de: '/de/offline/' }

// The offline pages and the styles, scripts and fonts they use, so the
// offline page looks like the site even on the first visit.
async function precacheOfflinePages() {
  const pages = await caches.open(PAGES)
  const assets = await caches.open(ASSETS)
  for (const path of Object.values(OFFLINE)) {
    const response = await fetch(path)
    if (!response.ok) continue
    const html = await response.clone().text()
    await pages.put(path, response)
    const urls = [...html.matchAll(/(?:href|src)="(\/_astro\/[^"]+)"/g)].map(
      (match) => match[1],
    )
    await assets.addAll([...new Set(urls)])
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(precacheOfflinePages().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith('tldrists-') && ![PAGES, ASSETS].includes(key),
            )
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

function isAsset(url) {
  return (
    url.pathname.startsWith('/_astro/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname === '/favicon.svg'
  )
}

async function networkFirst(request) {
  const cache = await caches.open(PAGES)
  try {
    const response = await fetch(request)
    if (response.ok) await cache.put(request, response.clone())
    return response
  } catch {
    const cached = await cache.match(request)
    if (cached) return cached
    const language = new URL(request.url).pathname.startsWith('/de/')
      ? 'de'
      : 'en'
    return (await cache.match(OFFLINE[language])) ?? Response.error()
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(ASSETS)
  const cached = await cache.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok) await cache.put(request, response.clone())
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request))
  } else if (isAsset(url)) {
    event.respondWith(cacheFirst(request))
  }
})
