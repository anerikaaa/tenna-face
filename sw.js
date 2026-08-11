const CACHE_NAME = "tenna-face-v4";

const APP_FILES = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",

    "./animations/idle.gif",
    "./animations/tenna_angry.gif",
    "./animations/tenna_sad.gif",
    "./animations/tenna_blush.gif",
    "./animations/tenna_whisper.gif",
    "./animations/talk.mp4"
];


// ============================
// Установка
// ============================

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_FILES))
            .then(() => self.skipWaiting())

    );

});


// ============================
// Активация
// ============================

self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys().then(keys => {

            return Promise.all(

                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))

            );

        }).then(() => self.clients.claim())

    );

});


// ============================
// Запросы
// ============================

self.addEventListener("fetch", event => {

    const url = new URL(event.request.url);

    // MP4 обрабатываем отдельно
    if (url.pathname.endsWith(".mp4")) {

        event.respondWith(

            caches.match(event.request.url)
                .then(cachedResponse => {

                    if (cachedResponse) {
                        return cachedResponse;
                    }

                    return fetch(event.request);

                })

        );

        return;
    }


    // Остальные файлы
    event.respondWith(

        caches.match(event.request)
            .then(cachedResponse => {

                return cachedResponse || fetch(event.request);

            })

    );

});