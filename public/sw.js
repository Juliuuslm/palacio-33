// Service Worker for Push Notifications
const CACHE_NAME = 'palacio33-v1'
const urlsToCache = [
  '/',
  '/espacios',
  '/contacto',
  '/galeria',
  '/planning',
  '/sobre-nosotros',
  '/placeholders/hero.jpg',
  '/placeholders/salon.jpg',
  '/placeholders/terrace.jpg'
]

// Install event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache')
        return cache.addAll(urlsToCache)
      })
  )
})

// Fetch event
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        return response || fetch(event.request)
      }
    )
  )
})

// Push event
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'Nueva notificación de Palacio 33',
    icon: '/icon-192x192.png',
    badge: '/icon-96x96.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Ver Espacios',
        icon: '/icon-96x96.png'
      },
      {
        action: 'close',
        title: 'Cerrar',
        icon: '/icon-96x96.png'
      }
    ]
  }

  event.waitUntil(
    self.registration.showNotification('Palacio 33', options)
  )
})

// Notification click event
self.addEventListener('notificationclick', event => {
  event.notification.close()

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/espacios')
    )
  } else if (event.action === 'close') {
    // Just close the notification
  } else {
    // Default action - open main page
    event.waitUntil(
      clients.openWindow('/')
    )
  }
})

// Background sync (for offline form submissions)
self.addEventListener('sync', event => {
  if (event.tag === 'contact-form-sync') {
    event.waitUntil(syncContactForms())
  }
})

async function syncContactForms() {
  // Get stored forms from IndexedDB and sync when online
  try {
    const forms = await getStoredForms()
    for (const form of forms) {
      await submitForm(form)
      await removeStoredForm(form.id)
    }
  } catch (error) {
    console.error('Error syncing forms:', error)
  }
}

// Mock functions for form storage (would need proper IndexedDB implementation)
async function getStoredForms() {
  return []
}

async function submitForm(form) {
  // Submit to your backend
  return fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(form)
  })
}

async function removeStoredForm(formId) {
  // Remove from IndexedDB
}