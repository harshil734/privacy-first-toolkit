const prefix='localkit-'+self.registration.scope+'-';
const cacheName=prefix+'__VERSION__';
const assets=[]/*FILES*/;
const root=self.registration.scope;
const allowed=new Set(assets.map(path=>new URL(path,root).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(file=>new Request(new URL(file,root),{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()) if(name.startsWith(prefix)&&name!==cacheName) await caches.delete(name);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const url=event.request.url===root?new URL('index.html',root).href:event.request.url;
  if(event.request.method!=='GET'||!allowed.has(url))return;
  event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(url))||fetch(event.request)));
});
