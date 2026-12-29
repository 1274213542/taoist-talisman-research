/* Codex · 2026-12-30 · isolated Atlas instruments */
(()=>{
const data=trials.shared;
if(data.textOnly){
 const label=(title,caption)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="440" height="600"><path fill="#1b2a3a" d="M0 0h440v600H0z"/><g text-anchor="middle" fill="#ecf3ff" font-family="sans-serif"><text x="220" y="288" font-size="32">${title}</text><text x="220" y="344" font-size="23">${caption}</text></g></svg>`)
 data.list.forEach(x=>x.img=label(x.title,x.city+'　'+x.year))
 data.img=['正面','背面','正面局部','背面局部'].map(q=>label(data.paper,q+' · 题录'))
}
const B=window.labBase={};
B.s=(n)=>'u'+('0000'+n).slice(-4)
B.stamp=(fn,meta)=>Object.assign(fn,{meta,ids:Object.keys(meta)})
B.shell=(host,html,css='')=>{
 const wrapper=document.createElement('div');host.append(wrapper)
 const s=wrapper.attachShadow({mode:'open'}),q=x=>s.querySelector(x),a=x=>Array.from(s.querySelectorAll(x));
 s.innerHTML=`<style>
 :host{display:block;position:absolute;inset:0;isolation:isolate;overflow:hidden;container-type:size;background:#050b16;color:#f8fbff;font:350 14px/1.55 -apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans",sans-serif;--edge:#cadcf738;--frost:#16223790;--ice:#c2deff}
 *{box-sizing:border-box} [hidden]{display:none!important}button,input,textarea,select{font:inherit;color:inherit;appearance:none;background:none;border:0;margin:0;letter-spacing:inherit}button{cursor:pointer;min-height:40px;padding:6px 13px;touch-action:manipulation}button:focus-visible,[tabindex]:focus-visible{outline:2px solid #7fb9ff;outline-offset:-3px}input,textarea{color-scheme:dark}button:active{opacity:.78}button:hover{background-color:#97bce31f}
 h2,h3,p,figure{margin:0;font-weight:350}img{object-fit:contain;display:block;max-width:100%;-webkit-user-drag:none}
 .sky{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 .glass{border:1px solid var(--edge);background:var(--frost);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-radius:30px}
 .art{filter:grayscale(1) invert(1);mix-blend-mode:screen}
 .caps{font:400 11px/1.4 system-ui;letter-spacing:.14em;text-transform:uppercase}
 .center{position:absolute;inset:0;display:grid;place-items:center}
 .row{display:flex;gap:6px;align-items:center;justify-content:center}
 button[aria-pressed=true]{background:#c7ddff25}
 ${css}
 @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
 </style>${html}`
 let tasks=[],frame,last=0,clock=0;const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function animate(cb){tasks.push(cb);if(!frame)frame=requestAnimationFrame(loop)}
 function loop(t){frame=requestAnimationFrame(loop);const dt=Math.min(50,t-(last||t));last=t;if(!document.hidden){clock+=dt/1000;tasks.forEach(fn=>fn(clock,dt))}}
 function draw(canvas,cb){const c=canvas.getContext('2d');let w=0,h=0; const res=()=>{const r=Math.min(2,devicePixelRatio||1);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*r;canvas.height=h*r;c.setTransform(r,0,0,r,0,0)};res();const ro=new ResizeObserver(res);ro.observe(canvas);clean.push(()=>ro.disconnect());animate((t,dt)=>{if(w&&h)cb(c,w,h,t,dt)})}
 const clean=[];const bye=()=>{cancelAnimationFrame(frame);clean.forEach(f=>f());wrapper.remove()}
 return {s,q,a,wrapper,animate,draw,reduced,clean,bye}
}
B.stars=(ctx,el,options={})=>{
 const bg=new Image();bg.src='sky.jpg';let t=0; const points=Array.from({length:450},(_,i)=>[Math.sin(i*71.54)*.5+.5,(i*.61803398875)%1,(i*.534039)%1]);let last=-1
 ctx.draw(el,(c,w,h,_,dt)=>{
  const o=typeof options==='function'?options():options
  const active=!ctx.reduced&&!o.stop;if(active)t+=dt*.001
  const z=o.zoom||1,shift=o.shift||0,mode=o.mode||0
  if(!active&&last===[w,h,shift,z,mode,bg.naturalWidth].join())return
  last=[w,h,shift,z,mode,bg.naturalWidth].join()
  c.fillStyle='#060b16';c.fillRect(0,0,w,h)
  if(bg.naturalWidth){let r=Math.max(w/bg.width,h/bg.height)*1.22,s=bg.width*r,b=bg.height*r;c.globalAlpha=.59;c.drawImage(bg,(w-s)/2+w*.055*Math.sin(t*.11),(h-b)/2,bg.width*r,b);c.globalAlpha=1}
  c.save();c.translate(w/2,h/2);c.scale(z,z)
  for(let i=0;i<points.length;i++){
   let [a,b,r]=points[i],u=(b*11+t*(.032+r*.049)+shift*.004),rho=Math.pow(a,.76)*.68,depth=Math.sin(u),x=w*rho*Math.cos(u),y=h*(rho*.59*depth+(r-.5)*.15)-x*.16
   c.fillStyle='rgba(188,221,255,'+(.18+.6*r)+')'
   if(mode===1||i%17===0){c.font=(6+r*6)+'px monospace';c.fillText(i%2,x,y)}
   else if(mode===2){c.beginPath();c.ellipse(0,h*(r-.5)*.15,w*rho,h*.59*rho,-.16,u,u+.035);c.lineWidth=.8;c.strokeStyle=c.fillStyle;c.stroke()}
   else {c.beginPath();c.arc(x,y,.25+.95*r,0,Math.PI*2);c.fill()}
  }
  c.restore()
 })
}
})();
