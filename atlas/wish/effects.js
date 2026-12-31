(()=>{let day100=document.documentElement.dataset.draft55==='line';
window.addEventListener('paperchange',e=>{day100=e.detail==='line'});
/* Codex · 2026-12-29. Sample the real embers or knot before release. */
window.wishShow=function(canvas,src,rect,mode,reveal,reduced){
 const g=canvas.getContext('2d'),{min,max,cos,sin,exp,hypot,PI}=Math,bit=window.codeSky.glyph;
 if(reduced){reveal();return()=>{}}
 const score=window.stellarMotion(canvas.parentElement,mode),glow=window.riteGlow(g);
 const sat=x=>max(0,min(1,x)),smooth=x=>(x=sat(x),x*x*(3-2*x)),pulse=x=>sin(PI*sat(x));
 let W,H,X,Y,S,birth,req,done=false,started=false,transfer,launchTime=-1,aspect=1;
 const fire=mode===0;
 const ink83=[];
 if(!fire){
   const k=min(1,320/max(src.width,src.height)),w=max(1,Math.round(k*src.width)),h=max(1,Math.round(k*src.height)),thumb=document.createElement('canvas');thumb.width=w;thumb.height=h;const tc=thumb.getContext('2d',{willReadFrequently:true});tc.drawImage(src,0,0,w,h);const d=tc.getImageData(0,0,w,h).data;
   // A deterministic, bounded reservoir over painted pixels. Skip blank paper.
   let seen=0,seed=927367;
   for(let i=0;i<w*h;i++){
      if(d[i*4+3]<76)continue;
      const slot=seen<546?seen:Math.floor((seen+1)*((seed=(1664525*seed+1013904223)>>>0)/4294967296));
      if(slot<546)ink83[slot]=[((i%w)+.5)/w-.5,(Math.floor(i/w)+.5)/h,d[i*4+3]/255,d[i*4]>d[i*4+2]+14];
      seen++
   }
 }
 let old=new Map(),previous,dirty=true;
 const mark=()=>{dirty=true};
 function size(){
  if(!innerWidth||!innerHeight)return;
  dirty=false;
  if(W===innerWidth&&H===innerHeight)return;
  old.clear();
  W=innerWidth;H=innerHeight;S=min(W,H);X=W*.5;Y=H*.5;
  const d=min(2,devicePixelRatio||1,Math.sqrt(2350000/(W*H)));
  canvas.width=W*d;canvas.height=H*d;canvas.style.width=W+'px';canvas.style.height=H+'px';g.setTransform(d,0,0,d,0,0);
  if(transfer)transfer=window.carryStars67({g,W,H,mode,score,glow,seeds:aspect.points.map(p=>({...p,x:p.x*W/aspect.w,y:p.y*H/aspect.h,vx:p.vx*W/aspect.w,vy:p.vy*H/aspect.h}))})
 }
 size();
 function frame(now){
  if(done)return;
  if(dirty)size();
  if(!W||!H){req=requestAnimationFrame(frame);return}
  if(birth===undefined)birth=now;
  if(previous&&now-previous>350)birth+=now-previous-33;
  previous=now;
  const u=(now-birth)/1000,t=fire?u<4.65?u*.5:u-2.325:u;
  const join=smooth(t/.66),x=(rect.left+rect.width*.5)*(1-join)+X*join,y=(rect.top+rect.height*.5)*(1-join)+Y*join;
  let w=rect.width*(1+.12*join),h=rect.height*(1+.12*join);
  const elapsed=transfer?u-launchTime:0,particles=new Map(),seeds=[];
  function remember(i,px,py,intensity,r,code,shade){
    let prev=old.get(i),dt=prev?u-prev.t:0;
    particles.set(i,{x:px,y:py,t:u});
    if(intensity<.045||px<-15||px>W+15||py<-15||py>H+15)return;
    const vx=dt?(px-prev.x)/dt:0,vy=dt?(py-prev.y)/dt:0;
    if(hypot(vx,vy)>S*3.5)return;
    seeds.push({x:px,y:py,vx,vy,intensity,r,bit:code,shade})
  }
  g.save();g.clearRect(0,0,W,H);g.globalCompositeOperation=day100?'source-over':'lighter';
  if(fire&&t<2.8){
    const zoom=min(H*.565/rect.height,W*.735/rect.width,2.44);
    const close=smooth(t/.75)*(1-smooth((t-2.13)/1.07)),factor=1+(zoom/1.12-1)*close;
    h*=factor;w*=factor;window.dust123?.aim?.(x,y,h);
    window.binaryFire(g,x,y,w,h,t,smooth((t-.42)/1.9),src,transfer?null:remember,1-smooth(elapsed/.29))
  }
  if(!fire){
   const tied=smooth((t-.28)/1.87),settle=smooth((t-3.54)/1.75);
   const hp=h*(1-.48*tied)*(1-.40*settle),wp=w*hp/h;
   const ny=y-hp*.5-15*tied,knotY=ny+(H*.109-ny)*settle;
   const swing=sin((t-.8)*4.12)*.218*pulse((t-.8)/4.7)*exp(-.38*(t-.8));
   const mid=x+sin(4*t)*11*pulse(t/4),v=(i,scale)=>scale*(1-i)**1.34;
   g.save();g.globalCompositeOperation=day100?'source-over':'lighter';
   let len=max(28,Math.floor(hypot(S*.32,knotY)/7.95)),tail=1-smooth((t-5.7)/1.54);
   for(let side of [-1,1]){
    for(let j=0;j<=len;j++){
     let i=j/len,k=sat((tied*1.3-i)*9);
     if(!k)continue;
     let ux=mid+side*(v(i,S*(.38-.08*settle))+4*sin(i*7*PI+t*2)*sin(i*PI));
     let uy=knotY*(i*.53+i*i*.47),sh=sin(i*30+t*4+side);
     bit(g,(j+Math.floor(2*t))%2,ux,uy,8+sh*2,k*(.68+.25*sh),4,side*-.38);
     if(!transfer)remember(200+j*2+side*.5,ux,uy,k*.75,1,true)
    }
   }
   g.translate(mid,knotY);g.rotate(swing);
   const tie=smooth((t-1.26)/1.37),r=min(20,S*.043)*(1-.42*settle);
   for(let j=0;j<58*tie;j++){
     const a=2*PI*j/57,px=r*1.19*sin(a),py=-r*.6*sin(a*2);
     bit(g,j%2,px,py,5.8,.76,4,0);
     if(!transfer)remember(j,mid+px*cos(swing)-py*sin(swing),knotY+py*cos(swing)+px*sin(swing),.74,1,j%2)
   }
   glow(0,0,51,(day100?'#193d78':'#cff7ff'),tie*.51);
   g.globalCompositeOperation='source-over';g.globalAlpha=1;
   g.drawImage(src,-wp/2,15*tied,wp,hp);g.restore();
   if(!transfer&&t>2.18){
    const c=cos(swing),s=sin(swing);
    for(let idx=0;idx<ink83.length;idx++){
      const [du,dv,light,red]=ink83[idx],px=du*wp,py=dv*hp+15*tied;
      remember(3200+idx,mid+px*c-py*s,knotY+px*s+py*c,.74*light,1,idx&1,red?'#ffb096':(day100?'#193d78':'#c6eeff'))
    }
   }
   if(transfer&&!canvas.parentElement.original83){
     g.save();g.globalCompositeOperation='destination-in';
     g.globalAlpha=1-smooth((elapsed-.03)/.66);g.fillStyle='#fff';
     g.fillRect(0,0,W,H);g.restore()
   }
  }
  g.restore();
  old=particles;
  if(!transfer&&t>=(fire?1.97:2.59)&&seeds.length){
    aspect={w:W,h:H,points:seeds};launchTime=u;
    transfer=window.carryStars67({g,W,H,mode,score,glow,seeds})
  }
  if(transfer)transfer(elapsed);
  if((elapsed>=score.duration-.86||(!transfer&&u>10.8))&&!started){started=true;reveal()}
  if(elapsed<score.duration&&(transfer||u<11.1))req=requestAnimationFrame(frame);
  else removeEventListener('resize',mark)
 }
 addEventListener('resize',mark);req=requestAnimationFrame(frame);
 return()=>{done=true;cancelAnimationFrame(req);removeEventListener('resize',mark);g.clearRect(0,0,W,H)}
};
})();