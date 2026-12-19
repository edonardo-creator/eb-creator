// Yalnız parça sayfasını (p.html) internetsiz açar; öteki sayfalara karışmaz. Önce ağ, olmazsa saklanan kopya.
const C='eb-parca-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['p.html','simge.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!/\/p(\.html)?$/.test(u.pathname))return;
 const ag=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('p.html',k))}return r});
 const sk=()=>caches.match('p.html');
 e.respondWith(Promise.race([ag,new Promise(r=>setTimeout(r,2500)).then(sk).then(r=>r||ag)]).catch(()=>sk().then(r=>r||Response.error())))});
