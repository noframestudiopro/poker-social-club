// Public shell only. The game server, players, invites and requests are never cached.
const version='c1ac31070052f829',prefix='psc:mobile:v1:',key=prefix+version;
const relative=name=>new URL(name,self.registration.scope).href;
const start=relative('index.html');
const resources=['club-c1ac31070052f829.js','spectre-neon.webp','portraits-46b0d955ece01f3a.js','croupier.webp','index.html','manifest.webmanifest','psc-192.png','psc-512.png','psc-180.png','psc-maskable.png'].map(relative);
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
  if(e.data?.kind==='psc-mix-probe')e.ports?.[0]?.postMessage('psc-mix-ready');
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
// PSC Vol. 01 · AAC stéréo 44,1 kHz. Le lecteur reçoit un M4A continu. Les plages HTTP servent aussi les
// sauts de piste et les premières lectures de quelques octets sur Safari.
const mixAddress=relative('musique/psc-vol1.m4a');
const mixSize=90478739,mixBlock=768000;
function mixResponse(req){
  const range=req.headers.get('range');
  const headers=new Headers({'Content-Type':'audio/mp4','Accept-Ranges':'bytes','Cache-Control':'no-store'});
  let from=0,to=mixSize-1;
  if(range){
    const match=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());
    if(!match||!(match[1]||match[2]))from=mixSize;
    else if(!match[1])from=Math.max(0,mixSize-Number(match[2]));
    else{
      from=Number(match[1]);
      if(match[2])to=Math.min(Number(match[2]),to)
    }
    if(from>to||from>=mixSize){
      headers.set('Content-Range','bytes */'+mixSize);
      return new Response(null,{status:416,headers})
    }
    headers.set('Content-Range','bytes '+from+'-'+to+'/'+mixSize)
  }
  headers.set('Content-Length',String(to-from+1));
  const options={status:range?206:200,headers};
  if(req.method==='HEAD')return new Response(null,options);
  let index=Math.floor(from/mixBlock);
  const cancel=new AbortController();
  const stream=new ReadableStream({
    async pull(controller){
      const offset=index*mixBlock;
      const link=relative('musique/vol01-hq/'+String(index++).padStart(3,'0')+'.part');
      const r=await fetch(link,{signal:cancel.signal,credentials:'omit',referrerPolicy:'no-referrer'});
      if(!r.ok)throw Error('Piste indisponible');
      const b=new Uint8Array(await r.arrayBuffer());
      if(b.byteLength!==Math.min(mixBlock,mixSize-offset))throw Error('Piste incomplète');
      if(cancel.signal.aborted)return;
      controller.enqueue(b.subarray(Math.max(0,from-offset),Math.min(b.length,to-offset+1)));
      if(offset+b.length>to)controller.close()
    },
    cancel(){cancel.abort()}
  });
  return new Response(stream,options)
}
self.addEventListener('fetch',event=>{
  const req=event.request,u=new URL(req.url);
  if((req.method==='GET'||req.method==='HEAD')&&u.href===mixAddress){
    event.respondWith(mixResponse(req));return
  }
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
