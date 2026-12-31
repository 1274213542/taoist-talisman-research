(()=>{let day100=document.documentElement.dataset.draft55==='line';
window.addEventListener('paperchange',e=>{day100=e.detail==='line'});
/* Codex · 2026-12-29 · Digital combustion. The emitter is sampled from each ink drawing. */
window.binaryFire=(()=>{
 const cache=new WeakMap(),{sin,cos,max,min,floor,abs,pow,PI}=Math,cl=v=>min(1,max(0,v)),smooth=x=>(x=cl(x),x*x*(3-2*x));
 let seed=640183;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const noise=Float32Array.from({length:65536},()=>rand()*2-1);
 function n(x,y){
   let i=floor(x),j=floor(y),u=x-i,v=y-j;
   u=u*u*(3-2*u);v=v*v*(3-2*v);
   let a=i&255,b=(i+1)&255,c=(j&255)<<8,d=((j+1)&255)<<8;
   return (noise[c+a]*(1-u)+noise[c+b]*u)*(1-v)+(noise[d+a]*(1-u)+noise[d+b]*u)*v
 }
 const N=150,M=188;
 function prepare(src){
   const c=document.createElement('canvas');c.width=118;c.height=185;
   const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,c.width,c.height);
   const p=g.getImageData(0,0,118,185).data,rows=Array.from({length:185},()=>[]);
   for(let j=0;j<185;j++)for(let i=0;i<118;i++)if(p[(j*118+i)*4+3]>65)rows[j].push((i+.5)/118-.5);
   const samples=rows.map((r,j)=>{
    const v=[];
    for(let k=max(0,j-6);k<=min(184,j+6);k++)v.push(...rows[k]);
    if(!v.length)for(let k=1;k<185&&!v.length;k++)v.push(...(rows[j+k]||[]),...(rows[j-k]||[]));
    return v.length?v:[0]
   });
   c.width=N;c.height=M;
   const data=g.createImageData(N,M),hot=new Float32Array(N*M),base=new Float32Array(N);
   const sparks=Array.from({length:537},(_,i)=>({phase:rand(),u:rand(),z:rand(),k:rand(),b:i&1,f:rand()}));
   const flare=document.createElement('canvas');flare.width=flare.height=96;const a=flare.getContext('2d');
   const grad=a.createRadialGradient(48,48,0,48,48,48);
   grad.addColorStop(0,(day100?'#193d78':'#ceeaff'));grad.addColorStop(.10,(day100?'#325f9fb5':'#99d0ffb5'));grad.addColorStop(.39,(day100?'#4479b947':'#70b0ea47'));grad.addColorStop(1,(day100?'#4479b900':'#4586c700'));
   a.fillStyle=grad;a.fillRect(0,0,96,96);
   const bundle={c,g,data,hot,base,samples,sparks,flare};cache.set(src,bundle);return bundle
 }
 return function binaryFire(ctx,x,y,w,h,t,m,src,sample,keep=1){
   if(t>=2.8||w<=0||h<=0)return;
   const {c,g,data,hot,base,samples,sparks,flare}=cache.get(src)||prepare(src);
   const edge=h*(.5-m),size=max(h,w*.9,90),span=max(w,size*.54)*1.82;
   const flame=smooth((t-.29)/.32)*(1-smooth((t-2.03)/.51)),ash=1-smooth((t-2.08)/.72);
   const height=size*(.3+.39*flame),spread=min(.95,w/span),root=samples[floor(cl(1-m)*184)];
   const drift=t*1.76;
   const front=u=>(.051*sin(u*8+sin(t*5))+.021*sin(u*18+t*4.9)+.015*sin(u*29-t*6)+.007*cos(u*81+t*11)+.044*n(u*4.1+20,t*2.8))*h*flame*smooth(m/.1)*smooth((1-m)/.1);
   ctx.save();ctx.translate(x,y);
   if(m<1){
    ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
    ctx.beginPath();ctx.moveTo(-w*.52,-h*.55);
    for(let i=0;i<90;i++){let u=i/89-.5;ctx.lineTo(u*w,edge+front(u))}
    ctx.lineTo(w*.52,-h*.55);ctx.closePath();ctx.clip();ctx.drawImage(src,-w/2,-h/2,w,h);ctx.restore()
   }
   if(t<.29){ctx.restore();return}
   ctx.globalCompositeOperation=day100?'source-over':'lighter';
   function halo(cx,cy,rx,ry,a){if(a<.008)return;ctx.globalAlpha=cl(a);ctx.drawImage(flare,cx-rx,cy-ry,rx*2,ry*2)}
   const bits=window.codeSky.glyph;
   if(flame>.001){
    // A changing heat supply anchored to actual ink at the cutting front.
    base.fill(0);
    const count=min(88,root.length);
    for(let j=0;j<count;j++){
     let i=floor((.5+root[floor(j*root.length/count)]*spread)*N);
     const heat=9+floor(3*sin(i*.32+drift*2));
     for(let k=-heat;k<=heat;k++)if(i+k>=0&&i+k<N)base[i+k]=max(base[i+k],1-abs(k)/(heat+1))
    }
    const p=data.data;
    for(let j=0;j<M;j++){
     const a=.88-j/M, r=max(0,a), sway=sin(a*7-drift*3.8)*r*.11+sin(a*16-drift*6.9)*r*.058;
     const march=a*4.5-drift*3.24,swirl=n(71.4,march*.76)*r*.19;
     for(let i=0;i<N;i++){
      let u=i/N-.5,z=u-sway-swirl,off=(j*N+i),ix=off*4;
      let curl=n(z*6+52,march),z1=z+(.023+.139*r)*curl;
      let plume=n(z1*13+84,march*.97+9),lick=n(z1*27-47,march*2.33+12),fray=n(z1*53,march*4.16);
      let source=base[max(0,min(N-1,floor((.5+z1)*N)))];
      let h0=a+front(max(-.5,min(.5,u/spread)))/height;
      let taper=abs(z1)*2.7;
      let body=.29-.89*r-taper*.43+source*.58 +(.39+.31*r)*plume+.173*lick+.071*fray+.145*curl;
      body+=.12*(1-cl(r*3))*source;
      let b=cl(body*1.37)*cl(.81+h0*23)*cl((.89-a)*9)*cl((.488-abs(u))*13);
      hot[off]=b;
      let bright=cl((b-.32)*1.59),lume=bright*bright;
      if(day100){
       p[ix]=38+101*lume;p[ix+1]=87+99*bright;p[ix+2]=170+70*bright;p[ix+3]=floor(163*b*b+38*b);continue
      }
      p[ix]=45+60*bright+11*lume;p[ix+1]=97+74*bright;p[ix+2]=166+66*bright;p[ix+3]=floor(118*b*b+50*b)
     }
    }
    g.putImageData(data,0,0);
    halo(0,edge-height*.16,span*.72,height*.7,.33*flame);
    ctx.globalAlpha=.77*flame;ctx.imageSmoothingEnabled=true;
    ctx.drawImage(c,-span*.5,edge-height*.88,span,height);
    for(let i=0;i<13;i++){
      const u=root[floor((i+.5)*root.length/13)],k=.45+.38*sin(drift*5+i*.93);
      halo(u*w,edge+front(u)-height*.021,span*.12,height*(.11+.23*k),flame*(.13+.23*k))
    }
    // Rows of digits ride the rising field. Leave dark seams between the tongues.
    const cols=min(78,max(24,floor(span/5.3))),rows=min(72,max(22,floor(height/5.5)));
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
     const v=(j/rows+13.17*i-drift*(.47+.19*sin(i*18)))%1,yy=v<0?v+1:v;
     let u=(i+.5)/cols+.028*sin(t*7.5+yy*11+i*.8)+.011*cos(i*3+yy*22+t*9);
     if(u<=0||u>=1)continue;
     let b=hot[floor(yy*M)*N+floor(u*N)];
     if(b<.138)continue;
     bits(ctx,(i+j+floor(t*3))&1,span*(u-.5),edge+(yy-.88)*height,5.1+4.2*b,flame*cl(.23+.70*b),b>.64?14:b>.36?13:12)
    }
   }
   // Each ember remembers the location and height of its own ignition.
   for(let i=0;i<sparks.length;i++){
    const s=sparks[i],period=.38+s.f*.63,age=(t-.31+s.phase*period)%period,born=t-age;
    if(born<.31||born>2.33||age<0)continue;
    let q=age/period,prev=smooth((born-.42)/1.9),pts=samples[floor((1-prev)*184)];
    let u=pts[floor(pts.length*s.u)],rise=q*(.41+.81*s.z);
    let px=u*w*(1-.4*q)+span*q*(.29*sin(7*q+9*s.k-t*3)+.28*(s.k-.5)) +span*.026*sin(s.u*103+t*6);
    let py=h*(.5-prev)-rise*size+front(u)*(.98-q);
    let alpha=.82*ash*(1-q)**1.22*smooth((born-.31)/.26);
    if(sample)sample(i,x+px,y+py,alpha,1,true);alpha*=keep;
    if(i%4===0)halo(px,py,3+s.z*6,8+s.f*9,alpha*.5);
    bits(ctx,s.b,px,py,5+6*s.k,alpha,i%6===0?13:q<.2?14:q<.62?13:12,.26*sin(6*q+s.u*17))
   }
   ctx.restore()
 }
})();
})();