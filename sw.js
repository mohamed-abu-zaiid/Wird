const V="wird-5daa54df9c",F=["./", "index.html", "quran.json", "manifest.webmanifest", "wird-v2-180.png", "wird-v2-192.png", "wird-v2-512.png", "fonts/quran.woff2", "fonts/ui400.woff2", "fonts/ui600.woff2", "fonts/ui700.woff2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("wird-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method==="GET")e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
