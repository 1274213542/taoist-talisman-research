/* Codex · 2026-12-29. A kinetic score alters existing particles, never the subject.
   All coordinates are CSS pixels. Every trace has the gesture's actual position and
   tangent at time zero. Children are born on a trace and only gradually drift off. */
(()=>{
 const {sin,cos,PI,hypot,max,min,exp,sqrt,pow}=Math, tau=PI*2;
 const cl=x=>min(1,max(0,x)), s=x=>(x=cl(x),x*x*(3-2*x));
 // Tangential drift, inclination, depth, curvature, time dispersion, lift, air current.
 const profiles=[
  ['burst',0,0,1,0,.09,0,0],['bolides',-.28,-.5,.93,.18,.49,.12,-.29],
  ['whorl',2.67,-.55,.55,1.34,.26,.02,0],['drift',-.46,.17,1,.5,.54,.26,.13],
  ['sidereal',-1.93,.29,.31,.73,.15,.01,0],['tide',.56,-.13,.83,1,.48,.12,-.20],
  ['cascade',-.69,-.72,.78,.12,.71,-.21,.12],['corona',.17,.39,.94,.24,.24,.03,0],
  ['levitate',1.28,1.29,.38,1.16,.3,.14,.06],['binary',-1.94,-.29,.71,.54,.24,.02,0],
  ['swell',.92,.26,.68,.37,.61,.018,.14],['far',-.18,-.19,1,.66,.36,.026,.03]
 ].map(([id,spin,axis,squash,curl,lag,lift,wind],i)=>({id,i,spin,axis,squash,curl,lag,lift,wind}));
 const key='atlas.sky.motion.72';
 let deck={};try{deck=JSON.parse(localStorage.getItem(key))||{}}catch{}
 window.stellarMotion=(layer,mode)=>{
   let bag=deck.bag;
   if(!Array.isArray(bag)||!bag.length||bag.some(v=>!profiles[v])||new Set(bag).size!==bag.length){
     bag=profiles.map(p=>p.i);deck.bag=bag;
   }
   const first=[0,8,4,7,2,1,11,9,5][mode],idx=bag.indexOf(first);
   const choices=bag.filter(i=>i!==deck.last);
   // Each method has its own first movement. Repeats draw from the unused scores.
   const which=idx>=0 && !deck.used?.includes(mode) && first!==deck.last?first:choices[Math.floor(Math.random()*choices.length)]??bag[0];
   deck.used=[...new Set([...(deck.used||[]),mode])];deck.last=which;bag.splice(bag.indexOf(which),1);
   try{localStorage.setItem(key,JSON.stringify(deck))}catch{}
   const score=profiles[which];layer.dataset.coda=score.id;
   return {...score,jitter:Math.random()}
 };
})();
/* Codex · 2026-12-29. Each branch inherits its source position, time and tangent.
   All offsets are world units relative to the plane of the gesture, not screen radii. */
(()=>{
 const {cos,sin,abs,min,max,hypot,sqrt,exp,PI}=Math,T=2*PI;
 const sat=x=>min(1,max(0,x)),smooth=x=>(x=sat(x),x*x*(3-2*x));
// Codex · 2026-12-29. Cached point spread functions, in linear depth bins.
function optics79(){
 const rgb=[[162,195,255],[218,231,255],[190,178,238],[250,185,125],[139,171,211]];
 const sprites=[];
 function spot(col,blur,kind=0){
  const k=col+5*blur+25*kind;if(sprites[k])return sprites[k];
  const im=document.createElement('canvas'),n=kind?128:64;im.width=im.height=n;
  const a=im.getContext('2d'),mid=n/2,ring=blur/4;
  const ink=(c,x)=>'rgba('+c.join(',')+','+x+')';
  const tone=rgb[col],hot=tone.map(v=>Math.min(255,v+76*(1-ring)));
  const j=a.createRadialGradient(mid,mid,0,mid,mid,mid);
  for(const [r,c,b] of [[0,hot,1],[.065+.24*ring,hot,.93-.42*ring],[.123+.28*ring,tone,.5-.17*ring],[.22+.26*ring,tone,.18],[.46+.26*ring,tone,.043],[.76+.13*ring,tone,.013],[1,tone,0]])j.addColorStop(r,ink(c,b));
  a.fillStyle=j;a.fillRect(0,0,n,n);
  if(kind){
    a.translate(mid,mid);a.globalCompositeOperation='lighter';
    for(let i=0;i<4;i++){
      a.save();
      const streak=a.createLinearGradient(-mid,0,mid,0);
      for(const [x,b]of [[0,0],[.21,.065],[.39,.30],[.5,1],[.61,.30],[.79,.065],[1,0]])streak.addColorStop(x,ink(tone,b));
      a.fillStyle=streak;a.globalAlpha=i<2?.92:.17;
      a.fillRect(-mid,-.88,n,1.76);
      a.fillStyle=j;a.scale(1,.062);a.translate(-mid,-mid);
      a.globalAlpha=i<2?.89:.16;a.fillRect(0,0,n,n);a.restore();
      a.rotate(i===0||i===2?Math.PI/2:Math.PI/4)
    }
  }
  return sprites[k]=im
 }
 return spot
}
// Codex · Only loaded when a wish is selected. Feather the emitting texture
// before adding it to a transparent canvas: RGB black is not zero coverage.
const volume79=(()=>{
 let cache;
 // Each slice is prepared during the existing calligraphy and seal sequence.
 function* atlas({fields,islands,spot}){
  // Snapshot each finished slice ahead of use, where supported. The canvas
  // remains a fallback when the platform cannot allocate another bitmap.
  const publish=(arr,im)=>{
    const n=arr.push(im)-1;
    if(typeof createImageBitmap==='function'){
      try{createImageBitmap(im).then(tex=>{arr[n]=tex}).catch(()=>{})}catch{}
    }
  };
  let seed=737329;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const dev=()=>random()+random()+random()-1.5;
  // Clumped knots, inter-arm stars and small oblique, dusty galaxies.
  for(let layer=0;layer<3;layer++){
    const K=layer===0?1200:layer===1?1016:896;
    const im=document.createElement('canvas');im.width=im.height=K;
    const a=im.getContext('2d');a.globalCompositeOperation='lighter';
    function spr(px,py,sz,col,alpha,flare=0){
      a.globalAlpha=sat(alpha);a.drawImage(spot(col,0,flare),px-sz,py-sz,sz*2,sz*2)
    }
    for(let i=0;i<(layer===0?6900:2600);i++){
     if(i>0&&i%1400===0)yield 0;
     const theta=random()*T,tint=random(),k=random(),r=(.033+random()**.69*.48);
     const x=.5+cos(theta)*r,y=.5+sin(theta)*r;
     const op=(1-smooth((r-.32)/.18))*(.20+.72*k**1.8);
     const rad=(.73+2.27*k**3+3.6*k**24)*(1+.13*layer);
     if(op>.01)spr(x*K,y*K,rad,tint<.32?3:tint<.56?0:1,op)
    }
    const expanse=layer===2?.38:.285;
    for(let j=0;j<(layer===0?47:layer===1?19:9);j++){
      const f=random()*T,l=random()**.56*expanse;
      const ox=(.5+l*cos(f))*K,oy=(.5+sin(f)*l*.81-l*.19*cos(f))*K;
      const scale=(.008+.057*random()**2)*K,warm=random()<.44,rot=random()*T;
      spr(ox,oy,scale*3,warm?3:0,.052);
      for(let i=0;i<93;i++){
       const dx=dev()*scale,dy=dev()*.56*scale;
       const k=random(),col=random()<.68?(warm?3:0):1;
       spr(ox+cos(rot)*dx-sin(rot)*dy,oy+sin(rot)*dx+cos(rot)*dy,.69+k*k*3,col,.22+k*.49)
      }
    }
    publish(fields,im);yield 0
  }
  // Fine spiral knots are built from star samples, with dust between the arms.
  yield 0;
  for(let j=0;j<6;j++){
    const im=document.createElement('canvas');im.width=im.height=144;
    const a=im.getContext('2d');a.globalCompositeOperation='lighter';a.translate(72,72);a.rotate(random()*3.14);a.scale(1,.28+random()*.61);
    const dir=random()<.5?-1:1,knot=2+(j%3);
    for(let i=0;i<2340;i++){
      const r=(random()**1.3)*63,arm=i%knot,theta=T*arm/knot+dir*4.3*Math.log(1+.034*r)+dev()*.78;
      const k=random(),c=r<23?3:(i%2?0:1),x=cos(theta)*r,y=sin(theta)*r;
      const size=.67+k*k*4;
      a.globalAlpha=(.2+.45*k)*(.98-smooth(r/71));
      a.drawImage(spot(c,0),x-size,y-size,2*size,2*size)
    }
    a.globalAlpha=.7;a.drawImage(spot(3,1),-24,-26,48,52);publish(islands,im);yield 0
  }

 }
 function prepare(opt){
  const it=atlas(opt);
  function step(){if(!it.next().done)requestAnimationFrame(step)}
  requestAnimationFrame(step)
 }
 function haze(im){
   let n=im.naturalWidth,c=document.createElement('canvas');c.width=c.height=n;
   const a=c.getContext('2d'),m=n*.5,j=a.createRadialGradient(m,m,0,m,m,m);
   a.drawImage(im,0,0);a.globalCompositeOperation='destination-in';
   for(let [r,k] of [[0,1],[.32,.99],[.53,.87],[.68,.52],[.84,.115],[.97,0],[1,0]])j.addColorStop(r,'rgba(0,0,0,'+k+')');
   a.fillStyle=j;a.fillRect(0,0,n,n);return c
 }
 return ()=>{
   if(!cache){
     const load=(key,name)=>{const im=new Image();im.decoding='async';im.onload=()=>{
       cache[key]=key==='far'?haze(im):im;cache[key+'Start']=performance.now()
     };im.src=name};
     cache={far:null,dust:null,fields:[],islands:[],spot:optics79()};prepare(cache);
     load('far','veil-fb92410d3de9d9.jpg');load('dust','column-b7d87e30615078.webp');
   }
   return cache
 }
})();
 window.warmVolume79=volume79;
 const palettes=[
 ['#bcf9ff','#85bbff','#e2c1ff','#ffd4cd'],['#e7ffff','#87c9f4','#b8b6fa','#76f2ff'],
 ['#bfabff','#8fd9ff','#ffd4fa','#aec3ff'],['#fee8cd','#ffa995','#a8ccff','#ffddfc'],
 ['#8dd5f3','#f9e1ff','#baa5ff','#779cfa'],['#edffff','#abffe4','#77d4fe','#d2dcff'],
 ['#ffe4c9','#ffb7a6','#fee4ec','#a6abff'],['#f3c3ff','#ffb3db','#f7e3c4','#b4b3ff'],
 ['#aeffed','#fff3c3','#bfb6ff','#addef7'],['#ffbaca','#fbdec6','#85edff','#8eafff'],
 ['#cbacff','#88d5ff','#faa9ce','#fff5f6'],['#d4faff','#99beff','#76a3fe','#fefafa']
 ];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 window.carryStars67=function({g,W,H,seeds,mode,score,glow}){
  if(!seeds?.length)throw Error('Missing traces '+mode);
  const {i:id,jitter,spin,axis,curl,wind,lag,lift}=score,C=palettes[id],glyph=window.codeSky.glyph;
  const liquid=mode===5||mode===8,fire=mode===0,knot=mode===2;
  const D=hypot(W,H)*.52,F=D*1.32,S=min(W,H),dpr=min(1.35,max(.86,S/485));
  const fadeIn=liquid?.38:fire?.51:.33,peak=[1.66,1.86,1.83,1.61,1.71,1.89,1.9,1.91,1.76,1.72,1.86,1.54][id];
  let state=(3547948+id*107+mode*411+(jitter*94917|0))>>>0;
  const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const dev=()=>random()+random()+random()-1.5;
  const sources=seeds.filter(k=>Number.isFinite(k.x+k.y+k.vx+k.vy));
  const count=sources.length, mean=k=>sources.reduce((a,p)=>a+p[k],0)/count;
  const x0=mean('x'),y0=mean('y'),vx0=mean('vx'),vy0=mean('vy');
  const focusX=min(.69*W,max(W*.31,x0+vx0*.07)),focusY=min(.68*H,max(H*.29,y0+vy0*.09));
  // Irregular jets with out-of-plane directions. Some curve behind the origin.
  const jets=Array.from({length:43},(_,i)=>{
   const u=i<6?.78+random()*.21:2*random()-1,phi=random()*T,r=sqrt(1-u*u);
   return [cos(phi)*r,sin(phi)*r,u,.12+.46*random(),random()]
  });
  const swatches=new Map();
  function transition(warm,c){
    if(!warm)return null;
    const key=warm+c;
    if(!swatches.has(key)){
      swatches.set(key,Array.from({length:32},(_,k)=>'#'+[1,3,5].map(j=>{
        const a=parseInt(warm.slice(j,j+2),16),b=parseInt(c.slice(j,j+2),16);
        return Math.round(a+(b-a)*k/31).toString(16).padStart(2,'0')
      }).join('')))
    }
    return swatches.get(key)
  }
  const n=max(count,W<710?2050:3410);
  const ps=Array.from({length:n},(_,i)=>{
   const p=sources[i%count],main=i<count,k=random(),j=random(),z=random(),b=random(),m=random(),a=random()*T;
   const [tx,ty,tz,width,heat]=jets[(random()*jets.length)|0];
   const free=i%4===0,theta=free?random()*T:Math.atan2(ty,tx)+width*dev();
   let dz=free?z*2-1:tz+dev()*width;
   dz=max(-.998,min(.998,dz));
   let dr=sqrt(1-dz*dz),dx=dr*cos(theta),dy=dr*sin(theta);
   const sign=i%2?1:-1,band=i%3,eddy=sin(a*2)*.37;
   switch(id){
    case 1: dx=dx*.58-.26;dy=dy*.48-.52*k;break;
    case 2: {const u=band*T/3+k*2.75+eddy;dx=cos(u)*dr;dy=sin(u)*dr*.68;break}
    case 3: dy=dy*.68-.51;dx*=.95;break;
    case 4: dy=.25*dy+.12*dev();break;
    case 5: dx=.78*dx+sign*.44;dy*=.66;break;
    case 6: dy=dy*.67-.63;dx*=.88;break;
    case 8: dx=.42*dx+.2*sign;dy=dy*.8-.29;break;
    case 9: dx=dx*.6+sign*.44;dy=dy*.73;break;
    case 10: dx=.57*dx+.43*cos(band*T/3+.57);dy=.57*dy+.43*sin(band*T/3+.57);break;
    case 11: dz=.96-z*1.63;dx*=.79;dy*=.79;break;
   }
   // The previous motion is expressed in pixels/sec. Split after the handoff, never before.
   const delay=fadeIn*.55+.29*b*b+lag*j*.33+(id===7?band*.22:0);
   const speed=(.43+.48*k+.64*heat+.31*dev())*(1+.24*(id===11));
   const phase=(spin*(id===9?sign:1)*(.37+.47*z)+eddy*curl)+(jitter-.5)*.37;
   const strength=main?min(1,p.intensity??.84):.38+.6*m;
   const c=C[(i%5?Math.floor(heat*4):i)%4];
   return {ramp:transition(p.shade,c),i,p,main,dx,dy,dz,k,j,z,b,m,a,speed,delay,c,phase,strength,
     size:.39+1.52*z**4+.27*k, life:2.75+m*2.08,drift:.035+.082*m,
     digit:!!p.bit||i%19===2,star:i%24===3,long:i%6===0||z>.84,
     lag:id===1||id===6?.29:.095+.13*b,sign}
  });
  // Perspective camera. Rotate both the source plane and the ejected material.
  // The near clip also defocuses and fades anything that passes the eye.
  for(let i=count;i<n;i++){
    const p=ps[i];p.root=ps[i%count];p.split=p.root.delay+.085+.29*p.j;
  }
  const xyz=[0,0,0],base=[0,0,0];
  function space(p,t,out){
    const a=max(0,t-p.delay),s=1-exp(-1.44*a),v=a*s/(.16+a)*(.87+.24*p.k);
    const jet=(1-exp(-v*1.63))*(1+.22*a),surge=smooth((t-.21)/1.32);
    const turn=p.phase*(.93*s+.38*a),b=turn+axis*surge+.16*p.j*sin(2.22*a)*s;
    const ct=cos(b),st=sin(b),path=D*p.speed*jet;
    let dx=(ct*p.dx-st*p.dy)*path,dy=(st*p.dx+ct*p.dy)*path,dz=path*p.dz;
    const h=1-exp(-t*3.62),q=h/3.62;
    // Velocity is continuous at t=0. Gravity takes over from the liquid or rising ash.
    const liftOff=liquid?-.079*H*smooth(t/.73):0;
    const gravity=H*(liquid?.092:id===3||id===6?.078:.021)*(.41+p.m)*a*a;
    const bx=(p.p.x+p.p.vx*q-focusX),by=(p.p.y+p.p.vy*q-focusY);
    dx+=bx+wind*S*a*a*.13;dy+=by+liftOff+gravity-lift*S*s;
    out[0]=dx;out[1]=dy;out[2]=dz
  }
  function project(p,t,out){
    const surge=smooth((t-.21)/1.32);
    space(p,t,xyz);
    if(p.root){
      const u=smooth((t-p.split)/.55);
      if(u<1){
        space(p.root,t,base);
        for(let k=0;k<3;k++)xyz[k]=base[k]+(xyz[k]-base[k])*u
      }
    }
    const [dx,dy,dz]=xyz;
    const yaw=(jitter>.5?1:-1)*(.27*surge+.15*sin(t*1.82)*surge);
    const pitch=.18*surge-.32*smooth((t-1.19)/2.37)+(id===4?.62*surge:0);
    const right=cos(yaw)*dx+sin(yaw)*dz,back=cos(yaw)*dz-sin(yaw)*dx;
    const up=dy*cos(pitch)-back*sin(pitch),z=dy*sin(pitch)+back*cos(pitch);
    const dolly=.216*surge-.153*smooth((t-1.77)/2.97),distance=1-dolly-z/F;
    const mag=1/max(.045,distance);
    out[0]=focusX+(W*.5-focusX)*surge+right*mag;
    out[1]=focusY+(H*.5-focusY)*surge+up*mag;
    out[2]=mag;out[3]=distance;return out
  }
// Inherit position and direction at the actual moment of release.
  // Three shells of suspended dust use different focal distances; none is video.
  const head=[0,0,0,0],tail=[0,0,0,0],units=[1,3,4,7,10,11];
  const edge=Math.max(W,H),unitScale=min(1.28,max(.82,S/595)),v=volume79();
  const birthAngle=(id%3===2?-1:1)*(.13+.09*spin)+(jitter-.5)*.6;
  const {fields,islands,spot}=v,embers=[];
  const qf=(a,b,c)=>a+(b-a)*c;
  const pass=(ctx,tex,x,y,r,a)=>{
   if(a<.004||x<-r||y<-r||x>W+r||y>H+r)return;
   ctx.globalAlpha=sat(a);ctx.drawImage(tex,x-r,y-r,r*2,r*2)
  };
  for(let i=0;i<(W<700?900:1450);i++){
   const r=.024+.59*random()**.72,theta=T*random(),u=random(),pre=ps[(i*137)%count];
   embers.push({x:r*cos(theta),y:r*sin(theta),c:i%4===0?3:i%4===1?0:1,l:random(),e:random(),u,
     size:1.5+5.2*u*u+9.1*u**16,theta,island:i%48===0,seed:pre.p})
  }
  const flybys=Array.from({length:88},(_,i)=>{
    const p=ps[(i*157+31)%count],a=i*2.39996+.45*dev();
    return {root:p,j:random(),col:i%5===0?3:i%3===1?1:0,x:cos(a),y:sin(a),when:.67+random()*3.47,r:.046+.25*random(),i}
  });
  const driftHand=(jitter<.5?1:-1);
  return function draw(t){
   if(t<0||t>6.23||reduced.matches)return;
   const coast=t-peak,after=smooth((coast+.08)/2.62),quiet=1-smooth((coast-1.48)/2.73);
   const surge=smooth((t-.16)/(peak-.18)),plasma=surge*quiet;
   // Expand out of a cluster, then coast on the far side of the dust.
   const lift=smooth((t-.38)/1.53);
   const x=qf(x0,W*.5,lift)+S*.034*sin(t*1.26+birthAngle)*lift;
   const y=qf(y0,H*.49,lift)+S*.045*sin(t*1.48)*lift;
   const r0=edge*(.07+1.0*surge+.31*after),drift=(cos(birthAngle)*S*.128)*after;
   const amp=smooth((t-.27)/1.27)*quiet;
   const spaceCloud=(im,diameter,op,angle,dx,dy,solid=false)=>{
     if(op<.004||!im?.width||im.naturalWidth===0)return;
     g.save();g.globalCompositeOperation=solid?'source-over':'lighter';g.globalAlpha=sat(op);g.translate(x+dx,y+dy);g.rotate(angle);if(solid)g.scale(driftHand,1);
     g.drawImage(im,-diameter*.5,-diameter*.5,diameter,diameter);g.restore()
   };
   g.save();g.globalCompositeOperation='lighter';
   const liftCloud=(t*.017+birthAngle),tilt=liftCloud+(id===2?.14:0)*t;
   const ms=performance.now(),farGate=smooth((ms-(v.farStart||ms))/310),dustGate=smooth((ms-(v.dustStart||ms))/330);
   if(amp>.002){
     // Existing background recedes, leaving dark gaps in the new field.
     g.globalCompositeOperation='source-over';g.fillStyle='#030616';g.globalAlpha=.73*amp;g.fillRect(0,0,W,H);
     g.globalCompositeOperation='lighter';
     spaceCloud(v.far,r0*1.45,farGate*.70*amp,tilt,-drift*.35,-.11*drift);
     spaceCloud(fields[0],r0*1.31,amp*.98*smooth((t-.34)/.29),tilt*.46,-drift*.22,-.05*drift);
     spaceCloud(v.far,r0*(1.14+.17*after),amp*.23*farGate,-.54*tilt+1.24,drift*.34,-.22*drift);
     spaceCloud(fields[1],r0*(1.02+.34*after),.89*amp*smooth((t-.41)/.27),birthAngle+.062*t*spin+.029*t,drift*.3,-drift*.54);
     spaceCloud(v.dust,r0*(1.01+.26*after),.64*amp*dustGate*smooth((t-.445)/.27),tilt+.07*after+.28,drift*.32,drift*.18,true);
     spaceCloud(fields[2],r0*(1.16+.59*after),.93*amp*smooth((t-.49)/.26),tilt+.13*after,drift*.56,-.33*drift);
     // Stars continue past the eye at different speeds, even after the flash.
     for(let j=0;j<embers.length;j++){
       const p=embers[j],d=1.32+p.l*.36-after*(.28+p.e*.61),q=1/d;
       const rr=(.16+1.35*surge)*edge*q;
       const h=.05*t*p.l+birthAngle+p.e*.14*after;
       const px=x+(p.x*cos(h)-p.y*sin(h))*rr+drift*(q-.48)+(p.seed.x-focusX)*(1-surge);
       const py=y+(p.y*cos(h)+p.x*sin(h))*rr-drift*(q-.64)*.72+(p.seed.y-focusY)*(1-surge);
       if(px< -62||px>W+62||py< -62||py>H+62)continue;
       const lum=amp*(.75+.23*sin(t*(1.26+p.l*3.5)+p.theta))*(.76+.34*p.u);
       if(p.island&&islands.length===6){
         pass(g,islands[(j/48)%6],px,py,edge*(.009+.025*p.l)*q,lum*.85);continue
       }
       const r=unitScale*p.size*q*.95;
       pass(g,spot(p.c,0),px,py,r,lum);
       if(p.u>.868){
        pass(g,spot(p.c,0,1),px,py,r*3.38,lum*.93);
        pass(g,spot(p.c,1),px,py,r*3.3,lum*.20)
       }
     }
   }
   // The donor tracks are the physical points sampled from the action canvas.
   const sceneFade=(1-smooth((t-1.05)/1.26));
   for(let i=0;i<ps.length;i++){
     const p=ps[i],age=t-(p.split??p.delay);
     if((age<0&&!p.main)||t>p.life)continue;
     const [px,py,zoom,dist]=project(p,t,head);
     if(px<-90||py<-90||px>W+90||py>H+90||dist<.097)continue;
     const awake=p.main?1:smooth(age/.32),u=smooth(t/.72),fog=smooth((zoom-1.8)/4.6),F=1-fog;
     const alpha=awake*(1-smooth((t-p.life+1.46)/1.46))*p.strength*
       (1-u+u*(.61+.39*min(1.8,zoom)))*(.31+.69*sceneFade)*smooth((dist-.10)/.18);
     if(alpha<.013)continue;
     const rad=unitScale*min(14,((p.p.r||.9)*(1-u)+p.size*u)*zoom**.92);
     const col=p.ramp?p.ramp[Math.round(31*smooth((t-.06-.23*p.j)/.57))]:p.c;
     const tint=i%9===0?3:i%7===0?2:i%4===0?1:0;
     const size=rad*(3.78+3.1*fog);
     if(t>.055&&alpha>.12&&p.long){
       const len=min(p.root?age:t,.046*(.5+.35*surge));
       const [tx,ty]=project(p,t-len,tail);
       const length=hypot(px-tx,py-ty);
       if(length>2&&length<S*.14)for(let k=3;k>0;k--)pass(g,spot(tint,1),px+(tx-px)*k*.30,py+(ty-py)*k*.30,size*(1-.07*k),alpha*(.3-.061*k))
     }
     if(p.digit&&zoom>.71&&zoom<2.2&&i%5===0){
       glyph(g,p.i&1,px,py,(5.4+2.5*p.j)*zoom,alpha*F,units[p.i%6],.17*sin(p.a+t))
     }else if(fog<.30){
       g.fillStyle=col;g.globalAlpha=sat(alpha*F);g.fillRect(px-.43*rad,py-.43*rad,rad*.86,rad*.86)
     }
     pass(g,spot(tint,Math.round(fog*4)),px,py,size,alpha*(.85-.41*fog));
     if(p.star&&rad>1)pass(g,spot(tint,0,1),px,py,size*2.25,alpha*F*.78)
   }
   // Near-field transits. Each departure is born on the gesture, never on a screen edge.
   for(const p of flybys){
     const a=(t-p.when)*1.36;
     if(a<=0||a>=1.24)continue;
     const z=1.27-a,l=smooth(a/.56),k=1/z,w=smooth((k-1.08)/4.1);
     const sx=p.root.p,px=x+(sx.x-focusX)*(1-l)+S*(p.x*p.r*l*k+.045*a);
     const py=y+(sx.y-focusY)*(1-l)+S*p.y*p.r*l*k;
     const opacity=quiet*smooth(a/.35)*smooth(z/.15)*(.55+.44*p.j);
     const r=unitScale*(3.5+5.5*p.j)*k**.88;
     if(islands.length===6&&p.i%8===2){pass(g,islands[p.i%6],px,py,r*2.1,opacity*.69);continue}
     pass(g,spot(p.col,Math.round(w*4)),px,py,r,opacity*(1-.57*w));
     pass(g,spot(p.col,2),px,py,r*3.68,.13*opacity);
     if(w<.5)pass(g,spot(p.col,0,1),px,py,r*2,opacity*(.64-1.25*w))
   }
   // A single short exposure; the mass of stars remains visible before and after it.
   const exposure=smooth((coast+.57)/.57)*(1-smooth((coast-.035)/.72));
   if(exposure>.001){
    const radius=D*(.20+2.02*exposure);
    glow(x,y,radius,'#edf5ff',.6*exposure);
    for(let i=0;i<10;i++){
     const p=ps[Math.floor(i*count/10)];
     project(p,t,head);let [u,b]=head;
     const sx=qf(x,u,min(.5,S*.20/(Math.abs(u-x)+1)));
     const sy=qf(y,b,min(.5,S*.20/(Math.abs(b-y)+1)));
     glow(sx,sy,radius*.88,p.c,.12*exposure)
    }
    g.fillStyle='#ecf6ff';g.globalAlpha=.91*exposure**5;g.fillRect(0,0,W,H)
   }
   g.restore()
  }
 };
})();
