const K='mf-v1',F=['./','index.html','manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(K).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=K).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(K).then(h=>h.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
