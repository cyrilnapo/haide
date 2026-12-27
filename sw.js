/* Hors connexion : l'appli est gardée entière, les sons au fur et à mesure (ou tous d'un coup depuis les réglages). */
const APP='haide-app-9c495ec3ab', SON='haide-voix', V='a340c535';
const SHELL=["./","style.css","polices.css","data.js","voix.js","app.js","manifest.webmanifest","icone-192.png","polices/ss-cyrillic.woff2","polices/ss-latin-ext.woff2","polices/ss-latin.woff2","polices/xc-cyrillic.woff2","polices/xc-latin-ext.woff2","polices/xc-latin.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('haide-app-')&&k!==APP)await caches.delete(k);
  const s=await caches.open(SON);for(const r of await s.keys())if(new URL(r.url).searchParams.get('v')!==V)await s.delete(r);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.includes('/voix/'))return e.respondWith((async()=>{const s=await caches.open(SON),m=await s.match(e.request);if(m)return m;const r=await fetch(e.request);if(r.status===200)e.waitUntil(s.put(e.request,r.clone()));return r;})());
  e.respondWith((async()=>{const c=await caches.open(APP),m=await c.match(e.request.mode==='navigate'?'./':e.request);return m||fetch(e.request);})());
});
