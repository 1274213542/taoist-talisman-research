/* Codex 2026-12-29 · 星盏 · frontal pour · digital interpretation */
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
  const pts=Array.from({length:960},(_,i)=>{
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
  const colors=['#e2faff','#8dd8f8','#acedea','#bcd3ef','#e1e7fa'];
  function point(x,y,p,alpha,size=1,digit=false){
   if(alpha<.012)return;
   if(digit){glyph(g,p.id&1,x,y,(5.1+3.8*p.s)*size,alpha,p.id%4?2:4);return}
   const d=(.5+1.24*p.s)*size;
   g.globalAlpha=alpha;g.fillStyle=colors[p.id%5];g.fillRect(x-d*.5,y-d*.5,d,d)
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
    advance=min(.9,advance+dt);
    if(advance>=.9){done=true;env.complete()}
   }
   const clock=advance+post,tip=ease(clock/1.14),approach=ease(clock/1.42);
   const pitch=.148*ease((L-.35)/.65)+.618*tip;
   const angle=.203+pitch,A=cos(angle),B=sin(angle);
   const cy=H*(.61-.258*L-.114*approach),zoom=1+.32*L+.535*approach;
   const D=6.3/zoom,fade=1-ease((post-.03)/1.02),water=1-ease(post/.8);
   // In local cup coordinates +z points towards the eye. Project everything
   // with one camera, pitching around x only, including the forward lip.
   function project(x,y,z){
    const m=R*6.3/(D-z*A+y*B);
    return [X+m*x,cy+m*(y*A+z*B)]
   }
   function trace(fn,alpha,width=1,col='#c6f7ff',n=64){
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
   const slope=Math.tan(pitch),fill=max(.415-.208*ease((age-.89)/1.68),slope);
   const center=K*slope*.5,radius=sqrt(1-K*fill+center*center);
   function wave(u,a){
    const r=radius*u,z=center+r*sin(a);
    return project(r*cos(a),fill-z*slope+.028*sin(23*u-age*7+a)*(1-u),z)
   }
   g.save();g.lineJoin=g.lineCap='round';
   if(age<2.24){
    const m=ease((age-.55)/1.31);
    if(window.binaryFire)window.binaryFire(g,X,Y,w,h,.42+(age-.55)*1.45,m,src);
    else if(m<1){g.globalAlpha=1;g.drawImage(src,0,0,src.width,src.height*(1-m),X-w*.5,Y-h*.5,w,h*(1-m))}
   }
   g.globalCompositeOperation='lighter';
   if(age<2.69)for(const p of pts){
    const q=(age-p.delay)/(.43+.23*p.s);if(q<=0||q>=1)continue;
    const [x,y]=wave(p.u,p.a);
    const px=(1-q)*(X+p.x*w)+x*q+R*.165*sin(PI*q)*sin(q*5+p.a);
    const py=Y+(p.y-.5)*h;
    const alpha=ease(q/.12)*(.26+.58*p.b)*(1-ease((q-.88)/.12));
    point(px,py+(y-py)*q*q-.115*R*sin(PI*q),p,alpha,.85,p.id%3===0)
   }
   for(let j=0;j<44;j++)trace(u=>wall(u,j*T/44),.048+.035*cos(j*1.74),.56,'#b6e8ff',23);
   for(const u of [0,.036,1])trace(v=>wall(u,v*T),u===0?.75:.31,u===0?.98:.62,'#c0e5ff',108);
   for(const a of [0,PI])trace(u=>wall(u,a),.61,.85);
   // Stronger edge reflection on the near half as the cup rises.
   trace(u=>wall(.008,.23+(PI-.46)*u),.25+.36*L,1.4);
   for(let i=0;i<525;i++){
    const p=pts[i],q=p.v,r=p.a+age*.058;
    const z=wall(q,r);
    point(z[0],z[1],p,(.16+.45*p.b)*fade*(.77+.23*cos(age*2+p.phase)),.91+.18*tip,i%6===1)
   }
   if(water>0){
    const [wx,wy]=wave(0,0);
    glow(wx,wy,R*zoom*1.4,'#66d4e8',water*.19);
    g.beginPath();for(let j=0;j<=100;j++)g.lineTo(...wave(1,T*j/100));
    g.closePath();g.fillStyle='#90d7f9';g.globalAlpha=(.055+.08*tip)*water;g.fill();
    for(let j=0;j<7;j++){
     let r=(j/7+age*.33)%1;
     trace(u=>wave(r,T*u),water*.33*sin(PI*r),.62)
    }
    trace(u=>wave(1,T*u),.59*water,.84)
   }
   // From the centre of the near rim, track a translucent sheet travelling
   // in +z. Its width and droplet sizes increase towards the viewer.
   function spill(u,s){
    const v=.85*ease(u),a=.164*s;
    const m=6.3*R/(D-A*cos(a)-v);
    const spread=1+1.19*u*u;
    const cx=X+m*(sin(a)*spread+.009*sin(11*s+5*u)*u);
    const py=B*cos(a)+v*(.123+.033*cos(5*s))+.043*v*v;
    return [cx,cy+m*py]
   }
   const front=cl((clock-.36)/1.03),film=ease((clock-.36)/.44)*(1-ease((post-.24)/.54));
   if(film>.003){
    const lip=spill(0,0);
    glow(...lip,R*1.4,'#94ddff',film*.28);
    g.beginPath();
    for(let i=0;i<=64;i++)g.lineTo(...spill(front*i/64,-1));
    for(let i=0;i<=32;i++)g.lineTo(...spill(front,i/16-1));
    for(let i=64;i>=0;i--)g.lineTo(...spill(front*i/64,1));
    g.closePath();
    const z=g.createLinearGradient(X,lip[1],X,spill(front,0)[1]);
    z.addColorStop(0,'#8eccf7');z.addColorStop(.56,'#8eccf786');z.addColorStop(1,'#8eccf700');
    g.globalAlpha=.165*film;g.fillStyle=z;g.fill();
    for(let j=0;j<12;j++){
     const s=2*j/11-1;
     trace(v=>spill(front*v,s),film*(j===0||j===11?.32:.064),.8,'#a6e8ff',16)
    }
   }
   // Reflections follow the liquid from the tilted surface past the lip
   // until the water has fully crossed into the star field.
   if(film>.003)for(let i=545;i<874;i++){
    const p=pts[i],a=(clock-.36)*1.76-p.s,amount=a-Math.floor(a);
    const q=amount*front,side=(p.v-.5)*1.94;
    const [x,y]=spill(q,side),glint=.75+.25*sin(p.phase+age*9);
    point(x,y,p,glint*film*fade*.78*(1-q),.74+q*.43,i%14===0)
   }
   if(!transfer){
    last=[];
    for(let i=0;i<329;i++){
     const p=pts[i],phi=p.a+age*(.26+.32*p.v),edge=.39+.64*p.b;
     const q=(clock-edge)/(1.43-edge+.13*p.v);
     const br=.14+.79*ease((age-.93-p.y*.91)/.39);
     const [x,y]=wave(p.u,phi),a=p.s*2-1;
     if(q<=0){
      const e=ease(1+(clock-edge)/.42),lip=spill(0,a);
      point(x+(lip[0]-x)*e,y+(lip[1]-y)*e,p,br*(.47+.49*p.s),.93,i%7===0);continue
     }
     // Same positions and instantaneous velocities pass into carryStars67.
     const towardEye=u=>{
      const [px,py]=spill(u,a),z=u*u*u*R*.82*p.u;
      return [px+z*cos(p.phase),py+.79*z*sin(p.phase)]
     };
     const [px,py]=towardEye(q),size=.88+.84*q*q;
     if(f>=.5){
      const [x1,y1]=towardEye(q+.001/(1.43-edge+.13*p.v));
      last.push({x:px,y:py,vx:(x1-px)*1e3,vy:(y1-py)*1e3,r:(.32+.68*p.s)*size})
     }
     point(px,py,p,.41+.5*p.s,size,i%6===1)
    }
   }
   g.restore()
  }
  function emit(){transfer=true;return last}
  return {down,move,up,cancel,auto,draw,emit}
 }
})();
