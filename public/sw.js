importScripts('https://unpkg.com/idb/build/iife/index-min.js'); // Para usar idb en SW

const STATIC_CACHE = 'awp-kegl-static-v1';
const DYNAMIC_CACHE = 'awp-kegl-dynamic-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/offline.html',
  '/index.css',
  '/icons/logo-base.png'
];

// ---------- INSTALACIÓN ----------
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

// ---------- ACTIVACIÓN ----------
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// ---------- FETCH ----------
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (urlsToCache.includes(url.pathname)) {
    // Cache-first para App Shell
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request))
    );
  } else if (request.destination === 'image') {
    // Stale-while-revalidate para imágenes
    event.respondWith(
      caches.open(DYNAMIC_CACHE).then((cache) =>
        cache.match(request).then((cached) => {
          const fetchPromise = fetch(request).then((networkResponse) => {
            cache.put(request, networkResponse.clone());
            return networkResponse;
          });
          return cached || fetchPromise;
        })
      )
    );
  } else {
    // Network-first para datos dinámicos
    event.respondWith(
      fetch(request)
        .then((res) => {
          return caches.open(DYNAMIC_CACHE).then((cache) => {
            cache.put(request, res.clone());
            return res;
          });
        })
        .catch(() =>
          caches.match(request).then((res) => res || caches.match('/offline.html'))
        )
    );
  }
});

// ---------- BACKGROUND SYNC ----------
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-entries') {
    event.waitUntil(syncEntries());
  }
});

// Función para enviar registros al backend y limpiar IndexedDB
async function syncEntries() {
  try {
    const db = await idb.openDB('offlineDB', 1);
    const allRecords = await db.getAll('tasks');

    for (const record of allRecords) {
      try {
        const response = await fetch('/api/entries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        });

        if (response.ok) {
          await db.delete('tasks', record.id);
          console.log(`Registro ${record.id} sincronizado correctamente`);
        } else {
          console.warn(`No se pudo sincronizar registro ${record.id}, servidor respondió: ${response.status}`);
        }
      } catch (err) {
        console.error(`Error sincronizando registro ${record.id}:`, err);
      }
    }
  } catch (err) {
    console.error('Error accediendo a IndexedDB en SW:', err);
  }
}

// ---------- PUSH NOTIFICATIONS ----------

// Escucha los eventos "push"
self.addEventListener('push', (event) => {
  let data = {};
  if (event.data) {
    data = event.data.json();
  }

  const options = {
    body: data.body || 'Tienes una nueva notificación',
    icon: '/icons/logo-base.png',
    badge: '/icons/logo-base.png',
    vibrate: [100, 50, 100],
    data: {
      url: data.url || '/', // enlace al que irá cuando se haga clic
    },
  };

  event.waitUntil(
    self.registration.showNotification(data.title || 'Notificación', options)
  );
});

// Maneja clics en la notificación
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === targetUrl && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
  
});
