/* Codex · 2026-12-30. Centre the reading line, with hanging punctuation.
   Use actual line breaks and rendered advances, without changing the string,
   native breaks, font sizes, pointer targets, or the enclosing layout. */
(()=>{
 const lead=/^[\s「『〈《（【〔［“‘(]+/u;
 const tail=/^[\s，。．、！？：；…,.!?:;」』〉》）】〕］”’)]$/u;
 const punct=/[，。．、！？：；…,.!?:;「『〈《（【〔［“‘(」』〉》）】〕］”’)]/u;
 const targets='#words h1,#words .echo,#answer,#how65>span,#how65>small,#caption .folio>p,#auto70>div>span,.riteHint,#tidal .wait51,#tidal .noF,#gpaper .gpairs>div>p.gdesc';
 const range=document.createRange();
 function align(el){
  if(!el.isConnected||!el.getClientRects().length)return;
  for(const run of el.querySelectorAll('[data-hang]'))run.replaceWith(...run.childNodes);
  el.normalize();
  const text=el.textContent;const finale=el.matches('#blessing p,#blessing h2');
  if(!text||(!finale&&!punct.test(text)))return;
  const style=getComputedStyle(el);
  if(!style.textAlign.includes('center')||style.writingMode!=='horizontal-tb'||style.direction!=='ltr')return;
  // Use the nearest clipping edge. Centred titles often have shrink-to-fit widths.
  let min=2,max=document.documentElement.clientWidth-2;
  for(let p=el;p&&p!==document.body;p=p.parentElement){
   const s=getComputedStyle(p);
   if(s.overflowX!=='visible'){
    const b=p.getBoundingClientRect();min=Math.max(min,b.left+p.clientLeft);max=Math.min(max,b.left+p.clientLeft+p.clientWidth)
   }
  }
  const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),rows=[];
  for(let node=walk.nextNode();node;node=walk.nextNode()){
   if(!node.data.length)continue;
   const css=getComputedStyle(node.parentElement),tracking=parseFloat(css.letterSpacing)||0;
   for(let i=0;i<node.data.length;){
    const j=i+(node.data.codePointAt(i)>65535?2:1);
    range.setStart(node,i);range.setEnd(node,j);
    const rect=range.getBoundingClientRect(),y=(rect.top+rect.bottom)/2;
    if(rect.height>0){
     let line=rows[rows.length-1];
     if(!line||Math.abs(line.y-y)>rect.height*.45){line={y,chars:[]};rows.push(line)}
     line.chars.push({node,i,j,char:node.data.slice(i,j),l:rect.left,r:rect.right,tracking})
    }
    i=j
   }
  }
  const byNode=new Map();
  for(const {chars} of rows){
   let a=0,b=chars.length-1;
   while(a<b&&/^\s$/u.test(chars[a].char))a++;
   while(b>a&&/^\s$/u.test(chars[b].char))b--;
   let start=a,end=b;
   while(start<=b&&lead.test(chars[start].char))start++;
   while(end>=start&&tail.test(chars[end].char))end--;
   if(start>end||(!finale&&start===a&&end===b))continue;
   const left=chars[a].l,right=chars[b].r;
   const extra=(right-chars[end].r-(chars[start].l-left)+chars[end].tracking)*.5;
   const limit=parseFloat(style.fontSize)*.68;
   const shift=extra>0?Math.min(extra,limit,max-right):Math.max(extra,-limit,min-left);
   if(Math.abs(shift)<.05||shift*extra<=0)continue;
   for(let k=a;k<=b;){
    const first=chars[k];let j=k;
    while(j<b&&chars[j+1].node===first.node)j++;
    if(!byNode.has(first.node))byNode.set(first.node,[]);
    byNode.get(first.node).push([first.i,chars[j].j,shift]);k=j+1
   }
  }
  for(const [node,runs] of byNode){
   for(const [i,j,px] of runs.reverse()){
    if(j<node.length)node.splitText(j);
    const bit=i?node.splitText(i):node;
    const span=document.createElement('span');span.dataset.hang='';
    span.style.cssText='all:unset;display:inline;position:relative;left:'+px.toFixed(3)+'px;pointer-events:none';
    bit.replaceWith(span);span.append(bit)
   }
  }
 }
 window.alignAtlasText=align;
 const records=new WeakMap(), queue=new Set();
 let requested=false;
 const sizes=window.ResizeObserver?new ResizeObserver(items=>{for(const entry of items)scan(entry.target)}):null;
 function scan(el,force=false){
  if(!el?.matches?.(targets)||!el.isConnected)return;
  if(!records.has(el))sizes?.observe(el);
  const s=getComputedStyle(el);
  const key=[el.textContent,el.clientWidth,el.clientHeight,s.fontSize,s.letterSpacing,s.writingMode,s.textAlign,innerWidth].join('|');
  if(!force&&records.get(el)===key)return;
  records.set(el,key);align(el)
 }
 const refresh=()=>document.querySelectorAll(targets).forEach(el=>scan(el,true));
 const observer=new MutationObserver(list=>{
  for(const {target,addedNodes} of list){
   if(target.nodeType===1&&target.closest('[data-hang]'))continue;
   const block=target.parentElement?.closest(targets);
   if(block)queue.add(block);
   if(target.nodeType===1&&target.matches(targets))queue.add(target);
   for(const el of addedNodes){
    if(el.nodeType!==1||el.hasAttribute('data-hang'))continue;
    if(el.matches(targets))queue.add(el);
    if(el.childElementCount)el.querySelectorAll(targets).forEach(child=>queue.add(child))
   }
  }
  if(requested||!queue.size)return;
  requested=true;queueMicrotask(()=>{requested=false;for(const el of queue)scan(el);queue.clear()})
 });
 function init(){
  for(const el of document.querySelectorAll('#words,#gpaper,#tidal'))observer.observe(el,{childList:true,subtree:true,characterData:true});
  if(document.getElementById('words'))new MutationObserver(list=>{
    for(const record of list)for(const el of record.addedNodes)if(el.id==='auto70'||el.id==='finish'){
      observer.observe(el,{childList:true,subtree:true,characterData:true})
    }
  }).observe(document.body,{childList:true});
  refresh();document.fonts?.addEventListener('loadingdone',refresh);
  addEventListener('resize',refresh,{passive:true})
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()
})();
