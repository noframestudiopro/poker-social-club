// Public shell only. The game server, players, invites and requests are never cached.
const version='5fdc8a9f9381515e',prefix='psc:mobile:v1:',key=prefix+version;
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
// La notification ne contient ni le pseudo de l’ami ni le code de sa table.
// On ne rejoint jamais une partie sans l’accord du destinataire.
self.addEventListener('push',e=>e.waitUntil(
  self.registration.showNotification('Poker Social Club',{
    body:'Un ami t’invite à sa table. Touche pour voir tes invitations.',
    icon:relative('psc-192.png'),tag:'psc-invitations',renotify:true
  })
));
self.addEventListener('notificationclick',e=>{
  if(e.notification.tag!=='psc-invitations')return;
  e.notification.close();
  e.waitUntil((async()=>{
    const windows=await self.clients.matchAll({type:'window'});
    for(const client of windows){
      const url=new URL(client.url),page=url.origin+url.pathname;
      if(page!==self.registration.scope&&page!==start)continue;
      try{
        await client.focus();
        client.postMessage({kind:'psc-invitations'});
        return
      }catch{}
    }
    return self.clients.openWindow(self.registration.scope+'#invitations')
  })())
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
