// Sincap Masalı: internetsiz açılış. İnternet varsa her zaman son sürüm gelir.
const V='sincap-masali-9dc09e1c',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
// aynı adresteki diğer oyunların kayıtlarına dokunmaz
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sincap-masali-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V),old=await c.match('./');
  const net=fetch(r.url,{cache:'no-cache'}).then(async x=>{if(x.ok)await c.put('./',x.clone());return x});e.waitUntil(net.catch(()=>{}));
  if(!old)return net;return Promise.race([net.then(x=>x.ok?x:old,()=>old),new Promise(s=>setTimeout(()=>s(old),6000))])})());return}
 e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r).then(m=>m||Response.error())))});
