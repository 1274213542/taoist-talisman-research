/* Codex · 2026-12-30 · Leave the sky in place and carry the selected plate across the change of focus. */
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),ease='cubic-bezier(.19,.72,.24,1)';
 function flow(el,frames,ms,delay=0){
  if(!el||reduced.matches||!el.animate)return;
  return el.animate(frames,{duration:ms,easing:ease,fill:'backwards',delay})
 }
 // Cache the static stylesheet once. A private copy of the document context
 // keeps the original language, colour and layout without live duplicate IDs.
 let shadowText,shadowStyle,departing;
 function prepareEcho(){
  if(shadowText!==undefined)return;
  let css='';
  for(const s of document.styleSheets){
   if(s.disabled)continue;
   try{
    const body=s.ownerNode?.localName==='style'?s.ownerNode.textContent:Array.from(s.cssRules,r=>r.cssText).join('\n');
    css+=s.media?.mediaText?'@media '+s.media.mediaText+'{'+body+'}\n':body+'\n';
   }catch{}
  }
  shadowText=css+'\n#words *,#words{transition:none!important;animation:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}';
  try{
   if('adoptedStyleSheets' in ShadowRoot.prototype&&CSSStyleSheet.prototype.replaceSync){
    const sheet=new CSSStyleSheet();sheet.replaceSync(shadowText);shadowStyle=sheet
   }
  }catch{}
 }
 if(!reduced.matches)window.addEventListener('DOMContentLoaded',()=>{
  if('requestIdleCallback' in window)requestIdleCallback(prepareEcho,{timeout:1100});
  else setTimeout(prepareEcho,125)
 },{once:true});
 function before(){
  window.releaseWish124?.();
  departing?.remove();departing=null;
  const from=document.body.dataset.mode;
  if(!from||reduced.matches||document.body.classList.contains('acting'))return;
  const node=document.getElementById('words');
  if(!node||!node.childElementCount)return;
  const pos=node.getBoundingClientRect(),ghost=node.cloneNode(false);
  const r=node.querySelector('.plate[aria-pressed=true] canvas')?.getBoundingClientRect();
  const layer=document.createElement('div');layer.className='echo65';layer.dataset.mode=from;
  layer.inert=true;layer.setAttribute('aria-hidden','true');
  layer.style.cssText='position:fixed;z-index:2;pointer-events:none;left:'+pos.left+'px;top:'+pos.top+'px;width:'+pos.width+'px;height:'+pos.height+'px;text-align:center';
  const shadow=layer.attachShadow({mode:'closed'});
  prepareEcho();
  if(!shadowStyle){const style=document.createElement('style');style.textContent=shadowText;shadow.append(style)}
  let scope=shadow;
  for(const host of [document.documentElement,document.body,node.closest('main'),node.parentElement]){
   if(!host)continue;
   const shell=host.cloneNode(false);shell.style.setProperty('display','contents','important');
   if(host===document.documentElement||host===document.body)shell.style.setProperty('color','inherit','important');
   scope.append(shell);scope=shell
  }
  scope.append(ghost);
  // The next render detaches the old rail. Reuse its visible canvases then,
  // without reading the bitmap or cloning the shelf of offscreen plates.
  const plates=[];
  for(const child of node.children){
   if(child.id!=='rail'){ghost.append(child.cloneNode(true));continue}
   const track=child.cloneNode(false);ghost.append(track);
   for(const btn of child.querySelectorAll('.plate:not([data-hide=true])')){
    const box=btn.getBoundingClientRect();
    if(!box.width||box.right<0||box.left>innerWidth||getComputedStyle(btn).visibility==='hidden')continue;
    plates.push(btn)
   }
  }
  // Only the outgoing type and glyphs should cross the cut. Hide entire control subtrees, leaving their layout intact.
  for(const c of ghost.querySelectorAll('button:not(.plate),.write'))c.style.setProperty('visibility','hidden','important');
  return {r,from,play(pick,back){
   const rail=ghost.querySelector('#rail');
   for(const btn of plates){
    if(btn.isConnected||pick&&btn.getAttribute('aria-pressed')==='true')continue;
    if(!btn.firstChild)continue;
    // A late fetch must still see the original button as disconnected.
    const copy=btn.cloneNode(false);
    while(btn.firstChild)copy.append(btn.firstChild);
    rail.append(copy)
   }
   departing=layer;document.body.append(layer);
   if(shadowStyle)shadow.adoptedStyleSheets=[shadowStyle];
   const a=flow(layer,[{opacity:1},{opacity:0,translate:back?'0 9px':'0 -7px'}],pick?320:236);
   const release=()=>{layer.remove();if(departing===layer)departing=null};
   if(a)a.onfinish=a.oncancel=release;else release()
  }}
 }
 let trigger=null;
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('#words .answers button,#words .commit,#words .write button,#words .plate,#words [data-cmd=back]');
  if(!b||b.disabled||reduced.matches)return;
  const box=b.getBoundingClientRect();
  trigger={x:box.left+box.width/2,y:box.top+box.height/2,text:b.textContent.trim(),size:parseFloat(getComputedStyle(b).fontSize),time:performance.now()};
 },true);
 function after(state,view){
  if(reduced.matches)return;
  const el=document.querySelector('#words'),r=state?.r;
  const back=state?.from==='action'||state?.from==='gallery'&&view!=='action'||view==='start';
  const pick=r&&((view==='gallery'&&state.from==='action')||(view==='action'&&state.from==='gallery'));
  const source=trigger&&performance.now()-trigger.time<1200?trigger:null;trigger=null;
  const h=el.querySelector('h1'),title=h?.getBoundingClientRect(),dest=title?{x:title.left+title.width/2,y:title.top+title.height/2}:null;
  const link=source&&dest&&!back&&source.text===h.textContent.trim()&&!!source.text;
  const arrive=view==='gallery'||view==='action';
  if(state&&state.from!==view)window.codeSky?.travel?.(state.from,view,pick?null:source,arrive?null:dest);
  state?.play(pick,back);
  if(link){
    const dx=source.x-dest.x,dy=source.y-dest.y,k=source.size/parseFloat(getComputedStyle(h).fontSize);
    const step=(t,scale)=>'translate3d('+dx*t+'px,'+dy*t+'px,0) scale('+scale+')';
    h.animate([{transform:step(1,k),opacity:.98},{transform:step(.62,k+.42*(1-k)),offset:.37},{transform:'none',opacity:1}],{duration:635,easing:'cubic-bezier(.24,.47,.22,1)',fill:'backwards'});
  }
  for(let child of el.children){
   if(child.id==='rail'){
    const current=child.querySelector('.plate[aria-pressed=true]');
    for(let btn of child.querySelectorAll('.plate')){
     if(btn.dataset.hide==='true'||view==='action'&&btn!==current)continue;
     const start=canvas=>{
      if(!canvas||!btn.isConnected||reduced.matches)return;
      if(btn===current&&pick){
       let dest=canvas.getBoundingClientRect();if(dest.height>0){
        const dx=r.left+r.width/2-dest.x-dest.width/2,dy=r.top+r.height/2-dest.y-dest.height/2;
        flow(canvas,[{transform:'translate('+dx+'px,'+dy+'px) scale('+r.height/dest.height+')'},{transform:'none'}],610);return
       }
      }
      const hero=btn===current;
      const base=canvas.getBoundingClientRect(),x=hero&&source?(source.x-base.left-base.width/2)*.43:0;
      const y=hero&&source?(source.y-base.top-base.height/2)*.52:16;
      const a=canvas.animate([
       {opacity:0,transform:'translate3d('+x+'px,'+y+'px,0) scale('+(hero?.54:.83)+')'},
       {opacity:.79,offset:.54},{opacity:1,transform:'none'}
      ],{duration:hero?746:664,delay:hero?84:135+52*(+btn.dataset.abs||0),easing:'cubic-bezier(.21,.48,.23,1)',fill:'backwards'});
      a.id='focus127'
     };
     let c=btn.querySelector('canvas');
     if(c)start(c);else{let o=new MutationObserver(()=>{o.disconnect();start(btn.querySelector('canvas'))});o.observe(btn,{childList:true})}
    }
   }else if(child===h&&link)continue;
   else if(child.classList.contains('browseTop')&&link){
    for(const c of child.children)if(c!==h)flow(c,[{opacity:0},{opacity:1}],325,90)
   }else if(child.classList.contains('answers')){
    let j=0;
    for(const b of child.children){
      const box=b.getBoundingClientRect(),dx=source?(source.x-box.x-box.width*.5)*.057:0;
      flow(b,[{opacity:0,translate:dx+'px '+(back?-9:9)+'px'},{opacity:1,translate:'0 0'}],475,(link?205:92)+Math.min(j++,5)*31)
    }
   }else{
    const d=child.classList.contains('browseTop')?92:child===h?64:arrive?(child.classList.contains('commit')?323:246):178;
    flow(child,[{opacity:0,translate:'0 '+(back?-8:10)+'px'},{opacity:1,translate:'0 0'}],495,d)
   }
  }
 }
 const stage=()=>{
  const el=document.querySelector('#finish');if(!el)return;
  window.codeSky?.travel?.('action','fire');
  for(const item of el.querySelectorAll('button'))flow(item,[{opacity:0},{opacity:1}],358,50);
 };
 const detail=()=>{for(let child of document.querySelectorAll('#how65,[data-cmd=send]'))flow(child,[{opacity:.17,translate:'0 5px'},{opacity:1,translate:'0 0'}],350)};
 const again=()=>flow(document.querySelector('#words'),[{opacity:0,transform:'scale(.974) translateY(8px)'},{opacity:1,transform:'none'}],475);
 const leave=()=>{
  if(reduced.matches)return;
  const node=document.querySelector('#finish');
  if(!node||node.querySelector('#blessing:not([hidden])'))return;
  const base=Number(getComputedStyle(node).opacity);
  if(base<.01)return;
  const layer=document.createElement('div');
  layer.setAttribute('aria-hidden','true');layer.inert=true;
  layer.style='position:fixed;inset:0;z-index:500;pointer-events:none;';
  for(const c of node.querySelectorAll('canvas')){
   if(!c.width||!c.height||c.hidden)continue;
   const style=getComputedStyle(c),alpha=Number(style.opacity);
   if(alpha<.01||style.visibility==='hidden'||style.display==='none')continue;
   const cv=document.createElement('canvas');cv.width=innerWidth;cv.height=innerHeight;
   cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;';
   cv.style.opacity=String(alpha);cv.style.filter=style.filter;cv.style.mixBlendMode=style.mixBlendMode;
   cv.getContext('2d').drawImage(c,0,0,innerWidth,innerHeight);
   layer.append(cv)
  }
  if(!layer.childElementCount)return;
  document.body.append(layer);
  const out=flow(layer,[{opacity:base},{opacity:0,transform:'scale(1.03)'}],310);
  if(out)out.oncancel=out.onfinish=()=>layer.remove();else layer.remove()
 };
 window.movement65={before,after,stage,again,leave,detail};
 document.addEventListener('toggle',e=>{if(e.target.id==='source'&&e.target.open)flow(e.target.querySelector('p'),[{opacity:0},{opacity:1}],320)},true)
})();
