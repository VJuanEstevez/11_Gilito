/* Gilito · Service Worker sin dependencias.
   Rutas relativas al scope: funciona en /11_Gilito/ y en la raíz. */

const CACHE_NAME = 'gilito-shell-v1'
const SHELL_URL = new URL('index.html', self.registration.scope).href

const LOCAL_ASSETS = [
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon.svg'
]

function toScopeUrl(path) {
  return new URL(path, self.registration.scope).href
}

function discoverShellAssets(html) {
  const urls = new Set(LOCAL_ASSETS.map(toScopeUrl))
  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? ''

  for (const match of head.matchAll(/(?:src|href)=["']([^"']+)["']/gi)) {
    const value = match[1]
    if (!value || value.startsWith('#') || value.startsWith('data:') || value.startsWith('javascript:')) continue
    try {
      const url = new URL(value, SHELL_URL)
      if (url.origin === self.location.origin) urls.add(url.href)
    } catch {
      /* URL no válida: se ignora */
    }
  }

  urls.delete(SHELL_URL)
  return [...urls]
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME)
      const response = await fetch(SHELL_URL, { cache: 'reload' })
      if (!response.ok) throw new Error('No se pudo precargar el App Shell')

      const html = await response.clone().text()
      await cache.put(SHELL_URL, response)
      await cache.addAll(discoverShellAssets(html))
      await self.skipWaiting()
    })()
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      await self.clients.claim()
    })()
  )
})

async function networkFirstNavigation(request) {
  const cache = await caches.open(CACHE_NAME)
  try {
    const response = await fetch(request)
    if (response?.ok) await cache.put(SHELL_URL, response.clone())
    return response
  } catch {
    return (
      (await cache.match(request)) ||
      (await cache.match(SHELL_URL)) ||
      new Response('Gilito no está disponible sin conexión.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      })
    )
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME)
  const cached = await cache.match(request)
  if (cached) return cached

  try {
    const response = await fetch(request)
    if (response?.ok) await cache.put(request, response.clone())
    return response
  } catch {
    return new Response('', { status: 504, statusText: 'Offline' })
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME)
  const cached = await cache.match(request)
  const network = fetch(request)
    .then(async (response) => {
      if (response && (response.ok || response.type === 'opaque')) {
        await cache.put(request, response.clone())
      }
      return response
    })
    .catch(() => null)

  if (cached) return cached
  return (await network) || new Response('', { status: 504, statusText: 'Offline' })
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith('http')) return

  if (new URL(request.url).origin !== self.location.origin) {
    event.respondWith(staleWhileRevalidate(request))
    return
  }

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstNavigation(request))
    return
  }

  event.respondWith(cacheFirst(request))
})
