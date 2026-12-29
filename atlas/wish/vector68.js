/* Codex · 2026-12-29. No remote inference, no input or embedding retained to disk. */
(()=>{
 const source74=new URL('local68.js',document.currentScript?.src||document.baseURI).href;
 function workerBoot74(src){
  // The distribution is a classic script that calls window.createEncoder68(string).
  // Limit that alias to envelope evaluation, so the runtime detects a real worker.
  self.window={createEncoder68(code){
   delete self.window;
   const blob=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
   try{importScripts(blob)}finally{URL.revokeObjectURL(blob)}
  }};
  try{
   importScripts(src);
   if(typeof self.onmessage!=='function')throw Error('encoder bootstrap');
  }catch(e){
   delete self.window;
   self.postMessage({id:0,error:String(e.message||'local68').slice(0,240)})
  }
 }
 let instance,worker,idx=0;
 const pending=new Map();
 function start(){
  if(instance)return instance;
  instance=new Promise((resolve,reject)=>{
   let uri,tag,failed=false;
   function cleanup(){
    if(uri){URL.revokeObjectURL(uri);uri=null}
    if(tag){tag.remove();tag=null;delete window.createEncoder68}
   }
   function fail(msg){
    if(failed)return;
    failed=true;cleanup();
    const e=Error(String(msg||'encoder unavailable'));
    worker?.terminate();worker=null;reject(e);
    for(const {no} of pending.values())no(e);
    pending.clear();instance=null
   }
   function run(code){
    try{
     uri=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
     worker=new Worker(uri);
     worker.onerror=e=>{e.preventDefault();fail(e.message)};
     worker.onmessageerror=()=>fail('encoder response');
     worker.onmessage=({data:{id,info,rows,error}})=>{
      if(failed)return;
      if(id===0){cleanup();if(error)fail(error);else resolve(info);return}
      const item=pending.get(id);pending.delete(id);if(!item)return;
      if(error)item.no(Error(error));else item.yes(rows)
     };
     worker.postMessage({id:0})
    }catch(e){fail(e.message)}
   }
   if(typeof Worker==='undefined'){fail('Worker unavailable');return}
   if(location.protocol==='file:'){
    tag=document.createElement('script');
    window.createEncoder68=run;
    tag.src=source74;tag.onerror=()=>fail('local68');document.head.append(tag)
   }else{
    run('('+workerBoot74.toString()+')('+JSON.stringify(source74)+')')
   }
  });
  const current=instance;current.catch(()=>{if(instance===current)instance=null});return current
 }
 async function embed(input){
  await start();
  return new Promise((yes,no)=>{
   const id=++idx;pending.set(id,{yes,no});
   try{worker.postMessage({id,input})}catch(e){pending.delete(id);no(e)}
  })
 }
 window.localSemantic68={start,embed}
})();
