const cacheName='daily-english-1'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(fetch(e.request).then(r=>{
 if(r.ok){const copy=r.clone();caches.open(cacheName).then(c=>c.put('./',copy))}
 return r
 }).catch(()=>caches.match('./')))
})
