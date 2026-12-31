/* Codex · ArcStage's luminous arc, attached to the live gallery rail.
   The unwrapped plate position is the only source of rotation. */
(()=>{
 const {abs,cos,sin,PI,min,max,round,sqrt}=Math;
 const unit=x=>min(1,max(0,x)),smooth=x=>(x=unit(x),x*x*(3-2*x));
 const tau=2*PI,quiet=matchMedia('(prefers-reduced-motion: reduce)');
 const paper=()=>['line','light','color'].includes(document.documentElement.dataset.draft55)
   ||document.documentElement.dataset.sky55==='light';
 const sky=['#cbebff','#91ccf6','#ffe0b5','#f3fcff'];
 const ink=['#325d90','#4a87ab','#97572c','#173a67'];
 let current;
 window.wishRing134=(rail,phase)=>{
   current?.stop();
   const make=()=>document.createElement('canvas');
   const plane=make(),bg=make(),g=plane.getContext('2d'),b=bg.getContext('2d');
   if(!g||!b)return;
   plane.className='wishRing134';plane.setAttribute('aria-hidden','true');rail.append(plane);
   let W=0,H=0,U=1,Y=0,bend=0,D=1,step=1,tone,colors,stars=[],glints=[];
   let clock=0,angle=phase,shown=phase,energy=0,last=0,raf=0,dead=false,dirty=true;
   const arc=q=>Y+bend*q*q;
   const gain=q=>(.14+.86*smooth((abs(q)-.034)/.34))*(1-smooth((abs(q)-.86)/.14));
   const alive=()=>rail.isConnected&&plane.parentNode===rail&&document.body.dataset.mode==='gallery';
   const blocked=()=>document.hidden||document.body.hasAttribute('data-inking')||document.body.classList.contains('acting');
   function spark(color) {
     const c=make();c.width=c.height=56;
     const p=c.getContext('2d'),h=p.createRadialGradient(28,28,0,28,28,28);
     h.addColorStop(0,color+'cc');h.addColorStop(.19,color+'52');h.addColorStop(.48,color+'1c');h.addColorStop(1,color+'00');
     p.fillStyle=h;p.fillRect(0,0,56,56);
     p.fillStyle=color;p.beginPath();p.moveTo(28,6);
     p.quadraticCurveTo(29,27,46,28);p.quadraticCurveTo(29,29,28,50);
     p.quadraticCurveTo(27,29,10,28);p.quadraticCurveTo(27,27,28,6);p.fill();
     return c
   }
   function size(){
     const rw=rail.clientWidth,rh=rail.clientHeight;
     if(!rw||!rh)return false;
     const low=innerHeight<=510&&innerWidth>innerHeight;
     const w=round(low?rw:min(innerWidth,max(rw*1.13,min(innerWidth,step*5.9))));
     const u=min(1.38,max(.73,min(innerHeight/830,innerWidth/(innerWidth<=760?390:1100))));
     // Reserve air below the unhovered, full-size plate even during a switch.
     // Use the stable layout boxes, not the moving canvas or its amount of ink.
     const caption=document.getElementById('caption');
     const foot=rh*(innerWidth<=760||low?1.026:1.057);
     const room=low||!caption?0:caption.offsetTop-rail.offsetTop-foot;
     const gap=low?min(16,rh*.078):room>0?min(38,room*.51,rh*.109):rh*.099;
     const curve=low?min(rh*.058,rw*.052):min(w*.102,rh*.29,118*u);
     const pad=round(min(92*u,max(31,rh*.29))),h=round(curve+2*pad+8);
     const d=min(2,devicePixelRatio||1,sqrt(1150000/(w*h)));
     plane.style.top=(round(foot+gap)-pad)+'px';
     dirty=false;
     if(W===w&&H===h&&D===d&&tone===paper()&&bend===curve&&U===u)return true;
     W=w;H=h;D=d;U=u;Y=pad;bend=curve;tone=paper();colors=tone?ink:sky;
     plane.style.width=W+'px';plane.style.height=H+'px';
     plane.width=bg.width=round(W*D);plane.height=bg.height=round(H*D);
     g.setTransform(plane.width/W,0,0,plane.height/H,0,0);
     b.setTransform(plane.width/W,0,0,plane.height/H,0,0);
     let seed=7210;
     const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
     // Cache subpixel grains once. No stroked path or filled ellipse.
     const n=round(min(13600,W*(low?9.5:12.8)));
     for(let i=0;i<n;i++){
       const q=r()*2-1,spread=r(),trail=(r()+r()+r()-1.5);
       const y=arc(q)+(1.15*U+spread**3*Y*.77)*trail+sin(q*7+.3)*U*3.2*spread;
       const k=(.33+r()**5*1.17)*U;
       b.fillStyle=colors[r()<.24?2:0];
       b.globalAlpha=(.24+.47*r())*(1-.75*spread)*gain(q)*(tone?.83:1);
       b.fillRect(W*.5*(1+q),y,k,k);
     }
     stars=[];glints=colors.map(spark);
     for(let i=0;i<min(735,max(125,round(W*.66)));i++){
       const z=r(),y=(r()-.5)*(r()**2*.95+.08)*Y;
       stars.push({p:r(),z,y,tw:r()*tau,r:(.49+1.27*r()**3)*U,
         pace:.19+.81*z*z,col:i%11===0?2:i%3===0?3:i%2,
         flare:i%17===0,stream:i%3===1});
     }
     return true
   }
   function draw(now){
     raf=0;
     if(dead)return;
     if(!alive()){stop();return}
     if(blocked()){last=0;return}
     if(dirty||tone!==paper()){if(!size())return}
     const still=quiet.matches;
     const dt=last?min(.09,max(0,(now-last)*.001)):0;
     const delta=angle-shown;
     if(!still&&!delta&&last&&now-last<32&&energy<.025){schedule();return}
     shown=angle;last=now;
     if(!still)clock+=dt;
     energy=still?0:max(energy*Math.exp(-5*dt),min(1,abs(delta)/max(.018,dt*1.9)));
     const t=still?0:clock,mid=W*.5;
     g.clearRect(0,0,W,H);g.globalAlpha=1;
     g.drawImage(bg,0,U*1.1*sin(.62*t),W,H);
     const pitch=min(.45,step/W);
     for(const s of stars){
       // Cylindrical wrap outside the visible falloff; fast grains follow the cards.
       const p=s.p+t*(.003+.006*s.z)-angle*pitch*s.pace;
       const q=2*(p-Math.floor(p))-1;
       const k=gain(q);if(k<.005)continue;
       const tw=.5+.5*sin(t*(.62+s.z*1.4)+s.tw);
       const y=arc(q)+s.y*(.36+.64*smooth(abs(q)*2.25))+sin(t*.73+s.tw)*U*(1.4+2*s.z)-
         (s.stream?energy*U*(4+13*s.z)*(.64+.36*cos(s.tw+q*5)):0);
       const x=mid*(1+q),r=s.r*(1+.36*energy);
       const a=k*min(1,(.32+.56*tw+.25*energy)*(tone?.91:1));
       g.globalAlpha=a;g.fillStyle=colors[s.col];
       if(s.flare){
         const R=(5+6*tw+3*energy)*U;
         g.drawImage(glints[s.col],x-R,y-R,2*R,2*R);
       }
       g.fillRect(x-r*.5,y-r*.5,r,r);
     }
     if(!still)schedule()
   }
   function schedule(){if(!raf&&!dead&&!document.hidden)raf=requestAnimationFrame(draw)}
   function resize(sp){step=sp||step;dirty=true;schedule()}
   function move(x){if(angle===x)return;angle=x;schedule()}
   const watch=new MutationObserver(()=>{if(!alive()){stop();return}schedule()});
   watch.observe(document.body,{attributes:true,attributeFilter:['data-mode','data-inking','class']});
   watch.observe(document.documentElement,{attributes:true,attributeFilter:['data-sky55','data-draft55']});
   watch.observe(rail.parentNode,{childList:true});
   const wake=()=>{last=0;energy=0;dirty=true;schedule()};
   const hooks=[[window,'resize'],[document,'visibilitychange'],[window,'pageshow'],[quiet,'change']];
   for(const [obj,name] of hooks)obj.addEventListener?.(name,wake);
   function stop(){
     if(dead)return;
     dead=true;watch.disconnect();cancelAnimationFrame(raf);
     for(const [obj,name] of hooks)obj.removeEventListener?.(name,wake);
     plane.remove();stars=[];glints=[];plane.width=bg.width=1;
     if(current?.stop===stop)current=null
   }
   current={move,resize,stop};return current
 };
})();

/* Codex · 2026-12-30. Unwrapped arc and touch detents. */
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
  t.ring134?.resize(t.step);
  t.small=matchMedia('(max-width:760px), (max-height:510px) and (orientation:landscape)').matches;
 }
 function draw(t,x){
  t.x=x;
  t.ring134?.move(x);
  const n=t.items.length,side=t.small?1:2,edge=min(n/2,side+(t.small?.60:.50));
  for(let i=0;i<n;i++){
   const b=t.items[i],st=b.style;
   const p=wrap(i-x,n),d=abs(p),atTie=d===n/2;
   if(n>2&&(d>=edge||atTie)){
    if(st.display!=='none'){
     st.display='none';st.pointerEvents='none';st.visibility='hidden';st.opacity='0';st.willChange='auto';
    }
    continue
   }
   const exit=n===2?1:1-smooth((d-min(side,edge-.38))/(edge-min(side,edge-.38)));
   const focus=smooth(d),outer=smooth(d-1);
   const scale=(1+(t.small?.052:.114)*(1-focus))*(1-.319*min(1,d)**1.36-.173*clamp(d-1));
   const curve=p*(1-.034*d)*(t.small?1.05:1);
   const tilt=(t.small?13.2:14.1)*p;
   const blur=(t.hover===b?.12:1)*(.29*focus+.48*outer);
   const h=t.hover===b?.31:0;
   const opacity=(1-(.745-h)*Math.pow(clamp(d/2),.52))*exit;
   if((t.drag||t.raf)&&!b.firstChild&&exit>.03)t.rail.warm65?.(b,i);
   st.zIndex=String(1000-round(d*100));
   st.transition='none';st.display='flex';st.visibility='visible';
   st.pointerEvents=exit>.48?'auto':'none';
   st.willChange=t.raf||t.drag?'transform,opacity':'auto';
   st.transform='translate3d(calc(-50% + '+(t.step*curve).toFixed(3)+'px),'+
    (-50+(t.small?19:12.8)*d**1.76).toFixed(3)+'%,0) rotateZ('+tilt.toFixed(3)+'deg) scale('+
    (scale*(1-(t.small?.17:.125)*min(1.6,d))).toFixed(5)+','+scale.toFixed(5)+')';
   st.filter=d<.012?'drop-shadow(0 0 13px #a3edea35)':'blur('+blur.toFixed(2)+'px)';
   st.opacity=String(clamp(opacity));
  }
 }
 function track(rail,list,index){
  let t=tracks.get(rail);
  if(t&&t.items.length===list.length&&t.items[0]===list[0])return t;
  if(t){cancelAnimationFrame(t.raf);t.observer?.disconnect();t.ring134?.stop()}
  t={rail,items:Array.from(list),x:index,notch:index,raf:0,drag:false,hover:null};
  if(!tracks.has(rail)){
   for(let type of ['pointerover','pointerout'])rail.addEventListener(type,e=>{
    if(e.pointerType!=='mouse')return;
    let state=tracks.get(rail);
    let target=(type==='pointerover'?e.target:e.relatedTarget)?.closest?.('.plate');
    if(!state||state.hover===target)return;
    state.hover=target;draw(state,state.x)
   })
  }
  t.ring134=window.wishRing134?.(rail,index);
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
 // Detents belong to the unwrapped rail, not to pointerup or the caption.
 function mark65(t,x){
  if(t.items.length<2)return;
  const j=x>t.notch?Math.floor(x+.10):Math.ceil(x-.10);
  if(j===t.notch)return;
  const diff=j-t.notch;
  t.notch=j;
  if(motion.matches||t.silent)return;
  if(t.touch&&typeof navigator!=='undefined'){
   // Coalesced moves can cross more than one mark in a single frame.
   const count=abs(diff);
   try{navigator.vibrate?.(count===1?8:Array.from({length:2*count-1},(_,i)=>i%2?36:8))}catch{}
  }
 }
 function clearOpen65(t){
  if(!t.wings)return;
  t.wings.forEach(a=>a.cancel());t.wings=null
 }
 function unfold65(t){
  if(motion.matches||t.items.length<2)return;
  t.wings=[];
  t.items.forEach((b,i)=>{
   const p=wrap(i-t.x,t.items.length);
   if(!p||b.style.display==='none'||!b.animate)return;
   t.wings.push(b.animate([
    {translate:(-.33*p*t.step)+'px 10px',rotate:(-6*p)+'deg'},
    {translate:'0 0',rotate:'0deg'}],
    {duration:640,delay:45*abs(p),easing:'cubic-bezier(.18,.71,.24,1)',fill:'backwards'}))
  })
 }
 const slip=(t,px)=>max(-4.4,min(4.4,px/max(1,t.pitch||t.step)));
 window.drag65=(rail,list,index,px,touch=false)=>{
  if(list.length<2)return;
  const t=track(rail,list,index);
  if(!t.drag){
   window.dust123?.clear();clearOpen65(t);t.origin=t.x;t.drag=true;t.pitch=t.step;t.touch=touch;t.silent=false;
   rail.dataset.drag65='1';
  }
  cancelAnimationFrame(t.raf);t.raf=0;t.hover=null;
  const x=t.origin-slip(t,px);draw(t,x);mark65(t,x)
 };
 window.land65=(rail,index,cancel=false)=>{
  const t=tracks.get(rail);
  if(!t?.drag)return index;
  const i=round(t.origin),d=t.x-i;
  t.goal=cancel?round(t.x):abs(d)>.23&&abs(d)<.65?i+Math.sign(d):round(t.x);
  t.silent=cancel;
  return t.goal
 };
 window.glide65=(rail,list,from,to,px=0,immediate=false)=>{
  const n=list.length;
  if(!n)return;
  const t=track(rail,list,from);
  cancelAnimationFrame(t.raf);t.raf=0;
  clearOpen65(t);
  const start=t.x,drag=t.drag&&t.goal!=null;
  const relative=wrap(to-from,n),direct=from+n*round((start-from)/n)+relative;
  const dest=drag?t.goal:abs(direct-start)<=n/2?direct:to+n*round((start-to)/n);
  if(!drag){t.touch=false;t.silent=false}
  t.goal=null;t.drag=false;t.hover=null;delete rail.dataset.drag65;
  const distance=dest-start;
  const glimmer=drag?!t.silent&&dest!==round(t.origin):!immediate&&abs(distance)>.13;
  if(glimmer||immediate)window.dust123?.clear();
  function frame(x){draw(t,x);if(!immediate)mark65(t,x)}
  function finish(){
   t.raf=0;frame(dest);t.notch=dest;t.touch=false;t.silent=false;
   if(glimmer&&!motion.matches&&rail.isConnected)window.dust123?.dust(t.items[(dest%n+n)%n]);
  }
  if(immediate||motion.matches||n<2||abs(distance)<.003){finish();if(immediate)unfold65(t);return}
  const duration=(drag?300:350)+min(670,560*Math.sqrt(abs(distance)));
  const begin=performance.now();
  function next(now){
   if(!rail.isConnected)return;
   const u=clamp((now-begin)/duration);
   if(u>=1||motion.matches){finish();return}
   const e=1-(1-u)**3*(1+(drag?1.7:3)*u);
   t.raf=requestAnimationFrame(next);
   frame(start+distance*e)
  }
  next(begin)
 };
})();
