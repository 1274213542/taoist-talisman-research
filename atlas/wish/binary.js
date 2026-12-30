(()=>{const day100=document.documentElement.dataset.draft55==='line';
/* Codex 2026-12-29. Reusable depth-sampled type atlas and orbit projection. */
(()=>{
 const PI=Math.PI,T=PI*2;
 const skins=[(day100?'#126883':'#84e3e6'),(day100?'#325f9f':'#b4e6ff'),(day100?'#126883':'#c7fff3'),(day100?'#193d78':'#d9f4ff'),(day100?'#126883':'#e4fff8'),(day100?'#193d78':'#f2fcff'),(day100?'#bd592e':'#ff94b9'),(day100?'#325f9f':'#8cabff'),(day100?'#6a56a6':'#ec99ff'),(day100?'#126883':'#6affcf'),(day100?'#bd592e':'#ffd68b'),(day100?'#1688b2':'#63dcff'),(day100?'#4479b9':'#75afe4'),(day100?'#325f9f':'#93c6f4'),(day100?'#193d78':'#c1e1ff'),(day100?'#bd592e':'#ed9b83')];
 const stamps=skins.map((color,i)=>[0,1].map(bit=>{
 let c=document.createElement('canvas');c.width=54;c.height=72;
 let g=c.getContext('2d');g.font='400 43px "SFMono-Regular",Menlo,Consolas,monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;
 if(i===0)g.filter='blur(3px)';if(i===1)g.filter='blur(1.4px)';g.fillText(String(bit),27,36);return c
 }));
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
 function sky(g,W,H,time){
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
  if(X<1||X>W-2||Y<4||Y>H-3)continue;
  const mask=Math.min(1,Math.max(0,(Math.hypot((X-W/2)/(W*.52),(Y-H/2)/(H*.49))-(reading?.6:.43))*3.2));
  let strength=(.14+.39*depth**2)*(.67+.3*Math.cos(v*6+t*.6))*mask*(end?.32:1);
  if(Y<74)strength*=.13;if(reading&&Y<114)strength*=.4;
  let radius=(4+depth*7+j**5*3)*(W>1100?1.13:1);
  glyph(g,((b*100|0)+Math.floor(t*.31+v*5))%2,X,Y,radius,strength,Math.min(4,Math.floor(depth*4)),.17*Math.cos(phase));
  if(i%7===0&&strength>.12)for(let q=1;q<4;q++)glyph(g,((j*100|0)+q)%2,X-q*radius*.76,Y-q*radius*.13*Math.cos(phase),radius,strength*(1-.21*q),2,.17*Math.cos(phase));
 }
 g.restore()
 }
 window.codeSky={glyph,sky};
})();
})();
