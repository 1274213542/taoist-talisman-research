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
  const head=[0,0,0,0],tail=[0,0,0,0],units=[1,3,4,7,10,11];
  const plume=document.createElement('canvas');plume.width=plume.height=256;
  const c=plume.getContext('2d'),grad=c.createRadialGradient(128,128,0,128,128,128);
  for(const [r,a] of [[0,'#ffffff'],[.08,'#f4fdffff'],[.33,'#bddffff2'],[.6,'#a39affb5'],[.84,'#a4acff45'],[1,'#8a94ff00']])grad.addColorStop(r,a);
  c.fillStyle=grad;c.fillRect(0,0,256,256);
  function light(x,y,r,op){
   if(op<.001||r<=0)return;g.globalAlpha=sat(op);g.drawImage(plume,x-r,y-r,r*2,r*2)
  }
  return function draw(t){
   if(t<0||t>5.8||reduced.matches)return;
   
   const power=smooth((t-.18)/.97)*(1-smooth((t-peak+.11)/1.62));
   const flash=smooth((t-peak+.46)/.46)*(1-smooth((t-peak-.065)/.94));
   g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
   
   const haze=power*(1-.77*flash);
   for(let i=0;i<ps.length;i++){
    const p=ps[i],age=t-(p.split??p.delay);
    if((age<0&&!p.main)||t>p.life)continue;
    const [px,py,zoom,dist]=project(p,t,head);
    if(px< -70||py< -70||px>W+70||py>H+70||dist<.075)continue;
    const u=smooth(t/.69),awake=p.main?1:smooth(age/.31);
    const focus=smooth((dist-.078)/.23);
    const flick=.78+.22*sin(p.a+t*(2+6*p.k));
    const alpha=awake*(1-smooth((t-p.life+1.46)/1.46))*p.strength*
      ((1-u)+u*(.59+.51*zoom)*flick)*smooth((dist-.08)/.12);
    if(alpha<.01)continue;
    const size=dpr*min(11,((p.p.r||1)*(1-u)+p.size*u)*zoom**.89);
    const near=zoom>1.57;
    const col=p.ramp?p.ramp[Math.round(31*smooth((t-.06-.23*p.j)/.57))]:p.c;
    if((near||p.long||p.main)&&t>.02){
      const len=min(p.root?age:t,p.lag*(.47+.38*power+.31*min(2,zoom))),N=near?5:3;
      let ox=px,oy=py;
      for(let k=1;k<=N;k++){
       const [tx,ty]=project(p,t-len*k/N,tail),weight=1-(k-.54)/N;
       const a=sat(alpha*weight*weight*(.52+.34*power));
       g.lineWidth=max(.24,min(8,size*(.29+.63*weight)));
       g.globalAlpha=a*focus;g.strokeStyle=col;g.beginPath();g.moveTo(ox,oy);g.lineTo(tx,ty);g.stroke();
       if(near&&k<4)glow(tx,ty,size*(4+6*(1-focus)),col,a*.38);
       ox=tx;oy=ty
      }
    }
    const radius=3.1+size*(near?7.2:4.85);
    if(p.i%3===0||near||p.star)glow(px,py,radius,col,alpha*.68);
    if(near)glow(px,py,radius*2.37,col,alpha*(.13+.18*(1-focus)));
    if(p.i%37===0&&haze>.01)glow(px,py,min(.44*S,11*radius),col,haze*.34);
    if(p.digit&&zoom>.71&&zoom<3.35){
     glyph(g,p.i&1,px,py,(5.9+3*p.j)*zoom,alpha*focus,units[p.i%6],.19*sin(p.a+t))
    }else{
     g.fillStyle=p.i%4?col:'#f5ffff';g.globalAlpha=sat(alpha*focus);
     g.fillRect(px-size*.5,py-size*.5,size,size)
    }
    if(p.star&&size>.94){
      g.save();g.translate(px,py);g.rotate(.13*axis);g.scale(1,.052);
      glow(0,0,13*size,col,alpha*focus*.89);g.scale(.033,19);glow(0,0,10*size,'#ffffff',alpha*focus*.72);g.restore()
    }
   }
   // One continuous exposure expands out of this moving cloud. No separate screen layer.
   if(power>.001){
    // Every luminous volume follows one of the ejected fragments. No fixed flare.
    for(let i=0;i<22;i++){
      const q=ps[Math.floor(i*count/22)];
      project(q,t,head);
      const [px,py,zoom,dist]=head;
      if(dist<.18||px<-D||px>W+D||py<-D||py>H+D)continue;
      const coverage=.85+min(1.65,zoom)*.24;
      light(px,py,D*(.06+.28*power+flash*2.3)*coverage,(.049*power+.245*flash)*min(1.25,zoom));
    }
   }
   g.restore()
  }
 };
})();

