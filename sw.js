// Offline support. Network first, so a new upload shows up right away;
// the saved copy is only used when there's no connection.
const CACHE="meldly-offline";
const FILES=["./","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png","icon-maskable.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET"||new URL(req.url).origin!==location.origin)return;
  e.respondWith(
    fetch(req).then(res=>{
      if(res.ok&&!res.redirected){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(req,copy)))}
      return res;
    }).catch(async()=>{
      const c=await caches.open(CACHE);
      return(await c.match(req,{ignoreSearch:true}))||(req.mode==="navigate"?c.match("./"):Response.error());
    })
  );
});
