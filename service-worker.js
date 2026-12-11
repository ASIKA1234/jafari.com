var CACHE_NAME = "jafari-pwa-v1";
var APP_FILES = [
  "./",
  "./index.html",
  "./privacy.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./js/main.js",
  "./assets/favicon.svg",
  "./assets/pwa-192.png",
  "./assets/pwa-512.png",
  "./AW.jpeg",
  "./gra2.jpg",
  "./12.jpeg",
  "./bb.jpeg",
  "./static/jafari.pdf"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(APP_FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (names) {
        return Promise.all(names.map(function (name) {
          if (name.indexOf("jafari-pwa-") === 0 && name !== CACHE_NAME) {
            return caches.delete(name);
          }
          return Promise.resolve(false);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  var requestUrl = new URL(request.url);
  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async function () {
      try {
        var response = await fetch(request);
        if (response.ok) {
          var cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        var cachedPage = await caches.match(request);
        if (cachedPage) return cachedPage;
        var homePage = await caches.match(new URL("./", self.registration.scope).href);
        if (homePage) return homePage;
        throw error;
      }
    })());
    return;
  }

  event.respondWith((async function () {
    var cachedResponse = await caches.match(request);
    if (cachedResponse) return cachedResponse;

    var response = await fetch(request);
    if (response.ok) {
      var cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
