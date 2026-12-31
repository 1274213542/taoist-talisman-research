(()=>{let day100=document.documentElement.dataset.draft55==='line';
window.addEventListener('paperchange',e=>{day100=e.detail==='line'});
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
   if(abs(u)<.15||abs(u)>1.95||abs(v-.82)>1.12)return;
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
 // Both gussets, the woven hem, the hanging cords and the lining use one
 // pattern. The last Bézier on each half ends at the same horizontal tangent.
 const fabric134=()=>[(day100?'#325f9f':'#9edafb'),(day100?'#325f9f':'#88b5e3'),(day100?'#193d78':'#bcc7ef'),(day100?'#325f9f':'#9bdbec'),(day100?'#126883':'#cbf6fc')];
 let palette=fabric134(),fabricTone134=day100;
 const ratio=min(2,max(1,ctx.canvas.width/W)),extent=a*4.8;
 const cloth=document.createElement('canvas');cloth.width=Math.ceil(extent*ratio);cloth.height=Math.ceil(a*5.76*ratio);
 const g=cloth.getContext('2d');g.scale(ratio,ratio);g.lineJoin=g.lineCap='round';
 function path(fn,n,closed=false){
  const p=new Path2D();p.moveTo(...fn(0));for(let i=1;i<=n;i++)p.lineTo(...fn(i/n));if(closed)p.closePath();return p
 }
 function line(p,c,alpha,w){g.globalAlpha=alpha;g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}
 function shine(p,k=1){
  line(p,(day100?'#4479b9':'#679ee0'),.09*k,.034);line(p,(day100?'#325f9f':'#98ccec'),.27*k,.017);
  line(p,(day100?'#193d78':'#d5f6ff'),.86*k,max(.0075,.67/a))
 }
 const bez=(p,q,r,s,v)=>p*(1-v)**3+3*q*v*(1-v)**2+3*r*v*v*(1-v)+s*v**3;
 function bit(x,y,b,opacity,size=.078,ink=3,turn=0){
  g.save();g.scale(1/a,1/a);glyph(g,b,x*a,y*a,max(4.2,a*size),opacity,ink,turn);g.restore()
 }
 // Only the film's transparent layer is measured. The source image is untouched.
 function measurePlate(){
  const t=document.createElement('canvas');t.height=192;t.width=max(1,Math.round(t.height*src.width/src.height));
  const c=t.getContext('2d');c.drawImage(src,0,0,t.width,t.height);
  try{
   const d=c.getImageData(0,0,t.width,t.height).data;
   let l=t.width,r=-1,u=t.height,b=-1;
   for(let j=0;j<t.height;j++)for(let i=0;i<t.width;i++)if(d[4*(j*t.width+i)+3]>65){l=min(l,i);r=max(r,i);u=min(u,j);b=max(b,j)}
   if(l<r&&u<b)return [(l+r+1)/(2*t.width),(u+b+1)/(2*t.height),(r-l+1)/t.width,(b-u+1)/t.height]
  }catch{}
  return [.5,.5,1,1]
 }
 const [cx,cy,iw,ih]=measurePlate();
 const hem=2.36;
 const clasp=(s,q=tie)=>[s*(1.055+(s===side?.605:.14)*q),.53-.13*q];
 function cord(s,t,throat){
  const [x,y]=clasp(s),pull=s===side?tie:0;
  for(const k of [-1,1]){
   const p=path(u=>[s*throat+(x-s*throat)*u,.415+(y-.415)*u+.017*k+(.106+.041*k)*(1-pull)*sin(PI*u)],28);
   shine(p,.78)
  }
  // Two return loops, a constricted knot, then the loose binary threads.
  g.save();g.translate(x,y);g.scale(s,1);
  for(let k=0;k<2;k++){
   const loop=new Path2D();loop.moveTo(0,.012);
   loop.bezierCurveTo(.05,-.20,.36,-.33+k*.16,.292,-.108+k*.14);
   loop.bezierCurveTo(.255,-.028+k*.15,.067,-.092+k*.27,0,0);
   shine(loop,.8-.24*k)
  }
  g.rotate(-.070+.058*sin(1.6*t+s)-pull*.16);
  const strand=new Path2D();strand.moveTo(0,0);strand.bezierCurveTo(-.04,.22,.19,.25,.13,.57);shine(strand,.84);
  for(let n=0;n<2;n++){
   let c=new Path2D();c.ellipse(.008,n*.018,.046,.026,n?.67:-.67,0,T);shine(c,.93)
  }
  g.translate(.13,.57);
  for(let k=0;k<3;k++)shine(path(u=>[(u-.5)*.085,-.012+.021*k],4),.75)
  for(let k=-5;k<=5;k++){
   const p=path(u=>[k*(.005+.011*u)+.065*u*u*sin(t*1.82+s+u*2.6+k*.08),.052+u*(.456+.091*cos(k*1.48))],23);
   line(p,palette[abs(k)%5],.64-.071*abs(k),.0055)
  }
  g.restore();
  if(inBag&&!done&&tie<.19){const u=t*.62%1;for(let i=0;i<4;i++)bit(x+s*(.072+.36*u+.08*i),y-.03,i%2,.78*sin(PI*u),.092,2)}
 }
 function drawBag(t,f){
  const hide=sm((f-.26)/.86);if(hide>=1)return;
  const scale=a*(1-.24*hide),y0=Y-.12*a*hide;
  g.clearRect(0,0,extent+2,a*5.76+2);g.save();g.translate(extent*.5,2.94*a);g.scale(scale,scale);
  const q=tie,w=.89-.48*q,d=.151*(1-.86*q),neck=.69-.45*q;
  const lip=(x,z)=>[x*w, z*d*Math.sqrt(max(0,1-x*x))-(.041+.052*q)*cos(PI*x*4.5)-.024*cos(PI*x*2.5)+.011*sin(t*.95+x*7)];
  const flank=u=>{
    if(u<.51){let v=u/.51;return [bez(neck,neck+.062,1.04,1.035,v),bez(.415,.700,.703,1.325,v)]}
    if(u<.73){let v=(u-.51)/.22;return [bez(1.035,1.033,.99,.829,v),bez(1.325,1.6,1.841,2.01,v)]}
    let v=(u-.73)/.27;return [bez(.829,.628,.272,0,v),bez(2.01,2.224,hem,hem,v)]
  };
  function edge(x,u){
   let [wide,y]=flank(u);
   let tuck=(1-x*x)*sin(PI*u)*(sin(10*x+.53+2*u)*.069+.013*sin(t+7*x));
   return [x*wide+tuck,y+.067*(1-x*x)*(1-sm(u/.24))*(1-.52*q)]
  }
  function pleat(x,u,z=1){
   const [l,h]=lip(x,z),[r,b]=edge(x,0);
   return [bez(l,l*1.08,r*.96,r,u),h+(b-h)*u]
  }
  const body=new Path2D();
  body.moveTo(...lip(-1,1));
  for(let i=1;i<=96;i++)body.lineTo(...lip(i/48-1,1));
  for(let i=1;i<=24;i++)body.lineTo(...pleat(1,i/24));
  for(let i=1;i<=96;i++)body.lineTo(...edge(1,i/96));
  for(let i=95;i>=0;i--)body.lineTo(...edge(-1,i/96));
  for(let i=23;i>=0;i--)body.lineTo(...pleat(-1,i/24));
  body.closePath();
  const lining=new Path2D();
  for(let i=0;i<=96;i++)lining.lineTo(...lip(i/48-1,-1));
  for(let i=96;i>=0;i--)lining.lineTo(...lip(i/48-1,1));
  lining.closePath();g.fillStyle=(day100?'#bcd3e9':'#020d21');g.globalAlpha=.63;g.fill(lining);
  shine(path(u=>lip(2*u-1,-1),96),.82);
  for(let j=0;j<38;j++)line(path(v=>pleat(j/18.5-1,v,-1),18),palette[j%5],.13,.005);
  const tucked=sm((dy-.36)/2.14)*sm((1.31-abs(dx))/.64);
  const k0=min(1.18/src.width,1.97/src.height),k1=min(1.12/(iw*src.width),1.392/(ih*src.height),k0*1.12);
  const k=k0+(k1-k0)*tucked;
  const x=dx*(1-.77*tucked),y=-1.37+dy+.266*tucked;
  g.globalAlpha=1-.035*tucked;
  g.drawImage(src,x-k*src.width*cx,y-k*src.height*cy,k*src.width,k*src.height);
  // Transparent warp. Density increases near the turns of the folded silk.
  g.save();g.clip(body);
  const wash=g.createLinearGradient(-1.03,0,1.03,0);
  for(const [p,c] of [[0,(day100?'#325f9f51':'#8bc8fb51')],[.09,(day100?'#4479b92a':'#607fb32a')],[.27,(day100?'#bcd3e904':'#0a163304')],[.72,(day100?'#bcd3e905':'#15295205')],[.94,(day100?'#4479b92a':'#749bd72a')],[1,(day100?'#325f9f58':'#abdafa58')]])wash.addColorStop(p,c);
  g.fillStyle=wash;g.globalAlpha=.82;g.fill(body);
  for(let j=-38;j<=38;j++){
   let x=sin(j*PI/76),h=.5+.5*cos(x*14.2);
   line(path(v=>pleat(x,v),20),palette[(j+40)%5],.11+.43*h*h,.007);
   line(path(v=>edge(x,v),60),palette[(j+40)%5],(.049+.122*h*h)*(.49+abs(x)),.005);
  }
  for(let j=-4;j<=4;j++){
   const x=j/4.5;
   shine(path(v=>pleat(x,v),24),.56);
   line(path(v=>edge(x,v*.43),40),(day100?'#193d78':'#bad4ed'),.20,.006)
  }
  // A continuous doubled seam folds inward on each side and meets below the ink.
  for(let n=0;n<3;n++){
   const seam=path(v=>{
    const u=1-abs(2*v-1),s=v<.5?-1:1,[x,y]=edge(s,u);
    return [x*(.96-n*.032),y-(.05+.066*n)*u*u]
   },122);
   if(n===1){g.save();g.setLineDash([.015,.038]);shine(seam,.74);g.restore()}
   else shine(seam,n===0?.58:.33)
  }
  for(const s of [-1,1])for(let j=0;j<7;j++){
   const r=(.52+j*.068)*s,flow=t*(.047+.005*j)+j*.314;
   for(let n=0;n<19;n++){
    const u=(flow+n/19)%1,[x,y]=edge(r,u);
    const p=.56+.44*sin(7*j+n*5.453+t*1.1+s);
    const fade=sm(u/.09)*sm((.994-u)/.28);
    if(p>.37)bit(x,y,(n+j*j+(n>>1))&1,(.2+.51*p)*fade,.063+.027*p,(j%2)?12:2,.17*r*sin(u*5));
    else{g.fillStyle=(day100?'#325f9f':'#b3dbff');g.globalAlpha=fade*.6;g.fillRect(x-.007,y-.007,.014,.014)}
   }
  }
  g.restore();
  shine(body,.96);
  for(let j of [-1,1])shine(path(u=>{const x=2*u-1;return[neck*x,.415+.067*(1-x*x)*(1-.52*q)+j*.019+.006*sin(x*13)]},62),.84);
  cord(-1,t,neck);cord(1,t,neck);
  g.restore();
  ctx.save();ctx.globalAlpha=1-hide;
  ctx.drawImage(cloth,X-extent*.5,y0-2.94*a,cloth.width/ratio,cloth.height/ratio);ctx.restore();
  glow(X+x*scale,y0+y*scale,a*1.26,(day100?'#325f9f':'#8db4e9'),(.21-.06*tucked)*(1-hide));
  for(let s of [-1,1]){const [cx,cy]=clasp(s);glow(X+cx*scale,y0+cy*scale,.37*scale,(day100?'#325f9f':'#9ee8ff'),(inBag?.40:.18)*(1-hide))}
 }

 // Particles leave the two drawstrings at the places where the knots tighten.
 let seed=3218,when=-1,points=null;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function spin(){
  return Array.from({length:232},(_,i)=>{
   const s=i%2?1:-1,u=rand(),v=rand(),r=rand(),q=rand(),l=rand(),b=rand();
   const [kx,ky]=clasp(s,1), onCord=i%3===1, px=onCord?kx+.13*s*r:kx*u;
   return {x:X+a*px,y:Y+a*(onCord?ky+.88*r:.42+.029*cos(8*u)),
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
  points??=spin();ctx.save();ctx.globalCompositeOperation=day100?'source-over':'lighter';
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
  if(fabricTone134!==day100){fabricTone134=day100;palette=fabric134();points=null}
  if(!gesture){
   const e=1-exp(-16*dt);
   dy+=((inBag?2.51:0)-dy)*e;dx-=dx*e;tie+=((done?1:0)-tie)*e
  }
  drawBag(t,f);silk(f)
 }
 return {draw,down,move,up,cancel,auto,emit,
  savePouch:()=>({inBag,side}),
  resumePouch:s=>{if(s?.inBag){inBag=true;side=s.side;dy=2.51;hint()}}
 }
};
})();