// 離線用：第一次開啟時把全部檔案存進裝置，之後直接從裝置讀取。檔案有更新時 V 會跟著變。
const V='pindu-41985303ae',FILES=["./", "andika.woff2", "huninn.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest", "pics.json", "sounds.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pindu-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
