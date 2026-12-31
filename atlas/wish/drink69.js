(()=>{let day100=document.documentElement.dataset.draft55==='line';
window.addEventListener('paperchange',e=>{day100=e.detail==='line'});
/* Codex 2026-12-30 · 星盏 · free surface, curved lip and depth-resolved jet · digital interpretation */
(()=>{
 window.riteScenes[8]=env=>{
  const {W,H,src,ctx:g,glow,reduced}=env,{glyph}=window.codeSky;
  const {sin,cos,min,max,PI,exp,sqrt}=Math,T=PI*2,X=W/2,Y=.32*H,R=min(.265*W,.158*H,151);
  const cl=x=>min(1,max(0,x)),ease=x=>(x=cl(x),x*x*(3-2*x));
  const k=min(R*1.26/src.width,H*.268/src.height),w=k*src.width,h=k*src.height;
  let seed=86269;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const tile=document.createElement('canvas');tile.width=88;tile.height=138;
  const tx=tile.getContext('2d',{willReadFrequently:true});tx.drawImage(src,0,0,88,138);
  const buf=tx.getImageData(0,0,88,138).data,ink=[];
  for(let i=0;i<88*138;i++)if(buf[i*4+3]>60)ink.push([(i%88+.5)/88-.5,((i/88|0)+.5)/138]);
  if(!ink.length)ink.push([0,.5]);
  const pts=Array.from({length:1860},(_,i)=>{
   const [x,y]=ink[(rnd()*ink.length)|0],s=rnd(),v=rnd(),a=T*rnd();
   return {x,y,s,v,a,u:sqrt(rnd()),b:rnd(),phase:rnd()*T,delay:.55+Math.acos(2*y-1)/PI*1.31+.09*rnd(),id:i}
  });
  let grab=null,target=0,lift=0,elapsed=0,chosen=false,done=false,transfer=false,advance=0,shown=false,last=[];
  function hint(){env.setHint('上滑，轻抬星盏','杯を上に動かす')}
  hint();
  function down(x,y){if(!done&&!chosen)grab={x,y,lift}}
  function move(x,y){if(grab)target=cl(grab.lift+(grab.y-y)/(.406*H))}
  function up(x,y){
   if(!grab)return;
   move(x,y);grab=null;
   if(target>=.62)auto();else{target=0;hint()}
  }
  function cancel(){if(!chosen){grab=null;target=0}}
  function auto(){grab=null;chosen=true;target=1;if(reduced&&!done){done=true;env.complete()}}
  const colors=[(day100?'#126883':'#e2faff'),(day100?'#325f9f':'#8dd8f8'),(day100?'#126883':'#acedea'),(day100?'#193d78':'#bcd3ef'),(day100?'#193d78':'#e1e7fa')];
  function point(x,y,p,alpha,size=1,digit=false){
   if(alpha<.012)return;
   if(digit){glyph(g,p.id&1,x,y,(5.1+3.8*p.s)*size,alpha,p.id%4?2:4);return}
   const d=(.5+1.24*p.s)*size;
   g.globalAlpha=alpha;g.fillStyle=colors[p.id%5];
   if(d<1.75)g.fillRect(x-d*.5,y-d*.5,d,d);
   else{g.beginPath();g.arc(x,y,d*.48,0,T);g.fill()}
  }
  function draw(t,dt,f){
   if(transfer&&f>1.15)return;
   if(reduced)elapsed=2.75;
   else elapsed=max(elapsed+dt,t);
   const age=elapsed,ready=ease((age-1.86)/.72);
   if(ready>=1&&!shown){shown=true;hint()}
   lift+=(target-lift)*(1-exp(-(grab?41:chosen?9:8)*dt));
   // Keep the rim under the pointer. Nothing crosses it before release.
   const L=lift*(.18+.82*ready),post=transfer?max(0,f):min(.52,max(0,f));
   if(chosen&&ready===1&&!done&&lift>.88){
    advance=min(1.88,advance+dt);
    if(advance>=1.88){done=true;env.complete()}
   }
   const clock=advance+post,tip=ease(clock/2.16),approach=ease(clock/2.27);
   const pitch=.148*ease((L-.35)/.65)+.85*tip;
   const angle=.203+pitch,A=cos(angle),B=sin(angle);
   const cy=H*(.61-.24*L-.12*approach),zoom=1+.34*L+.24*approach;
   const D=6.3/zoom,fade=1-ease((post-.03)/1.02),water=1-ease((post-.1)/.85);
   // In local cup coordinates +z points towards the eye. Project everything
   // with one camera, pitching around x only, including the forward lip.
   function project(x,y,z){
    const m=R*6.3/(D-z*A+y*B);
    return [X+m*x,cy+m*(y*A+z*B)]
   }
   function trace(fn,alpha,width=1,col=(day100?'#193d78':'#c6f7ff'),n=64){
    if(alpha*fade<.004)return;
    g.beginPath();for(let j=0;j<=n;j++)g.lineTo(...fn(j/n));
    g.globalAlpha=fade*alpha;g.lineWidth=width;g.strokeStyle=col;g.stroke()
   }
   const K=.85;
   function wall(u,a){
    const r=sqrt(1-K*u);
    return project(r*cos(a),u,r*sin(a))
   }
   // The level liquid plane cuts x²+z²=1-K*y in a shifted disk.
   // Once the level reaches the front rim the surplus goes over its edge.
   // Gravity is fixed in world space. When inclined, the plane through the
   // water intersects the paraboloid; clip the shifted disk at base and lip.
   const slope=Math.tan(pitch),free=.415-.208*ease((age-.89)/1.68);
   const head=max(0,slope-free),angleWet=min(.38,sqrt(head)*.84)*(.93+.07*sin(7*clock));
   const flowing=ease(head/.083);
   const fill=max(free,slope*cos(angleWet));
   const center=K*slope*.5,radius=sqrt(max(.0001,1-K*fill+center*center));
   const far=max(center-radius,slope>.00001?(fill-1)/slope:-1),near=min(center+radius,slope>.00001?fill/slope:1);
   const mix=(a,b,k)=>a+(b-a)*k;
   function surface(x,z,wake=0){
    const bed=sqrt(max(0,radius*radius-(z-center)*(z-center)));
    const ripple=.018*sin(age*6-18*Math.hypot(x,z))+wake;
    return project(x,min(1,max(0,fill-z*slope+ripple*ease((bed-Math.abs(x))*5)*ease((near-z)*8))),z)
   }
   function wave(u,a){
    const z=mix(far,near,.5+.5*u*sin(a));
    const x=sqrt(max(0,radius*radius-(z-center)*(z-center)))*u*cos(a)/sqrt(max(.00001,1-u*u*sin(a)**2));
    return surface(x,z)
   }
   // Clip the fluid volume in the local bowl, then turn both it and the rim
   // into the same world axes. +z points at the observer, +y down.
   const A0=cos(.203),B0=sin(.203),Cp=cos(pitch),Sp=sin(pitch);
   function world(x,y,z){
    const m=6.3*R/max(.07,D-z*A0+y*B0);
    return [X+m*x,cy+m*(y*A0+z*B0),m/R]
   }
   function lip(u){
    const a=angleWet*u;
    return [sin(a),Sp*cos(a),Cp*cos(a)]
   }
   // A continuous volume over the circular lip. Each transverse section
   // starts as a curved segment and rounds out under gravity. Separate
   // velocities for the surface, core and drops produce real depth.
   function jet(q,u,v,scatter=0){
    const [x0,y0,z0]=lip(u),dt=max(0,q),rise=ease(dt*4);
    const noise=sin(9*dt-5.4*clock+1.5*v)+.47*sin(12*dt-8*clock+u*3);
    const width=(1-.43*rise+.59*dt*dt)*(1+.071*noise*rise);
    const thick=(.025+.168*rise)*flowing;
    const ax=.034*sin(6.4*dt+age*1.95)*dt+.021*sin(12*dt-age*4)*dt;
    const speed=2.09+.22*noise*dt+.164*v-.13*u*u;
    const x=x0*width+ax+scatter*dt*dt*u*1.8;
    const y=y0+(.066+.071*tip)*dt+.413*dt*dt+thick*v*rise+scatter*dt*dt*(.66+v);
    const z=z0+speed*dt-.24*dt*dt-.41*v*thick*rise+scatter*dt*(1-v);
    return world(x,y,z)
   }
   g.save();g.lineJoin=g.lineCap='round';
   if(age<2.24){
    const m=ease((age-.55)/1.31);
    if(window.binaryFire)window.binaryFire(g,X,Y,w,h,.42+(age-.55)*1.45,m,src);
    else if(m<1){g.globalAlpha=1;g.drawImage(src,0,0,src.width,src.height*(1-m),X-w*.5,Y-h*.5,w,h*(1-m))}
   }
   g.globalCompositeOperation=day100?'source-over':'lighter';
   if(age<2.69)for(const p of pts){
    const q=(age-p.delay)/(.43+.23*p.s);if(q<=0||q>=1)continue;
    const [x,y]=wave(p.u,p.a);
    const px=(1-q)*(X+p.x*w)+x*q+R*.165*sin(PI*q)*sin(q*5+p.a);
    const py=Y+(p.y-.5)*h;
    const alpha=ease(q/.12)*(.26+.58*p.b)*(1-ease((q-.88)/.12));
    point(px,py+(y-py)*q*q-.115*R*sin(PI*q),p,alpha,.85,p.id%3===0)
   }
   for(let j=0;j<44;j++)trace(u=>wall(u,j*T/44),.048+.035*cos(j*1.74),.56,(day100?'#325f9f':'#b6e8ff'),23);
   const wet=angleWet*flowing;
   for(const u of [0,.036,1])trace(v=>wall(u,u===1?v*T:PI/2+wet+(T-2*wet)*v),u===0?.75:.31,u===0?.98:.62,(day100?'#193d78':'#c0e5ff'),108);
   for(const a of [0,PI])trace(u=>wall(u,a),.61,.85);
   // Stronger edge reflection on the near half as the cup rises.
   for(let s of [-1,1])trace(u=>wall(.008,PI/2+s*(wet+u*(PI/2-wet-.23))),.25+.30*L,1.3);
   for(let i=0;i<525;i++){
    const p=pts[i],q=p.v,r=p.a+age*.058;
    const z=wall(q,r);
    point(z[0],z[1],p,(.16+.45*p.b)*fade*(.77+.23*cos(age*2+p.phase)),.91+.18*tip,i%6===1)
   }
   if(water>.001){
    const wc=wave(.01,0);
    glow(wc[0],wc[1],R*zoom*1.17,(day100?'#1688b2':'#64c7f8'),water*.124);
    // The two sides of the wet section use the actual contact curve, including
    // the flat intersection with the bottom of the cup on the final tilt.
    const edge=(u,sign)=>{
     const z=mix(far,near,u);
     return surface(sign*sqrt(max(0,radius*radius-(z-center)*(z-center))),z)
    };
    g.save();g.globalCompositeOperation='source-over';
    g.beginPath();
    for(let j=0;j<=50;j++)g.lineTo(...edge(j/50,1));
    for(let j=50;j>=0;j--)g.lineTo(...edge(j/50,-1));
    const back=edge(0,1),lipPoint=edge(1,1);
    const ink=g.createLinearGradient(...back,...lipPoint);
    ink.addColorStop(0,(day100?'#4479b9':'#48769c'));ink.addColorStop(.37,(day100?'#4479b9':'#235a8a'));ink.addColorStop(.88,(day100?'#4479b9':'#3c90ae'));ink.addColorStop(1,(day100?'#325f9f':'#90d6e9'));
    g.closePath();g.fillStyle=ink;g.globalAlpha=water*(.33+.10*tip);g.fill();
    g.restore();
    for(let j=0;j<6;j++){
     const r=(j/6+age*.28)%1;
     trace(u=>wave(r,T*u),water*.175*sin(PI*r),.62)
    }
    for(let side of [-1,1])trace(u=>edge(u,side),water*.54,.75);
    // Iridescent flecks sweep over the interior and reconverge at the lowest arc.
    for(let i=1012;i<1490;i++){
     const p=pts[i],q=p.s+.49*age;
     const m=q-Math.floor(q),u=p.b*2-1;
     const z=mix(far,near,m);
     const span=sqrt(max(.00001,radius*radius-(z-center)*(z-center)));
     const pos=surface(u*span,z,.012*cos(m*21+p.a+age*2));
     point(pos[0],pos[1],p,water*(.24+.52*p.v)*sin(PI*m),.85+.4*m,i%11===0)
    }
   }
   const front=min(1.36,max(0,(clock-.279)*1.42));
   const strength=flowing*water*fade;
   if(strength>.0001&&front>0){
    // Cross-sections of a curved spout. Under each glint is a dark, transparent
    // interior, allowing stars and moving filaments behind it to remain visible.
    const steps=40,lanes=21;
    // Bridge the straight contact chord to the curved spillway. Specular
    // particles continue through both, occupying a moving cross-section.
    g.beginPath();
    for(let k=0;k<=48;k++){
     const v=k/24-1;
     g.lineTo(...surface(sin(v*angleWet),near))
    }
    for(let k=48;k>=0;k--){
     let a=lip(k/24-1);g.lineTo(...world(...a))
    }
    g.closePath();g.fillStyle=(day100?'#325f9f':'#90d6e9');g.globalAlpha=strength*.48;g.fill();
    for(let i=0;i<230;i++){
     let p=pts[1200+i],u=p.s*2-1,q=(age*(.54+p.v*.31)+p.b)%1;
     const a=angleWet*u,b=sin(a),z=mix(far,cos(a),min(1,q/.63));
     let pt;
     if(q<.63){
      let limit=sqrt(max(0,radius*radius-(z-center)*(z-center)));
      pt=surface(max(-limit,min(limit,b)),z)
     }else pt=jet((q-.63)*2,u,cos(p.phase)*.51);
     const r=pt[2]||1.6;
     glow(pt[0],pt[1],r*(2+p.b*2.4),(day100?'#1688b2':'#81d8fe'),strength*(.13+.23*p.v)*sin(PI*q));
     point(pt[0],pt[1],p,strength*(.45+.47*p.s)*sin(PI*q),r*.53)
    }
    g.save();g.globalCompositeOperation='source-over';
    let prev;
    for(let j=0;j<=steps;j++){
     const q=front*j/steps,m=ease((front-q)/.18)*strength;
     const row=[];
     for(let s=0;s<=lanes;s++){
      const a=PI*(s/lanes-.5);
      row.push(jet(q,sin(a),-cos(a)))
     }
     if(prev&&m>.002){
      for(let s=1;s<=lanes;s++){
       const u=s/lanes;
       const spec=cos((u*1.15+q*.27+.08*sin(q*7-age*3))*T);
       const sheen=exp(-((spec-.63)**2)*45);
       g.beginPath();g.moveTo(prev[s-1][0],prev[s-1][1]);g.lineTo(prev[s][0],prev[s][1]);
       g.lineTo(row[s][0],row[s][1]);g.lineTo(row[s-1][0],row[s-1][1]);g.closePath();
       g.globalAlpha=m*(.15+.09*sheen+.055*spec*spec);
       g.fillStyle=sheen>.46?(day100?'#325f9f':'#9cd7ed'):spec>0?(day100?'#4479b9':'#4792b7'):(day100?'#bcd3e9':'#163959');g.fill()
      }
     }
     prev=row
    }
    g.restore();
    // A moving specular band and the wake on either side of it are integral
    // parts of the surface. Each line spans only a short, curved arc.
    for(let n=0;n<42;n++){
     const p=pts[1560+n],a=p.a,tau=(clock-.3)*.82+p.b;
     const start=(tau-Math.floor(tau))*1.32;
     if(start>front)continue;
     const span=min(front-start,.049+.26*p.u);
     const col=colors[n%5];
     trace(u=>{
      const tau=start+span*u,phi=a+.2*sin(tau*6-3*age);
      return jet(tau,sin(phi),-cos(phi))
     },strength*(.11+.29*p.s)*ease(span/.091),.41+start*start*1.2,col,9)
    }
    // Inside the stream, tiny rings of reflected light grow with depth.
    for(let i=540;i<999;i++){
     const p=pts[i],q=1.41*((p.u+clock*(.63+.13*p.s))%1);
     if(q>front)continue;
     const v=(.55+.45*p.v),dx=cos(p.a)*v,dy=sin(p.a)*v;
     const [x,y,mag]=jet(q,dx,dy,p.b>.72?.1+.28*p.s:0);
     if(x<-15||x>W+15||y>H+24)continue;
     const alpha=strength*ease((front-q)/.09)*(.27+.59*p.v)*(.75+.21*sin(age*7+p.phase));
     if(i%5===0)glow(x,y,mag*(.63+1.21*p.v),colors[i%5],alpha*.52);
     point(x,y,p,alpha,.43*mag,i%17===1)
    }
   }
   if(!transfer||f<.76){
    const carry=transfer?1-ease((f-.50)/.26):1;
    if(!transfer)last=[];
    const stream=(p,time)=>{
     const edge=.358+1.57*p.b,q=(time-edge)*(.79+.14*p.v);
     const phi=p.a+age*(.21+.14*p.v),u=sin(p.phase)*p.u,v=cos(p.phase)*p.u;
     const a=angleWet*u;
     if(q<0){
      const z0=mix(far,near,.5+.47*p.u*sin(phi)),sp=sqrt(max(0,radius*radius-(z0-center)*(z0-center)));
      const e=ease(1+q/(.49+.14*p.s))*flowing;
      const z=mix(z0,cos(a),e),r=sqrt(max(0,radius*radius-(z-center)*(z-center)));
      const x=mix(sp*cos(phi)*p.u,sin(a),e);
      return surface(max(-r,min(r,x)),z)
     }
     return jet(q,u,v,(.06+p.s*.63)*ease(q/.56))
    };
    for(let i=0;i<510;i++){
     const p=pts[i],q=max(0,(clock-.358-1.57*p.b)*(.79+.14*p.v));
     const [px,py,depth=1.61]=stream(p,clock);
     if(px<-22||px>W+22||py>H+30)continue;
     const size=min(4.4,.52*depth+.14*p.s),a=carry*(.18+.74*ease((age-.93-p.y*.91)/.39))*(.45+.55*p.s);
     if(f>=.45&&!transfer){
      const [x1,y1]=stream(p,clock+.001);
      if(py>=0&&py<H)last.push({x:px,y:py,vx:(x1-px)*1e3,vy:(y1-py)*1e3,r:size,intensity:a,bit:p.id&1})
     }
     if(q>.25&&i%4===0){
      const r=size*(1.15+.88*p.u);
      g.globalAlpha=a*.66;g.strokeStyle=colors[i%5];g.lineWidth=min(.84,r*.34);
      g.beginPath();g.ellipse(px,py,r*.68,r,.14*sin(p.a+q*2),3.56,5.97);g.stroke();
      glow(px,py,4.1*r,colors[i%5],a*.16)
     }
     point(px,py,p,a,size,i%9===0)
    }
   }

   g.restore()
  }
  function emit(){transfer=true;return last}
  return {down,move,up,cancel,auto,draw,emit}
 }
})();
})();