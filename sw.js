/* Licznik kalorii: start bez internetu.
   Pliki aplikacji: najpierw sieć (żeby nowa wersja wchodziła od razu), a gdy sieci nie ma
   albo odpowiada dłużej niż 3 s, kopia z pamięci. Biblioteka wykresów: najpierw pamięć.
   Zapytań do Gemini (POST) ten plik nie dotyka. */
const CACHE = "kalorie-v5";
const PLIKI = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png",
  "https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.all(PLIKI.map((u) => c.add(u).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
function zSieci(req) {
  return fetch(req).then((res) => {
    if (res.ok) { const kopia = res.clone(); caches.open(CACHE).then((c) => c.put(req, kopia)); }
    return res;
  });
}
function zPamieci(req) {
  return caches.match(req, { ignoreSearch: true }).then((m) => m || caches.match("./index.html"));
}
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    e.respondWith(new Promise((resolve) => {
      let gotowe = false;
      const koniec = (r) => { if (!gotowe && r) { gotowe = true; resolve(r); } };
      const t = setTimeout(() => zPamieci(req).then(koniec), 3000);
      zSieci(req).then((r) => { clearTimeout(t); koniec(r); })
        .catch(() => { clearTimeout(t); zPamieci(req).then((r) => koniec(r || Response.error())); });
    }));
  } else if (u.hostname === "cdnjs.cloudflare.com") {
    e.respondWith(caches.match(req).then((m) => m || zSieci(req)));
  }
});
