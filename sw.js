const CACHE='onda-offline-v2.0.1';
const ASSETS=['./','./index.html','./style.css?v=2.0.1','./app.js?v=2.0.1','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{await self.clients.claim();/* Keep V1 cache for old open tabs; never delete IndexedDB. */})());});
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;event.respondWith((async()=>{const c=await caches.open(CACHE);if(r.mode==='navigate')return (await c.match('./index.html'))||fetch(r);return (await c.match(r))||(await caches.match(r))||fetch(r);})());});
