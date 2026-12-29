/* Codex · 2026-12-29. No remote inference, no input or embedding retained to disk. */
(()=>{
 let instance,worker,idx=0;
 const pending=new Map();
 function start(){
  if(instance)return instance;
  instance=new Promise((resolve,reject)=>{
   const tag=document.createElement('script');
   function fail(msg){const e=Error(String(msg));reject(e);for(const {no} of pending.values())no(e);pending.clear();worker?.terminate()}
   window.createEncoder68=code=>{
    const uri=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
    worker=new Worker(uri);
    worker.onerror=e=>fail(e.message);
    worker.onmessage=({data:{id,info,rows,error}})=>{
     if(id===0){URL.revokeObjectURL(uri);delete window.createEncoder68;tag.remove();if(error)fail(error);else resolve(info);return}
     const item=pending.get(id);pending.delete(id);if(!item)return;
     if(error)item.no(Error(error));else item.yes(rows)
    };
    worker.postMessage({id:0})
   };
   tag.src='local68.js';tag.onerror=()=>fail('local68');document.head.append(tag)
  });return instance
 }
 async function embed(input){
  await start();
  return new Promise((yes,no)=>{const id=++idx;pending.set(id,{yes,no});worker.postMessage({id,input})})
 }
 window.localSemantic68={start,embed}
})();
