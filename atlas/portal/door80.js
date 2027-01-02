/* Codex • 2026-12-29. Two views of the atlas. */
(()=>{'use strict';
const $=id=>document.getElementById(id),front=$('gate'),nav=front.querySelector('nav'),links=[...nav.querySelectorAll('a')],labels=links.map(l=>l.firstElementChild),stage=$('world');
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),mouse=matchMedia('(any-hover:hover)');
const {min,max,abs,exp,hypot,cos,sin,PI,sqrt,log}=Math,cl=x=>max(0,min(1,x)),mix=(a,b,t)=>a+(b-a)*t,sm=(x,a=0,b=1)=>(x=cl((x-a)/(b-a)),x*x*(3-2*x)),ease=x=>x<.5?4*x*x*x:1-4*(1-x)**3;
let sky=$('space'),stars=$('sparks'),pen=stars.getContext('2d'),W=1,H=1,ratio=1,thin=false;
const lang=()=>{let value=new URLSearchParams(location.search).get('lang');if(!value)try{value=localStorage.getItem('folio_lang9')}catch{}return value==='ja'?'ja':'zh'};
const origin=['universe.html','wish/index.html'];
let paper98=new URL(location.href).searchParams.get('sky');
if(!['night','line','color'].includes(paper98)){
 try{paper98=localStorage.getItem('draft55')}catch{}
 if(!['night','line','color'].includes(paper98))paper98='night'
}
if(paper98==='color')paper98='line';
window.syncPaper98=mode=>{
 if(!['night','line'].includes(mode))return;
 paper98=mode;
 const url=new URL(location.href);url.searchParams.set('sky',mode);
 history.replaceState(history.state,'',url);localise()
};
function localise(){
 const root=document.documentElement;
 root.dataset.draft55=paper98;root.dataset.sky55=paper98==='line'?'light':'dark';
 root.dataset.transitTone127=paper98||'night';
 const language=lang(),jp=language==='ja',tone=paper98?'&sky='+paper98:'';
 for(const e of document.querySelectorAll('#nav80 [data-zh]')){
  const val=jp?e.dataset.ja:e.dataset.zh;
  if(e.querySelector('svg'))e.setAttribute('aria-label',val);else e.textContent=val;
  if(e.dataset.target)e.href='universe.html?v=137-bd2-w138b&wishRoute72='+e.dataset.target+'&lang72='+language+'&lang='+language+tone;
  else if(e.tagName==='A')e.href='universe.html?lang='+language+tone;
  else e.lang=jp?'zh':'ja'
 }
 document.documentElement.lang=jp?'ja':'zh-Hans';document.querySelector('#nav80 .insignia')?.setAttribute('aria-label',jp?'ホーム':'首页');
 links[0].setAttribute('aria-label',jp?'Database 符図誌を開く':'Database 打开符图志');
 links[1].setAttribute('aria-label',jp?'Make a Wish 願いを託す':'Make a Wish 写下心愿');
 labels[0].firstElementChild.textContent=jp?'符図誌':'符图志';
 labels[1].firstElementChild.textContent=jp?'願いを託す':'许愿';
 front.querySelector('nav').setAttribute('aria-label',jp?'入口を選ぶ':'选择入口');
 document.title=jp?'符図誌 · 願いを託す':'符图志 · 许愿';
 for(let i=0;i<2;i++)links[i].href=origin[i]+'?lang='+language+'&v='+(i?'138b':'137-bd2-w138b')+tone;
}
localise();
// Sparse glyphs move through the same focal plane. The projection follows the
// signed travel distance, so pulling back crosses the same figures in reverse.
function digitLayer80(){
 const {min,max,abs,floor,sin}=Math;
 const ink=['#85dce4','#afd6ff','#d6fbff','#ffe8b4','#ffb6ab','#e9c3ff','#0b314d','#17526f','#247179'];
 let tiles=ink.map(col=>[0,1].map(bit=>{
  let cv=document.createElement('canvas');cv.width=60;cv.height=76;
  let c=cv.getContext('2d');c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';
  c.font='400 48px Menlo, "SFMono-Regular", Consolas, monospace';c.fillText(String(bit),30,39);return cv
 }));
 let st=297,rand=()=>((st=Math.imul(1664525,st)+1013904223>>>0)/4294967296);
 const lanes=Array.from({length:64},(_,i)=>({bit:i%2,sign:rand()>.5?1:-1,
   ax:.094+.114*rand(),ay:(rand()-.5)*.46,seed:rand()*2.4,flux:.3+.7*rand(),
   tilt:(rand()-.5)*.38,hue:floor(rand()*3),rate:.86+.22*rand(),wiggle:rand()*6.28}));
 return (c,W,H,x,y,z,t,level,tone=0)=>{
  if(level<.012)return;
  c.save();c.globalCompositeOperation=tone===6?'source-over':'lighter';
  const clamp=q=>min(1,max(0,q)),S=min(W,H),n=S<500?33:59;
  for(let i=0;i<n;i++){
   const p=lanes[i],v=p.seed-(z+.042*t)*p.rate;
   const d=.062+v-2.4*floor(v/2.4);
   if(d>1.36||d<.135)continue;
   const u=(1.49-d)*.52;
   const dx=W*(p.sign*p.ax+.014*sin(p.wiggle+t*.22))/d;
   const dy=H*(p.ay+.011*sin(p.wiggle+t*.38))/d;
   const px=x+dx,py=y+dy;
   if(px< -35||px>W+35||py< -36||py>H+36)continue;
   const alpha=clamp((1.36-d)/.54)*clamp((d-.135)/.16)*clamp((abs(dx/W)+abs(dy/H)-.1)/.19)*p.flux*level;
   if(alpha<.014)continue;
   const size=min(43,(5.7+5.8*p.flux)*min(1.27,max(.89,S/656))/d**.78);
   c.save();c.translate(px,py);c.rotate(p.tilt*u);c.globalAlpha=clamp(alpha);
   c.drawImage(tiles[tone+p.hue][p.bit],-.625*size,-.79*size,size*1.25,size*1.58);
   c.restore()
  }
  c.restore()
 }
}

const digits=digitLayer80();
let render,flat,stream=0,tick=0,phase=0,aim=0,lean=0,x=0,y=0,px=0,py=0,part=.5,slope=0,chosen=-1,progress=0,launched=0,liveAt=0,revealed=false,gesture=null,blockClick=0,portal=null;
let positions=[{},{}],railMin=0;
const topBar=$('nav80');
$('language80').onclick=()=>{
 if(chosen!==-1)return;
 const next=lang()==='ja'?'zh':'ja',url=new URL(location.href);url.searchParams.set('lang',next);
 history.replaceState(history.state,'',url);
 try{localStorage.setItem('folio_lang9',next)}catch{}
 drop81();localise();resize()
};
window.addEventListener('paperchange',e=>{
 if(chosen!==-1)return;
 drop81();window.syncPaper98(e.detail);resize();
});
function resize(){
 W=front.clientWidth||innerWidth;H=front.clientHeight||innerHeight;
 pad=max(6,min(14,.009*W));
 cap=topBar.getBoundingClientRect().bottom+(H<440?3:thin?5:10);
 railMin=cap+30;
 ratio=min(devicePixelRatio||1, W<860?2:1.55, sqrt(3200000/(W*H)));
 thin=W/H<1;front.toggleAttribute('data-vertical',thin);cap=topBar.getBoundingClientRect().bottom+(H<440?3:thin?5:10);
 for(const s of [sky,stars]){
   const d=s===sky&&!flat?min(ratio,1.35,sqrt(1180000/(W*H))):ratio;
   const w=Math.round(W*d),h=Math.round(H*d);
   if(s.width!==w)s.width=w;
   if(s.height!==h)s.height=h;
 }
 pen.setTransform(stars.width/W,0,0,stars.height/H,0,0);
 for(const el of labels){el.style.left='0';el.style.top='0'}
 refresh()
}
// The two lenses share one visual field. The fine outline and gap withdraw with the lens.
const soft=[0,0];
let cap=0,pad=0;
function lenses(f,t){
 const k=chosen===0?1-sm(t,240,820):1-sm(t,0,647);
 if(k<.001)return;
 const c=pen,gap=min(4.5,max(2.4,W*.0044))*k;
 const top=cap*k,margin=pad*k;
 const rad=min(thin?23:30,(thin?W:H)*.048)*k;
 const cut=thin?H*part:W*part;
 const rects=thin?[[margin,top,W-2*margin,cut-gap-top],[margin,cut+gap,W-2*margin,H-margin-cut-gap]]:
   [[margin,top,cut-gap-margin,H-margin-top],[cut+gap,top,W-margin-cut-gap,H-margin-top]];
 c.save();c.globalAlpha=k;c.beginPath();c.rect(0,0,W,H);
 const draw=([x,y,w,h])=>{
  if(w<=0||h<=0)return;
  const r=min(rad,w/2,h/2);
  c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
  c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
 };
 rects.forEach(draw);
 c.fillStyle='#0d1119';c.fill('evenodd');
 c.beginPath();rects.forEach(draw);c.lineWidth=1;c.strokeStyle='#000';c.stroke();c.restore()
}


function compile(){
 // Project the two lenses onto the same viewport. No stretching at the moving seam.
 const gl=sky.getContext('webgl',{alpha:true,depth:false,stencil:false,antialias:false,premultipliedAlpha:false});
 if(!gl)throw Error('2D');
 const program=gl.createProgram();
 function shader(k,src){
  let s=gl.createShader(k);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s)
 }
 shader(gl.VERTEX_SHADER,'attribute vec2 p; varying vec2 v;void main(){gl_Position=vec4(p,0.,1.);v=vec2(.5+.5*p.x,.5-.5*p.y);}');
 shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec2 v;
 uniform vec2 arrival87;
 uniform vec4 leftView,rightView,params,motion,fog;
 uniform vec2 size;uniform float bridge81,paper134;
 float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
 }
 float clouds(vec2 x,float t){
  mat2 rot=mat2(.8,.6,-.6,.8);
  float a=noise(x+vec2(.22*t,-.072*t));
  x=rot*x*2.13+vec2(a*.42,.133*t);
  a=.55*a+.255*noise(x)+.133*noise(rot*x*2.1-.125*t)+.062*noise(x*4.42+.21*t);
  return a;
 }
 void main(){
   vec2 P=v*size;
   float span=min(size.x,size.y);
   float t=motion.z,closing=abs(motion.x);
   bool portrait=size.y>size.x;
   float dist=(portrait?v.y:v.x)-params.x;
   float side=smoothstep(-.074,.074,dist);
   side=mix(side,step(.5,1.-params.x),smoothstep(.1,.38,closing));
   vec4 lens=dist<0.?leftView:rightView;
   vec2 glass=(P-lens.xy)/span;
   float sweep=dist<0.?fog.x:fog.y;
   vec2 cursor=mix(lens.xy,fog.zw*size,.69*(1.-closing));
   vec2 w=(P-size*.5)/span;
   float h=clouds(3.54*w+.42*motion.y,t*.43);
   float q=clouds(7.6*w+vec2(h-.55,h*.71)+vec2(81,18),t*.69);
   float d=length((P-cursor)/span);
   float breath=h*.68+q*.32;
   float lift=smoothstep(-.14,.46,1.52*sweep-.256-d*1.18+(breath-.5)*1.03);
   lift*=smoothstep(0.,.22,sweep);
   lift=mix(lift,1.,smoothstep(.78,.998,sweep));
   float transit=smoothstep(.008,.28,closing);
   float mist=(1.-lift)*(1.-transit);
   vec2 refraction=vec2(h-.5,q-.5)*.026*mist;
   vec2 l=(P-leftView.xy)/leftView.z,r=(P-rightView.xy)/rightView.z;
   float u=length(l),j=length(r);
   float a=(motion.w*.036*sin(t*.21)+.115*motion.y)*exp(-u*3.6)+motion.x*.19*exp(-u*1.6);
   float b=motion.y*.064+motion.x*.3+motion.w*.031*sin(t*.39+.42);
   l=mat2(cos(a),sin(a),-sin(a),cos(a))*l;
   r=mat2(cos(b),sin(b),-sin(b),cos(b))*r;
   r.y+=motion.w*.012*sin(t*.54+7.*r.x)+.022*motion.y*r.x;
   vec2 Q=(l+refraction)/1.36+.5;
   vec3 night=vec3(.015,.027,.059);
   // An inclined, flowing dust band. Behind it the full atlas is already moving.
   vec2 U=mat2(.96,.28,-.28,.96)*(l+refraction);
   float grain=clouds(U*11.+vec2(.04*t,h*.47),.32*t);
   float rift=U.y-.039*sin(6.1*U.x+.36*t)+.035*(q-.5);
   float arc=exp(-abs(rift)*14.-U.x*U.x*8.);
   float arm=exp(-abs(rift+.048*grain)*23.-U.x*U.x*4.);
   float seed=exp(-length(U*vec2(1.,2.3))*11.);
   vec3 L=night+vec3(.26,.50,.78)*arc*(.22+.69*grain)+vec3(.27,.24,.4)*arm*(.25+h);
   L+=vec3(.46,.7,.94)*seed*(.32+.5*grain);
   L*=1.-.41*smoothstep(.02,.36,closing);
   L=mix(night,L,1.-smoothstep(.39,.50,max(abs(Q.x-.5),abs(Q.y-.5))));
   // Different depths have different velocities. The near dust moves off the
   // lens while the far plane yields to the live page through the centre.
   float flight=arrival87.x;
   float reveal=arrival87.y;
   vec2 eye=r+refraction;
   vec2 ray=eye+vec2(.044*sin(flight*2.9),.036*cos(flight*3.+.73))*closing;
   float farPlane=clouds(ray*4.8+vec2(.24*flight+2.3,.91-.48*flight),t*.23);
   float cloud=clouds(mat2(.84,.54,-.54,.84)*ray*(7.2-3.9*closing)+vec2(.92*flight,.58*flight+farPlane),t*.24);
   float stream=ray.y+.075*sin(ray.x*6.+.72*t)+.24*ray.x+.1*(farPlane-.5);
   float ribbon=exp(-abs(stream)*10.4-6.5*ray.x*ray.x);
   float dust=exp(-abs(stream+.08*cloud)*18.0-8.*ray.x*ray.x);
   vec3 Rg=night+vec3(.034,.048,.088)*farPlane;
   vec3 fold=mix(vec3(.27,.47,.76),vec3(.62,.34,.54),smoothstep(.23,.71,cloud+ray.x*.76));
   Rg+=fold*(ribbon*(.24+cloud*.68)+dust*farPlane*.63)*(1.-.83*closing);
   Rg+=vec3(.62,.76,.82)*pow(max(0.,farPlane-.46)*2.45,2.0)*ribbon*.52;
   float depth=length(ray*vec2(.92,1.06));
   float veil=exp(-abs(depth-.08-.83*flight+.31*(cloud-.52))*7.);
   float sheets=veil*(.2+.8*cloud)*smoothstep(.01,.47,closing)*.28;
   Rg+=mix(vec3(.32,.54,.72),vec3(.8,.67,.9),farPlane)*sheets*.69;
   vec3 col=mix(L,Rg,side);
   vec3 glow=mix(vec3(.315,.563,.793),vec3(.616,.492,.844),smoothstep(.14,.88,portrait?v.y:v.x));
   float shade=.5*leftView.w*(1.-side)+.5*rightView.w*side;
   float plume=smoothstep(.21,.83,breath);
   float horizon=exp(-abs((portrait?v.x:v.y)-.43+.28*(q-.5)+.22*(h-.5))*4.);
   col+=glow*(.024+.035*horizon)*(.4+plume);
   col=mix(col,col*.68+(.09+.145*plume)*glow+.062*plume*horizon,mist);
   col+=glow*.088*mist*lift*4.;
   float detail=smoothstep(.36,.96,fog.x)*(1.-side)*(1.-smoothstep(.0,.4,closing));
   col=mix(col,col*vec3(.14,.188,.246),detail*.995);
   col+=vec3(.008,.016,.031)*detail;
   vec3 rose=vec3(1.,.39,.565),sky=vec3(.24,.77,1.),dew=vec3(.58,1.,.85);
   vec3 tint=mix(rose,sky,smoothstep(.15,.88,.53+.36*sin(8.7*r.x+t*.42+4.*r.y)+.56*(q-.51)));
   tint=mix(tint,vec3(1.,.767,.427),smoothstep(.36,.94,.41+.43*sin(9.7*r.y-5.03*r.x+t*.31)+.68*(h-.5))*.88);
   tint=mix(tint,dew,smoothstep(.43,.91,.41+.37*cos(11.*r.x-6.*r.y-t*.23)+.55*(h-.6)));
   float ambient=exp(-dot(r,r)*10.8);
   float pr=exp(-dot(r,r)*35.);
   float blast=smoothstep(.734,.91,fog.y)*(1.-smoothstep(.91,1.,fog.y));
   col+=side*(ambient*(.53+.38*q)*(.375*mist+.185+.55*blast)*tint+pr*vec3(1.,.946,.963)*(.16*mist+.14*blast));
   col+=side*tint*(.041+.138*mist)*plume;
   col=mix(col,night+vec3(.76,.84,.91)*(col-night),transit*.86);
   float letter=smoothstep(.24,.49,fog.y)*(1.-smoothstep(.68,.927,fog.y))*(1.-transit);
   col*=1.-.93*letter*side*exp(-dot(r*vec2(1.44,.92),r*vec2(1.44,.92))*33.);
   col*=1.-.32*side*smoothstep(.087,.21,r.y);
   col=col/(vec3(1.)+.36*max(vec3(0.),col-.50));
   col*=1.-shade;
   col+=.037*(hash(gl_FragCoord.xy)-.5)*(.32+.68*mist);
   float z=length(w);
   col=mix(col,glow+.24,params.z*(.135+.27*exp(-z*3.)));
   // Clear the optical axis first. Moving filaments retreat at different
   // depths; a light atlas never goes through a full grey exposure.
   vec2 bearing=(P-mix(leftView.xy,rightView.xy,side))/size;
   // The selected galaxy opens along its inclined band.
   float focus127=length(vec2(.77*bearing.x,bearing.y+.245*bearing.x));
   float edge127=focus127+.042*(grain-.5)+.027*(q-.5)+.012*(h-.5);
   float soften127=transit*(1.-smoothstep(.0,.44,focus127));
   col=mix(col,night+.45*(col-night),soften127*.92);

   float advance=mix(bridge81,reveal,side);
   float gap=advance*1.09-.125-edge127;
   float passage=smoothstep(-.069,.069,gap)*smoothstep(.0,.08,advance);
   float arrive=mix(bridge81*(1.-side),passage,smoothstep(.0,.165,closing));
   arrive=mix(arrive,1.,smoothstep(.91,1.,advance));
   // Wish crosses the moving star band into the actual destination.
   // No geometric aperture. Thin dust passes first, bright filaments last.
   if(motion.x<0.){
     float filaments=.43*(farPlane-.49)+.27*(cloud-.5)+.17*(ribbon-.42);
     float path=reveal-filaments*(4.*reveal*(1.-reveal));
     arrive=smoothstep(.0,.955,path);
   }
   if(paper134>.5){
     float lum=dot(col,vec3(.27,.61,.12));
     vec3 ink=mix(vec3(.982,.988,1.),vec3(.14,.255,.40),clamp(lum*.91,0.,1.));
     col=ink+.32*(col-vec3(lum));
   }
   gl_FragColor=vec4(mix(col,mix(vec3(.028,.045,.076),vec3(.965,.977,.995),paper134),params.w),1.-arrive);
 }

`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('link');
 gl.useProgram(program);
 let a=gl.getAttribLocation(program,'p');
 const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(a);
 let loc={};for(let key of ['arrival87','leftView','rightView','params','motion','size','fog','bridge81','paper134'])loc[key]=gl.getUniformLocation(program,key);
 return f=>{
  if(chosen===0&&part>=1&&slope===0&&f.bridge>=1){
   gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);return
  }
  gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  gl.viewport(0,0,sky.width,sky.height);
  for(let i=0;i<2;i++){
   const h=positions[i];gl.uniform4f(i?loc.rightView:loc.leftView,h.x,h.y,h.size,h.dim)
  }
  gl.uniform2f(loc.arrival87,f.fly87,f.open87);gl.uniform1f(loc.bridge81,f.bridge);gl.uniform1f(loc.paper134,paper98==='line'?1:0);
  gl.uniform2f(loc.size,W,H);
  gl.uniform4f(loc.fog,soft[0],soft[1],px*.5+.5,py*.5+.5);
  gl.uniform4f(loc.params,part,slope,f.flare,f.iris);
  gl.uniform4f(loc.motion,f.turn,py*.51+px*.34,phase,reduced.matches?0:1);
  gl.drawArrays(gl.TRIANGLES,0,3);gl.disableVertexAttribArray(a);
 }
}
function clip(g,i){
 if(thin){
  const a=H*(part+slope),b=H*(part-slope),c=i?H:0;
  g.beginPath();g.moveTo(0,c);g.lineTo(0,a);g.lineTo(W,b);g.lineTo(W,c);g.closePath();g.clip();return
 }
 const x0=W*(part+slope),x1=W*(part-slope),b=i?W:0;
 g.beginPath();g.moveTo(b,0);g.lineTo(x0,0);g.lineTo(x1,H);g.lineTo(b,H);g.closePath();g.clip()
}
function useFlat(){
 flat=true;
 let s=sky.cloneNode(false);sky.replaceWith(s);sky=s;
 let g=s.getContext('2d',{alpha:true});
 render=f=>{
  g.setTransform(s.width/W,0,0,s.height/H,0,0);
  for(let i=0;i<2;i++){
   const h=positions[i],r=h.size*.68;
   g.save();clip(g,i);
   g.fillStyle=paper98==='line'?'#eff3f9':'#060d1a';g.fillRect(0,0,W,H);
   if(i){
     for(let u=0;u<4;u++){
       const a=.67*u+phase*.16,reach=(.108+.054*u+.24*f.fly87)*r;
       const cx=h.x+reach*cos(a),cy=h.y+.52*reach*sin(1.58*a);
       const l=r*(.33+.24*sin(a)**2);
       const paint=g.createRadialGradient(cx,cy,0,cx,cy,l);
       paint.addColorStop(0,['#5692cb69','#8f67aa77','#77adc369','#5b88ca59'][u]);
       paint.addColorStop(1,'#0a162200');g.fillStyle=paint;g.fillRect(cx-l,cy-l,2*l,2*l)
     }
   }
   g.restore();g.save();clip(g,i);g.globalAlpha=h.dim*.33;
   g.fillStyle='#131421';g.fillRect(0,0,W,H);g.restore()
  }
  const reach=chosen===1?f.open87:f.bridge;
  if(reach>0){
   const i=chosen===1?1:0,h=positions[i];g.save();clip(g,i);g.globalCompositeOperation='destination-out';
   if(chosen<0||chosen===1){g.globalAlpha=sm(reach);g.fillRect(0,0,W,H)}
   else{
    const span=hypot(W,H),r=reach*span*.82;
    const pass=g.createRadialGradient(h.x,h.y,max(0,r-span*.09),h.x,h.y,max(1,r));
    pass.addColorStop(0,'#000');pass.addColorStop(1,'#0000');g.fillStyle=pass;g.fillRect(0,0,W,H)
   }
   g.restore()
  }
  if(f.iris){g.globalAlpha=f.iris;g.fillStyle='#080e19';g.fillRect(0,0,W,H);g.globalAlpha=1}
 }
}


// Screen projection of dust in the front and middle distances.
let randomState=1202803;
const random=()=>((randomState=Math.imul(randomState,1664525)+1013904223>>>0)/4294967296);
const grains=Array.from({length:1550},(_,j)=>{
 const a=random()*2*PI,r=.044+.81*sqrt(random());
 const xx=r*cos(a),yy=r*sin(a);
 return {x:xx,y:yy,z:random(),t:random()*6.28,p:random(),b:random(),v:random(),h:random(),a,j};
});
const flares={};
function flare(i,soft){
 const key=i+soft*4;if(flares[key])return flares[key];
 const sprite=document.createElement('canvas');sprite.width=sprite.height=96;const c=sprite.getContext('2d');
 let rgb=['139,192,255','255,186,101','253,241,210','196,219,255'][i];
 let gg=c.createRadialGradient(48,48,0,48,48,48);
 for(let [f,o]of (soft?[[0,.5],[.21,.44],[.47,.22],[.74,.066],[1,0]]:[[0,1],[.053,1],[.10,.8],[.19,.45],[.34,.17],[.64,.039],[1,0]]))gg.addColorStop(f,'rgba('+rgb+','+o+')');
 c.fillStyle=gg;c.fillRect(0,0,96,96);
 return flares[key]=sprite
}
function point(c,x,y,r,brightness,h,soft=false){
 if(brightness<.009||x< -r||y< -r||x>W+r||y>H+r)return;
 c.globalAlpha=cl(brightness);c.drawImage(flare(h,+soft),x-r,y-r,r*2,r*2)
}
function foreground(frame){
 const c=pen;c.clearRect(0,0,W,H);
 const m=min(W,H),small=W/H<.8;
 const scale=min(1.8,max(.78,m/840));
 const focus=frame.voyage,fly=frame.speed,flow=frame.travel;
 const count=thin?785:grains.length;
 const through=chosen===1?0:sm(focus,.01,.49)*(1-sm(focus,.75,1));
 for(let i=0;i<2;i++){
  if((i===1&&part-slope>=1)||(i===0&&part+slope<=0))continue;
  const v=positions[i],base=v.unit,pan=v.tx,tilt=v.ty;
  const power=(i?1:1-sm(soft[0],.38,.92)*.77*(1-frame.voyage))*(1-.68*v.dim)*(1-.61*frame.iris)*(.05+.95*sm(soft[i],.19,1));
  const now=phase;
  c.save();clip(c,i);c.globalCompositeOperation='lighter';
  const breathing=.89+.10*cos(now*1.31+2*i);
  if(!i)point(c,v.x,v.y,base*(i?.102:.068)*min(1.6,v.scale),power*breathing*(.16+.12*v.lit)*(1-sm(focus,.03,.27)),i?1:0);
  if(i){
   if(frame.fly87<.67)for(let j=0;j<(thin?444:840);j++){
    const b=grains[j],a=b.t+now*.11+v.lit*.22;
    const u=(b.b-.5)*.83+.02*sin(a+.2*now);
    const h=.147*sin(6.36*u+.068*sin(.9*now))+(.026+.113*abs(u))*sin(a+9*u)+.045*(b.z-.5);
    const lens87=1/max(.06,1.0-frame.fly87*(.44+.76*b.z));
    const bx=v.x+v.size*u*lens87,by=v.y+v.size*h*lens87+base*.048*frame.fly87*sin(b.a);
    const strength=power*(1-sm(frame.fly87,.12,.67))*(1-sm(abs(u),.115,.43))*(.53+.45*sin(a+now*(.57+b.z)));
    if(j%23===0&&strength>.06){
     c.globalAlpha=.88*strength;c.fillStyle=j%3?'#f1cde9':'#fff4ce';
     c.font=(Math.round((8+4*b.b)*min(2.7,v.scale**.8)*2)/2)+'px Menlo,Consolas,monospace';c.fillText(j%2?'1':'0',bx,by)
    }else point(c,bx,by,(1.7+6*b.h**5)*scale*min(2,v.scale),strength*.94,j%2?3:2)
   }
  }else{
   for(let j=0;j<(small?260:525);j++){
    let b=grains[j],rx,ry;
    const r=.036+.44*b.z**1.49;
    const t=b.t+(.015+.028*b.v)*now+.27*v.lit+.28*frame.turn;
    const xx=r*cos(t),yy=r*.372*sin(t);
    rx=(xx*.958+yy*.286);ry=(-.286*xx+.958*yy);
    let brightness=(.6+.4*sin(b.a+now*(.64+b.p*.76)))*(.33+.74*b.b);
    point(c,v.x+base*rx*v.scale+pan*b.p*.33,v.y+base*ry*v.scale+tilt*b.p*.33,(2+6*b.h**5)*scale*min(2,v.scale),brightness*power,b.p<.5?0:b.p<.7?2:3)
   }
  }
  for(let j=0;j<count;j++){
   const b=grains[j];
   if(i&&b.z>.39&&focus<.02)continue;
   let pos=b.z*2.3-now*(.008+.009*b.b)-flow*(.86+.31*b.h)-.089*v.lit;
   const z=.065+pos-2.3*Math.floor(pos/2.3);
   const inv=1/z,near=sm(inv,1.75,7);
   const sign=i?-1:1;
   let t=.013*sign*now+.066*sign*v.lit+.21*frame.turn+.035*sin(b.a+.19*now);
   let x=b.x*cos(t)-b.y*sin(t),y=b.y*cos(t)+b.x*sin(t);
   let dx=(x*base+pan*.81)*inv,dy=(y*base+tilt*.81)*inv;
   let px=v.x+dx,py=v.y+dy;
   if(px<-66||px>W+66||py<-66||py>H+66)continue;
   let bright=power*sm(z,.06,.18)*(1-sm(z,1.84,2.36))*(.21+.75*b.p**3)*(.86+.14*sin(b.t+phase*1.5))*(.58+.48*v.lit+fly*1.36);
   if(i)bright*=(1-.78*frame.open87)*mix(dy<0?.18:.88,1,sm(focus,.04,.25))*(b.z>.39?sm(focus,.02,.28):1);
   if(bright<.008)continue;
   const size=scale*(1.6+5.12*b.p**4)*min(5.8,.51+inv*.51)*(1+near*.79);
   const hue=i?(b.h<.73?0:3):(b.h<.1?2:b.h<.52?3:0);
   if(fly>.065&&b.j%3===0){
    const k=min(.176,fly*(i?.053:.035)*inv);
    for(let j=1;j<=7;j++){
     point(c,px-dx*(k*j/7),py-dy*(k*j/7),size*(1-j/18),bright*(.28-.037*j),hue,false)
    }
   }
   point(c,px,py,size*(1-.4*through),bright*(1-.43*through),hue,near>.48&&through<.06);
   if(!i&&through>.02&&bright>.026){
    const radius=min(3.1,(.37+.6*b.b)*sqrt(inv));
    c.fillStyle=hue===0?'#b6e1ff':hue===2?'#ffedd4':'#effaff';
    c.globalAlpha=cl(bright*through*1.56);
    c.beginPath();c.arc(px,py,radius,0,PI*2);c.fill()
   }
  }
  c.restore()
 }
}
// Public illustrations already present in the catalog. Each sprite uses the full plate's aspect.
const plates=[["33", "media/8ae76f0707e3f7908fdfe558.webp"], ["08", "media/9f35fc356bf9ceca2503bad6.webp"], ["22", "media/3379e92a3885bfc30dfc84b2.webp"], ["05", "media/3d2a8c7b384126ff834dbe8a.webp"], ["01", "media/8afac70cb58cc71791f476aa.webp"], ["13", "media/76f0a1246bbaacdb4681c590.webp"], ["21", "media/0749070e55b523b2f648ea88.webp"], ["04", "media/fbb92ae243e46c65af1ce462.webp"], ["41", "media/1d88bdb93687b7c720686717.webp"], ["35", "media/1db24c03bcbb1a40359bd50b.webp"], ["17", "media/33c66cf1c791ac8c1c77f856.webp"], ["14", "media/343de44a531123425ebd4f07.webp"]].map(([id,url],n)=>{
 const item={id};
 item.load=()=>{
 if(item.started)return;
 item.started=true;
 const im=new Image();
 im.decoding='async';im.fetchPriority=n===0||n===9?'auto':'low';
 im.onload=()=>{
  try{
   let sheet=document.createElement('canvas'),h=sheet.height=352,w=sheet.width=Math.round(im.width*h/im.height);
   const c=sheet.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0,w,h);
   const bitmap=c.getImageData(0,0,w,h),data=bitmap.data;
   const ink=[];
   for(let i=0;i<data.length;i+=4){
    const alpha=sm(201-data[i+1],0,120);
    if(alpha>.35&&i%12===0)ink.push([(i/4%w-w*.5)/h,(Math.floor(i/4/w)-h*.5)/h]);
    data[i]=224;data[i+1]=246;data[i+2]=255;data[i+3]=Math.round(255*alpha);
   }
   c.putImageData(bitmap,0,0);item.sheet=sheet;item.ink=ink;refresh();
  }catch{}
 };
 im.src=url
 };
 if(n===0||n===9)item.load();
 return item
});
function primePrints136(){
 if(!reduced.matches)for(const p of plates)p.load()
}
const positionsOfPrint=[[0,0,1],[-.179,.043,.69],[.188,-.028,.72],[-.329,-.083,.43],[.345,.049,.46],[-.088,-.176,.365],[.104,-.213,.32],[.284,-.186,.27],[-.26,.185,.29],[.317,.184,.22],[-.4,.099,.27],[.405,-.105,.24]];
function prints(f){
 const g=pen,V=positions[0],u=soft[0],rise=sm(u,.37,.991);
 if(u<.18||part<.035)return;
 const a=thin?W:W*part,b=thin?H*part-cap:H-cap;
 const width=min(a,b*1.17),h=width*(thin?.342:.333),time=phase;
 const ink81=sm(u,.29,.74)*(chosen===1?0:1);
 g.save();clip(g,0);
 for(let i=positionsOfPrint.length-1;i>=0;i--){
  const p=plates[i],mask=p.sheet;
  if(!mask)continue;
  const [sx,sy,d]=positionsOfPrint[i];
  const z=.28+.72*sm(rise,.0,.84+.16*(1-d));
  const flight=sm(f.voyage,.015,.52+.28*(1-d));
  const par=(1+.013*sin(time*.78+i))/(1-.91*flight);
  const opacity=ink81*(1-sm(flight,.08,.69));
  if(opacity<.004)continue;
  const X=V.x+width*(sx+.018*sin(i+time*.17)+.09*flight*d)*z*par+width*px*d*.024;
  const Y=V.y+width*(sy+.007*cos(i*2+time*.43)-.024*flight*d)*z*par+width*py*d*.014;
  const ht=h*d*z*par*(1+1.8*f.voyage),w=ht*mask.width/mask.height;
  g.globalAlpha=opacity*(.51+.49*d);
  g.drawImage(mask,X-w/2,Y-ht/2,w,ht);
  if(i<3&&width>262){
   g.fillStyle='#c4e6fd';g.globalAlpha=opacity*(.44+.44*d);
   g.font=(thin?8:10)+'px Menlo,Consolas,monospace';g.textAlign='center';
   g.fillText(p.id,X,Y+ht/2+(thin?12:18))
  }
 }
 g.restore()
}
const bloomPalette=['#fff1d3','#b5f8ff','#fcafdf','#a8bdfc','#b8f5d8','#d1b3fd','#ffbb98'];
const plumes=bloomPalette.map(col=>{
 const plane=document.createElement('canvas');plane.width=plane.height=96;
 const c=plane.getContext('2d'),light=c.createRadialGradient(48,48,0,48,48,48);
 for(const [d,a]of [[0,'ff'],[.06,'fd'],[.19,'9b'],[.33,'45'],[.65,'0d'],[1,'00']])light.addColorStop(d,col+a);
 c.fillStyle=light;c.fillRect(0,0,96,96);return plane
});
function intention(f){
 const g=pen,V=positions[1],u=soft[1],m=sm(u,.21,.81);
 if(part>.987||f.iris>.95||u<.195||f.fly87>=.46)return;
 const n=thin?560:985,S=thin?min(W*1.17,H*(1-part)*1.08):min(H,W*(1-part)*1.23);
 const right=plates[9],scale=1+f.voyage*.18;
 const time=phase,blur=1-m,ink=right.ink;
 const entry=chosen===1&&paper98!=='line';
 const power=sm(u,.195,.54)*(1-sm(f.iris,.24,.97))*(1-sm(f.fly87,.04,.46))*(entry?1-.86*sm(f.fly87,0,.13):1);
 const x=V.x,y=V.y;
 g.save();clip(g,1);g.globalCompositeOperation='lighter';
 const onset=sm(u,.64,.98),rest=1-sm(u,.715,.955);
 if(right.sheet&&power>0){
  const h=S*(.218+.058*m)*scale;
  const w=h*right.sheet.width/right.sheet.height;
  g.globalAlpha=power*(.023+.975*rest);g.drawImage(right.sheet,x-w*.5,y-h*.5,w,h)
 }
 if(power>.002){
  for(let i=0;i<n;i++){
   const p=grains[i],l=i%7,core=ink?.length?ink[(i*97)%ink.length]:[0,0];
   const t=(p.z+time*(.092+.131*p.p))%1;
   const turn=p.a-.79*t+.27*sin(t*4.53+p.a)+.18*time*(.44+.6*p.b);
   const z=.18+.79*p.v;
   const spin=.54*t*t+.22*t*p.b;
   const r=(1.17*t-.29*t*t)*z*onset*scale;
   const a=turn+spin;
   const X=x+S*(core[0]*(1-onset*.91)*.276*scale+r*cos(a)*.71);
   const Y=y+S*(core[1]*(1-onset*.88)*.276*scale+r*sin(a)*.59+.062*t*t*onset);
   const brightness=power*(.046+.954*sm(onset,.025,.61))*sm(t,0,.13)*(1-sm(t,.43,1))*(.57+.79*p.b);
   if(brightness<.008)continue;
   const k=(p.p**5*9.6+2.9)*(thin?.88:1.18)*(.68+.73*t)*scale;
   g.globalAlpha=brightness;
   if(i%17===0&&z>.36){
    g.fillStyle=bloomPalette[l];g.font=(k*.63+6.1)+'px Menlo,Consolas,monospace';g.fillText(i%2?'1':'0',X,Y)
   }else{
    g.drawImage(plumes[l],X-k,Y-k,k*2,k*2);
    if(i%7<3&&t>.12&&p.b>.44){
     for(let j=1;j<=6;j++){
      const lag=j*.0097/(.6+p.p);
      const len=k*(1-.039*j);
      g.globalAlpha=brightness*.38*(1-j*.144);
      g.drawImage(plumes[l],X-lag*S*cos(a-.23*t+2*lag)*z*onset-len,Y-lag*S*sin(a-.23*t+2*lag)*.78*z*onset-len,len*2,len*2);
     }
    }
   }
  }
 }
 g.restore()
}

// One browsing context from the first preview through to the interactive atlas.
// Never reload a prewarmed scene on click. Its own camera supplies the parallax.
let flight81=null,sceneAt81=0,park81=0,release81=0;
function drop81(){
 clearTimeout(park81);
 if(flight81&&flight81!==portal)flight81.remove();
 flight81=null;sceneAt81=0;stage.style.transform=''
}
function prepare81(intent){
 clearTimeout(park81);
 if(flight81?.isConnected&&flight81.src===links[0].href){
   try{delete flight81.contentWindow.parked119}catch{}
   return flight81
 }
 drop81();
 const v=flight81=document.createElement('iframe');
 v.title=labels[0].firstElementChild.textContent;
 v.inert=true;v.setAttribute('aria-hidden','true');v.setAttribute('data-lens81','');
 asleep100=null;
 if(intent==='lookup'||intent==='menu'){
   const launch=()=>{
     if(!v.isConnected||v!==portal||v.hasAttribute('src'))return;
     v.src=links[0].href
   };
   v.launchAZ=launch;
   // A name search has a complete local shell. Delay the heavy catalogue
   // until dismissal. Other menu actions can still request it immediately.
   const since=performance.now(),schedule=()=>{
     if(!v.isConnected||v!==portal||v.hasAttribute('src'))return;
     const d=$('spiritAT');
     if(d?.open&&intent==='lookup'){
       d.addEventListener('close',schedule,{once:true});return
     }
     if(d?.open&&!d.querySelector('.atBio')&&performance.now()-since<15000){
       setTimeout(schedule,160);return
     }
     launch()
   };
   setTimeout(schedule,intent==='menu'?380:430)
 }else v.src=links[0].href;
 stage.replaceChildren(v);
 v.dataset.preview119='';
 const discard=()=>{if(v===flight81&&v!==portal&&chosen<0&&!routing81)drop81()};
 v.addEventListener('error',discard,{once:true});
 v.addEventListener('load',()=>{
   try{
     const d=v.contentDocument;
     if(d?.URL!=='about:blank'&&!d?.getElementById('gbar'))discard()
   }catch{discard()}
   refresh()
 });
 return v
}
function isLive81(v){
 try{
  const d=v?.contentDocument;
  return !!(d&&!d.documentElement.hasAttribute('data-arriving49')&&d.getElementById('nebula')?.sites37?.().length&&d.getElementById('gstage')?.dataset.sky39)
 }catch{return false}
}
function travel81(f,now){
 f.bridge=0;
 if(!flight81||chosen===1)return;
 // A transparent, unselected preview has no visible movement to render.
 if(sceneAt81&&chosen<0&&aim>=0&&soft[0]<.09){
   try{flight81.contentWindow.parked119=true}catch{}
   return
 }
 try{
   const win=flight81.contentWindow;
   if(passage120&&sceneAt81&&f.voyage>.32&&isLive81(flight81))win.parked119=true;
   else if(win.parked119)delete win.parked119
 }catch{}
 if(!sceneAt81&&isLive81(flight81))sceneAt81=now;
 const v=positions[0],m=reduced.matches?1:sm(f.voyage,.025,.937);
 const dx=(v.x-W*.5)*(1-m),dy=(v.y-H*.5)*(1-m);
 stage.style.transform='translate3d('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px,0)';
 if(passage120){
   if(f.voyage>.32)passage120.draw(now,f.voyage);
   if(f.voyage>.5){f.bridge=sm(f.voyage,.50,.89)}
 }
 if(!sceneAt81)return;
 const on=chosen===0;
 const power=sm(now-sceneAt81,0,460);
 const preview=(paper98==='line'?0:.28)*sm(soft[0],.13,.92);
 const progression=liveAt?cl(((now-liveAt)/flightDuration119-.235)/.672):0;
 f.bridge=on?mix(preview*power,1,progression):power*preview;
 const camera=on?m:0;
 try{
  const win=flight81.contentWindow;
  win.dolly81=camera;
  if(on&&f.voyage>.74&&!win.document.documentElement.hasAttribute('data-show119'))
    win.document.documentElement.setAttribute('data-show119','')
 }catch{}
}
function releaseCamera81(){
 if(flight81)try{
  const win=flight81.contentWindow;
  delete win.parked119;delete win.dolly81;
  win.document.documentElement.removeAttribute('data-flight81');
  win.document.documentElement.removeAttribute('data-show119');
  flight81.removeAttribute('data-lens81')
 }catch{}
 stage.style.transform=''
}
window.chooseEntry81=language=>{
 if(chosen<0||(!revealed&&(!portal||portal.inert)))return;
 const next=new URL(location.href);next.hash='';next.searchParams.set('lang',language==='ja'?'ja':'zh');if(paper98)next.searchParams.set('sky',paper98);
 history.pushState({entry81:true},'',next);
 restore(false);
 front.focus({preventScroll:true});
 /* restore() keeps the departing frame beneath the new sky. */
};
function pose(now){
 const smooth=reduced.matches;
 const since=chosen>=0?max(0,now-launched):0;
 const journey=chosen===0;
 const elapsed=max(0,since-waitForMist);
 // Keep the camera advancing through the full 1.61 s approach without a second ease.
 const t=elapsed;
 const voyage=smooth?0:sm(t,journey?0:20,journey?1610:1360);
 const wishing=chosen===1&&!smooth;
 const fly87=wishing?sm(t,0,1610):0;
 const open87=wishing&&liveAt?cl((now-liveAt)/1250):0;
 if(wishing&&portal&&liveAt){
   try{
     const ui=portal.contentDocument.documentElement;
     const land=sm(open87,.105,.76);
     ui.style.setProperty('--land87',String(land));
     if(land===1&&portal.inert){
       portal.inert=false;portal.removeAttribute('aria-hidden')
     }
   if(!portal.hasAttribute('data-flight127')&&open87>.085){
    portal.setAttribute('data-flight127','');
    const z=positions[1];
    portal.contentWindow.codeSky?.travel?.('entry','start',{x:z.x,y:z.y},{x:W*.5,y:H*.46})
   }
   }catch{}
 }
 const exit=chosen<0?0:smooth?1:sm(t,0,854);
 const lift=chosen<0?0:smooth?0:sm(t,40,490);
 const time=phase,speed=sm(t,80,872)*(1-sm(t,1020,1660));
 let k0=0;
 const k=0;
 slope=k*(1-exit);
 const openness=thin?.135:.15;
 part=mix((thin?(cap+(H-cap-pad)*(.5-openness*lean))/H:.5-openness*lean),chosen===0?1:0,exit);
 if(!front.hasAttribute('data-painted'))front.setAttribute('data-painted','');
 nav.style.setProperty('--s',part*100+'%');nav.style.setProperty('--k',slope*100+'%');
 const turn=voyage*(chosen===0?1:-1);
 const zoom=1+voyage**2*(journey?2.73:.092);
 const centerY=.432;
 let screenFade=liveAt?sm(now-liveAt,0,smooth?1:570):0;
 if(journey&&liveAt&&!smooth)screenFade=sm(now-liveAt,768,flightDuration119);
 if(wishing)screenFade=sm(open87,.66,1);
 const f={fly87,open87,voyage,turn,speed,travel:3.06*sm(t,70,1780)+max(0,t-1600)*.00029,
  iris:0,flare:0};
 for(let i=0;i<2;i++){
  const side=i?1:-1;
  let lit=cl(lean*side),dim=cl(-lean*side);
  const mid=(part+i)*.5;
  let gaze=mid+((1-centerY*2)*slope*.5);
  let dx=(px*W*.019+(smooth?0:.006*W*sin(time*.197+i)))*(1-exit);
  let dy=(py*H*.012+(smooth?0:.004*H*sin(time*.172-i)))*(1-exit);
  let base=thin?min(W*1.42,max(.94*W,H*.527)):max(H*.97,W*.572);
  if(thin)base*=1+.057*lit;
  const frame=positions[i],scale=(1+.116*lit-.052*dim)*(i?1+.08*soft[i]:1+.55*sm(soft[i],.28,1))*zoom;
  const edge=i?part:cap/H, fraction=i?1-part-pad/H:part-cap/H;
  frame.x=(thin?.5:gaze)*W+dx;
  frame.y=mix(thin?H*(edge+fraction*.37):cap+(H-cap-pad)*centerY,H*.5,voyage)+dy;
  frame.tx=px*base*.027;frame.ty=py*base*.025;
  frame.unit=base;frame.scale=scale;frame.size=base*scale;
  frame.lit=lit;frame.dim=dim;
  let tx=W*(thin?.5:mid+slope*.19)+dx*.21;
  let ty=(thin?H*(edge+fraction*(.70+.019*lit)):cap+(H-cap-pad)*(.685+.039*lit))+dy*.21;
  if(thin?!i:H<430)ty=max(railMin,ty);
  let fit=1+lit*.064-dim*(thin?.244:.106);
  const label=labels[i];
  label.style.transform='translate3d('+tx.toFixed(2)+'px,'+ty.toFixed(2)+'px,0) translate(-50%,-50%) scale('+(fit*(1+.129*lift))+')';
  label.style.opacity=(1-dim*.28)*(1-sm(t,0,i===chosen?349:178));
 }
 topBar.style.opacity=String(1-sm(t,0,185));
 if(liveAt)front.style.opacity=String(1-screenFade);
 travel81(f,now);
 try{render(f)}catch{useFlat();render(f)}
 foreground(f);prints(f);intention(f);
 if(chosen>=0&&!smooth){
  const v=positions[chosen];
  digits(pen,W,H,v.x,v.y,f.travel*.54,phase,sm(t,76,399)*(1-sm(t,1110,1530)),paper98==="line"&&(wishing?f.open87:f.bridge)>.865?6:chosen?3:0);
 }
 lenses(f,t);
 if(screenFade>=1){
   if(passage120)handoff120(now);
   else if(ready)finish()
 }
}


let flightDuration119=1260,confirm119=null;
let lastSky136=-Infinity;

let waitForMist=0,ready=false,swap=0,waiter=0,brokenTimer=0,loading=false;
function step(now){
 stream=0;if(revealed||routing81)return;
 if(!reduced.matches&&chosen<0&&!gesture&&abs(lean-aim)<.002&&abs(x-px)+abs(y-py)<.012&&
    abs(soft[0]-(aim<0?1:0))+abs(soft[1]-(aim>0?1:0))<.025&&now-lastSky136<31){
   refresh();return
 }
 lastSky136=now;
 let dt=tick?min(.052,(now-tick)/1000):.016;tick=now;
 const calm=reduced.matches;
 const easeIn=calm?1:1-exp(-dt*(gesture?5.2:3.95));
 for(let i=0;i<2;i++){
  const lit=aim===(i?1:-1)?1:0;
  soft[i]=calm?lit:mix(soft[i],lit,1-exp(-dt*(chosen>=0?2.82:lit?1.27:1.85)))
 }
 const old=lean;
 lean=mix(lean,aim,easeIn);if(abs(aim-lean)<.00015)lean=aim;
 px=mix(px,x,calm?1:1-exp(-dt*4.5));py=mix(py,y,calm?1:1-exp(-dt*4.5));
 if(!calm)phase+=dt;
 if(chosen===0&&!ready&&portal===flight81)confirm119?.();
 if(chosen===0&&!calm&&!liveAt&&now-launched>=waitForMist){
   liveAt=launched+waitForMist;
   flightDuration119=768+999
 }
 if(chosen===0&&!calm&&!ready&&!passage120&&now-launched>=245){
   const previous=document.getElementById('orbit120');
   if(previous?.inert)previous.remove();
   passage120=begin120();
 }
 if(passage120&&now-launched>=flightDuration119+waitForMist){
   handoff120(now);if(!revealed)refresh();return
 }
 if(ready&&!liveAt&&now-launched>(calm?0:(chosen===0?0:394)+waitForMist)){
   liveAt=now;
   flightDuration119=max(860,1280-.39*max(0,now-launched-waitForMist))
 }
 pose(now);
 if(!revealed&&(!calm||(ready&&chosen>=0)))refresh()
}
function refresh(){if(!stream&&!revealed&&!routing81)stream=requestAnimationFrame(step)}

// Speculation is limited to static same-origin items. Never send query text.
const idle100=(()=>{
 const hint=new Set(),net=()=>navigator.connection||navigator.mozConnection||navigator.webkitConnection||{};
 function can(){
   const n=net();
   return /^https?:$/.test(location.protocol)&&!document.hidden&&!window.frameElement?.hasAttribute("data-wait100")&&navigator.onLine!==false&&!n.saveData&&
     !/2g|3g/.test(n.effectiveType||'')&&!/cellular|none/.test(n.type||'')&&!(n.downlink!=null&&n.downlink<2)&&
     !matchMedia('(prefers-reduced-data: reduce)').matches
 }
 function fast(){
   const n=net();
   // No large speculative requests on unknown or mobile networks.
   return can()&&n.effectiveType==='4g'&&n.downlink>=8&&n.rtt<=150&&
     (n.type==='wifi'||n.type==='ethernet'||(!n.type&&!navigator.userAgentData?.mobile&&matchMedia('(pointer:fine)').matches&&navigator.maxTouchPoints===0))&&
     !(navigator.deviceMemory<4);
 }
 function later(ms,fn){
   setTimeout(()=>{
     if(!can())return;
     const run=()=>{if(can())fn()};
     if(window.requestIdleCallback)window.requestIdleCallback(run,{timeout:900});else run()
   },ms)
 }
 function pre(src){
   if(!src||!can())return;
   const u=new URL(src,location.href);
   if(u.origin!==location.origin||hint.has(u.href))return;
   hint.add(u.href);
   const l=document.createElement('link');
   if(l.relList?.supports?.('prefetch')){
     l.rel='prefetch';l.href=u.href;l.fetchPriority='low';l.onerror=()=>hint.delete(u.href);document.head.append(l)
   }else if(/\.(?:png|jpg|webp)$/.test(u.pathname)){
     const im=new Image();im.fetchPriority='low';im.decoding='async';im.onerror=()=>hint.delete(u.href);im.src=u.href
   }
 }
 return {can,fast,later,pre}
})();

// On fast, memory-capable devices, retain one paused wish frame.
// A second HTML request on iframe navigation is common after rel=prefetch.
let asleep100=null;
const missed100=new Set();
function stage100(pressed=false){
 if(missed100.has(links[1].href))return;
 if(!idle100.can()||chosen>=0||(!pressed&&aim<0)||flight81||routing81||navigator.deviceMemory<=2)return;
 if(asleep100?.isConnected&&asleep100.src===links[1].href)return;
 asleep100?.remove();
 const v=asleep100=document.createElement('iframe');
 v.inert=true;v.setAttribute('aria-hidden','true');v.tabIndex=-1;
 v.style.display='none';v.setAttribute('data-wait100','');v.src=links[1].href;
 // Keep broken speculative frames out of the entrance. Only a click can load this URL again.
 const discard=()=>{
   if(v!==asleep100)return;
   missed100.add(v.src);asleep100=null;v.remove()
 };
 v.addEventListener('error',discard);
 v.addEventListener('load',()=>{
   if(v!==asleep100)return;
   try{
     const d=v.contentDocument;
     if(d?.URL==='about:blank')return;
     if(d?.querySelector('[data-cmd="a0"]')&&d.getElementById('haze'))return
   }catch{}
   discard()
 });
 stage.append(v)
}
function home100(){
 // Prime one real context on a known fast unmetered connection. A move to
 // Make a Wish wins even if the atlas is still loading.
 idle100.later(740,()=>{
   if(chosen<0&&aim===0&&!gesture&&!asleep100&&!flight81&&!routing81&&idle100.fast()&&!reduced.matches)
     prepare81()
 });
 idle100.later(1050,()=>{if(!flight81&&aim>=0)stage100()});
 idle100.later(1960,()=>{if(chosen<0&&!routing81&&!flight81)idle100.pre('map-57742f16b81ed6.png')})
}
new MutationObserver(()=>{
 if(asleep100?.isConnected&&asleep100.src!==links[1].href){
   asleep100.remove();asleep100=null
 }
 home100()
}).observe(links[1],{attributes:true,attributeFilter:['href']});
addEventListener('load',home100,{once:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)home100()});
let warmTimer;
function warm(dir){
 clearTimeout(warmTimer);
 if(!dir||!idle100.can())return;
 if(dir<0){
  clearTimeout(park81);
  if(!reduced.matches)warmTimer=setTimeout(()=>{if(chosen<0&&aim<0)prepare81()},68);
  return
 }
 warmTimer=setTimeout(()=>{
   if(aim<=0||chosen>=0||routing81)return;
   if(flight81&&idle100.can())drop81();
   stage100()
 },170)
}
function inPanel(X,Y){
 if(Y<cap||Y>H-pad||X<pad||X>W-pad)return false;
 return abs((thin?Y:X)-part*(thin?H:W))>min(4.5,max(2.4,W*.0044))
}
function activate(dir,a=0,b=0){
 if(chosen>=0)return;
 if(dir!==aim){
  if(dir<0)primePrints136();
  if(dir>=0&&flight81){clearTimeout(park81);park81=setTimeout(()=>{if(aim>=0&&chosen<0)drop81()},2450)}
  warm(dir)
 }aim=dir;x=a;y=b;refresh()
}
function pointer(X,Y,hand=false){
 let u=cl(X/W),v=cl(Y/H),edge=.5+(1-2*v)*.056;
 if(thin)[u,v]=[v,u];
 edge=hand?.5:part;
 let side=u>edge?1:-1;
 if(!hand&&aim!==0&&abs(u-edge)<.005)side=aim;
 activate(side,2*cl(X/W)-1,2*cl(Y/H)-1)
}
front.addEventListener('pointermove',e=>{
 if(chosen>=0)return;
 if(!gesture&&(e.target.closest('#nav80')||e.clientY<cap)){activate(0);return}
 if(e.pointerType==='mouse'&&!inPanel(e.clientX,e.clientY))return;
 if(e.pointerType==='mouse'){pointer(e.clientX,e.clientY);return}
 if(!gesture||e.pointerId!==gesture.id)return;
 if(hypot(e.clientX-gesture.sx,e.clientY-gesture.sy)>10)gesture.travel=true;
 if(gesture.travel)pointer(e.clientX,e.clientY,true);
});
front.addEventListener('pointerleave',e=>{
 if(e.pointerType==='mouse'&&!gesture)activate(0)
});
front.addEventListener('pointerdown',e=>{
 if(chosen>=0)return;
 if(!inPanel(e.clientX,e.clientY))return;
 if(e.isPrimary&&!e.button&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.target.closest('a')===links[0]&&idle100.can())prepare81();
 if(e.isPrimary&&!e.button&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.target.closest('a')===links[1]&&idle100.can()){
   if(flight81)drop81();
   stage100(true)
 }
 if(e.pointerType==='mouse')return;
 if(!e.isPrimary){gesture=null;activate(0);blockClick=performance.now()+570;return}
 const k=links.indexOf(e.target.closest('a'));
 if(k<0)return;
 blockClick=0;gesture={id:e.pointerId,sx:e.clientX,sy:e.clientY,start:performance.now(),travel:false};
 activate(k?1:-1,e.clientX/W*2-1,e.clientY/H*2-1);
});
addEventListener('pointercancel',()=>{gesture=null;activate(0);blockClick=performance.now()+350});
addEventListener('pointerup',e=>{
 if(!gesture||e.pointerId!==gesture.id)return;
 let tap=!gesture.travel&&performance.now()-gesture.start<520;
 gesture=null;
 if(!tap)blockClick=performance.now()+560
});
addEventListener('blur',()=>{if(!gesture&&chosen<0)activate(0)});
front.addEventListener('contextmenu',e=>{if(gesture)e.preventDefault()});
for(let i=0;i<2;i++){
 const a=links[i];
 a.onfocus=()=>{if(a.matches(':focus-visible'))activate(i?1:-1)};
 a.onblur=()=>{if(!gesture)activate(0)};
 a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  if(chosen!==-1||e.detail>0&&(performance.now()<blockClick||!inPanel(e.clientX,e.clientY)))return;
  enter(i,true)
 };
 a.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'||e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();links[1-i].focus()}
  if(e.key===' '){e.preventDefault();if(!e.repeat)a.click()}
 }
}
// Keep the original gate visible until the destination has painted its own view.
let routing81='',cancel81=0,fromHeader81=null;
function addPlateIndex(box,input){
 if(!box)return;
 const a=document.createElement('a');a.className='plateLink';a.setAttribute('data-fixed9','');
 const set=()=>{const w=input?.value?.trim()||'',ja=document.documentElement.dataset.lang9==='ja'||document.documentElement.lang==='ja';
 a.href='./scatter/index.html?via=1&v='+new URL(window.atlasSearch.url).searchParams.get('v')+'&sky='+document.documentElement.dataset.draft55+'&lang='+(ja?'ja':'zh')+(w?'&q='+encodeURIComponent(w):'');
 a.replaceChildren(ja?'聚形と散形':'聚形与散形');
 const sub=document.createElement('span');
 sub.textContent=w?(ja?'原典を検索':'检索原典'):(ja?'符名・分図・傍注':'符名、分图、附文');a.append(sub);
 if(!w)return;
 const pending=setTimeout(()=>{
   if(sub.isConnected)sub.textContent=ja?'検索中…':'正在检索…'
 },180);
 window.atlasSearch.query(w,()=>sub.isConnected&&input.value.trim()===w).then(found=>{
  clearTimeout(pending);
  if(!sub.isConnected||input.value.trim()!==w)return;
  if(!found){sub.textContent=ja?'原典を検索':'检索原典';return}
  sub.textContent=found.length?(ja?found.length+' 組の資料':found.length+' 组图目'):(ja?'原典を検索':'检索原典');
  if(!found.length||input.id==='gq')return;
  let empty=box.querySelector(':scope > p');if(empty){empty.hidden=true;const count=box.querySelector('.matchTop span');if(count)count.hidden=true}
  let holder=box.querySelector('.plateDirect');if(!holder){holder=document.createElement('div');holder.className='plateDirect';a.after(holder)}else holder.replaceChildren();
  for(let x of (found.length<=8?found:found.slice(0,3))){
   const row=document.createElement('a');row.className='plateResult';row.setAttribute('data-fixed9','');
   row.href=a.href+'#plate='+x[0]+(x[1]?'&part='+x[1]:'');
   row.addEventListener('click',e=>e.stopPropagation());
   if(x[4]){const im=document.createElement('img');im.src='./scatter/images/'+x[4];im.alt='';row.append(im)}
   const copy=document.createElement('span');copy.textContent=x[2];const note=document.createElement('small');note.textContent=x[3]+(x[5]?.length>1?(ja?'　分図'+x[5].join('・')+'に分かれて記載':'　分见于分图 '+x[5].join('、')):'');copy.append(note);row.append(copy);holder.append(row)
  }
 })};
 set();a.addEventListener('click',e=>e.stopPropagation());

 if(input?.id==='gq')input.addEventListener('input',set);
 box.prepend(a)
}
// The entry accepts text before the reader or its illustration tables arrive.
// Keep this input alive through composition: replacing a focused iOS field
// would dismiss the keyboard, even if the replacement has the same value.
// An explicit name lookup may arrive before the catalogue document exists.
// Load the shared dialog here, without stalling the rest of the search.
let gateQuery=null,nameModule,stopNames;
function loadNames(){
 if(nameModule)return nameModule;
 const asset=(tag,opts)=>new Promise((ok,fail)=>{
   const el=Object.assign(document.createElement(tag),opts);
   el.onload=ok;el.onerror=()=>{el.remove();fail()};document.head.append(el)
 });
 window.hintNamesAV?.(true);
 if(window.openSpiritAT&&document.getElementById('atCss'))return Promise.resolve(window.openSpiritAT);
 const css=document.getElementById('atCss')||asset('link',{id:'atCss',rel:'stylesheet',href:'spirits-at.css?v=av1'});
 const js=window.openSpiritAT||asset('script',{src:'spirits-at.js?v=bd2'});
 nameModule=Promise.all([css,js]).then(()=>{
   if(!window.openSpiritAT)throw Error('name lookup unavailable');
   return window.openSpiritAT
 }).catch(e=>{nameModule=null;throw e});
 return nameModule
}
// Let critical home assets finish. Both views reuse the prepared search table.
function primeNamesAV(){
 if(!['','#section-menu','#section-lookup'].includes(location.hash)||!window.hintNamesAV?.())return;
 loadNames().then(show=>show.warm?.()).catch(()=>{})
}
// A quick menu action can change the hash and delay window.load behind the reader.
if(window.requestIdleCallback)requestIdleCallback(primeNamesAV,{timeout:180});
else setTimeout(primeNamesAV,0);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)primeNamesAV()});
window.addEventListener('online',primeNamesAV);
function focusQuery(){
 if(routing81!=='lookup')return;
 const d=portal?.contentDocument;
 const focus=document.querySelector('#entryLookup .atGate')||d?.querySelector('#quickX .atEnter')||
   document.querySelector('#entryLookup input')||d?.querySelector('#quickX input');
 focus?.focus({preventScroll:true})
}
function closeNames(){
 stopNames?.();
 const box=$('spiritAT');
 if(box?.open){box.close();document.documentElement.classList.remove('spiritActiveAT')}
}

function startQuery(v,fromClick){
 v.dataset.liveQuery="";
 const ja=lang()==='ja',name=ja?'検索':'检索',back=ja?'戻る':'返回';
 const pane=document.createElement('section');
 pane.id='entryLookup';pane.setAttribute('role','search');pane.setAttribute('aria-label',name);
 pane.innerHTML=`<header><button aria-label="${ja?'ホーム':'首页'}"></button><button aria-label="${back}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="m14.8 5-7 7 7 7" stroke="currentColor" fill="none" stroke-linecap="round" stroke-width="1.55"/></svg></button><span>${name}</span></header><label><input type="search" enterkeyhint="search" autocomplete="off" aria-label="${name}" placeholder="${ja?'符名・構成要素・書名など':'符名、部件、书名或馆藏号'}"></label><div aria-live="polite"></div>`;
 window.openSpiritAT?.primeReader?.();
 const input=pane.querySelector('input'),box=pane.lastElementChild;
 const [home,previous]=pane.querySelectorAll('button');
 home.append(topBar.querySelector('.insignia svg').cloneNode(true));
 pane.querySelector('label').prepend(topBar.querySelector('[data-target=lookup] svg').cloneNode(true));
 box.dataset.progress=ja?'図録を読み込んでいます…':'正在载入图录…';
 document.body.append(pane);
 let target=null,composing=false,closing=false,complete=false,submit='';
 const release=()=>{composing=false;sync();clear()};
 const close=()=>{
   if(closing)return;
   closing=true;
   if(fromClick)history.back();
   else {history.replaceState(null,'',location.pathname+location.search);restore(true)}
 };
 function clear(){
   if(gateQuery!==api)return;
   delete v.dataset.liveQuery;gateQuery=null;closing=true;
   if(target){
     target.closest('dialog')?.removeEventListener('close',clear);
     target.style.removeProperty('opacity')
   }
   pane.remove()
 }
 function sync(){
   if(!target?.isConnected||composing||closing||target.value===input.value)return;
   const W=v.contentWindow;
   target.value=input.value;
   target.dispatchEvent(new W.Event('input',{bubbles:true}));
 }
 function submitToReader(key){
   sync();
   const W=v.contentWindow;
   target.focus({preventScroll:true});
   target.dispatchEvent(new W.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}))
 }
 function update(){
   stopNames?.();
   window.openSpiritAT?.suggest?.(input.value);
   if(submit!==input.value)submit='';
   if(!complete){
     box.replaceChildren();
     if(input.value.trim()){
       addPlateIndex(box,input);
       const names=document.createElement('button');
       names.className='atGate';names.type='button';
       names.textContent=ja?'神名と職掌':'神名与职司';
       names.onclick=async()=>{
         if(names.hasAttribute('aria-busy'))return;
         const serial=cancel81,query=input.value.trim(),label=names.textContent;
         const controller=new AbortController(),opt={signal:controller.signal,once:true};
         const cancel=()=>{
           controller.abort();names.removeAttribute('aria-busy');names.textContent=label;
           if(stopNames===cancel)stopNames=null
         };
         stopNames?.();stopNames=cancel;
         input.addEventListener('compositionstart',cancel,opt);
         const changed=()=>target?.value.trim()!==query;
         const watch=()=>{
           target?.addEventListener('input',cancel,opt);
           target?.closest('dialog')?.addEventListener('close',cancel,opt)
         };
         if(target)watch();else pane.addEventListener('readerBound',watch,opt);
         names.setAttribute('aria-busy','true');
         names.textContent=ja?'神名を読み込んでいます…':'正在载入神名…';
         try{
           const show=await loadNames();
           if(controller.signal.aborted||serial!==cancel81||v!==portal||composing||
              (target?changed():input.value.trim()!==query))return;
           cancel();
           if(!$('spiritAT')?.open){
             const ready=show(query);
             $('spiritAT')?.addEventListener('close',focusQuery,{once:true});
             await ready
           }
         }catch{
           if(controller.signal.aborted)return;
           const hint=document.createElement('p');hint.setAttribute('role','status');
           hint.textContent=ja?'神名索引を読み込めません。もう一度お試しください。':'神名索引未能载入，请重试。';
           const btn=names.isConnected?names:target?.closest('dialog')?.querySelector('.atEnter');
           btn?.after(hint)
         }finally{cancel()}
       };
       box.querySelector('.plateLink').after(names);
       const hint=document.createElement('p');
       hint.style.cssText='margin:16px 12px;opacity:.67';
       hint.textContent=box.dataset.progress;
       box.append(hint)
     }
   }
   sync()
 }
 function handover(){
   sync();
   if(!target?.isConnected||!target.closest('dialog[open]'))return clear();
   if(submit&&submit===input.value&&!composing){
     submit='';submitToReader('Enter');clear();return
   }
   if(document.activeElement!==input&&!composing){
     const old=document.activeElement;
     const dest=old===home?'#searchEntry81':old===previous?'[data-q=close]':null;
     clear();
     if(dest)v.contentDocument.querySelector('#quickX '+dest)?.focus({preventScroll:true});
     return
   }
   // The live list is now interactive. Release only the interim surrounding
   // UI. The mobile keyboard and its native selection remain attached.
   target.style.opacity='0';
   pane.dataset.joined='';
   box.replaceChildren();
   input.addEventListener('blur',release,{once:true});
   target.closest('dialog').addEventListener('close',clear,{once:true})
 }
 const api=gateQuery={
   clear,bind(el){if(!el||closing)return;if(target===el){sync();return}target=el;sync();pane.dispatchEvent(new Event('readerBound'))},
   finish(){complete=true;handover()},
   focused:()=>pane.contains(document.activeElement),
   stalled(retry){
     const button=document.createElement('button');
     button.textContent=ja?'図録を再読み込み':'重新加载图录';
     button.style.cssText='margin:0 var(--sides81);padding:12px;background:none;color:inherit;border:1px solid currentColor;border-radius:22px';
     button.onclick=()=>retry(input.value);
     box.dataset.progress=ja?'図録を読み込めませんでした':'图录未能载入';
     update();pane.insertBefore(button,box)
   },
   resume(value){input.value=value;input.focus({preventScroll:true});update()}
 };
 home.onclick=previous.onclick=close;
 input.addEventListener('input',()=>{if(!composing)update()});
 input.addEventListener('compositionstart',()=>{composing=true;window.openSpiritAT?.suggest?.('')});
 input.addEventListener('compositionend',()=>{composing=false;update()});
 pane.onkeydown=e=>{
   if(e.isComposing||composing||e.keyCode===229){e.stopPropagation();return}
   if(e.key==='Escape'){
     submit='';
     e.preventDefault();e.stopPropagation();
     if(!input.value)return close();
     input.value='';update();return
   }
   if(e.target!==input)return;
   if(e.key==='Enter'){
     e.preventDefault();
     if(complete&&target)return submitToReader('Enter');
     const hit=box.querySelector('a.plateResult');
     if(hit)hit.click();
     else submit=input.value
   }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     e.preventDefault();
     if(complete&&target)submitToReader(e.key);
     else box.querySelector('a.plateResult')?.focus()
   }else if(e.key==='Tab'&&complete&&target){
     target.focus({preventScroll:true})
   }
 };
 if(fromClick)input.focus({preventScroll:true});
 else previous.focus({preventScroll:true});
 return api
}

// The catalogue frame can take several seconds to arrive on a cold connection.
// Use the homepage's name dialog immediately. Forward other actions once, only
// when the matching control in the reader exists. Do not replace a live input.
let pendingMenu;
function startMenuAV(v,write){
 const ja=lang()==='ja',tx=(a,b)=>ja?b:a;
 const layer=document.createElement('div');
 layer.id='entryMenuAV';
 const button=(key,a,b)=>'<button type="button" data-pass="'+key+'">'+tx(a,b)+'</button>';
 const primary=[['dao','符书星图','符書の星図'],['asia','亚洲星图','アジアの星図'],['years','年表','年表'],['index','图录','図録'],['wish','循愿选符','願いから選ぶ'],['earth56','世界地图','世界地図'],['lab','部件研究','構成要素の研究']];
 const extra=[['names','神名与职司','神名と職掌'],['case31','部件图例','構成要素の図例'],['lookup','部件检索','構成要素の検索'],['region45','亚洲对读','アジアの護符を比較'],['report31','图源与授权','画像出典・利用条件'],['drift','星图待机','星図の自動再生']];
 layer.innerHTML='<nav aria-label="'+tx('目录','メニュー')+'"><header>'+button('home','','')+button('theme','','')+button('close','','')+'</header>'+
   '<div class="roots">'+primary.map(q=>button(...q)).join('')+'</div>'+
   '<button type="button" aria-controls="linksAV" aria-expanded="false" data-pass="more">'+tx('专题与文献','特集と資料')+'</button>'+
   '<div id="linksAV" hidden>'+extra.map(q=>button(...q)).join('')+'</div>'+
   '<footer>'+button('zh','中文','中文')+button('ja','日本語','日本語')+button('both','中日对读','日中対照')+'</footer></nav>';
 const nav=layer.firstElementChild,loc=k=>nav.querySelector('[data-pass="'+k+'"]'),links=nav.querySelector('#linksAV');
 const closeButton=loc('close'),more=loc('more'),names=loc('names');
 loc('home').setAttribute('aria-label',tx('首页','ホーム'));
 loc('home').append(topBar.querySelector('.insignia svg').cloneNode(true));
 const theme=topBar.querySelector('.tint134');
 if(theme){
   loc('theme').innerHTML=theme.innerHTML;
   loc('theme').setAttribute('aria-label',theme.getAttribute('aria-label'))
 }else loc('theme').hidden=true;
 closeButton.setAttribute('aria-label',tx('关闭菜单','メニューを閉じる'));
 closeButton.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
 loc(lang()).setAttribute('aria-pressed','true');
 const current=()=>pendingMenu===api&&portal===v&&routing81==='menu';
 const cancel=new AbortController();
 const clear=()=>{
   cancel.abort();layer.remove();
   if(pendingMenu===api)pendingMenu=null
 };
 let waiting='',finger=false,opening=false,ready,swapping=false;
 function handoff(){
   if(!current()||!ready||opening||finger||swapping||$('spiritAT')?.open)return;
   const drawer=ready,panel=drawer.querySelector('nav');
   if(!panel||drawer.hidden){clear();return}
   const real=k=>drawer.querySelector(({home:'#menuEntry81',theme:'.tint134',close:'.cap46 [data-go=menu]',names:'#extra46 .atEnter',more:'#more46',wish:'#wish61',
     zh:'[data-lang45=zh]',ja:'[data-lang45=ja]',both:'[data-lang45=both]'})[k]||'[data-go="'+k+'"]');
   const focused=document.activeElement?.dataset.pass;
   const action=waiting&&real(waiting);
   if(drawer.querySelector('#extra46')?.hidden!==links.hidden)real('more')?.click();
   swapping=true;
   const reveal=()=>{
     if(!current())return;
     if(finger||opening||$('spiritAT')?.open||waiting!==next||links.hidden!==collapsed){swapping=false;handoff();return}
     panel.scrollTop=nav.scrollTop;
     const target=action||real(document.activeElement?.dataset.pass||focused||'close');
     clear();v.inert=false;v.removeAttribute('aria-hidden');
     target?.focus({preventScroll:true});
     if(action)action.click()
   };
   const collapsed=links.hidden,next=waiting;
   requestAnimationFrame(reveal)
 }
 function bind(drawer){
   v.inert=true;v.setAttribute('aria-hidden','true');
   const start=performance.now(),wait=()=>{
     if(!current())return;
     if(drawer.querySelector('[data-fold]')&&performance.now()-start<520){requestAnimationFrame(wait);return}
     ready=drawer;handoff()
   };
   requestAnimationFrame(wait)
 }
 function stalled(){
   if(!current()||ready||loc('retry'))return;
   nav.insertAdjacentHTML('beforeend',button('retry','重新载入图录','図録を再読み込み'));
   loc('retry').scrollIntoView({block:'nearest'})
 }
 nav.addEventListener('scroll',()=>nav.toggleAttribute('data-scrolled',nav.scrollTop>0),{passive:true});
 const api=pendingMenu={clear,bind,stalled};
 const leave=()=>{
   if(!current())return;
   clear();
   if(write)history.back();
   else{history.replaceState(null,'',location.pathname+location.search);restore(true)}
 };
 layer.addEventListener('pointerdown',()=>{finger=true});
 for(const event of ['pointercancel','pointerup'])window.addEventListener(event,()=>{
   if(finger)setTimeout(()=>{finger=false;handoff()},50)
 },{capture:true,signal:cancel.signal});
 layer.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();leave()}
   if(e.key==='Tab'){
     const keys=[...nav.querySelectorAll('button')].filter(b=>b.getClientRects().length);
     if(e.target===(e.shiftKey?keys[0]:keys.at(-1))){e.preventDefault();(e.shiftKey?keys.at(-1):keys[0]).focus()}
   }
 });
 layer.addEventListener('click',async e=>{
   const b=e.target.closest('button'),k=b?.dataset.pass;
   if(e.target===layer||k==='home'||k==='close'){leave();return}
   if(!k||opening)return;
   if(k==='retry'){restore(false);route81('menu',false);return}
   nav.querySelector('[aria-busy]')?.removeAttribute('aria-busy');waiting='';
   if(k==='more'){
     links.hidden=!links.hidden;more.setAttribute('aria-expanded',String(!links.hidden));
     if(!links.hidden&&nav.scrollHeight>nav.clientHeight)nav.scrollTop=more.offsetTop-nav.firstElementChild.offsetHeight-6
   }else if(k==='names'){
     opening=true;b.setAttribute('aria-busy','true');
     try{
       const show=await loadNames();
       if(!current())return;
       b.textContent=tx('神名与职司','神名と職掌');
       const work=show();
       // Closing the dialog before a slow index finishes must unlock this menu.
       if($('spiritAT')?.open){opening=false;b.removeAttribute('aria-busy')}
       $('spiritAT')?.addEventListener('close',()=>{if(current()){names.focus({preventScroll:true});handoff()}},{once:true});
       await work
     }catch{
       if(current())b.textContent=tx('载入失败，重试','再読み込み')
     }finally{opening=false;b.removeAttribute('aria-busy')}
   }else{waiting=k;b.setAttribute('aria-busy','true');v.launchAZ?.()}
   handoff()
 });
 document.body.append(layer);closeButton.focus({preventScroll:true});
 return api
}

function unroute81(){
 pendingMenu?.clear();
 portal?.archive119?.cancel();
 closeNames();
 gateQuery?.clear();
 cancel81++;
 front.getAnimations({subtree:true}).filter(a=>a.id==='arrival81').forEach(a=>a.cancel());
 front.removeAttribute('data-await81');front.style.removeProperty('filter');
 for(const a of topBar.querySelectorAll('[aria-current=location]'))a.removeAttribute('aria-current');
 routing81='';stage.style.removeProperty('filter');stage.style.transform='';
 front.style.removeProperty('mask-image');front.style.removeProperty('mask-size');front.style.removeProperty('--leave81');
}
function route81(id,write=true){
 if(chosen>=0||routing81||!['dao','asia','years','index','map','lab','menu','lookup'].includes(id))return;
 const a=topBar.querySelector('[data-target="'+id+'"]');if(!a)return;
 for(const effect of front.getAnimations())if(effect.id==='return127')effect.cancel();
 if(write)history.pushState({section81:id},'','#section-'+id);
 fromHeader81=a;
 const from123=a.getBoundingClientRect();
 const at123=window.flow123?.origin()||{x:from123.x+from123.width/2,y:from123.y+from123.height/2};
 // The child scene owns the only star passage, including the globe.
 const calm=reduced.matches,serial=++cancel81;clearTimeout(warmTimer);
 routing81=id;chosen=0;gesture=null;front.inert=true;front.setAttribute('aria-busy','true');
 front.setAttribute('data-await81',id);a.setAttribute('aria-current','location');

 if(id==='menu'||id==='lookup')primeNamesAV();
 const v=portal=prepare81(id),start=performance.now();stage.style.transform='';
 v.removeAttribute('data-preview119');
 if(id==='map')v.dataset.section101='map';
 const early=id==='lookup'?startQuery(v,write):null;
 const fastMenu=id==='menu'&&!v.contentWindow?.enterSection81?startMenuAV(v,write):null;
 if(early&&window.termsAT){
   const fields=window.termsAT.load();
   if(window.Worker&&window.TextDecoder&&idle100.can()&&!(navigator.deviceMemory<=2)){
     const url=new URL('details-c84d8891bb5166.json',document.baseURI).href;
     const stop=new AbortController();
     let cancelled=false;
     // A head start for the short index, without serialising two slow responses.
     let release;
     const grace=new Promise(ok=>{release=setTimeout(()=>ok(true),1800)});
     const bytes=Promise.race([fields,grace]).then(async raw=>{
       clearTimeout(release);
       // The child consumes this exact promise. Don't let its optional bulk
       // archive overtake the selected name. Resuming ordinary search unblocks it.
       // A cached terms table may finish between the search button and the first keystroke.
       const gap=480-(performance.now()-start);
       if(gap>0)await new Promise(resolve=>setTimeout(resolve,gap));
       while($('spiritAT')?.open&&!stop.signal.aborted&&serial===cancel81){
         await new Promise(resolve=>{
           const dialog=$('spiritAT');
           const resume=()=>{
             dialog.removeEventListener('close',resume);stop.signal.removeEventListener('abort',resume);resolve()
           };
           dialog.addEventListener('close',resume,{once:true});stop.signal.addEventListener('abort',resume,{once:true})
         })
       }
       if(!raw||stop.signal.aborted||serial!==cancel81||v!==portal)return null;
       const limit=setTimeout(()=>stop.abort(),32000);
       try{
         const r=await fetch(url,{signal:stop.signal,priority:'low'});
         return r.ok?await r.arrayBuffer():null
       }catch{return null}
       finally{clearTimeout(limit)}
     });
     v.archive119={url,bytes,signal:stop.signal,get cancelled(){return cancelled},
       cancel(){cancelled=true;stop.abort()}}
   }
 }
 const mapReady=()=>(id==='map'||id==='menu'||id==='lookup')&&v.contentWindow?.enterSection81&&!v.contentDocument?.documentElement.hasAttribute('data-arriving49');
 let applied=0,readyAt=0,offered=false,paused=0,waitingAt=0;
 const update=now=>{
  if(serial!==cancel81||v!==portal)return;
  if(early&&$('spiritAT')?.open){
    if(!waitingAt)waitingAt=now
  }else if(waitingAt){paused+=now-waitingAt;waitingAt=0}
  let gap=(waitingAt||now)-start-paused;
  if(!applied&&(mapReady()||isLive81(v))&&typeof v.contentWindow?.enterSection81==="function"){
   releaseCamera81();
   const win=v.contentWindow;
   if(typeof win.enterSection81!=='function'){location.replace(a.href);return}
   v.entryPoint123={x:at123.x,y:at123.y};win.flow123?.remember(at123.x,at123.y);win.enterSection81(id);applied=now;
   if(early)early.bind(v.contentDocument?.querySelector('#quickX[open] input'))
  }
  if(!readyAt&&applied&&now-applied>(id==='menu'?0:calm?24:94)&&now-start>(calm||id==='menu'?0:157)){
    const d=v.contentDocument;
    const shown=id==='menu'?!d.getElementById('navA').hidden:
      id==='lookup'?d.getElementById('quickX')?.open:
      id==='map'?d.querySelector('#earth55App[open][data-first123=yes]'):
      ['years','index','lab'].includes(id)?!d.getElementById('gpaper').hidden:true;
    if(shown||(!early&&now-applied>1750)){
      if(early)early.bind(d.querySelector('#quickX input'));
      readyAt=now
    }
  }
  const map101=id==='map';
  const progress=readyAt?(calm?1:sm(now-readyAt,0,id==='menu'?148:map101?574:686)):0;
  if(map101&&readyAt&&v.inert){
    v.inert=false;v.removeAttribute('aria-hidden');
    front.style.pointerEvents='none';
  }
  if(!calm&&id==='menu'){
   front.style.opacity=String(1-progress);
  }else if(!calm){
   // The gate withdraws in the direction of the chosen section. Keep the
   // new typography, the live camera and the actual hit areas in register.
   const leave=sm(gap,0,441);
   front.style.setProperty('--leave81',String(leave));
   const angle=at123.x<innerWidth*.5?157:203;
   const mark=progress*137-18;
   if(CSS.supports('mask-image','linear-gradient(black,transparent)')){
    front.style.maskImage='linear-gradient('+angle+'deg,transparent '+(mark-16)+'%,#000 '+(mark+16)+'%)';
   }else front.style.opacity=String(1-progress);
   if(progress>0&&progress<1&&!map101)stage.style.transform='translate3d(0,'+((1-progress)*-9)+'px,0)';
  }
  if(progress>=1){
    const d=v.contentDocument;
    stage.style.transform='';finish();front.style.removeProperty('--leave81');front.style.removeProperty('mask-image');
    const returnToGate=()=>{
     if(serial!==cancel81||v!==portal||!revealed)return;
     const locale=d.documentElement.dataset.lang9;
     window.chooseEntry81(locale)
    };
    if(id==='map'){const globe=d.getElementById('earth55App');if(!globe?.open){returnToGate();return}globe.addEventListener('close',returnToGate,{once:true})}
    if(id==='menu'){
     const drawer=d.getElementById('navA');
     d.defaultView.entryMenu101=returnToGate;
     if(!drawer.contains(d.activeElement))drawer.querySelector('.cap46 [data-go=menu]')?.focus({preventScroll:true});
     const back=e=>{if(e.target===drawer||e.target.closest('#navA .coverA,#navA .cap46 [data-go=menu]')){e.stopImmediatePropagation();e.preventDefault();returnToGate()}};
     const key=e=>{if(e.key==='Escape'&&!drawer.hidden&&!d.querySelector('#spiritAT[open]')){e.stopImmediatePropagation();e.preventDefault();returnToGate()}};
     d.defaultView.addEventListener('click',back,true);d.defaultView.addEventListener('keydown',key,true);
     const cleanup=new MutationObserver(()=>{if(drawer.hidden){cleanup.disconnect();if(d.defaultView)delete d.defaultView.entryMenu101;d.defaultView?.removeEventListener('click',back,true);d.defaultView?.removeEventListener('keydown',key,true)}});
     cleanup.observe(drawer,{attributeFilter:['hidden']});
     if(fastMenu===pendingMenu)fastMenu?.bind(drawer)
    }
    if(id==='lookup'){
     const search=d.getElementById('quickX');
     early?.finish();
     search?.addEventListener('close',()=>{setTimeout(()=>{
      if(serial===cancel81&&!d.querySelector('dialog[open]')&&d.getElementById('gpaper')?.hidden)returnToGate()
     },90)},{once:true})
    }
    if(!gateQuery?.focused()&&(!d.activeElement||d.activeElement===d.body)){
     const el=d.querySelector('#navA:not([hidden]) [data-go=close],#gpaper:not([hidden]) [data-go=back],#gbar nav [aria-pressed=true]');
     if(el)el.focus({preventScroll:true})
    }
    return
  }
  if(gap>19500&&pendingMenu&&!offered){offered=true;pendingMenu.stalled()}
  if(gap>19500&&!early&&!$('spiritAT')?.open&&!pendingMenu){location.replace(a.href);return}
  if(early&&gap>19500&&!readyAt&&!offered){
    offered=true;
    early.stalled(value=>{
      if(serial!==cancel81||v!==portal)return;
      restore(false);route81('lookup',false);gateQuery?.resume(value)
    });
    // A slow frame can still arrive. Keep the draft and finish the normal handoff.
  }
  requestAnimationFrame(update)
 };
 requestAnimationFrame(update)
}
// Borrow the existing live frame only after a clear intent to open the menu.
{
 const menu101=topBar.querySelector('[data-target=menu]');
 let intent101=0;const warmed101=new WeakSet();
 const park101=ms=>{
  const v=flight81;
  if(!v||!warmed101.has(v)||chosen>=0||routing81||aim<0)return;
  clearTimeout(park81);
  park81=setTimeout(()=>{
    if(v===flight81&&v!==portal&&chosen<0&&!routing81&&aim>=0)drop81()
  },ms)
 };
 const ready101=()=>{
  clearTimeout(intent101);
  if(chosen>=0||routing81||flight81||reduced.matches||!idle100.fast())return;
  warmed101.add(prepare81());park101(4000)
 };
 const plan101=()=>{
  clearTimeout(intent101);intent101=setTimeout(ready101,120)
 };
 const release101=()=>{clearTimeout(intent101);park101(1800)};
 menu101?.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')plan101()});
 let tab101=-Infinity;
 topBar.addEventListener('keydown',e=>{if(e.key==='Tab')tab101=performance.now()});
 menu101?.addEventListener('focus',()=>{if(performance.now()-tab101<230&&menu101.matches(':focus-visible'))plan101()});
 menu101?.addEventListener('pointerdown',e=>{if(e.isPrimary&&!e.button&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey)ready101()});
 for(const type of ['blur','pointerleave','pointercancel'])menu101?.addEventListener(type,release101)
}
topBar.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(a.dataset.target)route81(a.dataset.target);
 else{front.focus({preventScroll:true});activate(0)}
});


// This layer is a camera over the same book coordinates as the full renderer.
// It owns touch input only while the archive is streaming. Neither folios
// nor details are represented by the small overview marks.
let passage120=null;
function begin120(){
 const c=document.createElement('canvas'),g=c.getContext('2d',{alpha:false});
 if(!g)return null;
 const sn=Math.sin,cs=Math.cos,clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),vec=(x,y,z)=>({x,y,z,set(a,b,d){this.x=a;this.y=b;this.z=d}});
 const state={yaw:0,tilt:0,pick:'',focus:'',zoom:1,clock:0,sites:[],grab:false,active:false};
 const akeys=()=>books;
  let dao=[
['c4','靈飛六甲',.528,.438,.245,-.39],
['z','鎮宅靈符',.238,.373,.168,.48],
['fa','道法會元',.762,.245,.129,-.44],
['c7','素靈真符',.799,.645,.185,-.49],
['c8','五嶽神符',.359,.714,.116,-.24],
['c0','三洞神符記',.375,.155,.088,.18],
['c1','石景金陽',.642,.729,.092,-.59],
['c2','五籍符',.91,.399,.077,.3],
['c3','白羽黑翮',.201,.694,.086,-.63],
['c5','洞章符',.571,.148,.068,-.32],
['c6','靈寶五符',.514,.819,.082,.34],
['fh','法海遺珠',.893,.172,.064,.22]];
dao.push(['mix','混元三部符',.198,.14,.114,-.26]);
dao[1][0]='z1912';dao[1][4]=.122;
dao.push(['zM','',.17,.34,.121,.31],['z1708','',.63,.34,.108,-.27],['z1925','',.9,.65,.115,.12]);
const books=dao;
const short41={c4:'靈飛六甲',zM:'祕法鎮宅',z1708:'鎭宅縁起',z1912:'鎮宅霊符神',z1925:'神術霊妙',fa:'道法會元',fh:'法海遺珠',c0:'三洞神符',c1:'石景金陽',c2:'洞真五籍',c3:'白羽黑翮',c5:'洞章符',c6:'靈寶五符',c7:'素靈真符',c8:'五嶽神符',mix:'混元三部符'};
const desk39=[[.492,.452],[.285,.395],[.782,.287],[.717,.62],[.339,.668],[.346,.184],[.633,.753],[.905,.455],[.117,.57],[.567,.166],[.48,.759],[.89,.717],[.122,.205],[.129,.371],[.663,.398],[.212,.743]];
 const phone39=[[.495,.423],[.168,.425],[.828,.154],[.812,.562],[.17,.637],[.476,.021],[.514,.834],[.831,.343],[.155,.863],[.49,.223],[.475,.643],[.823,.988],[.16,.017],[.16,.229],[.827,.783],[.50,1]];
 const short39=[[.465,.32],[.15,.396],[.84,.013],[.85,.68],[.36,.69],[.40,.07],[.606,.985],[.875,.36],[.17,.897],[.62,.018],[.395,.955],[.864,.936],[.13,.036],[.108,.655],[.68,.34],[.61,.603]];
 const zList=[.025,.134,-.246,.157,-.098,.125,-.13,-.187,.055,-.18,.168,.077,-.1,.095,-.15,.125];

 let wide,tall,mob,unit,dist0,cx,cy,minD,world,lens42=null,orbit42=0,tiny42=0,hold=null,over='',stamp=performance.now(),last=stamp;
 const fingers=new Map(),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function formation42(){
  const compact=tall<700||wide<350,land=!mob&&tall<=540;
  const top=mob?(wide<=370?119:98):land?74:92;
  const floor=mob?tall-(tall<690?180:199):land?tall-94:tall-130;
  const mx=wide*.5,my=(top+floor)*.5;
  const sx=wide*.45,sy=Math.max(55,(floor-top)*.54);
  const sig=wide+'x'+tall;
  const a=orbit42*.164,b=orbit42*.112;
  for(const w of world){
   if(lens42&&w.pose42===sig)continue;
   if(!w.seed42){
    const p=w.p,pers=1-p.z/dist0;
    const x0=cx+p.x/pers,y0=cy-p.y/pers;
    w.seed42=[(x0-mx)/sx,(y0-my)/sy,p.z];
   }
   const [u,v,z0]=w.seed42,i=w.i,k=i*2.39996;
   const theta=orbit42*(.187+.035*sn(k)+.019*cs(k*1.32));
   const depth=.115*(sn(k+theta)-sn(k))+.069*(u*sn(a)+v*sn(b));
   const z=z0+unit*depth;
   const plane=.128*sn(a)+.032*sn(b*1.36+k);
   const perspective=1+depth*.056;
   const u1=u*cs(plane)-v*sn(plane),v1=v*cs(plane)+u*sn(plane);
   const dx=(u1-u)*.63+.028*(cs(k+theta)-cs(k))+.017*sn(b);
   const dy=(v1-v)*.74+.03*(sn(k+theta)-sn(k))-.014*sn(a);
   const amp=compact?.76:1;
   const leakX=(1-.59*u*u)*amp,leakY=(1-.71*v*v)*amp;
   const wave=unit*(compact?.0031:.0044)*(lens42?.05:1);
   // Inclined ellipses with independent phases. The label uses this exact projected centre.
   const phase49=k+.52+(.218+.042*cs(1.7*k))*orbit42;
   const a49=(.064+.022*sn(k+.3))*amp,b49=(.050+.018*cs(k))*amp;
   const h49=cs(phase49)*a49,v49=sn(phase49)*b49,rot49=.65*sn(k*1.6);
   const driftX49=(h49*cs(rot49)-v49*sn(rot49))*(1-.53*u*u);
   const driftY49=(v49*cs(rot49)+h49*sn(rot49))*(1-.61*v*v);
   const x=mx+sx*(u+leakX*dx+driftX49)*perspective+wave*cs(.39*tiny42+k);
   const y=my+sy*(v+leakY*dy+driftY49)*perspective+wave*sn(.47*tiny42+3.24*i);
   const dist=1-z/dist0;
   w.p.set((x-cx)*dist,(cy-y)*dist,z);
   w.r=w.rad*dist*(1+.29*depth);
   w.pose42=sig;
  }
 }

 function layout(){
   wide=innerWidth;tall=innerHeight;unit=Math.min(wide,tall);minD=Math.min(tall,wide/1.58);
   cx=wide*.5;cy=tall*.47;mob=(wide<850&&tall>wide*.81)||wide/tall<=1.1;
   dist0=tall*.5/Math.tan(49*Math.PI/360);
   world=akeys().map((a,i)=>{
   let cp=desk39[i],posX=cp[0]*wide,posY=cp[1]*tall,z=zList[i]*Math.min(wide,tall*1.2),pers=(dist0-z)/dist0;
   let s=(mob?Math.min(wide*.93,tall*.54):minD)*a[4];
   if(i<16){
    const land=tall<=540&&!mob;
    cp=mob?phone39[i]:land?short39[i]:desk39[i];
    let lo=mob?(wide<=370?120:95):land?74:83;
    let hi=mob?tall-(tall<690?179:201):land?tall-96:tall-116;
    posX=cp[0]*wide;
    posY=lo+(hi-lo)*(mob||land?cp[1]:(cp[1]-.16)/.68);
    if(!land&&!mob)posY+=tall>680?19:6;
    if(land&&i===5){posX=wide*.335;posY-=5}
    if(land&&i===0)posY+=3;
    if(land&&i===11)posY=hi+3;
    if(land&&i===3)posY-=5;
    if(land&&i===10)posX=wide*.44;
    if(land&&i===4){posY-=4;posX=wide*.334}
    if(land&&i===15)posX=wide*.578;
    if(mob&&i===0&&tall<700)posY-=4;
    if(mob&&i===5&&tall>690)posY+=6;
    if(mob&&tall<700){posY=lo+(hi-lo)*[.415,.412,.014,.585,.61,.013,.823,.4,.807,.208,.625,.96,.005,.209,.773,.997][i]}
    if(mob&&i===2&&tall>=700)posY=lo+(hi-lo)*.07;
    if(mob&&tall<700&&i===2)posY=lo+(hi-lo)*.07;
    if(mob&&i===7)posY=lo+(hi-lo)*.30;
    if(mob&&i===3)posY=lo+(hi-lo)*.53;
    if(mob&&i===14)posY=lo+(hi-lo)*.75;
    if(mob&&tall<700&&i===6)posY=lo+(hi-lo)*.795;
    if(mob&&i===6)posY=lo+(hi-lo)*.793;
    if(mob&&i===15)posY=hi;
    if(mob){
      const pos42=[[.453,.437],[.216,.312],[.716,.096],[.776,.589],[.246,.711],[.416,.005],[.612,.758],[.885,.316],[.131,.842],[.508,.209],[.378,.592],[.740,.998],[.123,.084],[.117,.535],[.685,.398],[.399,.910]][i];
      posX=pos42[0]*wide;posY=lo+pos42[1]*(hi-lo);
    }
    if(!mob&&!land&&i===9)posY+=12;
    if(!mob&&!land&&i===12)posY+=14;
    if(!mob&&!land&&i===1)posY-=16;
    if(!mob&&!land&&i===14)posY-=16;
    if(!mob&&!land&&i===3)posX+=wide*.017;
    if(!mob&&!land&&i===5)posX-=wide*.02;
   }else if(mob){
      let header=wide<=370?110:81,lo=header+23,hi=tall-199;
      posY=lo+(cp[1]-.151)/.587*(hi-lo);
      if(tall<715&&i===8)posY-=16;
      if(tall<715&&i===10)posX+=wide*.082;
      if(tall<715&&i===0)posY-=6;
     }else if(tall<=540){
      posY=82+(cp[1]-.161)/.661*(tall-167);
      if(i===8)posY-=22;
      if(i===10){posX=wide*.64;posY-=9}
      if(i===6)posX=wide*.72;
      if(i===2)posY+=8;
      if(i===7)posY+=18;
     }
     let p=vec((posX-cx)*pers,(cy-posY)*pers,z);
   return {p,id:a[0],i,rad:s}})
   const d=Math.max(1,Math.min(2,devicePixelRatio||1));c.width=Math.round(wide*d);c.height=Math.round(tall*d);g.setTransform(d,0,0,d,0,0)
 }
 function nearest(x,y,loose=false){
   let best=null,m=Infinity;
   for(const w of state.sites){
    const v=Math.min(Math.hypot(w.x-x,w.y-y),w.text?Math.hypot((w.x-x)*.62,w.ty-y)+1:Infinity);
    if(v<m&&(loose||v<Math.min(73,Math.max(24,w.r*.6)))){m=v;best=w}
   }return best
 }

 let white=paper98==='line';
 if(!paper98)try{white=['line','color'].includes(localStorage.draft55)}catch{}
 const box=document.createElement('section'),jp=lang()==='ja';
 box.id='orbit120';box.inert=true;
 box.style.cssText='position:fixed;inset:0;z-index:2;opacity:0;pointer-events:none;isolation:isolate';
 c.style.cssText='touch-action:none;cursor:grab;display:block;position:absolute;outline-offset:-4px';
 c.tabIndex=0;
 c.setAttribute('role','application');
 c.setAttribute('aria-label',jp?'符書を選ぶ。矢印で移動、＋と－で拡大縮小、Enterで開く':'选择符书。方向键移动，加减键缩放，回车打开');
 const back=document.createElement('button');
 back.innerHTML=topBar.querySelector('.insignia svg').outerHTML;
 back.firstChild.setAttribute('width','25');back.firstChild.setAttribute('height','25');
 back.setAttribute('aria-label',jp?'ホーム':'首页');
 back.style.cssText='position:absolute;display:grid;place-items:center;top:var(--top81);left:var(--sides81);background:transparent;cursor:pointer;border:0;padding:0;width:44px;height:44px;color:'+(white?'#183050':'#e4e8ef');
 back.onclick=()=>{if(history.state?.threshold80===0)history.back();else {history.replaceState(null,'',location.pathname+location.search);restore(true)}};
 const read=document.createElement('span');
 read.style.cssText='position:absolute;inset:0 auto auto 0;clip-path:inset(50%);height:1px;width:1px;overflow:hidden';
 read.setAttribute('aria-live','polite');
 box.append(c,back,read);front.before(box);
 const texture=document.createElement('canvas');
 let seed=417,rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const stars=Array.from({length:460},()=>[rand(),rand(),rand(),rand()]);
 function resizeSky(){
   layout();
   texture.width=Math.round(wide*.36);texture.height=Math.round(tall*.36);
   const a=texture.getContext('2d');
   a.scale(texture.width,texture.height);
   a.fillStyle=white?'#f7f9fc':'#050a14';a.fillRect(0,0,1,1);
   a.save();a.translate(.47,.46);a.rotate(-.57);
   for(let j=0;j<18;j++){
     a.save();a.translate((j-9)*.069,.062*sn(j*1.34));a.scale(.35,.18+.09*sn(j*3.77));
     const fill=a.createRadialGradient(0,0,0,0,0,1);
     fill.addColorStop(0,white?'rgba(188,209,234,.046)':j%5<2?'rgba(134,101,77,.19)':'rgba(43,76,129,.135)');
     fill.addColorStop(1,white?'#bcd1ea00':'#35557f00');a.fillStyle=fill;a.fillRect(-1,-1,2,2);a.restore()
   }
   a.restore();
   // Fine foreground dust around the same diagonal as the full nebula.
   if(white){
     a.lineWidth=.52/texture.width;a.strokeStyle='#7696c835';
     a.beginPath();
     for(let j=-24;j<=24;j++){
       a.moveTo(.5+j/135,.656);a.lineTo(.5+j/24,1)
     }
     for(let j=0;j<=24;j++){
       const y=.656+.344*(j/24)**2;a.moveTo(0,y);a.lineTo(1,y);
     }
     a.stroke()
   }else for(let i=0;i<180;i++){
     const u=(i*.61803)%1, v=.5+(u-.5)*-.64+sn(i*25.124)*.051+sn(i*4.72)*.104;
     const r=.008+.064*(.5+.5*cs(i*i));
     const fog=a.createRadialGradient(u,v,0,u,v,r);
     fog.addColorStop(0,i%5<3?'#dfb68b15':'#94abde15');fog.addColorStop(1,'#8590b300');
     a.fillStyle=fog;a.fillRect(u-r,v-r,r*2,r*2)
   }
 }
 let choice=0,lean120=0,drawn=0;
 const points=books.map((_,i)=>Array.from({length:i===0?220:92+(i%5)*21},(_,n)=>{
   let radius=rand()**1.37,theta=radius*3.83+n*2.094+(rand()+rand()-1)*1.53;
   return [radius*cs(theta),radius*sn(theta),rand(),rand()];
 }));
 function draw(now,v){
   if(wide!==innerWidth||tall!==innerHeight)resizeSky();
   const dt=clamp((now-last)/1000,0,.06);last=now;
   if(!reduce&&!state.grab&&!state.focus&&!state.pick)orbit42+=dt;
   tiny42=state.clock=orbit42;formation42();
   const a=state.yaw-.27*(1-v),b=state.tilt+.09*(1-v);
   let q=world.map(w=>{
    let x=w.p.x*cs(a)-w.p.z*sn(a),z=w.p.x*sn(a)+w.p.z*cs(a),y=w.p.y*cs(b)+z*sn(b),t=dist0/Math.max(1,dist0*(1+.28*(1-v))-z*cs(b)+w.p.y*sn(b));
    return {x:cx+x*t,y:cy-y*t,id:w.id,r:w.r*t,i:w.i}
   });
   g.globalAlpha=1;g.globalCompositeOperation='source-over';
   g.drawImage(texture,0,0,wide,tall);
   g.fillStyle=white?'#2b4e78':'#bcd9fa';
   const clock=reduce?0:now*.001;
   for(const [xx,yy,z,p] of stars){
     const k=z*z+.1,h=(.42+k)*(mob?.89:1);
     const x=((xx-.078*a*k+.021*sn(clock*.067+p*10))%1+1)%1;
     const y=((yy+.084*b*k+.019*cs(clock*.047+p*8))%1+1)%1;
     g.globalAlpha=(white?.37:.8)*(.46+.26*sn(p*42+clock*.85)+.19*k);
     g.fillRect(x*wide,y*tall,h,h)
   }
   lean120=mix(lean120,state.pick?1:0,1-exp(-dt*5));
   const target=state.focus&&{...q.find(w=>w.id===state.focus)};
   const places=[],size=wide<=370||tall<=460?10:mob?11:13;
   g.font='300 '+size+'px system-ui,sans-serif';g.textAlign='center';
   const labelAlpha=sm(v,.59,.94);
   for(const w of q){
     if(target){
       const z=state.zoom,k=1-sm(z,1,white?(mob?1.94:2.24):2.88);
       w.x=cx+(target.x-cx)*k+(w.x-target.x)*z;w.y=cy+(target.y-cy)*k+(w.y-target.y)*z;w.r*=z
     }
     const {x,y,i,id}=w,active=(state.pick||over||state.focus)===id,k=i*2.39996;
     const r=max(14,w.r*(white?.64:.69))*(state.pick===id?1+.41*lean120:1);
     if(x<-r||x>wide+r||y<-r||y>tall+r)continue;
     const sharp=state.pick&&!active?1-.71*lean120:1,angle=books[i][5];
     const t=clock*(i%2?-1:1)*(.050+.011*(i%7));
     g.save();g.translate(x,y);g.rotate(-angle+.075*sn(t*1.9+k));
     if(white){
       g.lineWidth=.78;g.strokeStyle='#214c78';
       for(let j=0;j<4;j++){
         g.beginPath();g.globalAlpha=(.81-j*.122)*sharp;
         const h=j?.15+.85*abs(sn(t*(1+j*.2)+j*.92+k)):.94;
         g.ellipse(r*.077*cs(k+j*2),0,r*(.96-.105*j),r*(.93-.09*j)*h,.3*sn(t+j+k)+j*.9,0,2*PI);g.stroke()
       }
     }else{
       g.scale(1,.52+.13*cs(t+k));g.globalCompositeOperation='lighter';
       const u=g.createRadialGradient(0,0,0,0,0,r*1.38);
       u.addColorStop(0,i%3===1?'#ffe2bb':'#ddf3ff');
       u.addColorStop(.16,i%3===1?'#d59e725d':'#89b8ef70');u.addColorStop(.48,'#628ad024');u.addColorStop(1,'#7085c800');
       g.globalAlpha=sharp*(active?.95:.67);g.fillStyle=u;g.fillRect(-r*1.4,-r*1.4,r*2.8,r*2.8)
     }
     g.rotate(t);
     const h=clamp(r*.018,.79,2.2);
     g.fillStyle=white?'#183a5d':i%3===1?'#ffe4c3':'#d3eaff';
     for(const [xx,yy,z,j] of points[i]){
       const m=h*(.45+z*z);
       g.globalAlpha=sharp*min(1,(active?1.2:.93)*(.25+j*.59+.12*cs(clock+j*81)))*(white?.61:1);
       g.fillRect(xx*r,yy*r,m,m*(white?1:1.53))
     }
     g.restore();
     w.ty=y+(white?r+size+4:clamp(r*.81,14,mob?32:50));
     if(w.ty>tall-24)w.ty=y-r-size-4;
     const span=size*2.7,ty=w.ty;
     if(!active&&(x<span||x>wide-span||ty<64||ty>tall-35||places.some(p=>abs(p[0]-x)<span*2&&abs(p[1]-ty)<size*1.65)))continue;
     w.text=true;places.push([x,ty]);
     g.fillStyle=white?'#133665':'#e8f1ff';g.globalAlpha=labelAlpha*sharp*(active?1:.77);
     const txt=short41[id];
     for(let j=0;j<txt.length;j++){
       const d=j-(txt.length-1)*.5;const sx=x+d*size*1.19,sy=ty+d*d*.77+size*.36;
       if(white){g.lineWidth=3;g.strokeStyle='#f7f9fc';g.strokeText(txt[j],sx,sy)}
       g.fillText(txt[j],sx,sy)
     }
   }
   if(!reduce)digits(g,wide,tall,cx,cy,.62*log(state.zoom)+.6*v,clock,.27,white?6:0);
   state.sites=q;drawn++;
   box.style.opacity='1';back.style.opacity=labelAlpha;
   if(v>.83&&+front.style.opacity<.46)arm()
 }
 function zoom(scale,x,y){
  if(!state.focus)state.focus=nearest(x,y,true)?.id||'';
  state.zoom=clamp(state.zoom*scale,1,2.8);
  state.pick='';if(state.zoom===1)state.focus=''
 }
  function pair(){let [a,b]=[...fingers.values()];return Math.max(5,Math.hypot(a.x-b.x,a.y-b.y))}
 c.onpointerdown=e=>{
   if(e.button!==0||!state.active)return;
   state.focus=state.zoom>1?state.focus:'';
   c.setPointerCapture(e.pointerId);state.grab=true;state.pick='';
   const x=e.clientX,y=e.clientY;fingers.set(e.pointerId,{x,y});
   if(fingers.size===1)hold={x,y,a:state.yaw,b:state.tilt,hit:nearest(x,y)?.id};
   else hold={pair:pair(),moved:true}
 };
 c.onpointermove=e=>{
   let x=e.clientX,y=e.clientY;if(!fingers.has(e.pointerId)){over=nearest(x,y)?.id||'';c.style.cursor=over?'pointer':'grab';return}
   fingers.set(e.pointerId,{x,y});
   if(fingers.size>1){let [p,q]=[...fingers.values()];const d=pair();zoom(d/hold.pair,(p.x+q.x)/2,(p.y+q.y)/2);hold.pair=d;return}
   if(!hold||hold.pair)return;
   let dx=x-hold.x,dy=y-hold.y;
   if(!hold.moved&&Math.hypot(dx,dy)<5)return;
   hold.moved=true;const speed=(mob?2.55:3.2)/unit;
   state.yaw=hold.a-dx*speed;state.tilt=clamp(hold.b-dy*speed,-1.2,1.2)
 };
 c.onpointerleave=()=>{over=''};
 c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{
   if(!fingers.delete(e.pointerId))return;
   if(e.type==='pointerup'&&!hold?.moved&&hold?.hit)state.pick=hold.hit;
   if(!fingers.size){state.grab=false;hold=null}
   else if(fingers.size===1)hold={moved:true,pair:1};
   else hold={moved:true,pair:pair()}
 };
 c.onwheel=e=>{e.preventDefault();e.stopPropagation();zoom(Math.exp(clamp((e.ctrlKey?-.009:e.deltaMode===1?-.075:-.0023)*e.deltaY,-.39,.39)),e.clientX,e.clientY)};

 c.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.repeat&&e.key==='Enter')return;
   if(/^Arrow/.test(e.key)){
     choice=(choice+books.length+(/Up|Left/.test(e.key)?-1:1))%books.length;
     state.focus=over=books[choice][0];state.pick='';state.zoom=1;
     read.textContent=short41[over]
   }else if(e.key==='Enter'||e.key===' '){state.pick=state.focus||books[choice][0];read.textContent=short41[state.pick]}
   else if(e.key==='+'||e.key==='='||e.key==='-')zoom(e.key==='-'?.78:1.28,cx,cy);
   else return;
   e.preventDefault();
 };

 function arm(){
   if(!drawn||state.active)return;
   state.active=true;box.inert=false;box.style.pointerEvents='auto';
   c.focus({preventScroll:true})
 }
 c.orbit120=()=>({...state});
 resizeSky();
 return {state,draw,arm,close(soft=false){
   state.active=false;box.inert=true;box.style.pointerEvents='none';
   if(soft&&drawn&&!reduced.matches){
     const fade=box.animate([{opacity:1},{opacity:0}],{duration:315,easing:'ease-out'});
     fade.onfinish=fade.oncancel=()=>box.remove()
   }else box.remove()
 }}
}
function handoff120(now){
 const flight=passage120;
 if(!flight)return;
 flight.draw(now,1);
 if(front.style.opacity!=='0')front.style.opacity='0';
 if(!ready||flight.state.grab)return;
 const cv=portal?.contentDocument?.getElementById('nebula');
 if(!isLive81(portal))return;
 if(cv?.adopt120&&!cv.adopt120(flight.state))return;
 passage120=null;
 flight.close(true);
 finish()
}


function enter(i,write){
 if(chosen>=0)return;
 if(write)history.pushState({threshold80:i},'',i?'#enter-wish':'#enter-atlas');
 front.getAnimations().forEach(a=>a.cancel());front.style.removeProperty('mask-size');front.style.removeProperty('mask-image');window.flow123?.cancel();
 if(i){drop81();front.setAttribute('data-wish136','')}
 const parked100=i&&asleep100?.isConnected&&asleep100.src===links[i].href;
 const frame=i?(parked100?asleep100:document.createElement('iframe')):prepare81();
 if(!parked100)asleep100?.remove();
 asleep100=null;
 const token=++swap;
 portal=frame;
 if(!i)frame.removeAttribute('data-preview119');
 frame.title=labels[i].firstElementChild.textContent;
 frame.inert=true;frame.setAttribute('aria-hidden','true');
 waitForMist=reduced.matches?0:285*(1-soft[i]);chosen=i;gesture=null;launched=performance.now();aim=i?1:-1;
 front.inert=true;front.setAttribute('aria-busy','true');
 if(!i&&!reduced.matches)for(const layer of [sky,stars]){
   // Match both ends exactly. Overscan is limited to the middle of the move.
   layer.animate([{transform:'scale(1)'},{transform:'scale(1.065)',offset:.58},{transform:'scale(1)'}],
     {id:'lens119',duration:1767,easing:'cubic-bezier(.21,.48,.56,.99)'})
 }
 function loaded(){
  if(token!==swap||ready||!frame.isConnected)return;
  if(!i&&!isLive81(frame))return;
  if(i&&!reduced.matches)try{frame.contentDocument.documentElement.style.setProperty('--land87','0')}catch{}
  ready=true;confirm119=null;clearInterval(waiter);clearTimeout(brokenTimer);refresh()
 }
 frame.addEventListener('load',()=>{
  if(token!==swap)return;
  try{
   const doc=frame.contentDocument;
   if(doc?.URL==='about:blank')return;
   if(doc&&!doc.getElementById(i?'haze':'gbar')){fallback();return}
  }catch{}
  loaded()
 },{once:true});
 const destination=links[i].href;
 function fallback(){
  if(swap!==token)return;
  clearInterval(waiter);clearTimeout(brokenTimer);location.replace(destination)
 }
 if(parked100){
   frame.style.removeProperty('display');frame.removeAttribute('tabindex');frame.removeAttribute('data-wait100');
   try{
     const win=frame.contentWindow;
     win.dispatchEvent(new win.Event('resume100'));
     if(win.document.querySelector('[data-cmd="a0"]'))loaded()
   }catch{}
 }else if(i){frame.src=destination;stage.replaceChildren(frame)}
 else {confirm119=loaded;loaded()}
 if(ready){refresh();return}
 waiter=setInterval(()=>{
  if(token!==swap||ready)return;
  try{
   const doc=frame.contentDocument;
   if(!doc)return;
   if(i===0 ? doc.getElementById('nebula')?.sites37?.().length : doc.querySelector('[data-cmd="a0"]'))loaded();
  }catch{}
 },72);
 brokenTimer=setTimeout(fallback,16000);
 refresh()
}
function finish(){
 if(!portal||chosen<0)return;
 if(chosen===1)try{portal.contentDocument.documentElement.style.removeProperty('--land87')}catch{}
 releaseCamera81();revealed=true;front.hidden=true;
 portal.inert=false;portal.removeAttribute('aria-hidden');
 if(!$('spiritAT')?.open&&!gateQuery?.focused()&&document.activeElement!==portal)portal.focus({preventScroll:true});
 clearInterval(waiter);clearTimeout(brokenTimer);
}
function restore(focus){
 const interrupted=!!(focus&&passage120&&!revealed&&!reduced.matches);
 passage120?.close(interrupted);passage120=null;
 for(const layer of [sky,stars])for(const a of layer.getAnimations())if(a.id==='lens119')a.cancel();
 let mapBox123,origin123=portal?.entryPoint123||fromHeader81?.getBoundingClientRect(),exit123=!!(portal&&(revealed||!portal.inert));
 if(exit123)try{
   const flow=portal.contentWindow?.flow123;
   if(portal.contentDocument?.querySelector('#earth55App[open]')||portal.dataset.section101==='map'){
     mapBox123=flow?.coords()||flow?.previousMap();
   }
 }catch{}
 window.flow123?.cancel();
 const old=chosen,anchor81=fromHeader81;fromHeader81=null;confirm119=null;unroute81();swap++;clearInterval(waiter);clearTimeout(brokenTimer);
 const backFrame=portal;drop81();clearTimeout(warmTimer);
 soft[0]=soft[1]=0;
 if(backFrame&&exit123&&!reduced.matches){
   backFrame.inert=true;backFrame.setAttribute('aria-hidden','true');
   const isGate=exit123&&!origin123&&!mapBox123&&old>=0;
   const wide=isGate&&innerWidth>innerHeight,reverse=isGate&&old===0;
   const angle=wide?(reverse?265:95):reverse?5:175;
   const start='0% 0%',end=wide?'100% 0%':'0% 100%';
   front.style.maskImage='linear-gradient('+angle+'deg,#000 34%,transparent 62%)';
   front.style.maskSize=wide?'350% 100%':'100% 350%';
   const menuExit=anchor81?.dataset.target==='menu'&&backFrame.contentDocument&&backFrame.contentWindow?.entryMenu101&&!backFrame.contentDocument?.getElementById('navA')?.hidden;
   if(menuExit){front.style.removeProperty('mask-image');front.style.removeProperty('mask-size')}
   const fading=front.animate(menuExit?[{opacity:0},{opacity:1}]:[
    {maskPosition:reverse?start:end,opacity:0},
    {opacity:1,offset:.24},
    {maskPosition:reverse?end:start,opacity:1}
   ],{duration:menuExit?242:isGate?840:674,easing:'cubic-bezier(.32,.31,.21,1)'});
   if(isGate){
    const retreat=()=>{
     if(!backFrame.isConnected||front._return127!==fading||fading.playState!=='running'||reduced.matches)return;
     const a=cl((fading.currentTime||0)/840);
     try{
      const view=backFrame.contentWindow;
      if(view.document.querySelector('#gbar'))view.dolly81=1-.76*sm(a,0,.91);
      else if(!backFrame.returning127&&view.codeSky){
       backFrame.returning127=true;view.codeSky.travel('start','door')
      }
     }catch{}
     if(a<1)requestAnimationFrame(retreat)
    };
    requestAnimationFrame(retreat)
   }
   fading.id='return127';
   fading.onfinish=fading.oncancel=()=>{
     if(front._return127===fading){
       front._return127=null;front.style.removeProperty('mask-size');if(!routing81)front.style.removeProperty('mask-image')
     }
     backFrame.remove()
   };
   front._return127=fading;
 }else stage.replaceChildren();
 front.removeAttribute('data-wish136');waitForMist=0;portal=null;ready=false;liveAt=0;chosen=-1;
 lean=aim=focus&&!anchor81&&old>=0?old?1:-1:0;px=py=x=y=tick=blockClick=0;gesture=null;
 revealed=false;front.hidden=false;front.inert=false;front.style.removeProperty('pointer-events');front.removeAttribute('aria-busy');front.style.opacity='1';
 localise();resize();pose(performance.now());
 if(interrupted)front.animate([{opacity:0},{opacity:1}],{duration:380,easing:'ease-out'});
 if(exit123&&!reduced.matches)window.flow123?.gateBack(!!mapBox123,mapBox123,origin123?.width?{x:origin123.x+origin123.width/2,y:origin123.y+origin123.height/2}:origin123?.width===undefined?origin123:null);
 if(focus&&old>=0)(anchor81||links[old]).focus({preventScroll:true});
 refresh()
}
function resume(){
 const section=location.hash.match(/^#section-(dao|asia|years|index|lab|map|menu|lookup)$/);
 if(section){if(section[1]!==routing81){restore(false);route81(section[1],false)}return}
 const selected=location.hash==='#enter-atlas'?0:location.hash==='#enter-wish'?1:-1;
 if(selected===chosen&&!routing81)return;
 restore(selected<0);
 if(selected>=0)enter(selected,false)
}
addEventListener('popstate',resume);
const returningToNames=!!history.state?.stAtlas;
addEventListener('pageshow',e=>{
 if(e.persisted)resume();
 else if(!returningToNames)return;
 // WebKit cancels an in-flight iframe request when a source link opens.
 // Restart only a still-blank pending search, without adding a history entry.
 const v=portal;
 if(routing81==='lookup'&&gateQuery&&v?.isConnected&&v.hasAttribute('src')&&v.contentDocument?.URL==='about:blank'){
   v.contentWindow.location.replace(v.src)
 }
});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.repeat&&!e.isComposing&&!e.defaultPrevented&&e.keyCode!==229){
 if($('spiritAT')?.open)return;
 if(chosen>=0&&(history.state?.threshold80!==undefined||history.state?.section81))history.back();
 else if(chosen<0){front.focus({preventScroll:true});activate(0)}
}});
addEventListener('resize',resize,{passive:true});
reduced.addEventListener('change',refresh);
sky.addEventListener('webglcontextlost',()=>{useFlat();refresh()});

// On touch devices a hover never primes the real search dialog. Start the
// existing inert preview while the gate paints, then adopt that very frame.
// A wish gesture still drops it immediately. Skip small-memory or metered links.
function primeEntrySearch(){
 if(chosen>=0||aim||gesture||asleep100||flight81||routing81||location.hash||
    document.hidden||window.redirectingAtlas||navigator.deviceMemory<=2||
    reduced.matches||!idle100.can())return;
 if(navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches||mouse.matches&&idle100.fast()){
   prepare81()
 }
}
if(document.hidden)document.addEventListener('visibilitychange',primeEntrySearch,{once:true});
else setTimeout(primeEntrySearch,740);
try{render=compile()}catch{useFlat()}
resize();resume();
// A real navigation back from a cited plate might not use the back/forward cache.
const nameReturn=history.state?.stAtlas;
window.openSpiritAT?.resumeEntry?.();
if(nameReturn&&routing81==='lookup'){
 gateQuery?.resume(nameReturn.view.query||'');
 loadNames().then(()=>$('spiritAT')?.addEventListener('close',focusQuery,{once:true})).catch(focusQuery)
}
})();
