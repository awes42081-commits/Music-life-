// network first, so a new upload shows at once; saved copy is used when offline
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('studio').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)));
});
