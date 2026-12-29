/* Codex · 2026-12-29 · responsive local gesture player */
window.riteScenes=Object.create(null);
window.riteGlow=g=>{
 const halos=new Map();
 function glow(x,y,r,col,a){
  if(!(r>.1&&a>.002))return;
  if(!halos.has(col)){
   let c=document.createElement('canvas');c.width=c.height=160;let p=c.getContext('2d'),z=p.createRadialGradient(80,80,0,80,80,80);
   for(let [t,o] of [[0,1],[.075,.77],[.20,.42],[.45,.16],[.72,.048],[1,0]]){p.globalAlpha=o;z.addColorStop(t,col+Math.round(255*o).toString(16).padStart(2,'0'))}
   p.globalAlpha=1;p.fillStyle=z;p.fillRect(0,0,160,160);halos.set(col,c)
  }
  let old=g.globalAlpha;g.globalAlpha=Math.min(a,1);g.drawImage(halos.get(col),x-r,y-r,2*r,2*r);g.globalAlpha=old
 }
 return glow
};
window.riteStart=function(layer,src,from,mode,label,ja,reduced,reveal){
 const canvas=layer.querySelector('canvas'),g=canvas.getContext('2d'),back=layer.querySelector('button');
 const node=(tag,name,text)=>{const e=document.createElement(tag);e.className=name;e.textContent=text;layer.append(e);return e};
 layer.classList.add('ritual');layer.setAttribute('aria-label',label);
 const title=node('span','riteTitle',label),hint=node('p','riteHint','');hint.setAttribute('role','status');
 back.textContent=ja?'戻る':'返回';back.dataset.cmd='again';back.setAttribute('aria-label',back.textContent);
 const skip=node('button','riteSkip',ja?'スキップ':'跳过');skip.hidden=true;
 canvas.setAttribute('role','button');canvas.setAttribute('tabindex','0');
 canvas.setAttribute('aria-keyshortcuts','Enter Space');canvas.focus({preventScroll:true});
 const ac=new AbortController(),on=(obj,k,fn)=>obj.addEventListener(k,fn,{signal:ac.signal});
 const ease=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
 const glow=window.riteGlow(g);
 let transfer=null,handoff=0;const preparing=mode===1||mode===6;
 let W,H,D,scene,id=null,fired=null,done=false,raf,start=performance.now(),last=start,closing=false,fadeIn,pressed=false;
 function setHint(zh,jp){const s=ja?jp:zh;if(hint.textContent!==s){hint.textContent=s;canvas.setAttribute('aria-label',s+(ja?'。Enterキーでも操作できます。':'。也可按回车键完成。'))}}
 function end(){
  if(done||closing)return;layer.style.removeProperty('--peak');done=true;skip.hidden=true;back.hidden=true;
  if(reduced){canvas.style.opacity='0';title.hidden=hint.hidden=true}
  reveal()
 }
 function complete(){
  if(fired!==null||closing)return;
  fired=performance.now();layer.classList.add('fulfilled');canvas.tabIndex=-1;canvas.setAttribute('aria-disabled','true');
  back.hidden=true;back.removeAttribute('data-cmd');if(!reduced){skip.hidden=false;skip.focus({preventScroll:true})}
  else requestAnimationFrame(end)
 }
 function cancel(){if(id!==null){id=null;if(fired===null)scene?.cancel()}}
 // The gesture still uses its original plane until its final frame.
 // Rebuild only the sky, never the gesture, score selection or the clock.
 let planeW81,planeH81,release81=null,resize81=false;
 function reproject81(){
  const {points,score}=release81;
  const scale=Math.min(W/planeW81,H/planeH81);
  const dx=(W-planeW81*scale)*.5,dy=(H-planeH81*scale)*.5;
  const seeds=W===planeW81&&H===planeH81?points:points.map(p=>({...p,
    x:dx+p.x*scale,y:dy+p.y*scale,vx:(p.vx||0)*scale,vy:(p.vy||0)*scale}));
  transfer=window.carryStars67({g,W,H,seeds,mode,score,glow})
 }
 function size(repaint=false){
  const w=layer.clientWidth,h=layer.clientHeight;if(w===W&&h===H)return;
  if(!w||!h||closing)return;
  if(fired!==null&&repaint!==true){resize81=true;return}
  if(fired===null)cancel();
  W=w;H=h;D=Math.min(2,devicePixelRatio||1,Math.sqrt(2750000/(W*H)));
  canvas.width=Math.round(W*D);canvas.height=Math.round(H*D);g.setTransform(D,0,0,D,0,0);
  if(fired!==null){if(release81)reproject81();return}
  planeW81=W;planeH81=H;
  const saved=scene?.savePouch?.();
  scene=window.riteScenes[mode]({ctx:g,W,H,src,ja,reduced,complete,setHint,glow});
  scene.resumePouch?.(saved);last=performance.now()
 }
 size();
 function frame(now){
  if(closing)return;
  if(resize81){resize81=false;size(true)}
  if(now-last>350){
   const lost=now-last-33;
   start+=lost;if(fired!==null)fired+=Math.max(0,now-Math.max(last,fired)-33)
  }
  let dt=Math.max(.001,Math.min(.055,(now-last)/1e3)),t=Math.max(0,(now-start)/1e3),f=fired===null?-1:Math.max(0,(now-fired)/1e3);last=now;
  if(done&&(reduced||preparing)||f>(transfer?handoff+transfer.duration:8.08)){layer.style.removeProperty('--peak');g.clearRect(0,0,W,H);if(!done)end();return}
  g.clearRect(0,0,W,H);g.save();
  if(!reduced&&t<(mode===3?.62:.45)&&!pressed){
   let u=ease(t/(mode===3?.62:.45)),x=from.x+from.width*.5,y=from.y+from.height*.5;
   const target=mode===8?.32*H:mode===3?.771*H:mode===5?.352*H:mode===7?.485*H-1.37*Math.min(.247*W,.125*H,122):H*.478;
   g.translate((x-W*.5)*(1-u),(y-target)*(1-u));canvas.style.opacity=.17+.83*u;
  }else canvas.style.opacity='1';
  // Draw the gesture and its continuation into the same backing store.
  if(!transfer||f<2.14){
   g.save();
   if(W!==planeW81||H!==planeH81){
    const fit=Math.min(W/planeW81,H/planeH81);
    g.translate((W-planeW81*fit)*.5,(H-planeH81*fit)*.5);g.scale(fit,fit)
   }
   scene.draw(reduced&&!pressed?0:t,dt,f);
   g.restore();
   if(f>.80&&!preparing){g.globalCompositeOperation='destination-in';g.globalAlpha=1-ease((f-.8)/1.34);g.fillStyle='#fff';g.fillRect(0,0,W,H)}
  }
  g.restore();
  if(preparing){
    if(f>=.81){end();return}
    raf=requestAnimationFrame(frame);return
  }
  if(f>=(mode===4?.64:.50)&&!reduced&&!transfer){
   const seeds=scene.emit(), score=window.stellarMotion(layer,mode);
   release81={points:(seeds||[]).map(p=>({...p})),score};
   reproject81();
   handoff=f
  }
  if(transfer)transfer(f-handoff);
  if(transfer&&f-handoff>transfer.duration-.86&&!done)end();
  if(!closing)raf=requestAnimationFrame(frame)
 }
 function pointer(e,what){
  if(closing||fired!==null||!e.isPrimary||e.button>0)return;
  if(what==='down'){if(id!==null)return;id=e.pointerId;canvas.setPointerCapture(id);pressed=true;canvas.style.cursor='grabbing'}
  if(id!==e.pointerId)return;e.preventDefault();
  if(what==='up'){id=null;canvas.style.cursor=''}
  scene[what](e.clientX,e.clientY)
 }
 for(const key of ['down','move','up'])on(canvas,'pointer'+key,e=>pointer(e,key));
 for(const key of ['lostpointercapture','pointercancel'])on(canvas,key,e=>{if(e.pointerId===id){cancel();canvas.style.cursor=''}});
 on(window,'blur',cancel);on(window,'resize',size);on(canvas,'contextmenu',e=>e.preventDefault());
 on(canvas,'keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(fired===null&&!e.repeat){cancel();pressed=true;scene.auto()}}});
 on(canvas,'click',e=>{if(e.detail===0&&fired===null){pressed=true;scene.auto()}});
 on(skip,'click',e=>{if(fired!==null){cancelAnimationFrame(raf);canvas.style.opacity='0';end()}});
 on(layer,'keydown',e=>{if(e.key!=='Tab')return;
  const all=Array.from(layer.querySelectorAll('button,[tabindex="0"]')).filter(b=>!b.hidden&&b.getClientRects().length);
  if(!all.length)return;const idx=all.indexOf(document.activeElement);if(idx<0||e.shiftKey&&idx===0||!e.shiftKey&&idx===all.length-1){e.preventDefault();all[e.shiftKey?all.length-1:0].focus({preventScroll:true})}
 });
 raf=requestAnimationFrame(frame);
 return function(){closing=true;cancel();cancelAnimationFrame(raf);ac.abort()}
};
