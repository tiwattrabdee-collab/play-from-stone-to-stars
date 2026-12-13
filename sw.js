// Nova | Tiwat Labs
const prefix='tiwat-from-stone-v1-', name=prefix+'0a6fb19bbcf6'
const files=['./','./index.html','./icon-180.png','./icon-192.png','./icon-512.png','./manifest.webmanifest'].map(v=>new URL(v,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const u=new URL(e.request.url);u.search=''
 if(!files.includes(u.href))return
 e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw Error('offline');return r}).catch(()=>caches.open(name).then(c=>c.match(u.href))))
})
