/* Hors connexion : l'appli est gardée entière, les sons au fur et à mesure (ou tous d'un coup depuis les réglages). */
const APP='haide-app-b27839cb1e', SON='haide-voix', V='0a26f304';
const SHELL=["./","style.css","polices.css","data.js","voix.js","app.js","manifest.webmanifest","icone-192.png","badge.png","polices/ss-cyrillic.woff2","polices/ss-latin-ext.woff2","polices/ss-latin.woff2","polices/xc-cyrillic.woff2","polices/xc-latin-ext.woff2","polices/xc-latin.woff2"];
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
/* Rappel quotidien : le serveur ne fait que réveiller l'appareil, le texte est écrit ici avec ce que l'appli a laissé. */
const etatRappel=async()=>{try{return await(await(await caches.open('haide-rappel')).match('etat')).json()}catch{return{}}};
self.addEventListener('push',e=>e.waitUntil((async()=>{
  const s=await etatRappel(),d=new Date(),j=Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5),n=s.due?.[j]??Math.max(0,...Object.values(s.due||{}));
  const body=s.fait===j?'Déjà fait pour aujourd’hui, bravo. À demain !':n?`${n} mot${n>1?'s':''} à réviser. Quelques minutes suffisent.`:'Une petite étape aujourd’hui ?';
  await self.registration.showNotification('C’est l’heure du bulgare',{body,icon:'icone-192.png',badge:'badge.png',tag:'rappel',lang:'fr',data:n&&s.fait!==j?'#reviser':''});
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{
  const c=(await self.clients.matchAll({type:'window',includeUncontrolled:true}))[0];
  return c?c.focus():self.clients.openWindow('./'+(e.notification.data||''));
})())});
self.addEventListener('pushsubscriptionchange',e=>e.waitUntil((async()=>{
  const s=await etatRappel();if(!s.on)return;const {cle}=await(await fetch(s.srv+'/cle')).json();
  const {endpoint,keys}=(await self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(cle.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0))})).toJSON();
  await fetch(s.srv+'/rappel/'+s.id,{method:'PUT',body:JSON.stringify({endpoint,...keys,h:s.h,tz:s.tz})});
})()));
