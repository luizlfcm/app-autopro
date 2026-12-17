// Auto Pro: network-first; only a public, non-sensitive offline fallback is cached.
const CACHE_NAME="autopro-public-offline-v3";
const OFFLINE="/offline.html";
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE_NAME).then(c=>c.add(OFFLINE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
 const req=event.request;
 if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin||req.mode!=="navigate")return;
 event.respondWith(fetch(req).catch(async()=>await caches.match(OFFLINE)||new Response("Sem conexão. Reconecte para consultar o aplicativo.",{headers:{"Content-Type":"text/plain; charset=utf-8"},status:503})));
});
