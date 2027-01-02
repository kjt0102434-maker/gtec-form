// 앱 설치를 뺐으므로 전에 저장해 둔 것을 지우고 스스로 꺼진다
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('plan2027-pub-'))await caches.delete(k);await self.registration.unregister()})()));
