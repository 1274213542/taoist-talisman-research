(()=>{let day100=document.documentElement.dataset.draft55==='line';
window.addEventListener('paperchange',e=>{day100=e.detail==='line'});
/* Codex · 2026-12-30. 张贴 · twin shutters projected from their hinges. */
window.riteScenes[3]=e=>{
 const {W,H,src,ctx:g,glow}=e,{sin,cos,min,max,abs,hypot,PI,exp}=Math;
 const safe=e.doorSpace;
 const X=W*.5,tall=min(H*.443,W*.903,528,safe?(safe.bottom-safe.top)*.643:Infinity),L=tall*.319;
 const ratio=src.width/src.height,th=min(.185*H,.36*W,.379*tall,.21*W/ratio);
 const low=safe?min(H*.771,safe.bottom-th*.5-4):H*.771;
 const C=safe?min(max(safe.top+.584*tall,H*.39),low-.5*th-.534*tall-7):H*.39,Y=C-tall*.135;
 const tw=th*ratio,{glyph}=window.codeSky,S=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 let seed=3981;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let near=0,x=X,y=low,toX=X,toY=low,drag=false,hit=false,ax=0,ay=0,settle=false,heat=0,complete=false,clock=.50;
 const help=()=>e.setHint('将符拖到门上','符を扉の中央までドラッグ');
 help();
 // Sample the actual plate, including gaps in the writing. All flight coordinates are CSS pixels.
 const ink=[],n=248,stars=[];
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
 // A shallow timber gate drawn from samples of a ridgeline, roof tiles,
 // brackets and door leaves. Coordinates follow the door height, not the screen.
 const unit=tall/400,TAU=2*PI,skin=[],embers=[],drop=[];
 const noise=()=>rand()+rand()+rand()-1.5;
 const baseSeed134=seed;
 function paintGate134(){
 seed=baseSeed134;
 skin.length=embers.length=drop.length=0;
 const white=(day100?'#193d78':'#ecf4ff'),blue=(day100?'#325f9f':'#90bded'),ice=(day100?'#193d78':'#c5dfef'),gold=(day100?'#bd592e':'#ffe0ad'),rose=(day100?'#bd592e':'#f4b481'),iris=(day100?'#325f9f':'#b6bbee');
 const pixel=min(2.4,max(1.25,g.canvas.width/W));
 const sky=document.createElement('canvas');
 const pad=269;
 sky.width=sky.height=Math.ceil(pad*2*unit*pixel);
 const a=sky.getContext('2d'),k=sky.width/(pad*2);
 a.setTransform(k,0,0,k,sky.width/2,sky.height/2);
 const bloom=(ctx,x,y,r,c,opacity)=>{
   const fill=ctx.createRadialGradient(x,y,0,x,y,r);
   fill.addColorStop(0,c);fill.addColorStop(.22,c+'47');fill.addColorStop(1,c+'00');
   ctx.fillStyle=fill;ctx.globalAlpha=opacity;ctx.fillRect(x-r,y-r,r*2,r*2)
 };
 function sprinkle(x,y,br,ink,w=1,scatter=.58){
   const sx=x+noise()*scatter,sy=y+noise()*scatter,q=rand();
   const size=w*(.39+.62*rand()+.83*q**12);
   a.fillStyle=ink;a.globalAlpha=min(1,br*(.17+.99*rand()));
   a.fillRect(sx-size/2,sy-size/2,size,size);
   if(q>.964)embers.push([sx,sy,size,br,ink,TAU*rand(),rand()]);
   if(q>.989)bloom(a,sx,sy,size*5.6,ink,br*.62)
 }
 function line(x,y,u,v,br,ink,freq=1.6,scatter=.58){
   const n=Math.ceil(hypot(u-x,v-y)*freq);
   for(let j=0;j<n;j++){
    const t=(j+rand())/n;
    sprinkle(x+(u-x)*t,y+(v-y)*t,br,ink,1,scatter);
   }
 }
 a.globalCompositeOperation=day100?'source-over':'lighter';
 // Curved tile rows follow the pitch and foreshortening of each roof slope.
 const eave=(u,t)=>-210+56*(1-(1-t)**1.66)-u**3*(9+13*t)-19*t*u**11;
 for(const s of [-1,1]){
   for(let j=0;j<=35;j++){
    const u=j/35;
    for(let i=0;i<91;i++){
     const v=rand(),x=u*(107+96*v),y=eave(u,v);
     const hit=.18+.19*cos(u*PI*3)**4+.24*v**4;
     sprinkle(s*x,y,hit,j%4===0?ice:blue,.89,.7);
     if(i%3===0)sprinkle(s*(x+1.8),y-1,hit*.6,iris,.82,.9);
    }
    const x=s*u*203,y=eave(u,1);
    for(let j=0;j<11;j++)sprinkle(x+noise()*2,y+noise()*1.8,.52,j%3?white:gold,1.25,.58);
    if(j%3===0)line(x,y+.4,x-s*3,y+4.2,.55,gold);
   }
   for(let j=0;j<1160;j++){
    const u=rand(),y=eave(u,1);
    sprinkle(s*u*203,y,.67,ice,.95,1.2);
    if(j%2===0)sprinkle(s*u*193,y+6,.61,blue,1.1,1);
    if(j%3===0)sprinkle(s*u*185,y+9,.39,gold,.94,1);
    if(j%4===0)sprinkle(s*(107+u*96),eave(1,u),.72,ice,1.21);
    if(j%5===0)sprinkle(s*u*107,eave(u,0)+1.3,.68,white,1.16);
    if(j%6===0)sprinkle(s*u*110,eave(u,0)-3,.56,gold,1.1)
   }
   for(let j=0;j<120;j++){
    const u=rand();sprinkle(s*(103+14*u),-220-12*u**2+4*sin(u*3),.66,ice,1.16,1.43)
   }
   for(let j=0;j<9;j++){
    const x=17*j+3,y=-145-9*(x/185)**3;
    line(x*s,y,(x-4)*s,y+10,.4,ice);
    line(x*s,y,(x+4)*s,y+9,.36,iris)
   }
   // Staggered overhanging brackets and paired column shafts.
   for(let j=0;j<4;j++){
    const y=-145+j*5,x=125,l=33-j*6;
    line(s*(x-l),y,s*(x+l),y,.64,j%2?ice:gold,2.3,1.2);
    for(let i=-1;i<=1;i+=2)line(s*(x+i*l),y,s*(x+i*(l-7)),y+6,.56,blue,2.4)
   }
   for(const [x,b,c] of [[110,.45,ice],[114,.25,gold],[121,.71,blue],[124,.37,iris],[136,.6,ice],[139,.24,blue]]){
    line(x*s,-128,x*s,168,b,c,2.15,1)
   }
   for(let j=0;j<1200;j++){
    const t=rand();
    sprinkle((128+noise()*11)*s,-129+296*t,.11+.21*t**4,j%3?blue:gold,.89,1.2)
   }
   for(let j=0;j<7;j++){
    const x=128,w=9+8*(j/6),y=164+2.7*j;
    line(s*(x-w),y,s*(x+w),y,j===0||j===5?.72:.33,j%4===0?gold:ice,2.4)
   }
   for(let j=0;j<3;j++)line(0,-131+j*4,118*s,-131+j*4,j===0?.58:.41,j===1?gold:ice,2.7);
   line(0,177,141*s,177,.47,blue,2);
   line(0,181,152*s,181,.62,ice,2.2,1.32);
   // Faint reflected starlight follows the height and colour of the two posts.
   for(let i=0;i<760;i++){
    const u=rand(),x=s*(rand()<.4?rand()*145:127+noise()*(14+u*20));
    sprinkle(x*(1+.15*u),185+u**2*53,(1-u)**1.6*.35,rand()<.8?blue:gold,1.1,1.48)
   }
   for(let i=0;i<80;i++){
    const x=193*s,y=eave(.96,1)+10+rand()*35;
    sprinkle(x,y,.37,ice,.8,.94)
   }
   for(let i=0;i<185;i++){
    const t=rand()*TAU;
    sprinkle(s*193+2.7*cos(t),-142+4*sin(t),.42,gold,.76,.97)
   }
   for(let j=0;j<62;j++)drop.push({x:s*(rand()>.45?190:128),y:rand()*320,p:rand(),q:rand()});
 }
 // Hinges are the fixed outer edges. A positive angle swings the leaf away
 // from the camera. Each point, including the knocker, has its own depth.
 function door(s,x,y,ink,alpha,r=.88,z=0,digit=false){
  skin.push({s,x:x+noise()*.57,y:y+noise()*.57,ink,alpha,r:r*(.48+.78*rand()),z,q:rand(),digit,p:TAU*rand()})
 }
 for(const s of [-1,1]){
   for(let i=0;i<920;i++){
    const x=1+rand()*108, y=-118+293*rand();
    door(s,x,y,rand()>.75?iris:blue,.14+.25*rand(),.84,0,i%31===0)
   }
   for(const x of [1.8,6,96,101.5,107]){
    for(let j=0;j<250;j++)door(s,x,-119+294*rand(),x<2?gold:x===96?blue:ice,x<2?.76:.42,.93,1)
   }
   for(let j=0;j<12;j++){
    const x=j*7.1+13;
    for(let i=0;i<12;i++){
     const y=-114+i*8+rand()*193;
     if(y>165||hypot(x-32,y-31)<18)continue;
     door(s,x,y,ice,.065+rand()*.23,.85,0,true)
    }
   }
   for(const y of [-117,-110,106,111,157,164,172]){
    for(let j=0;j<122;j++)door(s,4+rand()*101,y,y===164||y===-117?gold:blue,.52,.96,1)
   }
   for(let i=0;i<2;i++)for(let j=0;j<4;j++){
     const u=j*22+17;
     for(let q=0;q<18;q++){
      const t=rand()*TAU;
      door(s,u+cos(t)*1.18,i===0?-98+sin(t):99+sin(t),gold,.64,.8,2)
     }
   }
   // A small hinged ring below a star-shaped boss, off the writing.
   for(let j=0;j<187;j++){
    const t=j*TAU/187;
    door(s,31+8.4*cos(t),31+10.5*sin(t),j%4?gold:white,.82,1.04,5+sin(t)*1.3);
    if(j%2===0){
     const r=3.9+1.27*cos(8*t);
     door(s,31+r*cos(t),19+r*sin(t),j%3?rose:gold,.64,.97,4)
    }
   }
 }
 return {sky,pad}
 }
 let tone134=day100,{sky,pad}=paintGate134();
 function rift(t,f){
   if(tone134!==day100){tone134=day100;({sky,pad}=paintGate134())}
   const motion=e.reduced?0:1,free=!drag&&!settle&&!complete;
   const born=free&&motion?S(t/.95):1;
   if(born<=0||f>1.59)return;
   t*=motion;
   const open=S((f-.14)/1.15),seal=heat*(1-S((f-.10)/.48));
   const theta=(.426+.026*sin(t*.93))*(1-seal)+open*.98;
   const c=cos(theta),sine=sin(theta),af=1-S((f-.27)/1.31);
   const shift=motion*(1-seal)*1.35*sin(t*.56);
   const scale=unit*(.971+.029*born+.078*open);
   const alpha=af*born;
   g.save();g.translate(X,C+unit*shift);g.scale(scale,scale);
   // The galaxy behind the gap and the line of reflected light under it.
   g.globalCompositeOperation='source-over';
   const core=g.createRadialGradient(0,0,4,0,0,210);
   core.addColorStop(0,(day100?'#dbe7f7':'#030814'));core.addColorStop(.78,(day100?'#bcd3e9ab':'#070f24ab'));core.addColorStop(1,(day100?'#bcd3e900':'#0b112000'));
   g.globalAlpha=alpha*.85;g.fillStyle=core;g.fillRect(-211,-211,422,422);
   g.globalCompositeOperation=day100?'source-over':'lighter';
   glow(0,-18,123+100*open,(day100?'#325f9f':'#859cf2'),alpha*(.26+.24*open));
   for(let j=0;j<5;j++){
     const r=8+14*j;
     glow(0,2+(j-2)*34,r+12,(day100?'#325f9f':'#93b6f4'),alpha*(.29-.043*j)*(1-seal))
   }
   const gap=109*(1-c)+3;
   for(let j=0;j<95;j++){
    const q=embers[j],u=(q[6]+t*.092)%1;
    const x=.91*gap*cos(q[5])*u,y=-110+266*(1-u);
    glow(x,y,1.1+q[2]*2.6,(day100?'#193d78':'#d8e1ff'),alpha*(.4+.6*cos(t+q[5])**2)*sin(u*PI))
   }
   // Luminous grains are projected onto the moving leaves. Star paths
   // near the centre bow away from the attached talisman as the doors part.
   const lightX=109*(1-c);
   for(let j=0;j<skin.length;j++){
     const d=skin[j],arm=109-d.x,depth=arm*sine-d.z*c;
     const z=665/(665+depth),jitter=sin(d.p+t*(.64+d.q));
     const drift=open**2*d.q;
     const px=(109-arm*c-d.z*sine+drift*57)*d.s*z;
     const py=(d.y+.46*jitter*motion)*z+drift*(d.y-42)*.58;
     const shade=seal*(1-S((abs(px)-tw*.53/unit)/11))*(1-S((abs(py-(Y-C)/unit)-th*.54/unit)/10));
     const a=alpha*d.alpha*(.79+.21*jitter)*(1-.985*shade)*(1+.36*seal);
     if(d.digit)glyph(g,d.q>.52?1:0,px,py,(7+d.q*2)*z,a,d.q>.44?3:14);
     else{
       const r=d.r*z*(1+.17*jitter);
       g.fillStyle=d.ink;g.globalAlpha=min(1,a);g.fillRect(px-r*.5,py-r*.5,r,r);
       if(j%22===0)glow(px,py,r*6,d.ink,a*.69)
     }
   }
   g.globalAlpha=alpha*(.97-.27*open);
   g.drawImage(sky,-pad,-pad,pad*2,pad*2);
   for(let j=0;j<embers.length;j++){
    const [sx,sy,r,b,ink,p,q]=embers[j],dt=t*(1.4+q*.89)+p;
    const pulse=exp(-(((f-.03)-hypot(sx,sy+48)/440)**2)*104)*1.2;
    const w=alpha*(.16+.55*cos(dt)**6+.36*seal+pulse)*b;
    if(w<.023)continue;
    const x=sx*(1+open*open*q*.55)+.64*sin(dt)*motion;
    const y=sy*(1+open**2*.5)-21*open*q+.57*cos(dt*.67)*motion;
    if(j%19===0)glyph(g,j&1,x,y,8+2*q,w*.78,q>.66?10:14);
    else {
      glow(x,y,r*(4+6*q+pulse*5),ink,min(1,w*.71));
      g.fillStyle=ink;g.globalAlpha=min(1,w);g.fillRect(x-r*.5,y-r*.5,r,r)
    }
   }
   for(let j=0;j<drop.length;j++){
    const d=drop[j],u=(d.p+t*(.084+.14*d.q))%1;
    const tip=abs(d.x)>180;
    const x=d.x+sin(8*u+d.y*.1)*(tip?5:9)*(1+open*3);
    const y=(tip?-137:-112)+u*(tip?115:285);
    const k=sin(PI*u)*alpha*(.23+.48*d.q);
    if(j%5===0)glyph(g,j&1,x,y,8.3,k*.55,14);
    else glow(x,y,1.9+2.5*d.q,j%4?(day100?'#325f9f':'#a4bafa'):(day100?'#bd592e':'#f8cd9b'),k)
   }
   for(const s of [-1,1]){
    glow(193*s,-142,24,(day100?'#bd592e':'#fcc58f'),alpha*(.33+.09*sin(2*t)));
    glow(s*lightX*.96,178,24+12*open,(day100?'#325f9f':'#a9c9f5'),alpha*(.26+.12*sin(1.7*t)));
    glow(s*122,-133,39,(day100?'#325f9f':'#99bdff'),alpha*(.19+.13*seal))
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
   glow(px,py,th*(.96+.44*heat),(day100?'#325f9f':'#a7bff2'),(.07+.045*heat)*opacity);
   g.save();g.translate(px,py);
   const z=1+(1-entry)*.51;g.scale(z,z);g.globalAlpha=opacity;g.drawImage(src,-tw/2,-th/2,tw,th);g.restore()
  }
  if(waiting)return;
  clock=f;if(released67)return;
  g.save();g.globalCompositeOperation=day100?'source-over':'lighter';
  for(let i=0;i<n;i++){
   const s=stars[i],power=S((f-s.lag)/.14)*(1-S((f-.83-.18*s.q)/.59));
   if(power<.008)continue;
   const [px,py]=place(s,f);
   if(i%6===0)glow(px,py,8+10*s.q,(day100?'#325f9f':'#93ddff'),.58*power);
   if(i%7===0)glyph(g,i&1,px,py,4.5+s.q*4.5,power*.77,3);
   else{
    g.globalAlpha=power*(.53+.37*s.q);g.fillStyle=i%3?(day100?'#193d78':'#c6f5ff'):(day100?'#325f9f':'#9eaeff');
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
 function up(px,py){if(!drag)return;move(px,py);if(hit)auto();else{cancel();e.setHint('拖到门中央，松手贴上','扉の中央で指を離す')}}
 return {draw,down,move,up,cancel,auto,emit,post:{low,center:Y,height:th,roof:C-.57*tall}}
};
})();