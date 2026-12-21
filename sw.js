// 건반 친구 오프라인 저장: 앱 파일과 곡 파일을 태블릿에 저장해 두고, 인터넷이 없을 때 꺼내 써요.
const CACHE='gunban-v8';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',"songs/e1.json","songs/e10.json","songs/e11.json","songs/e12.json","songs/e13.json","songs/e14.json","songs/e15.json","songs/e16.json","songs/e17.json","songs/e2.json","songs/e3.json","songs/e4.json","songs/e5.json","songs/e6.json","songs/e7.json","songs/e8.json","songs/e9.json","songs/k1.json","songs/k2.json","songs/k4.json","songs/k5.json",];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),same=u.origin===location.origin;
  if(same&&(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/'))){
    // 앱 화면: 인터넷이 되면 새 버전, 안 되면 저장본
    e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{const c=res.clone();caches.open(CACHE).then(ca=>ca.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return;
  }
  // 곡 파일·글꼴: 저장본을 먼저 쓰고, 없으면 받아서 저장
  if(same||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CACHE).then(ca=>ca.put(r,c))}return res})));
  }
});
