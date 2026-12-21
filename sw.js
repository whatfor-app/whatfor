const C="whatfor-v3-netfirst";
const A=["manifest.webmanifest","icon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(req.mode==="navigate"||url.pathname.endsWith("index.html")||url.pathname.endsWith("/whatfor/")){
    e.respondWith(fetch(req).then(r=>{const copy=r.clone();if(r.ok)caches.open(C).then(c=>c.put("index.html",copy));return r}).catch(()=>caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req)));
});
