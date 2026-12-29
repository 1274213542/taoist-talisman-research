/* Codex · 2026-12-29. 张贴 · two leaves gathered from starlight. */
window.riteScenes[3]=e=>{
 const {W,H,src,ctx:g,glow}=e,{sin,cos,min,max,abs,hypot,PI,exp}=Math;
 const X=W*.5,C=H*.39,low=H*.771,tall=min(H*.451,W*.963,528),L=tall*.364,Y=C-tall*.135;
 const ratio=src.width/src.height,th=min(.185*H,.36*W,.379*tall,.21*W/ratio);
 const tw=th*ratio,{glyph}=window.codeSky,S=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 let seed=3981;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let near=0,x=X,y=low,toX=X,toY=low,drag=false,hit=false,ax=0,ay=0,settle=false,heat=0,complete=false,clock=.50;
 const help=()=>e.setHint('将符拖至星门中央','符を扉の中央までドラッグ');
 help();
 // Sample the actual plate, including gaps in the writing. All flight coordinates are CSS pixels.
 const ink=[],n=248,stars=[],mist=[];
 const w=src.width,h=src.height,d=src.getContext('2d').getImageData(0,0,w,h).data;
 const stride=max(1,Math.floor(h/330));
 for(let v=0;v<h;v+=stride)for(let u=0;u<w;u+=stride){
  if(d[(v*w+u)*4+3]>73)ink.push([(u/w-.5)*tw,(v/h-.5)*th])
 }
 for(let i=0;i<n;i++){
  const [u,v]=ink.length?ink[Math.floor(rand()*ink.length)]:[(rand()-.5)*tw,(rand()-.5)*th];
  stars.push({u,v,side:rand()<.48?-1:1,dir:v>=0?1:-1,lag:.033+.29*rand(),rise:.21+.37*rand(),q:rand(),p:rand()*PI*2,size:.69+rand()*1.02});
 }
 
 function place(s,f){
  const b=f-s.lag,a=S(b/.40),l=max(0,b-.12),k=S((l-.11)/.56);
  const bend=sin(a*PI)*s.side*(.11+.21*s.q)*th;
  const dx=s.u*(1-a)+bend+s.side*L*s.rise*k*(.3+s.q*1.82)+a*L*.032*cos(s.p+f*8);
  const dy=s.v*(1-.14*a)+s.dir*tall*(l*s.rise*.82+l*l*.11)+sin(s.p+f*8)*a*3.8;
  return [X+dx,Y+dy]
 }
 let released67=false;
 function emit(){released67=true;
  const t=clock;
  return stars.map(s=>{
   const [x,y]=place(s,t),[x1,y1]=place(s,t+.002),[x0,y0]=place(s,t-.002);
   return {x,y,vx:(x1-x0)*250,vy:(y1-y0)*250}
  })
 }
 // All particles share the transparent sky. The denser knots trace the lintel and rings.
 const unit=min(1.14,max(.66,tall/360)),T=2*PI,fadeMotion=e.reduced?0:1;
 const noise=()=>rand()+rand()+rand()-1.5;
 const point=(sx,sy,intensity,width,kind,delay,swirl=0)=>{
   const p=rand()*T,a=rand(),bit=rand()<.5?0:1;
   const col=a<.22?'#84caff':a<.52?'#a6e8fa':a<.76?'#c3fff5':'#e2f7ff';
   mist.push({sx,sy,intensity,width,kind,p,delay,swirl,bit,col,a})
 };
 const count=min(1.32,max(.66,tall/365));
 for(let s of [-1,1]){
  const ringX=s*.113*tall,ringY=.092*tall,radius=tall*.047;
  for(let i=0;i<132*count;i++){
   let a=i/(132*count)*T,d=radius+noise()*unit*2.15;
   point(ringX+cos(a)*d,ringY+sin(a)*d*1.045,.88,unit*(.96+rand()*.72),i%23===0?1:2,.26+sin(a)*.08)
  }
  for(let i=0;i<42*count;i++){
   const a=i/(42*count)*T,r=tall*(.010+noise()*.005);
   point(ringX+cos(a)*r,ringY-radius*1.14+sin(a)*r,.85,unit*(.84+rand()),2,.14);
  }
  for(let i=0;i<480*count;i++){
   const a=rand(),q=rand(),fall=rand(),w=.72+1.26*rand();
   const spread=(1.1+15*q*q*q)*unit;
   const u=1-abs(.5-a)*2;
   const ypos=tall*(a-.475),xpos=s*(L+noise()*spread);
   point(xpos,ypos,(.4+.48*fall)*(1-.6*q*q)*(.8+.18*cos(a*14)),w*unit,i%16?0:1,.08+a*.22);
   const seam=unit*(.94+noise()*(1+7*q*q*q));
   point(s*seam,ypos,(.37+.48*rand())*(1-.5*q*q),w*unit*.81,i%32?0:1,.015+.17*u);
  }
  // A lifted eave dissipates at its tips. No straight structural strokes.
  for(let i=0;i<513*count;i++){
   const u=rand()*1.25,q=rand(),w=.66+1.27*rand(),v=u/1.25;
   const roof=-.469-.061*v**5;
   const dist=(1.6+q**2*14)*noise()*unit;
   point(s*u*L,roof*tall+dist,(.44+rand()*.44)*(1-.6*q*q)*(1-S((u-1.04)/.24)),w*unit,i%20?0:1,.05+u*.17);
   if(i%2===0)point(s*L*v,tall*(.525-.009*v**3)+dist,.4+rand()*.23,w*unit,i%18?0:1,.25+v*.12)
  }
  // Strings of numbers inside each transparent leaf.
  for(let j=0;j<17;j++){
   const u=(j+.5)/17,start=rand()*.81-.48,len=3+Math.floor(rand()*8);
   for(let i=0;i<len;i++){
    const yy=start+i*8.8*unit/tall;
    if(yy>.48)break;
    const xx=s*L*u+noise()*.74;
    if(hypot(xx-ringX,yy*tall-ringY)<radius*1.65)continue;
    point(xx,yy*tall,.1+(.13+.21*u)*rand(),unit*(.54+rand()),i%4!==1?1:0,.17+u*.17,.65+rand())
   }
  }
  for(let i=0;i<480*count;i++){
   const v=rand(),u=.5+noise()*.52,xx=s*L*u,yy=tall*(v-.47);
   point(xx,yy,.13+.36*rand(),unit*(.52+rand()*.81),i%31?0:1,.12+u*.11,rand()*2)
  }
  for(let i=0;i<123;i++){
   const u=rand(),dy=(rand()-.5)*.82*tall;
   point(s*L*(.7+u*.35),dy,.48+.31*rand(),(.7+rand()*1.18)*unit,i%8?3:4,.23*rand(),u)
  }
 }
 function rift(t,f){
   g.save();g.globalCompositeOperation='lighter';
   t*=fadeMotion;
   const come=e.reduced||drag||settle||complete?1:S(t/.89);
   const pull=S((f+.02)/.96),feed=heat*(1-S((f-.06)/.66));
   for(let i=0;i<mist.length;i++){
    const d=mist[i],{sx,sy,a,p,swirl,kind}=d;
    const born=S((come-d.delay*.81)/.59),finish=S((f-d.delay*.68)/(.66+.21*a));
    const along=kind>=3?((t*(.78+.38*a)+p)%1):0;
    let m=born*(1-S((finish-.48)/.52))*(kind>=3?feed*sin(PI*along):1);
    if(m<.012)continue;
    const z=kind>=3?along:finish;
    const drift=1-born,turn=t*.88+p,move=fadeMotion*(kind===2?.18:.42+2*swirl);
    const dx=sx+move*sin(turn)+drift*L*.41*sin(p);
    const dy=sy+move*1.66*cos(turn*.87)+drift*tall*.08*cos(p);
    const rise=(Y-C)*z+sin(z*PI)*(sy*.33+L*.09*sin(p));
    const px=X+(1-z)*dx+sin(z*PI)*sin(p)*L*.09;
    const py=C+(1-z)*dy+rise;
    const shine=.78+.22*cos(p*3+t*(1.1+a));
    // The join thins under the plate as it lands, so its strokes stay legible.
    const veil=heat*(1-S((f-.13)/.46))*(1-S((abs(px-X)-tw*.50)/12))*(1-S((abs(py-Y)-th*.50)/16));
    const k=m*d.intensity*shine*(1+.43*heat+.56*pull)*(1-veil*.978);
    if(kind===1||kind===4)glyph(g,d.bit,px,py,unit*(6.2+3.5*a),min(1,k*1.19),a>.55?3:2);
    else{
     const r=d.width*(.9+.22*shine);
     if(i%18===0)glow(px,py,r*5.5,'#70ccff',k*.63);
     g.globalAlpha=min(1,k);g.fillStyle=d.col;g.fillRect(px-r*.5,py-r*.5,r,r);
    }
   }
   g.restore()
 }
 function draw(t,dt,f){
  if(f>1.68)return;
  const waiting=f<0;
  if(!drag&&!settle&&!complete)toY=low+(e.reduced?0:sin(1.89*t)*2.2);
  const damp=1-exp(-(settle?26:16)*dt);
  x+=(toX-x)*damp;y+=(toY-y)*damp;heat+=((hit?1:near*.69)-heat)*damp;
  if(settle&&hypot(x-X,y-Y)<.7){x=X;y=Y;settle=false;complete=true;e.complete()}
  rift(t,f);
  const opacity=1-S((f-.09)/.83);
  if(opacity>.001){
   const entry=e.reduced||drag||settle||complete?1:S(t/.62),px=waiting?x:X,py=waiting?y:Y;
   glow(px,py,th*(.96+.44*heat),'#77d9ef',(.12+.04*heat)*opacity);
   g.save();g.translate(px,py);
   const z=1+(1-entry)*.51;g.scale(z,z);g.globalAlpha=opacity;g.drawImage(src,-tw/2,-th/2,tw,th);g.restore()
  }
  if(waiting)return;
  clock=f;if(released67)return;
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<n;i++){
   const s=stars[i],power=S((f-s.lag)/.14)*(1-S((f-.83-.18*s.q)/.59));
   if(power<.008)continue;
   const [px,py]=place(s,f);
   if(i%6===0)glow(px,py,8+10*s.q,'#93ddff',.58*power);
   if(i%7===0)glyph(g,i&1,px,py,4.5+s.q*4.5,power*.77,3);
   else{
    g.globalAlpha=power*(.53+.37*s.q);g.fillStyle=i%3?'#c6f5ff':'#9eaeff';
    g.beginPath();g.arc(px,py,s.size*.62,0,2*PI);g.fill()
   }
  }
  g.restore()
 }
 function down(px,py){if(!complete&&!settle&&abs(px-x)<max(tw*.75+10,38)&&abs(py-y)<th*.56+12){drag=true;ax=px-x;ay=py-y}}
 function move(px,py){
  if(!drag)return;
  const dx=px-ax-X,dy=py-ay-Y;
  const gap=hypot(dx/max(38,L*.54),dy/max(56,tall*.254));
  const prev=hit;
  hit=gap<1;near=1-S((gap-.59)/.91);
  const grip=1-.96*near;
  x=toX=X+dx*grip;y=toY=Y+dy*grip;
  if(hit!==prev){if(hit)e.setHint('松手贴上','そのまま離して貼る');else help()}
 }
 function auto(){if(complete)return;drag=false;settle=hit=true;toX=X;toY=Y}
 function cancel(){if(settle||complete)return;drag=hit=false;near=0;toX=X;toY=low;help()}
 function up(px,py){if(!drag)return;move(px,py);if(hit)auto();else{cancel();e.setHint('拖到门心亮起时松手','扉の中央が光ったら離す')}}
 return {draw,down,move,up,cancel,auto,emit}
};

