const CACHE='onda-offline-v2.0.4-repair';
const ASSETS=['./','./index.html','./style.css?v=2.0.4','./app.js?v=2.0.4','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const absolute=path=>new URL(path,self.registration.scope).href;
const index=()=>absolute('./index.html');
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(ASSETS.map(path=>new Request(absolute(path),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
async function serve(request){
  const navigation=request.mode==='navigate';
  const c=await caches.open(CACHE);
  const key=navigation?index():request;
  const cached=await c.match(key);
  if(cached)return cached;
  try{
    const response=await fetch(navigation?new Request(index(),{cache:'reload'}):request);
    if(response.ok && (navigation||ASSETS.some(path=>absolute(path)===request.url))){
      try{await c.put(key,response.clone());}catch(e){console.warn('Cache write failed',e);}
    }
    return response;
  }catch(e){
    if(navigation)return new Response('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Onda Offline</title><body style="background:#10151b;color:white;font:18px system-ui;padding:24px"><h1>Onda Offline</h1><p>A interface ainda não está salva neste aparelho. Conecte-se à internet e reabra o Onda para reparar o cache.</p><p>Não apague o aplicativo nem seus dados.</p><button onclick="location.reload()">Tentar novamente</button></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
    return new Response('Recurso indisponível offline.',{status:503});
  }
}
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  event.respondWith(serve(r));
});
