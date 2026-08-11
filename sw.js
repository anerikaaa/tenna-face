self.addEventListener("install", () => {
    console.log("Tenna installed");
});

self.addEventListener("fetch", (event) => {

});
const CACHE_NAME = "tenna-face-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",

    "./animations/idle.gif",
    "./animations/talk.mp4",
    "./animations/tenna_angry.gif",
    "./animations/tenna_sad.gif",
    "./animations/tenna_blush.gif",
    "./animations/tenna_whisper.gif"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES_TO_CACHE))
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request)
            .then(cachedResponse => {
                return cachedResponse || fetch(event.request);
            })
    );
});