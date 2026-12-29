/* Codex • 2026-12-30. The frame is a private clock for the published wish engine.
   The containing page owns transport, input, the review list and the native rAF. */
(()=>{
'use strict';
const {min,max,sin,cos,PI}=Math;
const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
const scores=window.scoreList81(1,1,.5,.5);
let clock=0, seq=0, queue=new Map(),release=null,plate,layer,blessing,lit,track,action;
let soft=true,glowGrade;
function grade(v){soft=v;if(layer)glowGrade(transfer<0?-9000:clock-transfer,soft)}
let phase='idle', revealed=-1, transfer=-1, lang=false, usedFallback=false;
const starField=document.getElementById('haze'),ctx=starField.getContext('2d');
// Only this noninteractive subdocument runs on the film clock. No edits to the live site.
const native=performance.now.bind(performance);
let simulated=false;
Object.defineProperty(performance,'now',{configurable:true,value:()=>simulated?clock:native()});
window.requestAnimationFrame=cb=>{queue.set(++seq,cb);return seq};
window.cancelAnimationFrame=id=>queue.delete(id);
const carry=window.carryStars67;
window.carryStars67=opts=>{
 if(transfer<0){transfer=clock;phase='sky'}
 return carry(opts)
};
const art=async()=>{
 const im=new Image();
 im.src='../../media/1db24c03bcbb1a40359bd50b.webp';
 await im.decode();
 const w=im.naturalWidth,h=im.naturalHeight;
 if(!w||!h)throw Error('Empty plate');
 const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});
 c.width=w;c.height=h;g.drawImage(im,0,0);
 // The same full crop and ink extraction as wish.js, 大招經求遂意 (35).
 const raw=g.getImageData(0,0,w,h),d=raw.data,clip=x=>Math.max(0,Math.min(1,x));
 {
  const a=new Uint8Array(w*h),ii=new Float64Array((w+1)*(h+1));
  for(let y=0;y<h;y++){let total=0;for(let x=0;x<w;x++){let p=y*w+x;total+=a[p]=d[p*4+1];ii[(y+1)*(w+1)+x+1]=ii[y*(w+1)+x+1]+total}}
  let radius=Math.max(4,Math.round(w*.034));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let p=y*w+x,x1=Math.max(0,x-radius),x2=Math.min(w,x+radius),y1=Math.max(0,y-radius),y2=Math.min(h,y+radius),stride=w+1;
   let avg=(ii[y2*stride+x2]+ii[y1*stride+x1]-ii[y1*stride+x2]-ii[y2*stride+x1])/((x2-x1)*(y2-y1));
   let strength=Math.max(clip((150-a[p])/67),clip((avg-a[p]-18)/51)*clip((214-a[p])/43));
   d[p*4]=212;d[p*4+1]=246;d[p*4+2]=247;d[p*4+3]=Math.round(255*strength)
  }
 }
 g.putImageData(raw,0,0);
 plate=document.createElement('canvas');plate.width=w;plate.height=h;
 make70.restore(0);make70.paint(plate.getContext('2d'),c);
};
// Each gesture drives the production scene's actual down / move / up handlers.
// Absolute path coordinates are rebuilt on orientation changes.
function guide(mode,{W,H},scene){
 const x=W*.5,y=H*.485,r=min(.247*W,.125*H,122);
 const A=min(.36*W,.31*H),B=min(.17*H,.59*A);
 const low=scene.post?.low??.771*H,delta=low-(scene.post?.center??(.39*H-.135*min(.443*H,.903*W,528)));
 const paths={
  3:[[.92,2.51,u=>[x+sin(PI*u)*min(W*.065,31),low-delta*u]]],
  4:[[1.27,2.27,u=>[x-min(.28*W,.166*H)*u,.155*H+.347*H*cos(u*.52)]]],
  5:[[.84,3.33,u=>[x+A*sin(2*PI*u),H*.605-B*cos(2*PI*u)]]],
  7:[[.75,2.32,u=>[x+.19*r*sin(PI*u),y+r*(-1.37+2.4*u)]],
     [2.91,3.97,u=>[x+r*(.94+.78*u),y+r*.42]]],
  8:[[2.66,4.03,u=>[x,H*(.61-.41*u)]]]
 }[mode];
 let active=false,i=0,last=0;
 function step(t){
  if(i===paths.length){
   if(t>paths[i-1][1]+(mode===8?3.3:1.15)&&!usedFallback){usedFallback=true;scene.auto()}
   return
  }
  const [a,b,at]=paths[i];
  if(t<a)return;
  if(!active){scene.down(...at(0));active=true;last=0}
  const p=ease((t-a)/(b-a));
  while(last+.038<p){last+=.038;scene.move(...at(last))}
  scene.move(...at(p));last=p;
  if(p>=1){scene.up(...at(1));active=false;i++}
 }
 return step
}
for(const mode of [3,4,5,7,8]){
 const create=riteScenes[mode];
 riteScenes[mode]=env=>{
  // Keep full-size sky and lens. Only the idle door and pickup point need a safe area.
  const player=mode===3&&window.frameElement?.id==='stage'?window.frameElement.ownerDocument:null;
  let bounds;
  if(player){
   const top=player.querySelector('.top')?.getBoundingClientRect().bottom+7;
   const bottom=player.querySelector('#transport')?.getBoundingClientRect().top-8;
   if(bottom-top>124)bounds={top,bottom}
  }
  const scene=create(bounds?{...env,doorSpace:bounds}:env),step=guide(mode,env,scene);
  return {...scene,draw(t,dt,f){if(f<0)step(t);scene.draw(t,dt,f)}}
 }
}
let seed=3656;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const lights=Array.from({length:560},()=>[rnd(),rnd(),rnd(),rnd()*6.28,rnd()]);
let lastSky=-100;
function sky(){
 const w=innerWidth,h=innerHeight,d=min(2,devicePixelRatio||1);
 if(!w||!h)return;
 if(starField.width!==Math.round(w*d)||starField.height!==Math.round(h*d)){
  starField.width=Math.round(w*d);starField.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0)
 }else if(clock-lastSky<32)return;
 lastSky=clock;
 const t=clock/1000;
 ctx.clearRect(0,0,w,h);ctx.save();ctx.fillStyle='#eff8ff';
 for(let i=0;i<min(560,w*h/1450);i++){
  const [x,y,v,k,z]=lights[i],r=Math.hypot(x-.5,y-.5);
  if(r<.2)continue;
  ctx.globalAlpha=(.25+.57*v)*min(1,(r-.2)*3.9)*(.78+.2*sin(k+t*.6));
  ctx.beginPath();ctx.arc(w*x+10*sin(k+t*.033*v),h*y+4*cos(k+t*.09),.34+z**4*.85,0,2*PI);ctx.fill();
 }
 ctx.restore();codeSky.sky(ctx,w,h,t)
}
function locale(jp){
 lang=jp;document.documentElement.lang=jp?'ja':'zh-Hans';
 if(blessing){
  blessing.firstChild.textContent=jp?'願いを込めて':'所愿遂心';
  window.wishLines91(blessing.lastChild,jp?'願いが届きますように。':'愿你所盼，终有回音。',jp?'ja':'zh');
 }
}
function reveal(){
 if(revealed>=0)return;
 revealed=clock;phase='wish';
 blessing.hidden=false;blessing.style.opacity='0'
}
function stop(){
 release?.();release=null;queue.clear();layer?.remove();layer=null;phase='idle'
}
function start(index,mode,isJa){
 stop();clock=0;revealed=transfer=-1;lastSky=-100;usedFallback=false;
 track=scores[index];action=mode;phase='action';simulated=true;
 layer=document.createElement('div');layer.id='finish';
 layer.innerHTML='<canvas></canvas><button hidden></button><div id="blessing" hidden><p></p><h2></h2></div>';
 layer.classList.toggle('worn',mode===2);
 layer.replay81={mode,i:index,id:track.id,jitter:.478,heart:false,tint:'clear'};
 blessing=layer.lastElementChild;locale(isJa);document.body.append(layer);
 glowGrade=atmosphere82(track,layer);layer.original83=!soft;
 const height=min(.32*innerHeight,.43*innerWidth*plate.height/plate.width,292),width=height*plate.width/plate.height;
 const rect={width,height,left:(innerWidth-width)*.5,top:(innerHeight-height)*.5};
 release=riteScenes[mode]?riteStart(layer,plate,rect,mode,'',lang,false,reveal):
  wishShow(layer.firstElementChild,plate,rect,mode,reveal,false);
 return tick(0)
}
function tick(ms){
 if(!layer||phase==='ended')return phase;
 clock+=max(0,min(90,ms));
 sky();
 const batch=queue;queue=new Map();
 for(const run of batch.values())run(clock);
 if(transfer>=0)glowGrade(clock-transfer,soft);
 if(revealed>=0){
  const k=ease((clock-revealed)/2180);
  blessing.style.opacity=String(k);blessing.style.filter='blur('+10*(1-k)+'px)';
  blessing.style.transform='translateY('+8*(1-k)+'px)';
  if(clock-revealed>2750)phase='ended'
 }
 return phase
}
function inspect(){
 return {phase,soft,mode:action,score:track?.i,coda:layer?.dataset.coda,clock,transfer,revealed,usedFallback}
}
const ready=art().then(()=>true).catch(()=>false);
window.screening={ready,grade,list:scores.map(({name,id,duration})=>({name,id,duration})),start,tick,inspect,stop,locale};
})();
