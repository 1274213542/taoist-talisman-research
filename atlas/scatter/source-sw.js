// Codex · Scope restricted to /scatter/. Only a prepared reader URL may take this path.
// Don't cache a navigation, a query, a back token, or a full-text search.
const root=self.registration.scope;
const bucket='scatter-read-v1:'+root;
const allowed=url=>{
 const u=new URL(url);
 if(u.origin!==location.origin)return false;
 const base=new URL('../',root).pathname;
 if(!u.pathname.startsWith(base))return false;
 const rel=u.pathname.slice(base.length);
 if(/^scatter\/plates\/[0-9a-f]{16}\.json$/.test(rel))return !u.search;
 if(rel==='scatter/index.html')return /^\?via=spirits&v=[\w-]+&lang=(zh|ja)&sky=(night|line)$/.test(u.search);
 return /^(scatter\/read\.js|paper98\.css|spirits-at\.(js|css))$/.test(rel)&&/^\?v=[\w-]+$/.test(u.search)
};
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.cache==='reload'||req.cache==='no-store'||!allowed(req.url))return;
 event.respondWith((async()=>{
   try{
     const cache=await caches.open(bucket),hit=await cache.match(req.url);
     if(hit?.ok){
       const age=Date.now()-Date.parse(hit.headers.get('date'));
       if(age>=-30000&&age<240000)return hit;
       await cache.delete(req.url)
     }
   }catch{}
   return fetch(req)
 })())
})
