/* Codex · 2026-12-30 · Ambient fill for the independent screening room.
   Palette is sampled from the chosen sky. Preserve luminous grains and dark contours. */
window.atmosphere82=function(track,layer){
 const light=document.createElement('div'),source=layer.firstElementChild;
 light.className='afterglow';light.setAttribute('aria-hidden','true');
 layer.insertBefore(light,layer.lastChild);
 const {sin,cos,PI}=Math;
 const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=sat(x),x*x*(3-2*x));
 let seed=7842+track.i*47;
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const colors=track.palette.map(hex=>hex.slice(1).match(/../g).map(v=>parseInt(v,16)));
 const a=track.i*2.3999;
 const hue=(k,level)=>{
  const c=colors[k%4],m=Math.max(...c),base=[63,71,88];
  return c.map((v,i)=>Math.round((base[i]+(v-m*.74)*.48)*level)).join(',')
 };
 // Slightly different densities in the wings, including the extreme corners.
 function field(near){
  const tex=document.createElement('canvas');
  const w=tex.width=484,h=tex.height=484,g=tex.getContext('2d');
  if(!near){g.fillStyle='rgb('+hue(track.i,1.04)+')';g.fillRect(0,0,w,h)}
  for(let j=0;j<72;j++){
   const t=rnd()-.5,v=(rnd()+rnd()-1)*(near?.26:.52);
   const x=(.5+t*cos(a)-v*sin(a))*w,y=(.5+t*sin(a)+v*cos(a))*h;
   const radius=(.09+rnd()*.31)*(near?.64:1)*w;
   const gradient=g.createRadialGradient(x,y,0,x,y,radius);
   const tone=hue(track.i+j,near?1.66:(.84+rnd()*.84));
   gradient.addColorStop(0,'rgba('+tone+',.52)');gradient.addColorStop(1,'rgba('+tone+',0)');
   g.fillStyle=gradient;g.fillRect(x-radius,y-radius,radius*2,radius*2)
  }
  light.append(tex);return tex
 }
 const far=field(false),near=field(true);
 let prev=-1;
 return function grade(ms,soft){
  const u=sat(ms/(track.duration*1000));
  const veil=soft?ease((u-.08)/.20)*(1-ease((u-.80)/.20)):0;
  const desat=Math.round(veil*20);
  if(prev!==desat){
   source.style.filter=desat?'saturate('+(1-.017*desat)+') brightness('+(1-.003*desat)+')':'none';
   prev=desat
  }
  // Rise through the star field, hang for about a third of a second, drift back.
  const k=ms-track.duration*1000*(.473+.015*sin(a));
  if(!soft||k< -1500||k>=2230){light.style.opacity='0';return}
  const rise=ease((k+1500)/1540),fall=ease((k-365)/1865);
  const opacity=rise*(1-fall);
  light.style.opacity=String(opacity);
  const z=1.02+(k+1500)*.00006;
  far.style.transform='scale('+z+')';far.style.opacity=String(.72*ease((k+1130)/1090));
  near.style.transform='scale('+(z+.65*rise+.24*fall)+') rotate('+((k+1500)*.0011)+'deg)';
  near.style.opacity=String(.63-.26*fall)
 }
}
