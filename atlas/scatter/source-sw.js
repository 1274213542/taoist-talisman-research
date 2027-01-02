// Codex · 2027-01-02. Only the public, versioned catalogue URLs can be shared.
// The reader may navigate while Safari is still fetching a suggestion.
const root=self.registration.scope;
const bucket='scatter-read-v1:'+root;
const jobs=new Map();
function allowed(url){
 const u=new URL(url);
 if(u.origin!==location.origin||u.hash||u.username||u.password)return false;
 const base=new URL(root).pathname;
 if(!u.pathname.startsWith(base))return false;
 const file=u.pathname.slice(base.length);
 return /^plates\/[0-9a-f]{16}\.json$/.test(file)?!u.search:
   file==='index.html'&&/^\?via=spirits&v=[\w-]+&lang=(zh|ja)&sky=(night|line)$/.test(u.search)
}
async function saved(url){
 try{
  const c=await caches.open(bucket),r=await c.match(url);
  if(r?.ok){
    const age=Date.now()-Date.parse(r.headers.get('date'));
    if(age>=-30000&&age<240000)return r;
    await c.delete(url)
  }
 }catch{}
}
async function store(url,response){
 if(!response||!response.ok||response.redirected||/no-store/i.test(response.headers.get('cache-control')||''))return;
 const c=await caches.open(bucket);
 await c.put(url,response);
 const keys=await c.keys();
 await Promise.all(keys.slice(0,Math.max(0,keys.length-12)).map(k=>c.delete(k)))
}
self.addEventListener('message',event=>{
 const url=event.data?.atlasPlateBD;
 if(typeof url!=='string'||!allowed(url)||jobs.has(url)||jobs.size>=8)return;
 const job=(async()=>{
  const existing=await saved(url);
  if(existing)return existing;
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),12000);
  let r;
  try{
    r=await fetch(url,{credentials:'same-origin',priority:'low',redirect:'error',signal:ctrl.signal});
    if(!r.ok)throw Error('miss');
    // Resolve only when the response body is available, so the navigation timeout covers stalled bodies.
    await r.clone().arrayBuffer()
  }finally{clearTimeout(timer)}
  return r
 })();
 jobs.set(url,job);
 event.waitUntil(job.then(r=>store(url,r.clone())).catch(()=>{}).finally(()=>jobs.delete(url)))
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 // WebKit can preserve the fragment on a navigation request. Fragments are local only.
 const url=new URL(req.url);url.hash='';
 if(req.method!=='GET'||req.cache==='reload'||req.cache==='no-store'||!allowed(url.href))return;
 event.respondWith((async()=>{
   try{
     const pending=jobs.get(url.href);
     if(pending){
       // Never leave an intentional navigation waiting indefinitely for a speculative request.
       let timer;
       try{
         const r=await Promise.race([pending,new Promise(resolve=>{timer=setTimeout(resolve,1250)})]);
         if(r)return r.clone()
       }finally{clearTimeout(timer)}
       return fetch(req)
     }
     const hit=await saved(url.href);
     if(hit)return hit
   }catch{}
   return fetch(req)
 })())
})
