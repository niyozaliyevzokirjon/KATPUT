const C='katput-v1',A=['./','index.html','logo.png','icon-192.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!='GET'||u.origin!=location.origin)return;
  // sahifa: avval internetdan (yangilanish darrov ko'rinsin), internet bo'lmasa keshdan
  if(r.mode=='navigate'||u.pathname.endsWith('index.html')){
    e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(C).then(ch=>ch.put(r,c));return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
    return}
  // rasm va boshqa fayllar: keshdan darrov, orqada yangilanadi
  e.respondWith(caches.match(r).then(m=>{
    const f=fetch(r).then(x=>{const c=x.clone();caches.open(C).then(ch=>ch.put(r,c));return x}).catch(()=>m);
    return m||f}))});
