const C='sobres-v8',F=['./','manifest.webmanifest','nube.js','icon-180.png','icon-192.png','figtree-400.woff2','figtree-500.woff2','figtree-600.woff2','figtree-800.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sobres-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Abre la copia guardada en el móvil y, si hay red, deja la versión nueva para la próxima vez.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const nav=e.request.mode==='navigate',k=nav?'./':e.request;
  const net=fetch(nav?new Request('./',{cache:'no-cache'}):e.request).then(async r=>{if(r.ok)await(await caches.open(C)).put(k,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(k)).then(r=>r||net));
});
