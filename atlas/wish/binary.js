(()=>{let day100=document.documentElement.dataset.draft55==='line';
window.addEventListener('paperchange',e=>{day100=e.detail==='line'});
/* Codex 2026-12-29. Reusable depth-sampled type atlas and orbit projection. */
(()=>{
 const PI=Math.PI,T=PI*2;
 function makeStamps(day100){
 const skins=[(day100?'#126883':'#84e3e6'),(day100?'#325f9f':'#b4e6ff'),(day100?'#126883':'#c7fff3'),(day100?'#193d78':'#d9f4ff'),(day100?'#126883':'#e4fff8'),(day100?'#193d78':'#f2fcff'),(day100?'#bd592e':'#ff94b9'),(day100?'#325f9f':'#8cabff'),(day100?'#6a56a6':'#ec99ff'),(day100?'#126883':'#6affcf'),(day100?'#bd592e':'#ffd68b'),(day100?'#1688b2':'#63dcff'),(day100?'#4479b9':'#75afe4'),(day100?'#325f9f':'#93c6f4'),(day100?'#193d78':'#c1e1ff'),(day100?'#bd592e':'#ed9b83')];
 return skins.map((color,i)=>[0,1].map(bit=>{
 let c=document.createElement('canvas');c.width=54;c.height=72;
 let g=c.getContext('2d');g.font='400 43px "SFMono-Regular",Menlo,Consolas,monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;
 if(i===0)g.filter='blur(3px)';if(i===1)g.filter='blur(1.4px)';g.fillText(String(bit),27,36);return c
 }));
 }
 const palettes=new Map();
 const palette=day=>{if(!palettes.has(day))palettes.set(day,makeStamps(day));return palettes.get(day)};
 let stamps=palette(day100);
 window.addEventListener('paperchange',()=>{stamps=palette(day100)});
 function glyph(g,bit,x,y,size,alpha,level,turn=0){
 if(alpha<.025||size<2)return;
 let h=size*1.72,w=h*.75;g.globalAlpha=Math.min(alpha,1);
 if(turn){g.save();g.translate(x,y);g.rotate(turn);g.drawImage(stamps[level][bit],-w*.5,-h*.5,w,h);g.restore()}
 else g.drawImage(stamps[level][bit],x-w*.5,y-h*.5,w,h)
 }
 let mouse=[0,0],pos=[0,0],last=0;const motion=matchMedia('(prefers-reduced-motion:reduce)');
 addEventListener('pointermove',e=>{mouse=[e.clientX/innerWidth-.5,e.clientY/innerHeight-.5];last=performance.now()},{passive:true});
 const strata=[];let seed=563229;let random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<660;i++)strata.push([random(),random(),random(),random(),random(),random()]);
 // Each change of focus advances the camera through the existing glyphs.
 // One depth coordinate drives the near sparks and distant type, including on Back.
 const clip127=x=>Math.min(1,Math.max(0,x)),ease127=t=>(t=clip127(t),t*t*(3-2*t));
 let route=null,position=0,screenX=.5,screenY=.48;
 const lane=Array.from({length:420},(_,i)=>{
   const a=random()*T,d=.045+.68*random()**1.25;
   return [d*Math.cos(a),d*Math.sin(a),random()*1.91,random(),random(),random()]
 });
 function camera(now){
   if(!route)return [position,0,screenX,screenY,0];
   const p=clip127((now-route.t)/route.ms),s=ease127(p),amp=Math.sin(p*PI)**2;
   position=route.a+(route.z-route.a)*s;
   screenX=route.x*(1-s)+route.tx*s;screenY=route.y*(1-s)+route.ty*s;
   if(p===1||motion.matches){route=null;return [position,0,screenX,screenY,0]}
   return [position,amp*route.gain,screenX,screenY,(route.z-route.a)*6*p*(1-p)*16/route.ms]
 }
 function travel(from,to,src,dest){
   if(motion.matches||from===to)return;
   const distance={entry:-.9,door:-.91,start:0,clarify:.59,topic:.68,gallery:1.65,action:2.11,fire:2.67};
   const z=distance[to];if(!Number.isFinite(z))return;
   const now=performance.now(),a=from==='entry'?distance.entry:camera(now)[0];
   const len=Math.abs(z-a),gain=from==="entry"&&!day100?.25:Math.min(1,.41+.53*len);
   route={a,z,t:now,ms:Math.min(1090,648+len*325),gain,
     x:src?clip127(src.x/innerWidth):.5,y:src?clip127(src.y/innerHeight):.49,
     tx:dest?clip127(dest.x/innerWidth):.5,ty:dest?clip127(dest.y/innerHeight):.46};
 }
 function closeField(g,W,H,cam){
   const [offset,amp,sx,sy,speed]=cam;
   if(amp<.006)return;
   const s=Math.min(W,H),n=Math.min(lane.length,Math.ceil(W*H/3300)+105);
   const lensX=W*sx,lensY=H*sy;
   const tint=day100?['#234064','#2f679a','#476c84']:['#ccf3ff','#9ecbff','#ede1ff'];
   g.lineCap='round';
   for(let i=0;i<n;i++){
     const [x,y,at,r,u,f]=lane[i];
     let d=at-offset;d=.07+d-1.91*Math.floor(d/1.91);
     if(d<.096||d>1.77)continue;
     const z=1/d,V=offset*.14*(u-.29),cs=Math.cos(V),sn=Math.sin(V);
     const dx=(x*cs-y*sn)*s*z,dy=(x*sn+y*cs)*s*z;
     const X=lensX+dx,Y=lensY+dy;
     if(X< -22||X>W+22||Y<30||Y>H+22)continue;
     const wing=ease127((Math.abs(X-W*.5)/W+.45*Math.abs(Y-H*.48)/H-.07)/.26);
     const power=amp*(.14+.86*wing)*ease127((d-.09)/.19)*ease127((1.77-d)/1.08)*(.32+.66*f);
     if(power<.025)continue;
     const k=Math.min(2.35,(.24+r*.61)*Math.sqrt(z));
     const col=tint[i%3];
     if(i%11===2){glyph(g,r>.5?1:0,X,Y,Math.min(23,(4.85+4*u)*Math.sqrt(z)),.91*power,2+i%3,(u-.5)*.56);continue}
     g.fillStyle=g.strokeStyle=col;
     if(d<1.1){
       const lag=Math.min(.16,Math.max(-.16,speed*z*(.53+u*.89)));
       g.lineWidth=k*.69;g.globalAlpha=.43*power;
       g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X-lag*(.47*dx+.02*dy),Y-lag*(.47*dy-.02*dx),X-lag*dx,Y-lag*dy);g.stroke();
     }
     g.globalAlpha=power;g.beginPath();g.arc(X,Y,k,0,T);g.fill();
   }
 }
 addEventListener('pageshow',e=>{if(e.persisted)route=null});
 function sky(g,W,H,time){
 const cam=camera(time*1000);
 let t=motion.matches?0:time;
 if(performance.now()-last>1600)mouse=[0,0];pos[0]+=(mouse[0]-pos[0])*.06;pos[1]+=(mouse[1]-pos[1])*.06;
 const end=document.body.classList.contains('acting'),reading=document.body.dataset.mode==='gallery'||document.body.dataset.mode==='action';
 let span=Math.hypot(W,H),num=Math.min(strata.length,Math.round(W*H/2000)+115);
 g.save();g.globalCompositeOperation=day100?'source-over':'lighter';
 for(let i=0;i<num;i++){
  let [u,v,z,w,j,b]=strata[i],f=i%3,phase=u*T+t*(.013+.022*v)*(f===1?-1:1),front=(1+Math.sin(phase+f*1.7))*.5;
  let depth=.2*z+.8*front,rad=(.38+.11*f+.28*(w-.5)+Math.sin(phase*3+v)*.021);
  let x=Math.cos(phase)*W*rad*1.15,y=Math.sin(phase)*H*rad*.85;
  let tx=x+y*(f===0?-.24:f===1?.28:.08),ty=y+x*(f===0?-.1:f===1?.07:.12);
  let X=W*.5+tx+(depth-.24)*pos[0]*28,Y=H*.5+ty+(depth-.24)*pos[1]*26;
  const shift=cam[0]*(.015+.12*depth*depth);
  X+=tx*shift-(cam[2]-.5)*W*depth*cam[1]*.28;
  Y+=ty*shift-(cam[3]-.5)*H*depth*cam[1]*.22;
  if(X<1||X>W-2||Y<4||Y>H-3)continue;
  const mask=Math.min(1,Math.max(0,(Math.hypot((X-W/2)/(W*.52),(Y-H/2)/(H*.49))-(reading?.6:.43))*3.2));
  let strength=(.14+.39*depth**2)*(.67+.3*Math.cos(v*6+t*.6))*mask*(end?.32:1);
  if(Y<74)strength*=.13;if(reading&&Y<114)strength*=.4;
  let radius=(4+depth*7+j**5*3)*(W>1100?1.13:1);
  glyph(g,((b*100|0)+Math.floor(t*.31+v*5))%2,X,Y,radius,strength,Math.min(4,Math.floor(depth*4)),.17*Math.cos(phase));
  if(i%7===0&&strength>.12)for(let q=1;q<4;q++)glyph(g,((j*100|0)+q)%2,X-q*radius*.76,Y-q*radius*.13*Math.cos(phase),radius,strength*(1-.21*q),2,.17*Math.cos(phase));
 }
 closeField(g,W,H,cam);g.restore()
 }
 if(new URL(location.href).searchParams.get('from')==='atlas'){
  try{
   const place=JSON.parse(sessionStorage.getItem('inWish127')||'null');
   sessionStorage.removeItem('inWish127');
   if(place&&Date.now()-place.at<6500)travel('entry','start',{x:place.x*innerWidth,y:place.y*innerHeight})
  }catch{}
 }
 window.codeSky={glyph,sky,travel,travelling:()=>!!route};
})();
})();