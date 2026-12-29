/* Codex · 2026-12-29. An unwrapped focal position keeps the seam out of view. */
(() => {
 const tracks=new WeakMap(), {abs,min,max,exp,cos,sin,round}=Math;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const wrap=(v,n)=>{v%=n;return v>n/2?v-n:v< -n/2?v+n:v};
 const clamp=v=>min(1,max(0,v));
 const smooth=v=>(v=clamp(v),v*v*(3-2*v));
 function measure(t){
  const r=t.rail;
  let probe=document.createElement('span');
  probe.style.cssText='position:absolute;visibility:hidden;pointer-events:none;height:0;width:var(--step);top:0;left:0';
  r.appendChild(probe);
  t.step=probe.getBoundingClientRect().width||r.clientWidth*.3||100;
  probe.remove();
  t.small=matchMedia('(max-width:760px), (max-height:510px) and (orientation:landscape)').matches;
 }
 function draw(t,x){
  t.x=x;
  const n=t.items.length,side=t.small?1:2,edge=min(n/2,side+.83);
  for(let i=0;i<n;i++){
   const b=t.items[i],st=b.style;
   const p=wrap(i-x,n),d=abs(p),atTie=d===n/2;
   if((d>=edge||atTie)&&!(n===2&&atTie)){
    if(st.display!=='none'){
     st.display='none';st.pointerEvents='none';st.visibility='hidden';st.opacity='0';st.willChange='auto';
    }
    continue
   }
   const exit=n===2?1:1-smooth((d-min(side,edge-.38))/(edge-min(side,edge-.38)));
   const focus=smooth(d),outer=smooth(d-1);
   const scale=1-.264*focus-.206*outer;
   const curve=p*(1-.031*d*d);
   const tilt=p*(18.2-2.7*d);
   const blur=(t.hover===b?.19:1)*(.82*focus+1.14*outer);
   const h=t.hover===b?.17:0;
   const opacity=(1-(.42-h)*focus-.303*outer)*exit;
   st.transition='none';st.display='flex';st.visibility='visible';
   st.pointerEvents=exit>.48?'auto':'none';
   st.willChange=t.raf||t.drag?'transform,opacity':'auto';
   st.transform='translate3d(calc(-50% + var(--step) * '+curve.toFixed(5)+'),'+
    (-50+5.1*focus+6.1*outer).toFixed(3)+'%,0) perspective(780px) rotateY('+
    (-tilt).toFixed(3)+'deg) rotateZ('+(3.45*p).toFixed(3)+'deg) scale('+scale.toFixed(5)+')';
   st.filter=d<.012?'drop-shadow(0 0 13px #a3edea35)':'blur('+blur.toFixed(2)+'px)';
   st.opacity=String(clamp(opacity));
  }
 }
 function track(rail,list,index){
  let t=tracks.get(rail);
  if(t&&t.items.length===list.length&&t.items[0]===list[0])return t;
  if(t){cancelAnimationFrame(t.raf);t.observer?.disconnect()}
  t={rail,items:Array.from(list),x:index,raf:0,drag:false,hover:null};
  if(!tracks.has(rail)){
   for(let type of ['pointerover','pointerout'])rail.addEventListener(type,e=>{
    if(e.pointerType!=='mouse')return;
    let state=tracks.get(rail);
    let target=(type==='pointerover'?e.target:e.relatedTarget)?.closest?.('.plate');
    if(!state||state.hover===target)return;
    state.hover=target;draw(state,state.x)
   })
  }
  tracks.set(rail,t);measure(t);
  if('ResizeObserver' in window){
   t.observer=new ResizeObserver(()=>{
    if(!rail.isConnected){t.observer.disconnect();return}
    measure(t);draw(t,t.x)
   });
   t.observer.observe(rail)
  }
  return t
 }
 // Near the centre one CSS pixel moves the plate by one pixel. Limit a single flick to one neighbour.
 function slip(t,px){
  let d=abs(px)/t.step;
  return Math.sign(px)*(d<=.75?d:.75+.25*(1-exp(-4*(d-.75))))
 }
 window.drag65=(rail,list,index,px)=>{
  if(!list.length)return;
  const t=track(rail,list,index);
  if(!t.drag){t.origin=t.x;t.drag=true}
  cancelAnimationFrame(t.raf);t.raf=0;t.hover=null;
  draw(t,list.length===1?index:t.origin-slip(t,px))
 };
 window.glide65=(rail,list,from,to,px=0,immediate=false)=>{
  const n=list.length;
  if(!n)return;
  const t=track(rail,list,from);
  cancelAnimationFrame(t.raf);t.raf=0;
  const base=from+n*round((t.x-from)/n);
  const delta=wrap(to-from,n);
  const start=t.drag?t.x:base+(px?-slip(t,px):wrap(t.x-base,n));
  const dest=base+delta;
  const distance=dest-start;
  t.drag=false;t.hover=null;
  if(immediate||motion.matches||n<2||abs(distance)<.003){draw(t,to);return}
  const duration=285+min(340,225*Math.sqrt(abs(distance)));
  const begin=performance.now();
  function next(now){
   if(!rail.isConnected)return;
   const u=clamp((now-begin)/duration);
   if(u>=1||motion.matches){t.raf=0;draw(t,to);return}
   // A single damped overshoot, followed by a stable landing.
   const e=1-(cos(4.35*u)+1.16*sin(4.35*u))*exp(-5.3*u);
   t.raf=requestAnimationFrame(next);
   draw(t,start+distance*(e+(1-e)*smooth((u-.71)/.29)))
  }
  next(begin)
 };
})();
