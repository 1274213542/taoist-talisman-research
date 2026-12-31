(()=>{let day100=document.documentElement.dataset.draft55==='line';
window.addEventListener('paperchange',e=>{day100=e.detail==='line'});
/* Codex · 2026-12-29 · 投水. Rippling reflection, refraction and a continuous wake. */
window.riteScenes[5]=function water(env){
 const {ctx:g,src,W,H,glow}=env,{min,max,PI,cos,sin,atan2,abs,hypot,exp}=Math;
 const bit=window.codeSky.glyph,T=PI*2,S=min(W,H),X=W*.5,Y=H*.605,A=min(.36*W,.31*H),B=min(.17*H,.59*A);
 const clamp=u=>max(0,min(1,u)),s=u=>(u=clamp(u),u*u*(3-2*u)),pulse=u=>sin(PI*clamp(u));
 const scale=min(.269*H/src.height,.41*S/src.width),iw=src.width*scale,ih=src.height*scale;
 let seed=33241;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const horizon=Y-B*1.38,distance=H-horizon;
 const fog=g.createLinearGradient(0,horizon-.085*H,0,H);
 for(const [p,c] of [[0,(day100?'#bcd3e900':'#08203a00')],[.14,(day100?'#4479b949':'#1b467949')],[.26,(day100?'#bcd3e964':'#153b6164')],[.62,(day100?'#bcd3e972':'#071d3a72')],[1,(day100?'#bcd3e900':'#030e1700')]])fog.addColorStop(p,c);
 const stars=Array.from({length:roundCount()},()=>({x:rnd()*W,y:rnd(),a:rnd()*T,q:rnd(),v:rnd(),p:rnd()}));
 function roundCount(){return min(5900,1480+Math.round(W*H*.0038))}
 const droplets=Array.from({length:364},(_,i)=>({a:rnd()*T,r:rnd(),z:rnd(),l:rnd(),k:rnd(),i}));
 let angle=0,st=0,arc=0,hold=false,done=false,prog=0,restore=0,release=0,heading=1,emitted=[],taken=false;
 const initHint=()=>env.setHint('沿水面的光环画一圈','水面の光の輪を一周なぞる');initHint();
 function position(x,y){const u=(x-X)/A,v=(y-Y)/B;return [atan2(v,u),hypot(u,v)]}
 function down(x,y){
  if(done)return;
  const [a,r]=position(x,y);
  if(r<.30||r>1.94){env.setHint('从光环上起笔，沿水面画一圈','光の輪に触れ、そのまま一周なぞる');return}
  hold=true;st=angle=a;arc=0;restore=0;initHint()
 }
 function trigger(){
  if(done)return;
  heading=arc<0?-1:1;release=arc;done=true;hold=false;env.complete()
 }
 function move(x,y){
  if(!hold||done)return;
  const [a,r]=position(x,y),da=atan2(sin(a-angle),cos(a-angle));angle=a;
  if(r<.23||r>2.08||abs(da)>1.28)return;
  arc+=da;
  if(abs(arc)>=5.25)trigger()
 }
 function cancel(){if(done||!hold)return;hold=false;restore=.36;env.setHint('沿亮起的水纹，再画一圈','光る波紋をもう一度なぞる')}
 function up(x,y){if(hold&&x!=null)move(x,y);cancel()}
 // One parametric trajectory per glint. The outgoing scene receives these same points and tangents.
 function point(p,t,f){
  let age=max(0,f),inward=s(age/.39),cast=max(0,age-.22-.15*p.k);
  const a=p.a+t*(.077+.09*p.z)+(done?release:arc*(hold?1:s(restore/.36)))*(.096+.165*p.l)+
     heading*((.89+.86*p.z)*s(age/.68)+cast*.63);
  const r=(.078+.84*p.r**.63)*(1-.64*inward)+cast*(.77+1.27*p.z);
  let x=X+A*r*cos(a),y=Y+B*r*sin(a)*(.92-.35*inward);
  y+=sin(t*2.35+p.a*6+.015*x)*1.46;
  const launch=.79+.21*p.l;
  y-=launch*H*(.26+.74*p.k*p.k)*cast*(1-.96*cast);
  return [x,y]
 }
 function wake(t,f,draw){
  const out=[],a=.24+.55*prog+.21*s(f/.37),cast=s((f-.23)/.45);
  g.fillStyle=(day100?'#126883':'#cdffff');
  for(const p of droplets){
   const [x,y]=point(p,t,f),q=(.56+.44*cos(p.a*7+3*t))**2;
   const alpha=clamp((a*(.25+.69*q)+.14*cast)*(1-s((f-1.22)/.9)));
   const width=.46+1.35*p.r*q+.75*cast;
   const binary=p.i%17===1&&p.k>.2;
   const next=f>=0?point(p,t+1/120,f+1/120):null;
   if(draw){
    if(p.i%8===0)glow(x,y,5+12*p.l,(day100?'#1688b2':'#76d8ff'),alpha*.72);
    if(binary)bit(g,p.i%2,x,y,4.1+2.7*p.l+cast*2.2,alpha*.94,p.z>.5?11:2);
    else{
     if(cast>.01){
      const dx=next[0]-x,dy=next[1]-y;
      g.strokeStyle=(day100?'#325f9f':'#b1e5ff');g.lineWidth=width*.54;g.globalAlpha=alpha*.37*cast;
      g.beginPath();g.moveTo(x,y);g.lineTo(x-dx*2.21,y-dy*2.21);g.stroke()
     }
     g.globalAlpha=clamp(alpha);g.fillRect(x-width*.5,y-.4,width,.55+width*.38)
    }
   }
   if(f>=0&&x>=0&&x<=W&&y>=0&&y<=H){
    const [x1,y1]=next;
    out.push({x,y,vx:(x1-x)*120,vy:(y1-y)*120,id:p.i,r:binary?1.65:width*.5,intensity:alpha})
   }
  }
  return out
 }
 function waterLight(t,f){
  g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle=fog;g.fillRect(0,horizon-H*.085,W,distance+H*.085);
  g.globalCompositeOperation=day100?'source-over':'lighter';
  g.save();g.translate(X,Y);g.scale(1,.33);glow(0,0,A*1.93,(day100?'#4479b9':'#2d7fb3'),.24+.098*prog);g.restore();
  // Short reflections break into smaller, more densely spaced glints toward the horizon.
  const drift=t*1.85,impact=max(0,f-.16),gain=pulse((f-.15)/1.08),mirror=max(.14*A,iw*.59);
  for(let i=0;i<stars.length;i++){
   const p=stars[i],z=p.y*p.y;
   const y=horizon+distance*z,dx=p.x-X,dy=y-Y;
   const r=hypot(dx/A,dy/B),band=(r-1)*16+sin(p.x*.05+t)*.31;
   const v=sin(5.13*z+dx*.021+drift),h=sin(y*.38+.026*dx-drift+.7*v)+.27*sin(1.52*y+.13*p.x+drift*1.32);
   const crest=clamp(.55*(h+.93))**6,fade=s(p.y/.27)*(1-s((p.y-.76)/.24));
   const center=exp(-abs(dx)/(mirror*(.53+z*.83))),rip=exp(-abs(band)*.85);
   const wake=exp(-6*abs(r-2.45*impact))+.45*exp(-12*abs(r-1.5*impact));
   const glint=fade*(.021+.158*crest+.12*center+.224*rip+.38*wake*gain)*(.11+.89*p.q);
   const xx=p.x+(.6+z*2.8)*sin(y*.27+.026*dx+drift+p.a);
   g.globalAlpha=clamp(glint);
   g.fillStyle=i%5?(day100?'#1688b2':'#6ecaf0'):(day100?'#193d78':'#d1f6ff');
   g.fillRect(xx,y+v*(.47+z*1.57),.43+(1.9+z*8.6)*p.v**2,.43+p.p*.64);
   if(glint>.137&&i%6===1)glow(xx,y,4+p.v*8,(day100?'#1688b2':'#62dfff'),glint*.63)
  }
  // Low, rippled highlights start and end at different azimuths. No stroked outline.
  for(let j=0;j<5;j++){
   const r=j===0?1:j<3?.96+.065*j:.05+2.19*max(0,f-.14-(j-3)*.17);
   const alpha=j===0?.63*(1-s(f/.43)):j<3?.23*(1-s(f/.44)):pulse((f-.14-(j-3)*.17)/1.19)*.82;
   if(alpha<.015)continue;
   const count=440;
   for(let i=0;i<count;i++){
    const a=T*i/count,front=.5+.5*sin(a);
    const w=sin(a*5.3+drift)+.75*cos(13*a-1.14*drift)+.77*sin(29*a+drift*.8);
    const x=X+A*r*cos(a)+w*.57,y=Y+B*r*sin(a)+w*(.53+.86*front);
    const value=alpha*(.11+.87*clamp(.59+.29*w)**2)*(.62+.38*front);
    g.fillStyle=(day100?'#325f9f':'#a8edff');g.globalAlpha=value;g.fillRect(x,y,.6+1.54*sin(a)**2,.56+.48*front);
    if(i%28===4)glow(x,y,3+.022*S,(day100?'#1688b2':'#58d6fc'),value*.71)
   }
  }
 }
 function ink(t,f){
  // The upright glyph crosses the plane with no scale jump. Reflection and immersed strokes
  // are resampled in strips against the same moving surface.
  const plunge=s(max(0,f)/.83),sy=.352*H+sin(t*1.83)*1.85+prog*.078*H;
  const y0=sy+(Y+ih*.68-sy)*plunge-ih*.5,wx=X-.5*iw;
  const sliceCount=max(46,Math.ceil(ih/1.5)),height=ih/sliceCount;
  const ripple=sin(t*2)*.75+sin(t*3)*.42;
  if(f<.89){
   glow(X,min(Y,y0+ih*.52),min(S*.45,ih*1.18),(day100?'#1688b2':'#7ad6e9'),.22*(1-s(f/.75)));
   const h=max(0,min(ih,Y+ripple-y0));
   if(h>.05){
    g.globalAlpha=1;g.drawImage(src,0,0,src.width,src.height*h/ih,wx,y0,iw,h)
   }
   for(let j=0;j<sliceCount;j++){
    const dy=y0+j*height-Y-ripple,submerged=dy>=0;
    const depth=abs(dy)/max(ih,1),phase=dy*.237+1.35*sin(.69*dy+t*1.83)+t*2.19;
    const wobble=sin(phase)+.31*cos(dy*.57-t*2.8)+.17*sin(dy*2.2-t);
    const d=wx+(1.2+8.1*depth+4.63*plunge)*wobble;
    const py=Y+ripple+abs(dy)*(submerged?.52:.61);
    const opacity=submerged?.73*exp(-depth*6.4)*(1-s((f-.54)/.30)):.32*exp(-depth*.97);
    g.globalAlpha=clamp(opacity*(.72+.24*sin(phase*.51)+.08*cos(.72*j)));
    g.drawImage(src,0,src.height*j/sliceCount,src.width,src.height/sliceCount,d,py,iw,height*.71+.36)
   }
  }
  g.save();g.translate(X,Y+ripple);g.scale(1,.12);
  glow(0,0,iw*1.13,(day100?'#1688b2':'#7ee1fe'),.09+.64*pulse((f-.13)/.80));g.restore()
 }
 function draw(t,dt,f){
  g.save();g.globalCompositeOperation=day100?'source-over':'lighter';
  if(!done){restore=max(0,restore-dt);prog=clamp(abs(arc)/5.25)*(hold?1:s(restore/.36))}
  else prog=min(1,clamp(abs(arc)/5.25)+s(f/.13));
  waterLight(t,f);ink(t,f);
  if(!taken){const out=wake(t,f,true);if(out.length)emitted=out}
  const fade=1-s(f/.37);
  if(fade>0){
   const a=hold?angle:done?angle+heading*f*1.13:t*1.03;
   for(let j=0;j<94;j++){
    const q=j/94,b=a-(hold||done?(arc<0?-1:1)*min(1.32,abs(arc)):1.09)*q;
    const xx=X+A*cos(b),yy=Y+B*sin(b),alpha=fade*(1-q)**2;
    if(j%4===0)glow(xx,yy,4+3*(1-q),(day100?'#325f9f':'#95edff'),alpha*.57);
    g.globalAlpha=alpha*.86;g.fillStyle=(day100?'#126883':'#c5faff');g.fillRect(xx-.6,yy-.46,1.73,.98);
    if(!j){glow(xx,yy,21,(day100?'#325f9f':'#8adaff'),fade*.67);glow(xx,yy,6,(day100?'#126883':'#e8ffff'),fade)}
   }
  }
  g.restore()
 }
 function emit(){
  if(!emitted.length){g.save();emitted=wake(0,.50,false);g.restore()}
  taken=true;return emitted.map(p=>({...p}))
 }
 return {draw,down,move,up,cancel,auto:trigger,emit}
};
})();