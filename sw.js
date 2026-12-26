const prefix='TheJack-II-'+self.registration.scope+'-',cache=prefix+'a764c6b49a';
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./index.html','./manifest.json','./icon-512.png','./icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{let c=await caches.open(cache);if(e.request.mode==='navigate'){
 try{let resp=await fetch(e.request);if(resp.ok)return resp}catch{}
 return (await c.match('./index.html'))||Response.error()}
 return (await c.match(e.request))||fetch(e.request)})())
});
