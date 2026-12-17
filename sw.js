const CACHE_PREFIX = 'clavis-explorer-pwa-';
const CACHE_NAME = `${CACHE_PREFIX}v10`;

// Lokale App-Dateien, die für schnellen Start und Offline-Nutzung zwischengespeichert werden
const APP_SHELL_ASSETS = [
    './',
    './index.html',
    './styles.css',
    './update-news.js',
    './script.js',
    './Standard.json',
    './background.jpg',
    './Alarmton1.mp3',
    './Alarmton2.mp3',
    './privacy.html',
    './update-news.html',
    './site.webmanifest',
    './favicon.ico',
    './favicon-16x16.png',
    './favicon-32x32.png',
    './apple-touch-icon.png',
    './android-chrome-192x192.png',
    './android-chrome-512x512.png'
];

// Dateien, bei denen online immer zuerst die neueste Version geladen wird (Cache als Offline-Fallback)
const NETWORK_FIRST_EXTENSIONS = ['.html', '.css', '.js', '.webmanifest'];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(APP_SHELL_ASSETS))
    );
});

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((cacheNames) =>
                Promise.all(
                    cacheNames
                        .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
                        .map((oldCache) => caches.delete(oldCache))
                )
            )
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const { request } = event;

    // Nur GET-Anfragen verarbeiten (z.B. POST-Anfragen an KI-APIs unberührt lassen)
    if (request.method !== 'GET') {
        return;
    }

    const url = new URL(request.url);

    // Nur eigene HTTP(S)-Ressourcen cachen; externe APIs, RSS-Proxys, Radio- und TV-Streams direkt durchlassen
    if ((url.protocol !== 'http:' && url.protocol !== 'https:') || url.origin !== self.location.origin) {
        return;
    }

    // Seiten-Navigationen (z.B. Start der PWA): Network-First mit Offline-Fallback auf index.html
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((networkResponse) => {
                    if (networkResponse && networkResponse.ok) {
                        const responseClone = networkResponse.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
                    }
                    return networkResponse;
                })
                .catch(async () => {
                    const cachedExact = await caches.match(request, { ignoreSearch: true });
                    return cachedExact || caches.match('./index.html');
                })
        );
        return;
    }

    // Range-Anfragen (z.B. Audio-Dateien) online direkt laden, offline aus Cache bedienen
    if (request.headers.has('range')) {
        event.respondWith(
            fetch(request).catch(() => caches.match(request, { ignoreSearch: true }))
        );
        return;
    }

    const isNetworkFirstAsset = NETWORK_FIRST_EXTENSIONS.some((ext) => url.pathname.endsWith(ext));

    if (isNetworkFirstAsset) {
        // Network-First: Code-Updates erscheinen sofort, offline greift der Cache
        event.respondWith(
            fetch(request)
                .then((networkResponse) => {
                    if (networkResponse && networkResponse.ok) {
                        const responseClone = networkResponse.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
                    }
                    return networkResponse;
                })
                .catch(() => caches.match(request, { ignoreSearch: true }))
        );
        return;
    }

    // Cache-First für Bilder, Icons, Audio und Standard.json
    event.respondWith(
        caches.match(request, { ignoreSearch: true }).then((cachedResponse) => {
            if (cachedResponse) {
                return cachedResponse;
            }
            return fetch(request).then((networkResponse) => {
                if (networkResponse && networkResponse.ok) {
                    const responseClone = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
                }
                return networkResponse;
            });
        })
    );
});

self.addEventListener('notificationclick', (event) => {
    const notification = event.notification;
    const tag = notification ? (notification.tag || '') : '';
    const data = notification ? (notification.data || {}) : {};
    if (notification) {
        notification.close();
    }

    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            const sameOriginClients = clientList.filter((client) => {
                try {
                    return new URL(client.url).origin === self.location.origin;
                } catch (e) {
                    return false;
                }
            });

            if (sameOriginClients.length > 0) {
                sameOriginClients.forEach((client) => {
                    try {
                        client.postMessage({
                            type: 'ALARM_NOTIFICATION_CLICK',
                            tag,
                            data
                        });
                    } catch (e) {}
                });
                const preferredClient = sameOriginClients.find((client) => client.focused) || sameOriginClients[0];
                if (preferredClient && typeof preferredClient.focus === 'function') {
                    return preferredClient.focus().catch(() => {});
                }
                return;
            }

            if (self.clients.openWindow) {
                return self.clients.openWindow('./').catch(() => {});
            }
        })
    );
});
