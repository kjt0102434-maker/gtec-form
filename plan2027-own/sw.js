// 한 번 연 뒤에는 인터넷이 없어도 열리게 저장해 둔다. 인터넷이 되면 늘 새 판을 먼저 받는다.
const P='plan2027-own-',C=P+'61702fddb006',L=["./", "app.webmanifest", "data.bin?v=172cb98ad6", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "thumb.jpg?v=2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const old=()=>caches.open(C).then(c=>c.match('./'));
  try{return await Promise.race([fetch(r).then(x=>{if(!x.ok)throw 0;return x}),new Promise((_,n)=>setTimeout(n,5000))])}catch(_){return await old()||fetch(r)}})());return}
 e.respondWith(caches.open(C).then(c=>c.match(r)).then(x=>x||fetch(r)))});
