// Public shell only. The game server, players, invites and requests are never cached.
const version='cee0cfd263621944',prefix='psc:mobile:v1:',key=prefix+version;
const relative=name=>new URL(name,self.registration.scope).href;
const start=relative('index.html');
const resources=['index.html','manifest.webmanifest','psc-192.png','psc-512.png','psc-180.png','psc-maskable.png'].map(relative);
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const shell=await caches.open(key);
  await shell.addAll(resources.map(u=>new Request(u,{cache:'reload',credentials:'omit'})));
  const doc=await shell.match(start);
  if(!doc||!(await doc.text()).includes('name="psc-release" content="'+version+'"')){
    await caches.delete(key);throw Error('Mise à jour incomplète')
  }
  await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=await caches.keys();
  await Promise.all(old.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)));
  await self.clients.claim()
})()));
self.addEventListener('message',e=>{
  if(e.data?.kind==='psc-version')e.source?.postMessage({kind:'psc-version',version})
});
self.addEventListener('fetch',event=>{
  const req=event.request,u=new URL(req.url);
  if(req.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
  const clean=u.origin+u.pathname;
  if(req.mode==='navigate'&&(clean===self.registration.scope||clean===start)){
    event.respondWith((async()=>{
      try{
        const page=await fetch(start,{cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
        if(page.ok&&page.headers.get('content-type')?.includes('text/html')&&(await page.clone().text()).includes('name="psc-release"'))return page
      }catch{}
      return (await (await caches.open(key)).match(start))||Response.error()
    })());
    return
  }
  if(resources.includes(req.url)&&req.url!==start)event.respondWith(caches.open(key).then(async c=>await c.match(req.url)||fetch(req)))
});
