const CACHE='onda-offline-v2.0.3-compat';
const ASSETS=['./','./index.html','./style.css?v=2.0.3','./app.js?v=2.0.3','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})());});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim());});
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;event.respondWith((async()=>{const c=await caches.open(CACHE);if(r.mode==='navigate')return (await c.match('./index.html'))||fetch(r);return (await c.match(r))||(await caches.match(r))||fetch(r);})());});
