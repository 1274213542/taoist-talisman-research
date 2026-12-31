(()=>{let day100=document.documentElement.dataset.draft55==='line';
window.addEventListener('paperchange',e=>{day100=e.detail==='line'});
/* Codex · 2026-12-29. The rendered, already inscribed plate is the emitter.
   Peel ink by source texel, in small groups following the swing of the cord. */
window.riteScenes[4]=e=>{
 const {ctx:g,W,H,src,glow}=e,{sin,cos,atan2,abs,min,max,exp}=Math;
 const X=W*.5,Y=H*.155,R=H*.347,S=min(W,H);
 const scale=min(H*.284/src.height,W*.29/src.width),w=src.width*scale,h=src.height*scale,ly=R-.5*h;
 const glyph=window.codeSky.glyph,smooth=x=>(x=min(1,max(0,x)),x*x*(3-2*x));
 const reach=R+h/2;
 const limit=Math.min(1.04,Math.asin(Math.min(1,(W/2-11)/Math.hypot(reach,w/2)))-atan2(w/2,reach));
 let drag=false,a=0,vel=0,base=0,released=false,lastAngle=0,gesture=0,side=1;
 let seed=27429;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const plate=document.createElement('canvas'),ratio=min(2.4,devicePixelRatio||1.7,408/h,305/w);
 const pw=plate.width=max(1,Math.round(w*ratio)),ph=plate.height=max(1,Math.round(h*ratio));
 const buf=plate.getContext('2d',{willReadFrequently:true});buf.drawImage(src,0,0,pw,ph);
 const field=buf.getImageData(0,0,pw,ph),rgba=field.data,rows=[],dust=[];
 // Only ink and seal pixels are allowed to emit, with native alpha and pigment.
 for(let i=0;i<pw*ph;i++){
   const j=i*4,alpha=rgba[j+3];if(alpha<7)continue;
   const u=(i%pw+.5)/pw,v=(Math.floor(i/pw)+.5)/ph;
   rows.push({i,j:j+3,u,v,alpha,birth:0,x:(u-.5)*w,y:ly+v*h,
     tone:rgba[j]>rgba[j+2]*1.48?1:0})
 }
 if(!rows.length)throw Error('Empty hanging plate');
 const total=min(rows.length,W>720?900:620);
 for(let i=0;i<total;i++){
   const cell=rows[Math.floor((i+rnd())*rows.length/total)];
   dust.push({cell,r:.61+1.25*rnd()**2,bit:i%11===2,phi:rnd()*6.283,k:rnd(),t0:-1})
 }
 function release(){
   side=Math.sign(a)||1;
   for(const c of rows){
     const curl=.057*sin(c.u*11+c.v*16)+.043*sin(c.u*19-c.v*24);
     c.birth=.021+.484*(.52*c.v+.36*(side===1?1-c.u:c.u)+curl+.071*rnd())
   }
   e.complete()
 }
 e.setHint('把符拨向一侧再松手','符を横に引いてから離す');
 function move(x,y){
   if(!drag)return;
   const now=performance.now(),dt=max(.008,(now-lastAngle)/1000);
   const next=max(-limit,min(limit,atan2(x-X,max(.12*H,y-Y))-base));
   gesture=gesture*.45+.55*(next-a)/dt;lastAngle=now;a=next;vel=0
 }
 function down(x,y){
   if(abs(x-X-R*sin(a))>max(.73*w+14,S*.12)||abs(y-Y-R*cos(a))>.65*h+14)return;
   base=atan2(x-X,max(.12*H,y-Y))-a;drag=true;gesture=0;lastAngle=performance.now()
 }
 function cancel(){drag=false;vel=gesture=0}
 function up(x,y){
   if(!drag)return;
   move(x,y);drag=false;
   if(abs(a)>min(limit*.64,.27,.17*W/R)){vel=max(-.88,min(.88,gesture));release()}
   else e.setHint('再往侧边拨远一些','もう少し横に引いてから離す')
 }
 function auto(){a=-limit*.95;drag=false;vel=0;release()}
 let spray=[];
 function draw(t,dt,f){
   const prev=a;
   if(!drag){
     let resting=f<0?.044*sin(1.74*t):0;
     for(let i=0;i<5;i++){vel+=(16.8*sin(resting-a)-vel*(f<0?3:1.22))*dt/5;a+=vel*dt/5}
   }
   const keep=1-smooth((f-.41)/.46),sa=sin(a),ca=cos(a);
   g.save();
   if(!released&&f>=0){
     for(const c of rows)rgba[c.j]=Math.round(c.alpha*(1-smooth((f-c.birth)/.108)));
     buf.putImageData(field,0,0)
   }
   if(keep>0){
     g.save();g.translate(X,Y);g.rotate(-a);
     g.globalCompositeOperation=day100?'source-over':'lighter';
     for(let s of [-1,1]){
       const line=max(8,Math.round(ly/6.5));
       for(let i=0;i<line;i++){
         const k=i/line;
         glyph(g,i%2,s*(sin(i*.61+t)*2+1),k*ly,7.5,keep*(.57+.27*cos(k*4+t)),s<0?3:2)
       }
     }
     glow(0,ly,11,(day100?'#193d78':'#cef4ff'),.64*keep);
     if(!released){
       g.globalCompositeOperation='source-over';g.globalAlpha=1;
       g.drawImage(f<0?src:plate,-w/2,ly,w,h)
     }
     g.restore();
     glow(X,Y,23,(day100?'#193d78':'#b7e5ff'),.54*keep);glow(X,Y,4,(day100?'#193d78':'#f1f9ff'),keep*.86)
   }
   if(f>=0&&!released){
     spray=[];
     g.globalCompositeOperation=day100?'source-over':'lighter';
     for(const s of dust){
       const p=s.cell;if(f<p.birth)continue;
       if(s.t0<0){
         // Release on the rotating surface and inherit its angular velocity.
         const back=min(max(0,f-p.birth),min(dt,f)),angle=a-(a-prev)*back/dt;
         const c=cos(angle),d=sin(angle),dx=p.x*c+p.y*d,dy=p.y*c-p.x*d;
         s.t0=f-back;s.x=X+dx;s.y=Y+dy;s.vx=dy*vel;s.vy=-dx*vel;
         s.ax=S*(.38*cos(s.phi)-.16*side);s.ay=S*(.43*sin(s.phi)-.31*s.k)
       }
       const b=f-s.t0,drag=exp(-2.1*b),q=(1-drag)/2.1;
       const x=s.x+s.vx*q+s.ax*b*b*.5,y=s.y+s.vy*q+s.ay*b*b*.5;
       const intensity=smooth(b/.088)*(.57+.36*s.k);
       const shade=p.tone?(day100?'#b34529':'#ffb096'):(day100?'#193d78':'#c6eeff');
       const vx=s.vx*drag+s.ax*b,vy=s.vy*drag+s.ay*b;
       spray.push({x,y,vx,vy,r:s.r,intensity,bit:s.bit,shade,sourceX:p.u,sourceY:p.v});
       glow(x,y,6*s.r,shade,intensity*.42);
       if(s.bit)glyph(g,s.k>.5?1:0,x,y,6.6,intensity,4);
       else{g.fillStyle=shade;g.globalAlpha=intensity;g.fillRect(x-s.r*.5,y-s.r*.5,s.r,s.r)}
     }
   }
   g.restore()
 }
 return {draw,down,move,up,cancel,auto,emit(){released=true;return spray}}
};
})();