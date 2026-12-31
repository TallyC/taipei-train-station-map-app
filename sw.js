/* App-only network-first shell. No cross-project cache deletion. */
const PREFIX='taipei-train-station-map-app-shell-',CACHE=PREFIX+'v1';
const ROOT=new URL('./',self.registration.scope).href;
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);const res=await fetch(new Request(ROOT,{cache:'reload'}));if(res.ok)await c.put(ROOT,res);await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(ROOT)||u.pathname.endsWith('/version.json'))return;if(r.mode==='navigate'){e.respondWith((async()=>{try{const res=await fetch(r,{cache:'no-store'});if(res.ok){const c=await caches.open(CACHE);await c.put(ROOT,res.clone())}return res}catch(_){const saved=await caches.match(ROOT,{cacheName:CACHE});return saved||Response.error()}})())}});
