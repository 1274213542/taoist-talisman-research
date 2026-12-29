/* Codex 2026-12-30 · one index, independent trials, original material local only */
(()=>{
 'use strict';
 const $=id=>document.getElementById(id),el=(tag,txt,cls)=>{let v=document.createElement(tag);if(txt!=null)v.textContent=txt;if(cls)v.className=cls;return v}
 const on=(id,fn)=>$(id).onclick=fn,press=(id,b)=>$(id).setAttribute('aria-pressed',!!b);
 const get=k=>{try{return JSON.parse(localStorage.getItem('trial93.'+k))}catch{return null}}
 const set=(k,v)=>{try{localStorage.setItem('trial93.'+k,JSON.stringify(v));return true}catch{return false}}
 const small=matchMedia('(max-width:860px), (max-height:610px) and (orientation:landscape)'),single=matchMedia('(max-width:610px), (max-height:610px) and (orientation:landscape)')
 const all=trials.cases,map=new Map(all.map(d=>[d.id,d])),registry=new Map(),groups=new Map(),families=new Map()
 for(const name of ['digital60','astro60','cosmos60','net60','atlasExtra60','transit60','orbitPair60','special60','controls93','entries93','type93','choice93','menu93','find93','detail93']){
   let f=window[name]
   if(!f)continue
   for(let id of f.ids){if(registry.has(id))console.error('重复分配',id);registry.set(id,f)}
 }
 const pinned='u0191 u0154 x0111 u0577 k002 b0002 b0003 u0222 x0208 u0631 x0084 x0144 u0270 w0001 u0192 x0110 u0153 u0161 x0100 u0146 u0212 j0001'.split(' ')
 function rank(x){let i=pinned.indexOf(x.id);return i<0?999:i}
 const ordered=all.slice().sort((a,b)=>rank(a)-rank(b))
 const sections=['双入口','宇宙首页','入卷过渡','书内浏览','地域地图','视图切换','单符与局部','检索','图录年表','目录','玻璃顶栏','导航栏','语言切换','播放与暂停','弹层','阅读排版','循愿选符','星图图层','视角与时间']
 for(let d of ordered){
  const f=registry.get(d.id);d.meta=f?.meta?.[d.id]||{};d.place=d.meta.place||d.where;if(d.place==='其他控件')d.place=/时钟|方向|视野|等高|转盘|同步|回响/.test(d.prior)?'视角与时间':'星图图层';d.title=d.meta.title||d.prior||d.name
  d.key=(d.meta.key||('原试演/'+d.title));if(!families.has(d.key))families.set(d.key,[]);families.get(d.key).push(d)
  if(!groups.has(d.place))groups.set(d.place,[]);groups.get(d.place).push(d)
  d.search=[d.id,d.title,d.name,d.host,d.meta.change,d.group,d.place,d.direction,d.apply,d.suggest].filter(Boolean).join(' ').toLowerCase()
 }
 let fit=false;let fav=new Set((get('picked')||[]).filter(id=>map.has(id))),only=false,place='',query='',scope=[],current,cleanup,mode='trial',noticeTimer,visited=new Set(get('seen')||[])
 const showNotice=t=>{clearTimeout(noticeTimer);$('notice').textContent=t;$('notice').classList.add('on');noticeTimer=setTimeout(()=>$('notice').classList.remove('on'),1600)}
 function toggleDialog(d){if(d.open)d.close();else d.showModal()}
 function layout(){
  if(small.matches){if($('rail').parentNode!==$('sheet'))$('sheet').append($('rail'))}
  else {if($('sheet').open)$('sheet').close();if($('rail').parentNode!==$('page'))$('page').insertBefore($('rail'),$('stage'))}
  $('versus').textContent=single.matches?'现版':'现版对照'
  $('source').textContent=trials.local?'原站':'参考'
 }
 layout();small.addEventListener('change',layout);single.addEventListener('change',layout)
 function renderFilters(){
  const parent=$('filter');parent.replaceChildren()
  for(let p of new Set(['',...sections,...groups.keys()])){
   if(p&&!groups.has(p))continue
   let b=el('button',p||'全部');b.dataset.group=p;b.onclick=()=>{only=false;query='';$('search').value='';place=p;list();if(scope.length)select(scope[0],true,false);$('items').scrollTop=0}
   parent.append(b)
  }
 }
 function mark(){
  const active=fav.has(current?.id)
  press('save',active);press('mine',only);$('save').lastElementChild.textContent=active?'已留选':'留选'
  $('saved').textContent=fav.size;$('export').hidden=fav.size===0
  for(const btn of $('filter').children)pressButton(btn,btn.dataset.group===place&&!only)
  function pressButton(btn,value){btn.setAttribute('aria-pressed',String(value))}
  let index=scope.indexOf(current)
  $('counter').textContent=(index>=0?index+1:'–')+' / '+scope.length
  $('prev').disabled=$('next').disabled=scope.length<=1
  $('clear').hidden=!place&&!query&&!only
  $('count').textContent=(only?'留选 · ':place?place+' · ':'')+scope.length+' 项'
 }
 function scrollHere(){
   const box=$('items'),n=box.querySelector('[aria-current=true]');if(!n)return
   const c=box.getBoundingClientRect(),r=n.getBoundingClientRect()
   if(r.bottom>c.bottom||r.top<c.top)box.scrollTop+=r.top-c.top-c.height*.36
 }
 function list(){
  let queryStr=query.toLowerCase().trim()
  scope=ordered.filter(d=>(!only||fav.has(d.id))&&(!place||d.place===place)&&(!queryStr||queryStr.split(/\s+/).every(t=>d.search.includes(t))))
  const out=document.createDocumentFragment()
  scope.forEach(d=>{
   let btn=el('button',d.title),sub=el('small',(fav.has(d.id)?'◆  ':'')+d.id.toUpperCase()+'　'+d.name)
   btn.append(sub);btn.dataset.id=d.id;btn.setAttribute('aria-current',current===d);btn.onclick=()=>{select(d);if($('sheet').open)$('sheet').close()}
   out.append(btn)
  })
  if(!scope.length)out.append(el('p',only?'还没有留选的试演。':'没有匹配的试演。'))
  $('items').replaceChildren(out);mark()
 }
 function openList(){if(small.matches){if(!$('sheet').open)$('sheet').showModal();requestAnimationFrame(scrollHere)}else scrollHere()}
 function unfilter(){only=false;query='';place='';$('search').value='';list();scrollHere()}
 on('clear',unfilter);on('show',openList);on('close',()=>$('sheet').close())
 on('mine',()=>{if(!fav.size){showNotice('点「留选」保存喜欢的试演');return}place=query='';$('search').value='';only=!only;list();if(only&&!scope.includes(current))select(scope[0]);openList()})
 $('search').oninput=e=>{query=e.target.value;if(/^[a-z]\d{4}$/i.test(query.trim())){place='';only=false}list();$('items').scrollTop=0}
 $('search').onkeydown=e=>{if(e.key==='Enter'&&scope.length&&!e.isComposing){select(scope[0]);if($('sheet').open)$('sheet').close()}}
 function project(){
  cleanup?.();cleanup=null;const host=$('demo');host.replaceChildren();for(const k of ['tech','hint','change','scope'])delete host.dataset[k]
  const d=current,f=registry.get(d.id)
  try{
   if(!f)throw new Error('missing renderer '+d.id)
   cleanup=f(host,{...d,...trials.shared})
   d.intent=d.meta.change||host.dataset.change||d.apply||d.suggest
   $('hint').textContent=d.meta.hint||host.dataset.hint||d.action
   host.originalHint=$('hint').textContent;$('fit').hidden=typeof host.switchView!=='function'||trials.local
   if($('fit').hidden)fit=false
   fitUI()
   $('title').textContent=d.title
  }catch(e){console.error('试演未载入',d.id,e);host.textContent='试演未能载入，请重置。'}
 }
 function fitUI(){
  const host=$('demo')
  host.switchView?.(fit)
  press('fit',fit);$('fit').textContent=fit?'图版滚动':'套入星空'
  $('hint').textContent=fit?'拖动滑杆对比顶栏状态。星空可拖动，点书名可入卷。':host.originalHint
 }
 on('fit',()=>{side('trial');fit=!fit;fitUI()})
 function select(d,push=true,focus=true){
  if(!d)return
  let previous=current;current=d;if(mode!=='trial'&&single.matches)side('trial');set('last',current.id)
  const loc='#'+d.id
  if(location.hash!==loc){try{history[push?'pushState':'replaceState']({id:d.id,place,only,query},'',loc)}catch{location.hash=loc}}
  $('place').textContent=d.place;$('num').textContent=d.id.toUpperCase();$('provider').textContent=d.name
  $('page').dataset.current=d.id.toUpperCase()+'　'+d.title;document.title=d.title+' · 符图志试演'
  if(previous)$('items').querySelector('[data-id="'+previous.id+'"]')?.setAttribute('aria-current','false')
  $('items').querySelector('[data-id="'+d.id+'"]')?.setAttribute('aria-current','true')
  if(focus)scrollHere()
  mark();project();if(mode!=='trial')side(mode)
 }
 function step(n){if(!scope.length)return;const k=scope.indexOf(current);select(scope[k<0?0:(k+n+scope.length)%scope.length])}
 on('prev',()=>step(-1));on('next',()=>step(1));on('restart',()=>{if(mode!=='trial')side('trial');project()})
 on('save',()=>{
  const k=current.id,was=fav.has(k),next=scope[(scope.indexOf(current)+1)%scope.length]
  if(was)fav.delete(k);else fav.add(k)
  if(!set('picked',[...fav]))showNotice('仅本次保留，请导出留选。')
  if(!fav.size)only=false
  list();if(only&&was&&next)select(next);scrollHere()
 })
 on('export',()=>{
  const rows=[['编号','使用位置','试演','参考站','原站','操作','用途'],...[...fav].map(id=>{const d=map.get(id);return [id,d.place,d.title,d.name,d.url,d.meta.hint||d.action,d.intent||d.meta.change||d.suggest]})]
  const csv=rows.map(row=>row.map(t=>'"'+String(t||'').replace(/^([=+\-@])/,"'$1").replaceAll('"','""')+'"').join(',')).join('\r\n')
  const a=el('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='符图志_试演留选.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
 })
 const visit=(url,label)=>{const a=el('a',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
 function about(box,d){
   box.replaceChildren();box.append(el('h3',d.name),visit(d.url,'访问原站'))
   const evidence=d.kind==='link'?'只有链接 · 动作为试作':d.kind==='image'?'原站静帧 · 动作为试作':/片段有局限|说明页或图示/.test(d.level)?d.level:'原站录像记录'
   box.append(el('b',evidence),el('p',d.feature||d.note||d.reason||'原站动作待核实。'),el('b','符图志 · '+d.place),el('p',d.intent||$('hint').textContent))
   if(!trials.local&&d.kind!=='link')box.append(el('b','实录与截图在本机对照版内查看。'))
   const related=families.get(d.key).filter(v=>v!==d)
   if(!related.length&&d.meta.key){const kin=v=>{let k=v.meta.key||'';if(d.place==='单符与局部')return k.split('-')[1];if(d.place==='目录')return k.split('/')[1];if(['图录年表','检索'].includes(d.place))return k.split('/')[2];if(['播放与暂停','玻璃顶栏','导航栏'].includes(d.place))return k.split('/')[1]}
    if(kin(d))related.push(...ordered.filter(v=>v!==d&&v.place===d.place&&kin(v)===kin(d)).slice(0,4))}
   
   if(related.length){box.append(el('b','可对照的相近操作'));for(let other of related){let b=el('button',other.title+'　·　'+other.name,'related');b.onclick=()=>{if($('info').open)$('info').close();unfilter();select(other)};box.append(b)}}
 }
 function film(box,d){
   let i=0
   const clips=d.clips,bar=el('div',null,'filmnav'),sel=el('select');sel.ariaLabel='原站片段'
   clips.forEach((c,j)=>sel.append(new Option(c.label,j)))
   const load=()=>{
    box.querySelector('.movie')?.remove()
    const o=clips[i],video=d.kind==='video',node=el(video?'video':'img',null,'movie')
    node.onerror=()=>{if(node.isConnected)node.replaceWith(el('p','本机原片未能读取。','about'))}
    if(video){node.muted=node.defaultMuted=node.playsInline=node.controls=true;node.loop=!d.end
      node.onloadedmetadata=()=>{if(d.time>0&&d.time<node.duration)node.currentTime=d.time}
      node.ontimeupdate=()=>{if(d.end&&!node.paused&&node.currentTime>=d.end)node.currentTime=d.time||0}
      node.setAttribute('aria-label',d.name+' · 原站录像')
    }else node.alt=d.name
    box.prepend(node);node.src=o.path;if(video&&!matchMedia('(prefers-reduced-motion:reduce)').matches)node.play().catch(()=>{})
   }
   sel.onchange=()=>{i=+sel.value;load()}
   bar.append(clips.length>1?sel:el('span',d.kind==='video'?'原站录像':'原站静帧'),visit(d.url,'原站'))
   box.append(bar);load()
 }
 function baseline(box,d){
   const frame=el('iframe'),bar=el('div',null,'legend');frame.title='符图志 · 现版';const pos=d.place
   let dest=pos==='双入口'?'../index.html':pos==='循愿选符'?'../wish/index.html?lang=zh':'../universe.html?lang=zh'+(d.id.startsWith('k')||d.id.startsWith('p')?'&sky=line':'')+(['单符与局部','阅读排版'].includes(pos)?'#loc=ZZ-01-M~0':'')
   let target=$('demo').firstElementChild?.atlasTarget?.()
   if(target)dest=target.wish?'../wish/index.html?lang=ja':'../universe.html?lang='+target.lang+'#loc='+target.loc
   const go=({'目录':'menu','检索':'lookup','图录年表':'index','地域地图':'earth56'})[pos]
      frame.onload=()=>{if(!frame.isConnected||!go)return;try{let doc=frame.contentDocument;const btn=doc?.querySelector('[data-go="'+go+'"]');btn?.click()}catch{}}
   if(trials.local){dest='https://1274213542.github.io/taoist-talisman-research/atlas/'+dest.slice(3)}
   bar.append(el('span',target?.loc?'现版 · '+target.loc:'现版示例 · '+pos),visit(dest,'独立打开'));box.append(bar,frame);frame.src=dest
 }
 function side(next){
  mode=next;const box=$('side');box.querySelector('video')?.pause();box.replaceChildren()
  box.hidden=mode==='trial';$('surface').classList.toggle('comparing',!box.hidden);$('fit').style.display=mode==='trial'?'':'none'
  for(let k of ['trial','source','versus'])press(k,k===mode)
  if(mode==='versus')baseline(box,current)
  if(mode==='source'){if(trials.local&&current.clips?.length)film(box,current)
   else {const content=el('div',null,'about');about(content,current);box.append(content)}}
 }
 for(let k of ['trial','source','versus'])on(k,()=>side(mode===k?'trial':k))
 on('moreInfo',()=>{about($('reading'),current);$('info').showModal()});$('info').querySelector('button').onclick=()=>$('info').close()
 $('info').onclick=e=>{if(e.target===$('info')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}}
 function expand(b){
  document.body.classList.toggle('expanded',b)
  for(let n of [$('rail'),$('tools'),$('caption'),$('mast')])n.inert=b
  if(b)$('quit').focus({preventScroll:true});else $('full').focus({preventScroll:true})
 }
 on('full',()=>expand(true));on('quit',()=>expand(false))
 window.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return
  if(e.key==='Escape'&&document.body.classList.contains('expanded')){expand(false);return}
  if(e.target===$('search')||e.composedPath().includes($('surface')))return
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
  if(e.key==='/'&&!document.body.classList.contains('expanded')){e.preventDefault();openList();$('search').focus()}
 })
 window.addEventListener('hashchange',()=>{
  let d=map.get(location.hash.slice(1).toLowerCase());if(!d||d===current)return;const st=history.state
  place=st?.place||'';only=!!st?.only;query=st?.query||'';$('search').value=query;list();if(!scope.includes(d))unfilter();select(d,false)
 })
 window.addEventListener('pagehide',()=>{$('side').querySelector('video')?.pause()})
 renderFilters();list();select(map.get(location.hash.slice(1).toLowerCase())||map.get(get('last'))||ordered[0],false)
 if(trials.local&&!single.matches)side('source')
})();
