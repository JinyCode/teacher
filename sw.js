/* 담임 수첩 — 앱 설치와 오프라인 실행을 위한 서비스 워커
   화면 파일은 '인터넷 먼저, 안 되면 저장본'으로 열어서 수정사항이 바로 보여요.
   GitHub 기록(api.github.com)은 건드리지 않아요. */
const CACHE='homeroom-v129';
const SHELL=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icons/cat-school-64.png','./icons/cat-school-180.png','./icons/cat-school-192.png','./icons/cat-school-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/teacher_data/'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
/* 알림을 누르면 앱을 열고 해당 화면으로 */
self.addEventListener('notificationclick',e=>{
  e.notification.close();const go=(e.notification.data&&e.notification.data.go)||'home';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    const c=cs.find(x=>!new URL(x.url).searchParams.get('widget'))||cs[0];
    if(c){c.postMessage({go});return c.focus()}
    return self.clients.openWindow('./?go='+go);
  }));
});
