const name='chamthi-shell-5.10.0'
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['/','/icon.svg','/manifest.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('chamthi-shell-')&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname==='/api')return
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('/')))
 else if(['/icon.svg','/manifest.webmanifest'].includes(u.pathname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))
})
