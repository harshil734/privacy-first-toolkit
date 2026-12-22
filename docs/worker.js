const prefix='localkit-'+self.registration.scope+'-';
const cacheName=prefix+'3365e9346e3f52c5';
const assets=["index.html","app.js","core.js","style.css","assets/mark.svg","assets/folder.svg","assets/inter.woff2","assets/OFL.txt","lib/pdf-lib.min.js","lib/pdf.min.mjs","lib/pdf.worker.min.mjs","lib/pdf.renderer.min.mjs","lib/qr.mjs","lib/papa.min.js"];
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
