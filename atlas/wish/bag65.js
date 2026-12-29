/* Codex · 2026-12-29 · 入囊. Starlit threads. */
window.riteScenes[7]=env=>{
 const {ctx,src,W,H,glow}=env,{min,max,sin,cos,PI,exp,abs,pow}=Math;
 const X=W/2,Y=.485*H,a=min(.247*W,.125*H,122),T=2*PI;
 const {glyph}=window.codeSky,cl=x=>max(0,min(1,x)),sm=x=>(x=cl(x),x*x*(3-2*x));
 let inBag=false,done=false,gesture=null,dy=0,dx=0,tie=0,side=1;
 function hint(){
  if(!inBag)env.setHint('将符向下放入锦囊','符を下の袋に入れる');
  else env.setHint('向外拉动抽绳，收紧袋口','左右どちらかのひもを外側に引く')
 }
 hint();
 function down(x,y){
  if(gesture||done)return;
  let u=(x-X)/a,v=(y-Y)/a;
  if(!inBag){
   if(abs(u-dx)>1.03||abs(v+1.37-dy)>1.37)return
  }else{
   if(abs(u)<.15||abs(u)>1.85||abs(v-.82)>1.12)return;
   side=u<0?-1:1
  }
  gesture={u,v,t:tie,x:dx,y:dy}
 }
 function move(x,y){
  if(!gesture)return;
  let u=(x-X)/a,v=(y-Y)/a;
  if(!inBag){dy=max(-.1,min(2.48,gesture.y+v-gesture.v));dx=max(-1.7,min(1.7,gesture.x+u-gesture.u))}
  else tie=cl(gesture.t+side*(u-gesture.u)/.86)
 }
 function up(x,y){
  if(!gesture)return;
  move(x,y);gesture=null;
  if(!inBag){
   if(dy>=1.19&&abs(dx)<.89)inBag=true;
   hint()
  }else if(tie>.53)finish()
 }
 function finish(){if(done)return;done=true;inBag=true;gesture=null;env.complete()}
 function cancel(){gesture=null}
 function auto(){finish()}
 // Each filament shares its upper end with the drawstring. No opaque backing.
 const palette=['#afe4ff','#95c3dc','#acbbdc','#b7e8f1','#e3fff8'];
 let state=9481;const rs=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const silkstars=Array.from({length:730},(_,i)=>[sin((rs()-.5)*PI),rs(),rs(),rs()*T,i%5]);
 const ratio=min(2,max(1,ctx.canvas.width/W)),extent=a*4.8;
 const cloth=document.createElement('canvas');cloth.width=Math.ceil(extent*ratio);cloth.height=Math.ceil(a*5.7*ratio);
 const g=cloth.getContext('2d');g.scale(ratio,ratio);g.lineJoin=g.lineCap='round';
 function path(fn,n){
  const p=new Path2D();for(let i=0;i<=n;i++)p.lineTo(...fn(i/n));return p
 }
 function line(p,col,alpha,width){
  g.strokeStyle=col;g.globalAlpha=alpha;g.lineWidth=width;g.stroke(p)
 }
 function shine(p,a=1){
  line(p,'#7ad9ff',.089*a,.048);
  line(p,'#83d7f9',.23*a,.021);
  line(p,'#defffc',.89*a,.009)
 }
 function tassel(s,t){
  let q=s===side?tie:0,x=s*(.94+.86*q),y=.42+.026*sin(2.4*t+s)*(1-q);
  const start=neck()+s*(.831-.59*tie);
  for(let i of [-1,1]){
   const cord=path(u=>[start+(x-start)*u,.404+(y-.404)*u+.016*i+(.062+.024*i)*(1-q)*sin(PI*u)],34);
   shine(cord,.88)
  }
  g.save();g.translate(x,y);g.rotate(.09*sin(t*2.3+s)+s*q*.26);
  // A single cord doubles back through the other loop. Open space at each crossing.
  for(let k of [-1,1]){
   const loop=new Path2D();loop.moveTo(-k*.046,-.054);loop.bezierCurveTo(k*.048,-.015,k*.154,.032,k*.075,.105);
   loop.bezierCurveTo(k*.014,.159,-k*.008,.003,-k*.058,.042);loop.quadraticCurveTo(-k*.092,.089,k*.027,.175);
   shine(loop,1.07)
  }
  for(let i=0;i<22;i++){
   const v=(i-10.5)*.0094,fringe=path(u=>[v*(.32+u*.83)+u*u*.066*sin(4*u+i*.093+t*2+s),.186+(.59+.092*cos(i*4.4))*u],16);
   line(fringe,palette[i%5],.32+.32*(1-abs(v)*8),.007)
  }
  for(let j=0;j<3;j++)shine(path(u=>[(u-.5)*.091,.151+.021*j+.019*u],4),1);
  if(inBag&&!done){
   let u=(t*.57)%1;g.scale(1/a,1/a);
   for(let j=0;j<4;j++)glyph(g,j%2,s*(.09+.44*u+.092*j)*a,0,a*.094,.64*sin(PI*u),2)
  }
  g.restore()
 }
 const neck=()=>side*tie*.06;
 function drawBag(t,f){
  const hide=sm((f-.2)/.85);if(hide>=1)return;
  const scale=a*(1-.31*hide),y0=Y-.17*a*hide;
  g.clearRect(0,0,extent+2,a*5.7+2);g.save();g.translate(extent*.5,2.94*a);g.scale(scale,scale);
  let width=1.006-.6*tie,depth=.167*(1-.84*tie);
  const rim=(u,z)=>[neck()+width*u,z*depth*Math.sqrt(max(0,1-u*u))+.022*tie*sin(11*u)*(1-u*u)];
  function at(x,v,back=1){
   const h=cl((v-.16)/.84),round=Math.sqrt(max(0,1-x*x));
   const w=v<.16?width-.176*sm(v/.16):(.83-.6*tie)+(.28+.57*tie)*sin(pow(h,.8)*PI*.855)-(.83-.6*tie+(.28+.57*tie)*sin(PI*.855)-.043)*pow(h,7);
   return [neck()*(1-sm(h*1.55))+x*w+(.029*sin(5*v+t*.8+x*1.75)+.029*tie*sin(x*10+v*2))*sin(PI*v),
     2.43*v+(back*depth*round+.022*tie*sin(11*x)*(1-x*x))*(1-sm(v/.28))-.014*(1-round)*h*h]
  }
  shine(path(u=>rim(2*u-1,-1),104),.78);
  for(let j=0;j<=38;j++){
   const x=sin((j/38-.5)*PI);
   line(path(v=>at(x,v*.21,-1),17),'#addfff',.118,.005)
  }
  // The original ink gradually recedes below the cords, remaining legible inside.
  const tucked=sm((dy-.36)/2.14)*sm((1.31-abs(dx))/.64);
  const k=min(1.19/src.width,2.01/src.height)*(1-.267*tucked-.035*tie);
  const x=dx*(1-.6*tucked),y=-1.37+dy+.265*tucked;
  g.globalAlpha=1-.16*tucked;g.drawImage(src,x-k*src.width*.5,y-k*src.height*.5,k*src.width,k*src.height);
  g.save();g.globalCompositeOperation='lighter';
  for(let j=0;j<=88;j++){
   const u=j/88,x=sin((u-.5)*PI),weight=.095+.04*sin(39*u+.66*cos(t))+.025*sin(134*u);
   line(path(v=>at(x,v),52),palette[j%5],weight*(.55+.78*abs(x)),.0067)
  }
  for(let j of [-1,1])line(path(v=>at(j,v),70),'#bceaff',.44,.008);
  for(let i=0;i<silkstars.length;i++){
   const [u,v,level,phase,color]=silkstars[i],p=at(u,v);
   const alpha=(.28+.4*level)*(.72+.28*sin(t*1.48+phase))*(.35+.65*abs(u)),d=.005+.013*level;
   if(i%16===0){g.save();g.scale(1/a,1/a);glyph(g,i%3?0:1,p[0]*a,p[1]*a,.073*a,alpha*.93,2);g.restore()}
   else{g.globalAlpha=alpha;g.fillStyle=palette[color];g.fillRect(p[0]-.5*d,p[1]-.5*d,d,d)}
  }
  // Slow, shallow streams cling to the outer threads and leave the ink clear.
  g.save();g.scale(1/a,1/a);
  for(let s of [-1,1])for(let j=0;j<5;j++){
   const u=s*(.54+j*.102+.016*sin(1.8*j+.32*t));
   const flow=(.053+j*.008)*t+j*.371+s*.19;
   for(let n=0;n<13;n++){
    const v=(flow+1+n/13)%1;
    const twinkle=.5+.5*sin((j+1)*2.31+n*.957+s*.68+t*.66);
    if(twinkle<.13)continue;
    const p=at(u,v),fade=sm(v/.09)*sm((1-v)/.15);
    glyph(g,(j*3+(s>0?2:0)+n+(n>>1))&1,p[0]*a,p[1]*a,max(4.9,min(8.6,(.073+.012*twinkle)*a)),(.09+.34*twinkle)*fade,j%2?2:3)
   }
  }
  g.restore();
  g.restore();
  shine(path(u=>rim(2*u-1,1),104),.94);
  for(let j of [-1,1]){
   const cord=path(u=>{const x=2*u-1;return[neck()+x*(.831-.59*tie),.405+.016*j+.042*(1-x*x)*(1-tie*.7)+.007*sin(x*12)]},64);
   shine(cord,.97)
  }
  tassel(-1,t);tassel(1,t);
  g.restore();
  ctx.save();ctx.globalAlpha=1-hide;
  ctx.drawImage(cloth,X-extent*.5,y0-2.94*a,cloth.width/ratio,cloth.height/ratio);ctx.restore();
  glow(X+x*scale,y0+y*scale,a*1.55,'#8de4f0',(.21-.06*tucked)*(1-hide));
  for(let s of [-1,1])glow(X+s*scale*(.94+.86*(s===side?tie:0)),y0+scale*.46,.39*scale,'#9ee8ff',(inBag?.39:.19)*(1-hide));
 }
 // Particles leave the two drawstrings at the places where the knots tighten.
 let seed=3218,when=-1,points=null;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function spin(){
  return Array.from({length:232},(_,i)=>{
   const s=i%2?1:-1,u=rand(),v=rand(),r=rand(),q=rand(),l=rand(),b=rand();
   const px=s*(.94+.86*(s===side?1:0))*(i%5===1?1:u);
   return {x:X+a*px,y:Y+a*(.42+.028*cos(8*u)+(i%5===1?.81*r:.08*(r-.5))),
    vx:a*(s*(.11+.7*q)+.32*(v-.5)),vy:-a*(.12+1.42*l*l+.34*u),
    delay:.2*u+.082*b,size:v,color:palette[i%5]}
  })
 }
 let released67=false;
 function emit(){released67=true;
  points??=spin();let f=when<.38?.5:when;
  return points.map(p=>{let t=max(0,f-p.delay);return{x:p.x+t*p.vx,y:p.y+t*p.vy,vx:p.vx,vy:p.vy}})
 }
 function silk(f){
  when=f;if(released67||f<=0||f>1.22)return;
  points??=spin();ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<points.length;i++){
   const p=points[i],t=f-p.delay;if(t<=0)continue;
   let x=p.x+p.vx*t,y=p.y+p.vy*t,alpha=sm(t/.14)*(1-sm((f-.5)/.72))*(.43+.5*p.size),d=.68+1.42*p.size;
   if(i%6===0)glyph(ctx,i>>1&1,x,y,5.1+4.3*p.size,alpha,i%4?10:2);
   else {ctx.fillStyle=p.color;ctx.globalAlpha=alpha;ctx.fillRect(x-.5*d,y-.5*d,d,d)}
   if(i%4===1)glow(x,y,6+4*p.size,p.color,alpha*.65)
  }
  ctx.restore()
 }
 function draw(t,dt,f){
  if(!gesture){
   const e=1-exp(-16*dt);
   dy+=((inBag?2.51:0)-dy)*e;dx-=dx*e;tie+=((done?1:0)-tie)*e
  }
  drawBag(t,f);silk(f)
 }
 return {draw,down,move,up,cancel,auto,emit}
};

