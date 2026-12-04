const C='ielts-teacher-v3',F=['./','./index.html','./manifest.json','./logo.png','./icon-192.png','./icon-512.png','./qr-sat.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
