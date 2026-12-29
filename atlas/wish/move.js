/* Codex · 2026-12-29 · Leave the sky in place and carry the selected plate across the change of focus. */
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),ease='cubic-bezier(.19,.72,.24,1)';
 let pressed=null;
 addEventListener('pointerdown',e=>{pressed=[e.clientX,e.clientY]},{passive:true});
 addEventListener('keydown',()=>pressed=null);
 function flow(el,frames,ms,delay=0){
  if(!el||reduced.matches||!el.animate)return;
  return el.animate(frames,{duration:ms,easing:ease,fill:'backwards',delay})
 }
 function before(){
  if(reduced.matches)return;
  const node=document.getElementById('words'),from=document.body.dataset.mode,plate=node.querySelector('.plate[aria-pressed=true] canvas');
  if(!from||!node||document.body.classList.contains('acting'))return;
  const r=plate?.getBoundingClientRect(),ghost=node.cloneNode(true);
  const pos=node.getBoundingClientRect();
  const layer=document.createElement('div');layer.className='echo65';layer.dataset.mode=from;layer.inert=true;layer.setAttribute('aria-hidden','true');
  layer.style.cssText='position:fixed;z-index:2;pointer-events:none;left:'+pos.left+'px;top:'+pos.top+'px;width:'+pos.width+'px;height:'+pos.height+'px;text-align:center';
  const draws=node.querySelectorAll('canvas');
  ghost.querySelectorAll('canvas').forEach((c,i)=>{if(draws[i])c.getContext('2d').drawImage(draws[i],0,0)});
  // The copy is flattened into paint only, outside the document's id / focus namespace.
  const shadow=layer.attachShadow({mode:'closed'}),style=document.createElement('style');
  try{style.textContent=[...document.styleSheets].flatMap(s=>[...s.cssRules].map(rule=>rule.cssText)).join('\n').replaceAll('body[','div[').replaceAll('body:','div:')}catch{}
  const wrap=document.createElement('div');wrap.dataset.mode=from;wrap.append(ghost);shadow.append(style,wrap);
  if(!style.textContent){
    const originals=[node,...node.querySelectorAll('*')],copies=[ghost,...ghost.querySelectorAll('*')];
    for(let i=0;i<originals.length;i++){
     if(originals[i].dataset.hide==='true')continue;let css=getComputedStyle(originals[i]),copy=copies[i];copy.style.cssText='';
     for(let k of ['display','visibility','opacity','background','color','text-align','width','height','grid-template-columns','grid-template-rows','order','margin','padding','top','left','right','position','font','line-height','letter-spacing','font-size','font-weight','align-items','justify-content','flex-wrap','flex-direction','gap','border','border-radius','box-sizing','box-shadow','filter','transform','fill','stroke'])copy.style.setProperty(k,css.getPropertyValue(k))
    }
   }
  document.body.append(layer);let a=flow(layer,[{opacity:1},{opacity:0,transform:'translateY(-7px) scale(.981)',filter:'blur(4px)'}],275);if(a)a.onfinish=a.oncancel=()=>layer.remove();else layer.remove();
  return {r,from,ghost}
 }
 function after(state,view){
  if(reduced.matches)return;
  const el=document.querySelector('#words'),r=state?.r;
  const back=state?.from==='action'||state?.from==='gallery'&&view!=='action'||view==='start';
  const pick=r&&((view==='gallery'&&state.from==='action')||(view==='action'&&state.from==='gallery'));
  if(pick)state.ghost?.querySelector('.plate[aria-pressed=true]')?.style.setProperty('opacity',0,'important');
  for(let child of el.children){
   if(child.id==='rail'){
    const current=child.querySelector('.plate[aria-pressed=true]');
    for(let btn of child.querySelectorAll('.plate')){
     if(btn.dataset.hide==='true'||view==='action'&&btn!==current)continue;let c=btn.querySelector('canvas');
     const start=canvas=>{
      if(btn===current&&pick&&canvas){
       let dest=canvas.getBoundingClientRect();if(dest.height>0){
        const dx=r.left+r.width/2-dest.x-dest.width/2,dy=r.top+r.height/2-dest.y-dest.height/2;
        flow(canvas,[{transform:'translate('+dx+'px,'+dy+'px) scale('+r.height/dest.height+')'},{transform:'none'}],610);return
       }
      }
      flow(canvas,[{opacity:0,transform:'translateY(17px) scale(.88)',filter:'blur(6px)'},{opacity:1,transform:'none',filter:'blur(0)'}],620,65+65*Number(btn.dataset.abs))
     };
     if(c)start(c);else{let o=new MutationObserver(()=>{o.disconnect();start(btn.querySelector('canvas'))});o.observe(btn,{childList:true})}
    }
   }else{
    let d=child.classList.contains('browseTop')?48:child.id==='methods'||child.classList.contains('commit')?167:117;
    flow(child,[{opacity:0,translate:'0 '+(back?-10:13)+'px',filter:'blur(3px)'},{opacity:1,translate:'0 0',filter:'blur(0)'}],445,d)
   }
  }
 }
 const stage=()=>{
  const el=document.querySelector('#finish');if(!el)return;flow(el,[{opacity:0},{opacity:1}],420);
 };
 const detail=()=>{for(let child of document.querySelectorAll('#how65,[data-cmd=send]'))flow(child,[{opacity:.17,translate:'0 5px'},{opacity:1,translate:'0 0'}],350)};
 const again=()=>flow(document.querySelector('#words'),[{opacity:0,transform:'scale(.974) translateY(8px)',filter:'blur(4px)'},{opacity:1,transform:'none',filter:'blur(0)'}],475);
 const leave=()=>{
  if(reduced.matches)return;let node=document.querySelector('#finish');if(!node)return;
  let cv=document.createElement('canvas');cv.width=innerWidth;cv.height=innerHeight;const ctx=cv.getContext('2d');for(let c of node.querySelectorAll('canvas')){if(c.width&&c.height)ctx.drawImage(c,0,0,innerWidth,innerHeight)}
  cv.style='position:fixed;inset:0;z-index:500;pointer-events:none;';document.body.append(cv);
  const out=flow(cv,[{opacity:.87},{opacity:0,transform:'scale(1.03)'}],310);if(out)out.oncancel=out.onfinish=()=>cv.remove();else cv.remove()
 };
 window.movement65={before,after,stage,again,leave,detail};
 document.addEventListener('toggle',e=>{if(e.target.id==='source'&&e.target.open)flow(e.target.querySelector('p'),[{opacity:0},{opacity:1}],320)},true)
})();
