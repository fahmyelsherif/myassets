/* MyAssets service worker: يخزّن هيكل التطبيق فقط (لا بيانات، لا طلبات Google/Drive) */
const CACHE='myassets-shell-v1';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;   /* Google وDrive تمر مباشرة للشبكة */
  const isPage=r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/');
  if(isPage){ /* الشبكة أولًا ليصل التحديث، ثم النسخة المخزنة عند انقطاع الاتصال */
    e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(CACHE).then(ch=>ch.put(r,c));return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
  }else{
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const c=x.clone();caches.open(CACHE).then(ch=>ch.put(r,c));return x})));
  }
});
