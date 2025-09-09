self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open('famil-chat-v1').then((cache) => {
            return cache.addAll([
                'index.html',
                'icon.png' // بعداً آیکون اضافه می‌کنیم
            ]);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});