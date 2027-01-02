/* Codex · 2027-01-01 JST. Public extension. Only title, fragment and textual evidence IDs. */
(()=>{'use strict';
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cv=new Map(('臺台 烟煙 锡錫 阎閻 强強 传傳 从從 将將 罡罡 庄莊 骆駱 凶兇 闿闓 岳嶽 寻尋 禄祿 炎炎 华華 岁歲 兽獸 关關 韩韓 应應 闻聞 颜顔 持持 钟鐘 剑劍 许許 师師 赵趙 邓鄧 双雙 齐齊 祯禎 胜勝 惊驚 诛誅 择擇 备備 乱亂 辉輝 谨謹 请請 蒋蔣 术術 队隊 缚縛 许許 张張 远遠 帅帥 电電 马馬 飞飛 黄黃 达達 冲衝 赵趙 鬱鬱 郁鬱 宁寧 诸諸 号號 总總 灵靈 师師 东東 岳嶽 显顯 监監 鸟鳥 应應 将將 风風 势勢 阳陽 阴陰 体體 气氣 天天 华華 刘劉 孙孫 验驗 杨楊 陈陳 关關 炉爐 将將 广廣 使使 录錄 龙龍 临臨 韩韓 蛮蠻 杀殺 坛壇 郑鄭 斩斬 枢樞 结結 纲綱 绝絕 疗療 召召 云雲 隐隱 陈陳 开開 门門 真眞 彦彥 掌掌 诏詔 书書 众衆 罚罰 带帶 统統 并並 鍾鐘 军軍 黒黑 温溫 衔銜 医醫 谢謝 齐齊 声聲 将將 兽獸 骑騎 圣聖 义義 韦韋 获獲 仪儀 宝寶 钧鈞 辅輔 辨辨 斋齋 斎齋 図圖 图圖 剣劍 霊靈 黄黃 属屬 国國 笔筆 鬼鬼 简簡 经經 执執 归歸 御御 护護 资資 鎮鎮 镇鎮 道道').split(' ').map(x=>[x[0],x[1]]));
const norm=s=>[...String(s||'').normalize('NFKC').replaceAll('宋干','宋幹').replace(/[沖冲]/g,'衝').replace(/[\s·／、，。〈〉《》]/g,'')].map(x=>cv.get(x)||x).join('').toLowerCase();
// Prefer an explicit plate, then a unique title or the most specific inscription.
function matchedRef(p,F,terms){
 if(!p||!terms.length||p.k.length<2)return '';
 const refs=p.k.map(k=>{const m=F[k];return {k,title:norm(m.h),lines:[m.q,m.line,m.la].map(norm)}});
 const specific=terms.filter(s=>s.length>1);
 const titles=refs.filter(r=>specific.some(s=>r.title.includes(s)));
 const pool=titles.length?titles:refs;
 const full=pool.find(r=>r.lines.includes(terms.join('')));
 if(full)return full.k;
 const weight=r=>specific.reduce((sum,s)=>sum+(r.lines.some(w=>w.includes(s))?s.length:0),0);
 return pool.sort((a,b)=>weight(b)-weight(a))[0]?.k||''
}
function plateTargetBD(key,language,theme){
 const [plate,part]=key.split('@');
 return 'scatter/index.html?via=spirits&v=leaf0102be&lang='+language+'&sky='+(theme==='line'?'line':'night')+'#plate='+plate+(part?'&part='+part:'')
}
function sourceKeyBD(p,refs,value,key){
 if(!p?.k.length)return '';
 if(key&&p.k.includes(key))return key;
 return matchedRef(p,refs,value.trim().split(/\s+/).map(norm).filter(Boolean))||p.k[0]
}
function prepare({people:P,refs:F,links:L}){
 const inv=new Map(),words=new Map();
 for(const [z,p] of Object.entries(P)){
   for(const id of p.k){if(!inv.has(id))inv.set(id,new Set());inv.get(id).add(z)}
   words.set(z,[norm(p.n),norm([p.r,p.a,p.r+p.n,p.n+p.r,z.startsWith('month-')?'月將姓名':''].join('|')),norm([...p.w,...(p.f||[]),...p.k.map(k=>F[k].h)].join('|'))]);
 }
 const preferred=['east-1','east-2','thunder-3','thunder-4','au-tp','au-tp-1','white-snake','zhuyan','group-9ab84b00205a0','at-c2220150cf530','at-3546f2e27997a','shen-31','xt-2'];
 const all=[...new Set([...preferred.filter(k=>P[k]),...Object.keys(P)])];
 function query(value,at=''){
  const parts=value.trim().split(/\s+/).map(norm).filter(Boolean),pool=at?[...(inv.get(at)||[])]:all.slice();
  // The last three monthly generals have different orders in the two sources.
  if(at||parts.length){
   const ids=pool.filter(z=>z.startsWith('month-'));
   const key=at||matchedRef(P[ids[0]],F,parts);
   if(key&&ids.length===12&&ids.every(z=>P[z].k.includes(key))){
     const line=norm(F[key].q),rank=z=>line.indexOf(norm(P[z].n));
     if(ids.every(z=>rank(z)>=0)){
       ids.sort((a,b)=>rank(a)-rank(b));
       let i=0;for(let j=0;j<pool.length;j++)if(pool[j].startsWith('month-'))pool[j]=ids[i++]
     }
   }
  }
  if(!parts.length)return pool;
  const hits=[];
  for(const z of pool){const q=words.get(z);let score=0;for(const s of parts){const pos=q.findIndex(w=>w.includes(s));if(pos<0){score=Infinity;break}score+=s===q[0]?0:pos+1}
   if(score<Infinity)hits.push([z,score])}
  return hits.sort((a,b)=>a[1]-b[1]).map(x=>x[0])
 }
 function target(k,lang,theme){return plateTargetBD(k,lang,theme)}
 return {P,F,L,query,target}
}
if(typeof document==='undefined'){module.exports={prepare,norm};return}
const script=document.currentScript,asset=new URL('.',script.src||document.baseURI),root=document.documentElement,
 stand=script.hasAttribute('data-at-demo'),isPlate=script.hasAttribute('data-at-plate'),phone=matchMedia('(max-width:710px)'),
 el=(t,a)=>Object.assign(document.createElement(t),a),url=f=>new URL(f,asset).href,
 getLang=()=>String(root.dataset.lang9||root.lang||new URLSearchParams(location.search).get('lang')||'').startsWith('ja')?1:0;
let db,flight,box,lang=0,opener,trail=[],focusId='',pos='',filter='',limit=40,query='',scroll=0;
const t=(a,b)=>lang?b:a,one=s=>box.querySelector(s),ja={'异卷对读':'別巻との対照','次序推定':'順序による推定','图校':'図版照合','原典':'原典本文','摘录':'抄録','待考':'未詳','将班与附文':'将班と注','原注':'原注','将班':'将班','称谓':'呼称','同职对读':'職名の照合','异题参照':'異なる題の対照','题名与说明':'題と解説','题名':'題','关系所见':'文中の関係','奏状':'奏状','召咒':'召呪','官署':'官署','疑读':'暫定の読み'};
// Shared by the homepage and its same-origin reader. Only data and search
// tables are shared. Each view keeps its own input, language and back stack.
const indexURL=url('spirits-at-index.e318714cc1cf.js');
let mini,turn=0;
// Keep the queue beside the shared table so the home and reader cannot start
// competing batches. Only the current query may nominate another download.
function createHintsAZ(load){
 let seq=0,delay,follow,second,loading=0;
 function safe(){
   const n=navigator.connection||{};
   return !document.hidden&&navigator.onLine!==false&&!n.saveData&&
     !/2g/.test(n.effectiveType||'')&&!matchMedia('(prefers-reduced-data: reduce)').matches&&/^https?:$/.test(location.protocol)
 }
 function reset(){seq++;clearTimeout(delay);clearTimeout(follow);clearTimeout(second)}
 function query(text,filter='',immediate=false){
   reset();
   const value=text?.trim()||'',key=seq;
   if(!safe()||(!filter&&[...value].length<2))return;
   bridgeBD();
   const run=async()=>{
     if(key!==seq||!safe())return;
     try{
       const {core,db:table}=await load('auto');
       if(key!==seq||!safe())return;
       const ids=table.query(value,filter);
       if(!ids.length)return;
       const seen=new Set(),todo=[];
       // Bound fan-out by distinct files, not by the number of matches.
       for(const id of ids.slice(0,6)){
         const file=core.fileFor(id);
         if(!file||seen.has(file))continue;
         seen.add(file);todo.push(id);
         if(todo.length===3)break
       }
       const n=navigator.connection||{};
       if(/3g/.test(n.effectiveType||'')||n.type==='cellular'||navigator.deviceMemory<=2)todo.length=Math.min(1,todo.length);
       const next=()=>{
         if(key!==seq||!safe()||!todo.length)return;
         if(loading>=2){follow=setTimeout(next,125);return}
         const first=todo[0]===ids[0],id=todo.shift();
         if(!core.ready(id)){
           loading++;
           core.ensure(id,first?'high':'low',true).catch(()=>{}).finally(()=>loading--)
         }
         if(todo.length)follow=setTimeout(next,first?260:450)
       };
       next()
       // Start the text request first. Only distinct source groups can be queued.
       const groups=new Set();
       const warm=id=>{
         const ref=sourceKeyBD(table.P[id],table.F,value,filter);
         const part=ref&&plateFileBC(ref.split('@')[0]);
         if(!part||groups.has(part))return;
         groups.add(part);warmGroupBD(part)
       };
       warm(ids[0]);
       if(!filter&&ids.length>1&&!/3g/.test(n.effectiveType||'')&&n.type!=='cellular'&&!(navigator.deviceMemory<=2)){
         second=setTimeout(()=>{
           if(key!==seq||!safe())return;
           for(const id of ids.slice(1,4)){
             if(groups.size>=2)break;
             warm(id)
           }
         },420)
       }
     }catch{} // A failed hint must not poison a later deliberate open.
   };
   if(immediate||[...value].length>=4)run();else delay=setTimeout(run,85)
 }
 function intent(id,value='',ref=''){
   if(!safe()||!id)return;
   reset();
   const stamp=seq;
   load().then(({core,db:table})=>{
     if(stamp!==seq||!safe())return;
     core.ensure(id,'high',true).catch(()=>{});
     warmKeyBD(sourceKeyBD(table.P[id],table.F,value,ref))
   }).catch(()=>{})
 }
 return {query,reset,intent}
}
function sourceAV(){
 try{
   const parentBook=parent!==window&&parent.atSourceAV;
   if(parentBook&&parentBook.href===indexURL)return parentBook
 }catch{}
 if(window.atSourceAV?.href===indexURL)return window.atSourceAV;
 let pending,activeIndex;
 function load(priority='high'){
   if(priority==='high'&&activeIndex)activeIndex.fetchPriority='high';
   if(!pending){
     const request=new Promise((resolve,reject)=>{
       const tag=el('script',{src:indexURL,async:true,fetchPriority:priority});
       activeIndex=tag;
       const finish=()=>{
         activeIndex=null;clearTimeout(timer);tag.onload=tag.onerror=null;tag.remove();
         const core=window.SpiritMiniAT;
         if(core?.version!=='bb10e31303d7b25c'){reject(Error('Missing index'));return}
         try{resolve({core,db:prepare(core)})}catch(error){reject(error)}
       };
       const timer=setTimeout(finish,18000);
       tag.onload=tag.onerror=finish;
       document.head.append(tag)
     });
     pending=request.catch(error=>{pending=null;throw error})
   }
   return pending
 }
 return window.atSourceAV={href:indexURL,load,hints:createHintsAZ(load)}
}
function data(priority){
 if(db)return Promise.resolve(db);
 if(flight&&(!priority||priority==='high'))sourceAV().load('high').catch(()=>{});
 if(!flight)flight=sourceAV().load(priority).then(result=>{
    mini=result.core;db=result.db;return db
 }).catch(error=>{flight=null;throw error});
 return flight
}
function warmNames(){
 const net=navigator.connection||{};
 if(document.hidden||net.saveData||navigator.onLine===false||/2g/.test(net.effectiveType||'')||
    matchMedia('(prefers-reduced-data: reduce)').matches||!/^https?:$/.test(location.protocol))return;
 data('low').catch(()=>{})
}
function atAnchor(){
 const paper=one('.atPaper');if(!paper||!focusId)return null;
 const y=paper.getBoundingClientRect().top;
 const list=[...paper.querySelectorAll('h2,.atBio,.atScene,.atPrint>h3,[data-spot],.atRef,figure,.atFull>summary,.atFull li,.atLinks,article,.atLine,.atLit')];
 const i=list.findIndex(a=>a.getBoundingClientRect().bottom>y+2&&a.getBoundingClientRect().height>0);
 return i<0?null:[i,list[i].getBoundingClientRect().top-y]
}
const snap=()=>({focusId,pos,filter,query,lang,limit,scroll:one('.atList')?.scrollTop||0,y:one('.atPaper')?.scrollTop||0,left:one('.atTray')?.scrollLeft||0,picked:box.hasAttribute('data-picked'),expanded:Array.from(box.querySelectorAll('details[open]'),d=>d.dataset.avKey),anchor:atAnchor()});
function resume(s){
 ({focusId,pos,filter,query,lang,limit,scroll}=s);build(s.picked,s);
}
// Explicit cross-references win. Otherwise open the inscription that matched the search.
function pickRef(p,key){return sourceKeyBD(p,db.F,query,key)}
function activate(z,k,record=true){
 if(!db.P[z])return;
 if(record){trail.push(snap());if(trail.length>30)trail.shift()}
 box.toggleAttribute('data-history',!!trail.length);focusId=z;pos=pickRef(db.P[z],k);box.setAttribute('data-picked','');
 box.querySelectorAll('[data-row]').forEach(b=>b.setAttribute('aria-current',String(b.dataset.row===z)));
 detail(null,true);one('.atPaper').scrollTop=0;one('h2')?.focus({preventScroll:true})
}
function back(){if(trail.length){resume(trail.pop());(box.hasAttribute('data-picked')?one('h2'):one('[aria-current=true]')||one('input'))?.focus({preventScroll:true})}
 else if(phone.matches&&box.hasAttribute('data-picked')&&one('input')){box.removeAttribute('data-picked');one('.atList').scrollTop=scroll;one('input').focus({preventScroll:true})}else finish()}
function finish(){
 const prior=history.state?.stAtlas?.token;
 if(prior){
   try{sessionStorage.removeItem('atlasLinkAT:'+prior)}catch{}
   history.replaceState({...history.state,stAtlas:null},'',location.href)
 }
 sourceAV().hints?.reset();if(box.open)box.close();root.classList.remove('spiritActiveAT');opener?.focus?.({preventScroll:true});if(stand)document.getElementById('enterAT')?.focus()}
function caption(p){const v=p.v;return (lang?ja[v]||v:v)}
function items(){
 const a=one('.atList'),pool=db.query(query,filter);
 a.innerHTML=(filter?'<button data-cmd="clear">'+t('检索全部神名','すべての神名を検索')+'</button>':'')+pool.slice(0,limit).map(z=>{
 const p=db.P[z],source=db.F[pickRef(p,filter)];return '<button data-row="'+z+'" aria-current="'+(z===focusId)+'"><span>'+h(p.n)+'</span><small>'+h([atRole(p),source?.h||p.w[lang],source&&source.v+t('册 ','冊 ')+source.p+t('页','頁')].filter(Boolean).join(' · '))+'</small></button>'
 }).join('')+(pool.length>limit?'<button data-cmd="more">'+t('继续浏览','続きを表示')+'</button>':'')+(pool.length?'':'<p>'+t('未找到相符的称谓。','該当する呼称がありません。')+'</p>');
 return pool
}
function build(pick=false,snapshot=null,defer=false){
 box.lang=t('zh','ja');box.toggleAttribute('data-picked',pick);box.toggleAttribute('data-history',!!trail.length);
 box.innerHTML='<div class="atTop"><button class="atBack" data-cmd="back" aria-label="'+t('返回','戻る')+'"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M14 5 7 12l7 7"/></svg></button><h1 id="atTitle">'+t('神名与职司','神名と職掌')+'</h1><button type="button" data-cmd="lang" aria-label="'+t('切换到日语','中国語に切り替える')+'"><span lang="'+t('ja','zh')+'"><svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true"><circle cx="10" cy="10" r="8"/><ellipse cx="10" cy="10" rx="3.6" ry="8"/><path d="M2 10h16"/></svg>'+t('日本語','中文')+'</span></button><button data-cmd="close" aria-label="'+t('关闭','閉じる')+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 5 19 19M5 19 19 5"/></svg></button></div><div class="atBody"><div class="atLeft"><form class="atForm" role="search"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M12 12L18 18"/></svg><input type="search" autocomplete="off" enterkeyhint="search" aria-label="'+t('神名、职司或符名','神名・職掌・符名')+'" placeholder="'+t('神名、职司或符名','神名・職掌・符名')+'"></form><div class="atList"></div></div><div class="atPaper"></div></div>';
 const input=one('input');input.value=query;
 const choose=()=>{if(!db){waitingForPick=true;return}const hits=db.query(query,filter);if(hits.length)activate(hits[0],filter)};
 input.oninput=e=>{
   if(e.isComposing)return;
   query=input.value;limit=40;focusId=pos='';scroll=0;trail=[];waitingForPick=false;
   box.removeAttribute('data-history');
   if(db)refresh(null,true);else sourceAV().hints?.query(query,filter)
 };
 input.oncompositionstart=()=>sourceAV().hints?.reset();input.oncompositionend=()=>input.oninput({});one('form').onsubmit=e=>{e.preventDefault();choose()};
 if(!defer&&db)refresh(snapshot);
 else{
   one('.atList').setAttribute('aria-busy','true');
   one('.atList').innerHTML='<p role="status">'+t('正在载入索引…','索引を読み込んでいます…')+'</p>'
 }
}
let waitingForPick=false;
function refresh(snapshot=null,typing=false){
 one('.atList').removeAttribute('aria-busy');
 const hits=items();
 if(!box.hasAttribute('data-picked'))sourceAV().hints?.query(query,filter,!typing);
 if(!focusId)focusId=hits[0]||'';
 if(focusId)one('[data-row="'+focusId+'"]')?.setAttribute('aria-current','true');
 one('.atList').scrollTop=scroll;
 one('.atPaper').scrollTop=0;
 detail(snapshot,!!(box.hasAttribute('data-picked')&&phone.matches))
}
function relation(from,to,word,wordJa){
 const lower=from===focusId;
 const roles={
 '部领三十六将':['所领 · 三十六将','主帅','配下の三十六将','主帥'],
 '北帝下将':['本法所领','本法所隶','本法の配下','本法の上位神'],
 '受制于宗元帝':['受命者','奉其命','命を受ける','命を下す'],
 '本条发敕':['受命者','发令者','命を受ける','命を下す'],
 '主帅与副帅':['副帅','主帅','副帥','主帥'],
 '使者传敕，玄坛奉命':['奉命者','发敕者','命を受ける','勅命を下す'],
 '本法的主法与主帅':['主帅','主法','主帥','主法'],
 '副将栏所列':['副将','主帅','副将','主将'],
 '同方亚将':['亚将','同方使者','亜将','同方位の使者'],
 '部领其兵马':['领此将兵马','统兵使者','この将の兵を率いる','兵を率いる使者'],
 '正副并列':['副元帅','元帅','副元帥','元帥'],
 '门下二将':['门下将领','所隶','門下の将','仕える元帥'],
 '拟请委遣':['奏请遣此神','受请委遣的官署','派遣を請う神','派遣を請われる官署'],
 '胃神領衆聖':['所领','统领','率いる対象','率いる神']
 };
 if(roles[word])return roles[word][(lang?2:0)+(lower?0:1)];

 return t(word,wordJa)
}
// Codex · AV · 2027-01-01 JST. A visual or textual witness stays inside the entry.
const picturesFor=k=>[];
function outRef(label,link){
 if(!/^https:\/\//.test(link))return '';
 return '<a class="atOut" rel="noopener noreferrer" target="_blank" href="'+h(link)+'">'+h(label)+' <svg aria-hidden="true" width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor"><path d="M3 11 11 3M4 3h7v7"/></svg></a>'
}
function mention(p,txt){
 const chars=Array.from(txt||'');let name=norm(p.n);
 if(!name||!txt)return h(txt);
 const indices=[];let val='';
 chars.forEach((c,n)=>{const a=norm(c);if(a&&c!=='／'){val+=a;for(const ch of a)indices.push(n)}});
 const i=val.indexOf(name);
 if(i<0)return h(txt);
 const begin=indices[i],end=indices[i+[...name].length-1]+1;
 return h(chars.slice(0,begin).join(''))+'<mark>'+h(chars.slice(begin,end).join(''))+'</mark>'+h(chars.slice(end).join(''))
}
function atRole(p){
 const r=p.r||'';
 return (!r||p.n===r||p.n.endsWith(r)||/符$|^将班$|^跨列$|^題名$|^勑召$|^原注$|^分图/.test(r))?'':r
}
function placeLabel(p,k){
 const m=db.F[k]; return m?'《'+m.b+'》'+m.j+' · '+m.v+t('册 ','冊 ')+m.p+t('页','頁'):''
}
function atChoice(p,k){
 const m=db.F[k],n=k.split('@')[1],brief=m.line||m.q||m.la||m.h;
 return '<button data-spot="'+k+'" aria-pressed="'+(k===pos)+'"><span>'+h(m.h)+'</span><small>'+h(m.j)+(n?' · '+t('分图 ','分図 ')+n:' · '+t('整道符','符の全体'))+'</small>'+(n?'<span class="atQuote">'+mention(p,brief)+'</span>':'')+'</button>'
}
function atSourceList(p){
 const seen=new Set(),out=[];
 function add(label,link,note){
  const id=link+' '+(note||'');if(!link||seen.has(id))return;seen.add(id);
  const a=outRef(label,link);if(a)out.push('<div>'+(note?'<p>'+h(note)+'</p>':'')+a+'</div>')
 }
 if(p.bio)add(p.bio[2],p.bio[3]);
 add(p.s,p.u);for(const s of p.studies||[])add(s[0],s[1],s[2+lang]);
 return out.length?'<details class="atLit" data-av-key="sources"><summary>'+t('原典与研究','原典と研究')+'</summary>'+out.join('')+'</details>':''
}
// Network completion must never replace the search field or draw an older pick.
// Start the selected source only. Ordinary navigation never depends on a speculative request.
const plateGroupsBD=[["S03-1000-1d6fa9","7b251514ccde267f"],["S03-1037-62c2a4","ba740e68979010ae"],["S03-795-b22428","2d1cba60047624ed"],["S03-820-b6b1c7","f5f7da919a88a7b0"],["S03-986-daa4d9","81d3007d7bffa6b4"],["S04-026-7fbad7","d7199a1cad31f9db"],["S04-060-85c3eb","935c747e9ec498ed"],["S04-095-e169a9","e6c2cfb9cf9ccd42"],["S08-306-971c86","ba04e26771d841ce"],["S08-396-110f5d","43859d9778219142"],["S08-470-377cac","5c363e0ded4fac22"],["S10-214-64b815","18c85fc8ca4433e9"],["S10-616-7df92e","99808e1e169a9217"],["S10-622-7175ef","4d2bf8199618e397"],["S10-635-8147d0","0a494692944a28f8"],["S10-648-511cbc","5da8929aba10878b"],["S10-730-1f16cf","431fd9712a3416d4"],["S26-1010-15c247","f4fdebcd13075b5a"],["S26-760-eeed02","2b9d1beb3aa9dc14"],["S26-816-ae7bfd","43569c46ddd004ff"],["S26-824-b887cb","31f01ee2fc57c5f8"],["S26-832-b0c06b","5ce159f78744d04c"],["S26-856-f8b7cc","2cf84a0dd33dd343"],["S26-934-bf9f4a","0e6ba8bb064adad6"],["S28-607-777ab1","c18c2fb250ced705"],["S28-641-304af3","7eb837c2e3541191"],["S29-142-9ec2a2","9fbe6caffa464745"],["S29-308-e69074","fba24760efc05f11"],["S29-310-496cc9","580a361ff5e4e307"],["S29-441-9a9583","f51f2467efbce328"],["S29-528-899373","7096c10b0845b4ed"],["S29-530-148b71","4d03ccec61f59b9a"],["S29-571-77d40e","c8ea03e169039801"],["S29-573-899cc9","2f7e38e803755d09"],["S29-811-05ba85","c82c67adc7b43867"],["S29-818-72196c","6ae412974746c186"],["S29-820-865717","a0bf85b2f5eef720"],["S30-024-51d5f2","ff0d19e00e0b803f"],["S30-028-c7692d","d94d53c4e013bf9c"],["S30-032-0c8944","3ebd1f65352e840f"],["S30-034-6d8df8","10380e5c84839396"],["S30-037-8dff06","22ae110e77eaa69f"],["S30-243-a49e91","2514d41e3393b121"],["S30-391-3c7483","791af29826bc34c8"],["S30-461-32773a","0c43e3eb7946e508"],["S30-748-542577","15a7a3c68a8aa680"],["S30-784-9d042c","50305c02e9e03846"],["S31-032-849355","f49b9e85049e5ab8"],["S31-115-7ab79b","8d6284f825a0e787"],["S31-153-f2314c","a83b526a2a41a806"],["S31-161-aabbe3","910b41def5cc1694"],["S31-188-ac786e","1bb6044dca48e183"],["S31-195-0f9f96","e669dd612f551e55"],["S31-714-8e7038","64021bedf9a17a01"],["S32-061-a0cc0e","d2f5c0a91321cb35"],["S32-063-161e84","650ea7bb501eea18"],["S32-066-034db3","c6bb2c8af3a2e843"],["S32-068-575d9a","69a86844d9dd990d"],["S32-069-1b9b53","00918f19d5c32c0f"],["S32-080-9fdf88","a88b193073609c33"]];
function warmGroupBD(part){
 const language=(box?.open?lang:getLang())?'ja':'zh';
 const page=url(plateTargetBD('',language,root.dataset.draft55));
 beginSourceBD(part,page)
}
function warmKeyBD(ref){
 if(ref)warmGroupBD(plateFileBC(ref.split('@')[0]))
}
function plateFileBC(id){
 if(!/^S\d+-\d+-[0-9a-f]{6}$/.test(id||''))return '';
 const map=plateGroupsBD;
 let lo=0,hi=map.length;
 while(lo<hi){const m=lo+hi>>1;if(map[m][0]<=id)lo=m+1;else hi=m}
 return lo?'plates/'+map[lo-1][1]+'.json':''
}
let plateDelayBC;
function preparePlateBB(a){
 if(a&&box?.open&&a.isConnected)beginSourceBD(plateFileBC(a.dataset.plate.split('@')[0]),a.href)
}
// In WebKit a document change can lose pending fetches. Keep only the
// requested reader and group in the narrow catalogue worker's scope.
function bridgeBD(){
 try{
   if(isPlate||!window.isSecureContext||!navigator.serviceWorker||!window.caches||
      document.createElement('link').relList.supports?.('prefetch'))return;
   const net=navigator.connection||{};
   if(document.hidden||navigator.onLine===false||net.saveData||/2g/.test(net.effectiveType||'')||
      matchMedia('(prefers-reduced-data: reduce)').matches)return;
   const book=sourceAV();
   if(!book.readerBridgeBC){
     const scope=url('scatter/'),scriptURL=url('scatter/source-sw.js?v=bd');
     book.readerBridgeBC=navigator.serviceWorker.register(scriptURL,{scope}).then(reg=>{
       book.plateRegistrationBD=reg;
       return caches.open('scatter-read-v1:'+scope)
     }).catch(()=>null)
   }
   return book.readerBridgeBC
 }catch{}
}
function beginSourceBD(part,href){
 if(!part||document.hidden||navigator.onLine===false||typeof fetch!=='function')return;
 const net=navigator.connection||{};
 if(net.saveData||/2g/.test(net.effectiveType||'')||matchMedia('(prefers-reduced-data: reduce)').matches)return;
 const target=new URL(href);target.hash='';
 if(target.origin!==location.origin||!/^https?:$/.test(target.protocol))return;
 const shared=sourceAV(),cache=shared.plateLoadsBC||(shared.plateLoadsBC=new Map());
 // Some engines discard the entire HTTP cache at a document boundary.
 // In those engines prime only public, versioned reader files under a narrow scope.
 const store=bridgeBD();
 function warm(href){
   const hit=cache.get(href),now=Date.now();
   // The worker has its own bounded cache and de-duplicates live jobs.
   // A transient failure or a full worker queue must allow a new hint.
   if(hit&&now-hit<(shared.plateRegistrationBD?.active?280:180000))return;
   if(cache.size>24)cache.delete(cache.keys().next().value);
   cache.set(href,now);
   const worker=shared.plateRegistrationBD?.active;
   if(worker?.state==='activated'&&worker.scriptURL===url('scatter/source-sw.js?v=bd')){
     try{worker.postMessage({atlasPlateBD:href});return}catch{}
   }
   fetch(href,{credentials:'include',priority:'low',keepalive:true}).then(async r=>{
     if(!r.ok||r.redirected)throw Error('preload');
     const jar=store&&await store;
     if(!jar||/no-store/.test(r.headers.get('cache-control')||''))return r.arrayBuffer();
     await jar.put(href,r);
     const keys=await jar.keys();
     for(const k of keys.slice(0,Math.max(0,keys.length-12)))await jar.delete(k)
   }).catch(()=>{if(cache.get(href)===now)cache.delete(href)})
 }
 warm(url('scatter/'+part));
 // The catalogue is already active when opening a second person from a source.
 if(isPlate)return;
 warm(target.href);


}
function queuePlateBC(){
 clearTimeout(plateDelayBC);
 const a=one('.atSpot a[data-plate]');if(!a)return;
 const picked=box.hasAttribute('data-picked');
 if(!picked&&(phone.matches||(!query.trim()&&!filter)))return;
 const stamp=opening,id=focusId;
 plateDelayBC=setTimeout(()=>{
   if(stamp===opening&&id===focusId&&a===one('.atSpot a[data-plate]'))preparePlateBB(a)
 },picked?90:460)
}
 function detail(snapshot=null,focus=false){
 const ticket=++turn,view=one('.atPaper'),id=focusId,stamp=opening;
 view.removeAttribute('aria-busy');
 if(!db||!box.open)return;
 if(phone.matches&&!box.hasAttribute('data-picked')){view.replaceChildren();return}
 const current=()=>ticket===turn&&stamp===opening&&box.open&&view===one('.atPaper')&&id===focusId;
 if(id&&box.hasAttribute('data-picked')){
   sourceAV().hints?.reset();
   const selected=db.P[id].k.includes(pos)?pos:pickRef(db.P[id],filter);
   queueMicrotask(()=>{if(current()&&pos===selected)warmKeyBD(selected)})
 }
 const render=()=>{
   if(!current())return;
   view.removeAttribute('aria-busy');
   view.toggleAttribute("data-restoring",!!snapshot);
   paintDetail();
   if(snapshot){
     const s=snapshot;
      const paper=one('.atPaper'),tray=one('.atTray');if(tray)tray.scrollLeft=s.left||0;
 for(const a of box.querySelectorAll('details[data-av-key]'))a.open=(s.expanded||[]).includes(a.dataset.avKey);
 paper.scrollTop=s.y||0;
 if(s.anchor&&s.y>0){const a=paper.querySelectorAll('h2,.atBio,.atScene,.atPrint>h3,[data-spot],.atRef,figure,.atFull>summary,.atFull li,.atLinks,article,.atLine,.atLit')[s.anchor[0]];
 if(a&&a.getBoundingClientRect().height>0)paper.scrollTop+=a.getBoundingClientRect().top-paper.getBoundingClientRect().top-s.anchor[1]}


   }
   if(focus&&document.activeElement!==one('input'))one('h2')?.focus({preventScroll:true})
 };
 if(!id||mini.ready(id)){render();return}
 if(!db.P[id].k.includes(pos))pos=pickRef(db.P[id],filter);
 view.setAttribute('aria-busy','true');
 const name=el('p',{className:'muted',role:'status',textContent:db.P[id].n+' · '+t('正在载入资料…','資料を読み込んでいます…')});
 view.replaceChildren(name);
 const fetchDetail=()=>{
   if(!current())return;
   mini.ensure(id,'high',!(focus||snapshot||box.hasAttribute('data-picked'))).then(render,()=>{
     if(!current())return;
     view.removeAttribute('aria-busy');
     name.textContent=t('资料没能载入。','資料を読み込めませんでした。');
     const retry=el('button',{type:'button',textContent:t('重试','再試行')});
     retry.onclick=()=>detail(snapshot,true);view.append(retry)
   })
 };
 // Keep a deliberate pick immediate. Let the search hints coalesce previews.
 if(focus||snapshot||box.hasAttribute('data-picked'))fetchDetail();else setTimeout(fetchDetail,125)
}
function syncWidth(){
 if(!db||!box?.open||box.hasAttribute('data-picked'))return;
 detail()
}
if(phone.addEventListener)phone.addEventListener('change',syncWidth);else phone.addListener(syncWidth);
function paintDetail(){
 const {P,F,L}=db,p=P[focusId],main=one('.atPaper');
 if(!p){main.innerHTML='<p class=muted>'+t('没有找到对应条目。试试神名、职司或符名。','該当項目がありません。神名・職掌・符名で検索できます。')+'</p>';return}
 if(!p.k.includes(pos))pos=pickRef(p,filter);
 const rel=L.filter(x=>x[0]===focusId||x[1]===focusId),seen=new Set();
 function person(z,tag,k=''){
  if(!P[z]||seen.has(z))return '';seen.add(z);
  return '<button data-id="'+z+'" data-ref="'+h(k||'')+'"><span>'+h(P[z].n)+'</span><small>'+h(tag)+'</small></button>'
 }
 const ties=rel.map(([a,b,cn,jp,k])=>{
  let z=a===focusId?b:a,txt=relation(a,b,cn,jp);
  if(z.startsWith('au-tp-')&&P[z].r&&P[z].r!=='三十六將')txt=P[z].r;
  if(cn==='卷二百二十六的主将与副将')txt=a===focusId?t('副将 · 卷二百二十六','副将・巻二百二十六'):t('主将 · 卷二百二十六','主将・巻二百二十六');
  return person(z,txt,k)
 }).join('');
 const role=atRole(p),scene=p.scene,lead=p.bio?.[lang]||'';
 const reading=(p.readings||[]).map(v=>'<article><h4>'+h(v[lang])+'</h4>'+(v[2]?'<blockquote lang="zh-Hant">'+mention(p,v[2])+'</blockquote>':'')+'<p>'+h(v[3+lang])+'</p>'+outRef(t('查原文','原文を開く'),v[5])+'</article>').join('');
 const related=p.k.length?'<section class="atPrint"><h3>'+t('出现的符与原文','符と本文')+'</h3>'+(p.k.length>1?'<div class="atTray">'+p.k.map(k=>atChoice(p,k)).join('')+'</div>':'')+'<div class="atSpot" aria-live="polite"></div></section>':'';
 const note=p.caveat?'<p class="muted">'+h(p.caveat[lang])+'</p>':'';
 main.innerHTML='<div><h2 tabindex="-1">'+h(p.n)+(role?'<span>'+h(role)+'</span>':'')+'</h2><section class="atBio"><p>'+h(lead)+'</p>'+note+'</section>'+
 (scene?'<section class="atScene"><h3>'+h(scene[lang])+'</h3><p>'+h(scene[lang+2])+'</p></section>':'')+related+
 (reading?'<section class="atChapters"><h3>'+t('原书中的记载','原典に見る姿')+'</h3>'+reading+'</section>':'')+
 (ties?'<section><h3>'+t('相关神明与职司','ゆかりの神々と役割')+'</h3><div class="atLine">'+ties+'</div></section>':'')+
 atSourceList(p)+'</div>';
 if(p.k.length)spot(pos)
}


// Record page numbers as a range unless the specific fragment has been checked.
const monthlyPages={'S30-023-a39520@8':41,'S30-025-528649@5':50,'S10-616-7df92e@5':12};
function printedPages(k,m){
 if(!m.u||!/^https:\/\//.test(m.u))return '';
 const page=monthlyPages[k],pages=page?[page]:m.pp||[];
 const hint=page?t('明刊影像','明刊本の画像'):t('明刊相关页','明刊本の関連頁');
 const base=m.u.split('#')[0];
 return pages.map(n=>'<a target="_blank" rel="noopener noreferrer" href="'+h(base+'#page='+n)+'">'+hint+' '+Number(n)+' ↗</a>').join('')
}
function spot(k){
 const p=db.P[focusId],m=db.F[k],part=k.split('@')[1],img=picturesFor(k),
 link=url(db.target(k,t('zh','ja'),root.dataset.draft55)),old=one('.atSpot'),was=old?.querySelector?.('.atFull')?.open;
 pos=k;
 box.querySelectorAll('[data-spot]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.spot===k)));
 const fig=img.map((u,i)=>u?'<div><img alt="'+h(i?m.la:m.h)+'" src="'+h(u)+'"><small>'+h(i?t('分图 ','分図 ')+part:m.h)+'</small></div>':'').join('');
 const full=m.full||[],showName=part&&norm(m.la).includes(norm(p.n))&&!norm(m.q).includes(norm(p.n));
 const at=part?'<span>'+t('分图 ','分図 ')+h(part)+'</span>':'';
 const certainty=p.c||p.v==='次序推定'||focusId==='shen-37'||focusId==='shen-32';
 const head='<h4>'+mention(p,m.h)+'</h4><small>'+h(placeLabel(p,k))+(part?' · ':'')+at+'</small>';
 let line=part&&m.q?'<blockquote lang="zh-Hant">'+mention(p,m.q)+'</blockquote>':'';
 const explain=focusId==='white-snake'?t('圈内题名','円内の名'):t('分图标注','分図の注記');
 if(showName||part&&!m.q&&m.la)line='<div class="atInscription"><small>'+explain+'</small> '+mention(p,m.la)+'</div>'+line;
 if(part&&m.line&&norm(m.line)!==norm(m.q))line+='<p class="atJoin"><small>'+t('与相邻文字连读','前後を含む本文')+'</small>　'+mention(p,m.line)+'</p>';
 if(certainty)line+='<small class="atScope">'+t('卷中职名与符题的对应为推定。','巻中の呼称と符の対応は推定。')+'</small>';
 const selected=new Set(p.k.filter(x=>x.startsWith(k.split('@')[0]+'@')).map(x=>x.split('@')[1]));
 const entries=full.map(([n,q,lab,pg])=>{
  const hot=part===String(n),paired=selected.has(String(n)),qv=q?mention(p,q):'<small>'+t('无附文','注なし')+'</small>';
  return '<li'+(hot?' aria-current="true"':'')+(paired?' class="atMention"':'')+'><small>'+h(n)+(pg&&pg!==m.p?'<br>'+h(pg)+t('页','頁'):'')+'</small><div lang="zh-Hant">'+(hot&&showName?'<div>'+mention(p,m.la)+'</div>':'')+qv+'</div></li>'
 }).join('');
 const all=entries?'<details class="atFull" data-av-key="full"'+(was?' open':'')+'><summary>'+t('展开本符全部附文','符の注をすべて読む')+'</summary><ol>'+entries+'</ol></details>':'';
 const primary=part?t('在聚散图录中打开分图 ','聚散図録で分図を開く ')+h(part):t('在聚散图录中打开整符','聚散図録で符全体を開く');
 const ref='<a data-plate="'+k+'" href="'+h(link)+'">'+primary+'</a>';
 old.innerHTML='<div class="atRef">'+head+'</div>'+(fig?'<figure class="atSheet">'+fig+'</figure>':'')+line+all+'<div class="atLinks">'+ref+printedPages(k,m)+'</div>'
 queuePlateBC()
}


let opening=0;
async function openAT(q='',k='',state=null){
 const ticket=++opening;
 if(!box){
  box=el('dialog',{id:'spiritAT'});box.setAttribute('aria-labelledby','atTitle');box.setAttribute('data-fixed9','');document.body.append(box);
  box.addEventListener('cancel',e=>{e.preventDefault();back()});
  window.addEventListener('keydown',e=>{if(box.open&&e.key==='Escape'&&!e.isComposing&&e.keyCode!==229){e.stopImmediatePropagation();e.preventDefault();back()}},true);
  box.addEventListener('keydown',e=>e.stopPropagation());
  let hover;
  const hint=e=>{
    const a=e.target.closest('a[data-plate]');
    if(a&&e.type==='pointerover'&&e.pointerType==='mouse')preparePlateBB(a);
    const row=e.target.closest('[data-row],[data-id]');
    if(!row)return;
    const id=row.dataset.row||row.dataset.id;
    clearTimeout(hover);
    if(e.type==='pointerdown'||(e.type==='focusin'&&row.matches(':focus-visible')))sourceAV().hints?.intent(id,query,row.dataset.ref||filter);
    else if(e.pointerType==='mouse')hover=setTimeout(()=>{
      if(box.open&&row.isConnected&&row.matches(':hover'))sourceAV().hints?.intent(id,query,row.dataset.ref||filter)
    },100)
  };
  for(const type of ['pointerover','focusin','pointerdown'])box.addEventListener(type,hint);
  box.addEventListener('click',e=>{
   e.stopPropagation();
   if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)finish();return}
   const b=e.target.closest('a,button');if(!b)return;
   const {id,cmd,row,ref,spot:key,plate}=b.dataset;
   if(row||id)return activate(row||id,ref||filter);
   if(key){spot(key);const a=one('.atSpot'),paper=one('.atPaper'),y=a.getBoundingClientRect().top-paper.getBoundingClientRect().top;
 if(y>paper.clientHeight*.56)paper.scrollTo({top:paper.scrollTop+y-Math.min(84,paper.clientHeight*.25),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return}
   if(plate){
       clearTimeout(plateDelayBC);
     if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     try{
       const link=new URL(b.href),token=crypto.getRandomValues(new Uint32Array(2)).join('-');
       // Keep the document URL cacheable. Only the destination tab
       // needs the return token and restores it before its reader runs.
       const dest=new URLSearchParams(link.hash.slice(1));
       dest.set('fromAT',token);link.hash=dest.toString();
       const prior=history.state?.stAtlas?.token;
       if(prior)sessionStorage.removeItem('atlasLinkAT:'+prior);
       sessionStorage.setItem('atlasLinkAT:'+token,link.origin+link.pathname);
       history.replaceState({...history.state,stAtlas:{view:snap(),trail,token}},'',location.href);
       b.href=link.href
     }catch{}
     return
   }
   if(cmd==='lang'){const s=snap();s.lang=1-lang;trail.forEach(x=>x.lang=s.lang);resume(s);one('[data-cmd=lang]').focus()}
   if(cmd==='clear'){filter='';query='';focusId=pos='';limit=40;scroll=0;trail=[];build();one('input').focus()}
   if(cmd==='more'){const n=limit;limit+=40;items();box.querySelectorAll('[data-row]')[n]?.focus({preventScroll:true})}
   if(cmd==='back')back();
   if(cmd==='close')finish()
  })
 }
 opener=document.activeElement;lang=getLang();trail=[];filter=k;query=q;limit=40;scroll=0;focusId=pos='';
 const style=el('link',{rel:'stylesheet',href:url('spirits-at.css?v=av1')});
 if(!document.getElementById('atCss')){style.id='atCss';document.head.append(style)}
 waitingForPick=false;
 bridgeBD();
 const initialQuery=query;
 build(false,null,true);

 if(!box.open){
   // Both ends must opt out of a snapshot for an asynchronously loaded reader.
   // Keep native transitions in the rest of the site.
   const docList=[document];
   try{if(parent!==window&&parent.document)docList.push(parent.document)}catch{}
   const styles=docList.map(doc=>{
     const tag=doc.createElement('style');
     tag.textContent='@view-transition{navigation:none}';
     doc.head.append(tag);return tag
   });
   const clear=()=>{styles.forEach(style=>style.remove());window.removeEventListener('pagehide',clear)};
   box.addEventListener('close',clear,{once:true});
   window.addEventListener('pagehide',clear,{once:true});
   box.showModal();root.classList.add('spiritActiveAT')
 }
 const input=one('input');
 if(!phone.matches)input.focus({preventScroll:true});
 else one('[data-cmd=close]')?.focus({preventScroll:true});
 async function ready(){
   try{await data()}catch{
     if(ticket!==opening||!box.open)return;
     const list=one('.atList');
     list.removeAttribute('aria-busy');
     const retry=el('button',{type:'button',textContent:t('索引未能载入，点击重试','索引を再読み込み')});
     retry.onclick=()=>{retry.disabled=true;ready()};
     list.replaceChildren(retry);
     return
   }
   if(ticket!==opening||!box.open)return;
   const untouched=one('input').value===initialQuery&&filter===k;
   if(untouched&&state?.view&&(!state.view.focusId||db.P[state.view.focusId])){trail=state.trail||[];resume(state.view);return}
   const hits=db.query(query,filter),direct=stand?(script.dataset.atPerson||new URLSearchParams(location.search).get('person')):'';
   if(untouched&&direct&&Object.hasOwn(db.P,direct)&&!q&&!k){focusId=direct;pos=db.P[direct].k[0]||''}
   if(waitingForPick&&hits.length){waitingForPick=false;refresh();activate(hits[0],filter);return}
   const pick=!!focusId||!!(untouched&&(q||k)&&hits.length===1);
   box.toggleAttribute('data-picked',pick);
   refresh()
 }
 return ready()
}
function create(label,cls,action){
 const b=el('button',{type:'button',className:cls,textContent:label});b.setAttribute('data-fixed9','');
 b.onclick=e=>{e.stopImmediatePropagation();e.preventDefault();action()};return b
}
function restore(){
 const state=history.state?.stAtlas;
 if(state){
   // Back then forward still needs the same return state.
   if(!box?.open)openAT('','',state);else{trail=state.trail;resume(state.view)}return true}
}
const title=()=>getLang()?'神名と職掌':'神名与职司';
if(stand){
 const btn=document.getElementById('enterAT');btn.onclick=()=>openAT();if(!restore())openAT(new URLSearchParams(location.search).get('q')||'')
}else if(isPlate){
 const app=document.getElementById('app'),linked=new Set('S03-1000-1d6fa9 S03-1000-7922e7 S03-1000-b20d1a S03-1000-b20d1a@1 S03-1000-e3c56e S03-1000-f3e759 S03-1001-066a04 S03-1001-223722 S03-1001-7a82c5 S03-1001-acc802 S03-1001-afec07 S03-1001-d6b476 S03-1002-849e2a S03-1002-cdeec4 S03-1002-e7c479 S03-1027-a9f670@1 S03-1027-a9f670@2 S03-1027-a9f670@3 S03-1027-a9f670@4 S03-1029-e6dada S03-1030-f06fda S03-1037-5588c5@8 S03-1037-5588c5@9 S03-696-c4959e@2 S03-696-c4959e@3 S03-697-1b0d03@1 S03-697-1b0d03@2 S03-697-1b0d03@3 S03-697-1b0d03@4 S03-697-30a8b9@1 S03-697-30a8b9@2 S03-697-30a8b9@3 S03-697-30a8b9@4 S03-697-30a8b9@5 S03-697-30a8b9@6 S03-795-b22428@6 S03-795-db071d@5 S03-795-db071d@6 S03-796-128ec3@5 S03-796-128ec3@6 S03-796-44b9ed@6 S03-819-094903@4 S03-819-2aa984@4 S03-819-5c9a3f@4 S03-819-6d284c@4 S03-820-69a5f1 S03-820-b6b1c7@4 S03-820-e2cfba@1 S03-821-7b8134@1 S03-943-607182@1 S03-943-607182@4 S03-943-607182@5 S03-943-607182@7 S03-949-7857ab S03-949-7857ab@1 S03-986-2178a2@1 S03-986-2178a2@2 S03-986-f4b5a7@1 S03-986-f4b5a7@3 S03-987-a44b9c@4 S03-987-a44b9c@5 S03-987-b49d88@3 S04-025-6be449 S04-025-6be449@4 S04-025-6be449@5 S04-025-6be449@6 S04-025-6be449@7 S04-025-6be449@9 S04-025-77e41a S04-025-7e94e5@1 S04-025-7e94e5@2 S04-025-87cd17@1 S04-025-87cd17@2 S04-026-59627a@1 S04-026-59627a@12 S04-026-59627a@14 S04-026-59627a@2 S04-026-59627a@3 S04-026-59627a@4 S04-048-613728@1 S04-054-769d81@1 S04-054-769d81@10 S04-054-769d81@2 S04-054-769d81@6 S04-054-769d81@7 S04-054-769d81@8 S04-054-769d81@9 S04-075-d9671e S04-076-49ba97 S04-076-49ba97@2 S04-076-a6a79d@3 S04-076-a6a79d@4 S04-076-a6a79d@5 S04-076-a6a79d@7 S04-076-a6a79d@9 S04-076-a775e7 S04-076-dd6a8e@5 S04-093-19114a@1 S04-093-4b7fe2@1 S04-093-4b7fe2@2 S04-093-5bd58b@1 S04-093-de21a6@5 S04-093-de21a6@6 S04-093-de21a6@7 S04-093-de21a6@8 S04-093-de21a6@9 S04-095-076da2@2 S04-095-42b3a8@2 S04-095-42b3a8@3 S04-095-e169a9@2 S04-095-e169a9@3 S04-095-e169a9@6 S04-108-ecadf0@1 S04-108-ecadf0@3 S04-108-ecadf0@5 S04-108-ecadf0@7 S04-108-ecadf0@9 S04-109-6a77d8@1 S04-109-6a77d8@10 S04-109-6a77d8@11 S04-109-6a77d8@2 S04-109-6a77d8@3 S04-109-6a77d8@4 S04-109-6a77d8@5 S04-109-bb66d4 S04-109-bb66d4@1 S04-109-bb66d4@11 S04-109-bb66d4@12 S04-109-bb66d4@2 S04-109-bb66d4@3 S04-109-bb66d4@4 S04-109-bb66d4@9 S04-110-065ee9@1 S08-306-971c86@1 S08-306-971c86@2 S08-306-971c86@3 S08-306-971c86@6 S08-306-ef8f6b@1 S08-306-ef8f6b@4 S08-306-ef8f6b@5 S08-307-924d94@13 S08-307-924d94@15 S08-307-924d94@3 S08-307-924d94@4 S08-308-976527@2 S08-308-976527@8 S08-308-976527@9 S08-308-f08078@1 S08-308-f08078@2 S08-326-04786f S08-327-2c9c4a S08-329-050885 S08-329-758db6 S08-329-903cce S08-330-19ae33 S08-330-48c8df S08-401-f66b14 S08-402-028768 S08-402-49d807 S08-402-64f12a S08-402-80bb01 S08-402-b40d01 S08-402-bdd833 S08-402-cbbff0 S08-402-e5d071 S08-402-e803d3 S08-402-e81933 S08-402-e88f25 S08-402-ec2d61 S08-417-941863@6 S08-417-dd75c8@10 S08-417-dd75c8@8 S08-423-aee157@17 S08-431-d45031@1 S08-431-d45031@5 S08-431-d45031@9 S08-444-df468d@1 S08-444-df468d@6 S08-445-4ac312@1 S08-445-4ac312@2 S08-445-4ac312@3 S08-445-4ac312@7 S08-445-4ac312@8 S08-445-8f4ed1@1 S08-445-8f4ed1@2 S08-445-8f4ed1@3 S08-445-f2261f@20 S08-445-f2261f@21 S08-445-f2261f@3 S08-461-10d496@5 S08-468-00b1e3@3 S08-468-edbbdc@1 S08-469-61410b@1 S08-469-61410b@3 S08-469-fa8a5d@1 S08-473-02d4f5@8 S08-479-1ea709@1 S08-582-454de1@3 S08-582-5534e4@3 S08-582-5534e4@4 S08-584-859be1@1 S08-584-859be1@2 S08-584-c69d05@1 S08-584-c69d05@2 S08-584-c69d05@4 S10-188-4ebc01@3 S10-197-0d9b34@1 S10-197-0d9b34@4 S10-197-0d9b34@7 S10-214-64b815@22 S10-215-5c292b@1 S10-215-5c292b@2 S10-215-5c292b@5 S10-215-a6c600@1 S10-215-a6c600@2 S10-215-a6c600@7 S10-215-c40e56 S10-215-c40e56@3 S10-215-c40e56@4 S10-215-e5aab8@1 S10-215-e5aab8@2 S10-215-e5aab8@3 S10-216-20ee19@1 S10-216-20ee19@2 S10-216-20ee19@3 S10-216-20ee19@4 S10-367-93c027@10 S10-367-93c027@8 S10-404-406d2c S10-404-406d2c@4 S10-404-406d2c@6 S10-474-a08dac S10-613-168d28@1 S10-615-66c746@19 S10-615-66c746@4 S10-615-66c746@5 S10-615-66c746@6 S10-616-7df92e S10-616-7df92e@15 S10-616-7df92e@5 S10-617-28012d@1 S10-617-808bb3 S10-617-808bb3@10 S10-617-808bb3@15 S10-617-808bb3@16 S10-617-808bb3@17 S10-617-808bb3@18 S10-617-808bb3@4 S10-617-808bb3@6 S10-617-f076a5 S10-617-f076a5@5 S10-618-58e398@1 S10-618-58e398@10 S10-618-58e398@2 S10-618-58e398@3 S10-618-58e398@4 S10-618-58e398@5 S10-618-58e398@6 S10-618-58e398@8 S10-618-fda9d4@4 S10-620-be3288@1 S10-620-be3288@10 S10-620-be3288@11 S10-620-be3288@14 S10-620-be3288@2 S10-620-be3288@22 S10-620-be3288@23 S10-620-be3288@25 S10-620-be3288@3 S10-620-be3288@5 S10-620-be3288@6 S10-622-142f12 S10-622-142f12@1 S10-622-142f12@10 S10-622-142f12@14 S10-622-142f12@15 S10-622-142f12@16 S10-622-142f12@4 S10-622-142f12@5 S10-622-142f12@6 S10-622-7175ef S10-622-7175ef@1 S10-622-7175ef@10 S10-622-7175ef@11 S10-622-7175ef@2 S10-622-7175ef@3 S10-622-7175ef@4 S10-622-7175ef@5 S10-622-7175ef@6 S10-622-7175ef@7 S10-622-7175ef@8 S10-622-7175ef@9 S10-622-9ced6f S10-622-9ced6f@1 S10-622-9ced6f@10 S10-622-9ced6f@11 S10-622-9ced6f@12 S10-622-9ced6f@2 S10-622-9ced6f@3 S10-622-9ced6f@4 S10-622-9ced6f@5 S10-622-9ced6f@6 S10-622-9ced6f@7 S10-622-9ced6f@8 S10-622-9ced6f@9 S10-623-205983 S10-624-2d9ad5 S10-624-aa7f04@10 S10-629-8da86c@2 S10-630-a75369 S10-630-a75369@3 S10-630-a75369@6 S10-630-ddefb5 S10-631-dc0b4c S10-635-8147d0@2 S10-647-1156aa S10-647-1156aa@1 S10-647-1156aa@17 S10-647-1156aa@2 S10-647-1156aa@22 S10-647-1156aa@23 S10-647-1156aa@24 S10-647-1156aa@25 S10-647-1156aa@27 S10-647-1156aa@28 S10-647-1156aa@29 S10-647-1156aa@3 S10-647-1156aa@30 S10-647-1156aa@31 S10-647-1156aa@32 S10-647-1156aa@36 S10-647-1156aa@37 S10-647-1156aa@38 S10-647-1156aa@39 S10-647-1156aa@4 S10-647-1156aa@40 S10-647-1156aa@41 S10-647-1156aa@42 S10-647-1156aa@43 S10-647-1156aa@44 S10-647-1156aa@45 S10-647-1156aa@46 S10-647-1156aa@47 S10-647-1156aa@48 S10-647-1156aa@49 S10-647-1156aa@5 S10-647-1156aa@52 S10-647-1156aa@6 S10-648-c41e70@15 S10-648-c41e70@16 S10-648-c41e70@17 S10-730-545b7d@8 S26-1000-1c0b25@1 S26-1000-1c0b25@7 S26-1010-15c247@4 S26-1010-15c247@6 S26-1010-15c247@9 S26-726-41f99f@1 S26-726-41f99f@5 S26-726-41f99f@6 S26-726-73f10d@4 S26-726-edc526@3 S26-727-6c1334 S26-727-6c1334@3 S26-727-6c1334@4 S26-731-ea959c@1 S26-731-ea959c@2 S26-731-ea959c@3 S26-731-ea959c@4 S26-731-ea959c@5 S26-731-ea959c@6 S26-731-ea959c@7 S26-731-ea959c@8 S26-755-20ed44@1 S26-755-20ed44@2 S26-755-20ed44@3 S26-755-20ed44@4 S26-755-20ed44@5 S26-755-20ed44@6 S26-755-20ed44@7 S26-755-20ed44@8 S26-755-20ed44@9 S26-759-a959a7 S26-759-a959a7@1 S26-759-a959a7@10 S26-759-a959a7@11 S26-759-a959a7@2 S26-759-a959a7@3 S26-759-a959a7@6 S26-760-3cab17 S26-760-3cab17@1 S26-760-3cab17@3 S26-760-eeed02 S26-760-eeed02@1 S26-760-eeed02@2 S26-760-eeed02@8 S26-770-e204ce S26-770-e204ce@15 S26-770-e204ce@16 S26-775-2d396b@1 S26-775-2d396b@2 S26-775-2d396b@3 S26-775-2d396b@5 S26-775-2d396b@6 S26-775-2d396b@7 S26-777-036514 S26-777-036514@4 S26-815-baaef4@1 S26-815-baaef4@2 S26-815-baaef4@3 S26-815-baaef4@4 S26-815-baaef4@5 S26-815-baaef4@6 S26-815-baaef4@7 S26-815-baaef4@8 S26-815-baaef4@9 S26-816-ae7bfd S26-816-ae7bfd@1 S26-816-ae7bfd@2 S26-816-ae7bfd@4 S26-816-c9b8e4@15 S26-816-c9b8e4@16 S26-816-c9b8e4@17 S26-816-c9b8e4@18 S26-816-c9b8e4@19 S26-816-c9b8e4@23 S26-816-c9b8e4@3 S26-817-f3e5c2@4 S26-819-aefd7c@2 S26-819-aefd7c@3 S26-819-aefd7c@4 S26-823-be0aea@1 S26-823-be0aea@2 S26-823-be0aea@3 S26-824-b887cb@10 S26-824-b887cb@12 S26-824-b887cb@13 S26-824-b887cb@14 S26-824-b887cb@3 S26-824-b887cb@4 S26-824-b887cb@5 S26-824-b887cb@9 S26-825-b04d76@10 S26-825-b04d76@11 S26-825-b04d76@12 S26-825-b04d76@2 S26-825-b04d76@5 S26-825-b04d76@6 S26-825-b04d76@9 S26-831-8bf6aa S26-831-8bf6aa@1 S26-831-dcf2b2 S26-831-dcf2b2@1 S26-832-b0c06b@1 S26-832-b0c06b@10 S26-832-b0c06b@12 S26-855-dfa0b7@2 S26-856-37042d@1 S26-856-410fea S26-856-f8b7cc@13 S26-859-e14f2e S26-859-e14f2e@1 S26-859-e14f2e@2 S26-859-e14f2e@3 S26-873-a603aa S26-873-a603aa@10 S26-873-a603aa@4 S26-873-a603aa@9 S26-882-540522 S26-882-540522@1 S26-882-540522@12 S26-882-540522@17 S26-882-540522@3 S26-882-540522@4 S26-887-4d9f2a@13 S26-887-4d9f2a@16 S26-887-4d9f2a@9 S26-904-cce46d@2 S26-904-cce46d@3 S26-904-cce46d@4 S26-904-cce46d@5 S26-918-9041c2@4 S26-934-bf9f4a@1 S26-934-bf9f4a@10 S26-934-bf9f4a@6 S26-934-bf9f4a@7 S26-934-bf9f4a@9 S26-944-ceed1a@2 S26-944-ceed1a@3 S26-944-ceed1a@6 S26-944-ceed1a@8 S26-947-96ca0e@2 S26-947-96ca0e@8 S26-949-6b6dc6 S26-949-6b6dc6@5 S26-949-6b6dc6@6 S26-949-6b6dc6@7 S26-949-6b6dc6@8 S26-952-8208ab@1 S26-952-8208ab@2 S26-952-8208ab@3 S26-988-a08859 S26-988-a08859@1 S26-988-a08859@4 S26-988-a08859@7 S28-585-eb4e54 S28-585-eb4e54@1 S28-585-eb4e54@3 S28-600-984aa2@11 S28-600-984aa2@13 S28-600-984aa2@16 S28-600-984aa2@9 S28-607-01a8c5 S28-607-0f7827 S28-607-1154d0 S28-607-2f0995 S28-607-39aa00 S28-607-4902c5 S28-607-777ab1 S28-607-915c28 S28-607-a37b08 S28-607-b80bd3 S28-607-d18608 S28-608-0ede98 S28-608-185f33 S28-608-44d80e S28-608-486b6e S28-608-49006e S28-608-6aa25b S28-608-78fbe8 S28-608-854863 S28-608-aa40f4 S28-608-b7a1aa S28-608-ce0e73 S28-608-d04834 S28-608-e2e407 S28-608-ed0419 S28-608-ee2e88 S28-609-085499 S28-609-0a883e S28-609-1ac4e3 S28-609-1ea3c3 S28-609-425f5c S28-609-4966b3 S28-609-4e870c S28-609-500501 S28-609-68a608 S28-609-868cf6 S28-609-9cd9fa S28-609-dc3c00 S28-609-e6fb7f S28-609-ebb5a9 S28-609-f13b82 S28-610-622638 S28-610-7280db S28-637-350657@1 S28-637-5ac993@1 S28-637-5ac993@2 S28-637-5ac993@3 S28-637-5ac993@5 S28-637-aeb9f1@2 S28-637-aeb9f1@4 S28-637-aeb9f1@5 S28-641-304af3@1 S28-641-304af3@11 S28-641-304af3@17 S28-641-304af3@2 S28-641-304af3@3 S28-641-304af3@7 S28-651-f499f3@1 S28-651-f499f3@7 S28-652-5ca482 S28-652-ea0eda@12 S29-140-cd7461 S29-142-9ec2a2 S29-142-9ec2a2@7 S29-142-9ec2a2@8 S29-163-ebd294 S29-163-ebd294@11 S29-163-ebd294@13 S29-163-ebd294@14 S29-163-ebd294@17 S29-163-ebd294@18 S29-163-ebd294@5 S29-163-ebd294@9 S29-303-1425fc@1 S29-303-1425fc@10 S29-303-1425fc@12 S29-303-1425fc@2 S29-303-1425fc@3 S29-303-1425fc@5 S29-303-1425fc@6 S29-303-1425fc@7 S29-303-1425fc@8 S29-303-1425fc@9 S29-308-e69074@1 S29-308-e69074@10 S29-308-e69074@2 S29-308-e69074@6 S29-308-e69074@9 S29-309-140239@1 S29-309-b7e1b0@1 S29-309-b7e1b0@2 S29-309-b7e1b0@5 S29-310-496cc9@16 S29-310-496cc9@5 S29-310-496cc9@6 S29-310-4cdee7@1 S29-310-4cdee7@13 S29-310-4cdee7@17 S29-310-4cdee7@8 S29-310-4cdee7@9 S29-320-ea6ee1@1 S29-320-ea6ee1@2 S29-320-ea6ee1@5 S29-320-ea6ee1@8 S29-441-9a9583@1 S29-441-9a9583@10 S29-441-9a9583@11 S29-441-9a9583@12 S29-441-9a9583@13 S29-441-9a9583@14 S29-441-9a9583@15 S29-441-9a9583@17 S29-441-9a9583@18 S29-441-9a9583@2 S29-441-9a9583@25 S29-441-9a9583@26 S29-441-9a9583@3 S29-441-9a9583@9 S29-441-a50ade@10 S29-441-a50ade@13 S29-441-a50ade@15 S29-441-a50ade@2 S29-441-a50ade@3 S29-441-a50ade@4 S29-441-a50ade@5 S29-443-2729d1 S29-443-2729d1@1 S29-443-2729d1@11 S29-443-2729d1@3 S29-443-2729d1@4 S29-443-2729d1@5 S29-443-2729d1@6 S29-443-2729d1@7 S29-443-2729d1@9 S29-482-b36d81 S29-528-16ecaa S29-528-16ecaa@1 S29-528-16ecaa@11 S29-528-899373@1 S29-528-899373@10 S29-528-899373@2 S29-528-899373@7 S29-528-952ccc@1 S29-528-952ccc@10 S29-529-1242da@1 S29-529-1242da@4 S29-529-1242da@6 S29-529-1242da@8 S29-529-4ca601 S29-529-4ca601@1 S29-529-4ca601@11 S29-529-4ca601@13 S29-529-804f6f S29-529-804f6f@1 S29-529-804f6f@3 S29-529-804f6f@5 S29-529-804f6f@9 S29-529-e88553@1 S29-529-e88553@11 S29-529-e88553@4 S29-529-e88553@7 S29-529-e88553@8 S29-529-e88553@9 S29-529-f9cfb0@1 S29-529-f9cfb0@6 S29-529-f9cfb0@8 S29-530-148b71@1 S29-530-148b71@11 S29-530-148b71@13 S29-530-148b71@18 S29-530-148b71@2 S29-530-148b71@20 S29-530-148b71@3 S29-530-148b71@4 S29-530-148b71@5 S29-530-148b71@9 S29-530-2aa3cf S29-530-2aa3cf@1 S29-530-2aa3cf@13 S29-530-2aa3cf@15 S29-530-2aa3cf@17 S29-530-2aa3cf@2 S29-530-2aa3cf@3 S29-530-2aa3cf@4 S29-530-2aa3cf@5 S29-530-dccaca@1 S29-530-dccaca@10 S29-530-dccaca@12 S29-530-ffe1a9@1 S29-530-ffe1a9@13 S29-530-ffe1a9@17 S29-530-ffe1a9@19 S29-572-812a26@19 S29-572-812a26@36 S29-572-812a26@38 S29-572-812a26@40 S29-572-812a26@42 S29-572-812a26@6 S29-573-47e476@1 S29-573-47e476@2 S29-573-47e476@3 S29-573-47e476@5 S29-573-47e476@6 S29-573-47e476@7 S29-573-899cc9@5 S29-573-899cc9@8 S29-574-0e1f94@1 S29-574-0e1f94@10 S29-574-0e1f94@7 S29-574-0e1f94@8 S29-574-0e1f94@9 S29-576-463804@1 S29-576-463804@10 S29-576-463804@11 S29-576-463804@2 S29-576-463804@3 S29-576-463804@4 S29-576-463804@5 S29-576-463804@6 S29-576-463804@7 S29-576-463804@8 S29-576-463804@9 S29-577-db4775@1 S29-577-db4775@2 S29-577-db4775@3 S29-577-db4775@4 S29-578-1a620a@4 S29-581-50cba5@11 S29-581-50cba5@12 S29-581-50cba5@13 S29-581-50cba5@17 S29-581-50cba5@18 S29-581-50cba5@3 S29-581-50cba5@4 S29-581-50cba5@5 S29-581-50cba5@6 S29-581-50cba5@9 S29-776-88c42b@3 S29-776-88c42b@6 S29-811-05ba85@1 S29-811-05ba85@3 S29-811-05ba85@5 S29-812-20be7f@1 S29-812-20be7f@7 S29-812-5d671c@1 S29-812-5d671c@3 S29-812-5d671c@6 S29-813-13b3b6@1 S29-813-13b3b6@8 S29-813-af20c0 S29-813-af20c0@10 S29-813-af20c0@2 S29-813-af20c0@6 S29-813-af20c0@9 S29-813-d36b20@1 S29-813-d36b20@5 S29-814-0f1a72@2 S29-814-0f1a72@6 S29-814-a6d123@1 S29-814-a6d123@3 S29-814-a6d123@4 S29-814-a6d123@6 S29-814-a6d123@7 S29-814-a6d123@8 S29-814-f306cd@4 S29-814-f306cd@5 S29-814-f306cd@6 S29-814-f306cd@7 S29-814-ffc8f3@1 S29-814-ffc8f3@4 S29-817-1efd8f S29-818-72196c@1 S29-818-72196c@13 S29-818-72196c@16 S29-818-72196c@2 S29-818-72196c@6 S29-818-72196c@7 S29-818-72196c@8 S29-818-72196c@9 S29-818-ab02ac@1 S29-818-ab02ac@2 S29-818-ab02ac@6 S29-818-ab02ac@8 S29-819-961e2f S29-819-961e2f@1 S29-819-961e2f@2 S29-819-961e2f@8 S29-820-865717@11 S29-820-865717@8 S30-022-1c3998 S30-022-1c3998@7 S30-023-05c58f S30-023-05c58f@1 S30-023-05c58f@2 S30-023-05c58f@4 S30-023-05c58f@5 S30-023-47582c@1 S30-023-47582c@15 S30-023-47582c@3 S30-023-47582c@9 S30-023-a39520 S30-023-a39520@8 S30-024-51d5f2 S30-024-51d5f2@1 S30-024-51d5f2@12 S30-024-51d5f2@13 S30-024-51d5f2@14 S30-024-51d5f2@2 S30-024-51d5f2@3 S30-024-51d5f2@5 S30-024-51d5f2@6 S30-024-51d5f2@7 S30-024-51d5f2@8 S30-024-51d5f2@9 S30-025-528649@10 S30-025-528649@11 S30-025-528649@12 S30-025-528649@3 S30-025-528649@5 S30-025-c9b9cc@1 S30-025-c9b9cc@10 S30-025-c9b9cc@11 S30-025-c9b9cc@2 S30-025-c9b9cc@3 S30-025-c9b9cc@8 S30-025-c9b9cc@9 S30-028-4a82c3 S30-028-4a82c3@1 S30-028-6590c8 S30-028-6590c8@1 S30-028-6590c8@2 S30-028-6590c8@3 S30-028-6590c8@4 S30-028-6590c8@5 S30-028-82603f S30-028-82603f@1 S30-028-82603f@2 S30-028-82603f@3 S30-028-82603f@4 S30-028-82603f@5 S30-028-c7692d S30-028-c7692d@1 S30-028-c7692d@2 S30-028-c7692d@3 S30-028-c7692d@4 S30-028-c7692d@5 S30-028-c7692d@6 S30-029-26c65d S30-029-26c65d@3 S30-029-26c65d@4 S30-029-26c65d@5 S30-029-26c65d@6 S30-029-26c65d@7 S30-029-394fb1 S30-029-394fb1@1 S30-029-394fb1@2 S30-029-394fb1@3 S30-029-394fb1@4 S30-029-58ee11 S30-029-58ee11@1 S30-029-58ee11@10 S30-029-58ee11@2 S30-029-58ee11@3 S30-029-58ee11@4 S30-029-58ee11@5 S30-029-58ee11@6 S30-029-58ee11@7 S30-029-58ee11@8 S30-029-58ee11@9 S30-029-7cdb06 S30-029-7cdb06@1 S30-029-7cdb06@2 S30-029-7cdb06@3 S30-029-7cdb06@4 S30-029-7cdb06@5 S30-029-7cdb06@6 S30-029-da3229 S30-029-da3229@1 S30-029-da3229@2 S30-029-da3229@3 S30-029-da3229@4 S30-030-6cf3d7 S30-030-6cf3d7@1 S30-030-6cf3d7@2 S30-030-6cf3d7@3 S30-030-6cf3d7@4 S30-030-6cf3d7@5 S30-030-6cf3d7@6 S30-030-6cf3d7@7 S30-030-6cf3d7@8 S30-030-7748ff S30-030-7748ff@1 S30-030-7748ff@2 S30-030-7748ff@3 S30-030-7748ff@5 S30-030-7748ff@6 S30-030-7748ff@7 S30-030-7748ff@8 S30-030-b5f8f9 S30-030-b5f8f9@10 S30-030-b5f8f9@11 S30-030-b5f8f9@4 S30-030-b5f8f9@5 S30-030-b5f8f9@6 S30-030-b5f8f9@7 S30-030-b5f8f9@8 S30-030-b5f8f9@9 S30-030-be5841 S30-030-be5841@1 S30-030-be5841@2 S30-030-be5841@3 S30-030-be5841@4 S30-030-be5841@5 S30-030-be5841@6 S30-030-be5841@7 S30-030-be5841@8 S30-030-be5841@9 S30-031-48ddc1 S30-031-48ddc1@1 S30-031-48ddc1@2 S30-031-48ddc1@3 S30-031-48ddc1@4 S30-031-977888 S30-031-977888@1 S30-031-977888@3 S30-031-977888@4 S30-031-977888@5 S30-031-977888@6 S30-031-a798d9 S30-031-a798d9@1 S30-031-a798d9@2 S30-031-a798d9@5 S30-031-a798d9@6 S30-031-a798d9@7 S30-031-a798d9@8 S30-031-e6e373 S30-031-e6e373@1 S30-031-e6e373@2 S30-031-e6e373@3 S30-031-e6e373@4 S30-031-e6e373@5 S30-032-0c8944 S30-032-0c8944@1 S30-032-0c8944@2 S30-032-0c8944@3 S30-032-0c8944@4 S30-032-0c8944@5 S30-032-0c8944@6 S30-032-5336c4 S30-032-5336c4@1 S30-032-5336c4@2 S30-032-5336c4@3 S30-032-5336c4@4 S30-032-5336c4@5 S30-032-bd01e3 S30-032-bd01e3@2 S30-032-bd01e3@3 S30-032-bd01e3@5 S30-032-d504c6 S30-032-d504c6@1 S30-032-d504c6@2 S30-032-d504c6@3 S30-032-d504c6@5 S30-032-dc06e2 S30-032-dc06e2@1 S30-032-dc06e2@2 S30-032-dc06e2@3 S30-033-216543 S30-033-216543@1 S30-033-216543@2 S30-033-216543@4 S30-033-264314 S30-033-264314@1 S30-033-264314@2 S30-033-264314@3 S30-033-264314@4 S30-033-264314@5 S30-033-485ac2 S30-033-485ac2@1 S30-033-485ac2@2 S30-033-485ac2@3 S30-033-485ac2@4 S30-033-5288fe S30-033-5288fe@2 S30-033-5288fe@3 S30-033-5288fe@4 S30-033-52af99 S30-033-52af99@1 S30-033-52af99@2 S30-033-52af99@3 S30-033-52af99@7 S30-034-318126 S30-034-318126@1 S30-034-318126@2 S30-034-318126@3 S30-034-318126@4 S30-034-318126@5 S30-034-6d8df8 S30-034-6d8df8@1 S30-034-6d8df8@10 S30-034-6d8df8@2 S30-034-6d8df8@3 S30-034-6d8df8@4 S30-034-6d8df8@5 S30-034-6d8df8@6 S30-034-6d8df8@7 S30-034-6d8df8@8 S30-034-6d8df8@9 S30-034-8afcc1 S30-034-8afcc1@1 S30-034-8afcc1@2 S30-034-8afcc1@3 S30-034-8afcc1@4 S30-034-ae75f0 S30-034-ae75f0@1 S30-034-ae75f0@2 S30-034-ae75f0@3 S30-034-ae75f0@4 S30-035-53a895 S30-035-53a895@1 S30-035-53a895@2 S30-035-53a895@3 S30-035-53a895@4 S30-035-78e92e S30-035-78e92e@1 S30-035-78e92e@2 S30-035-78e92e@3 S30-035-78e92e@5 S30-035-a09459 S30-035-a09459@1 S30-035-a09459@2 S30-035-a09459@3 S30-035-a09459@4 S30-035-a09459@5 S30-035-a09459@6 S30-035-c3f02b S30-035-c3f02b@1 S30-035-c3f02b@2 S30-035-c3f02b@3 S30-035-c3f02b@4 S30-035-c3f02b@5 S30-035-c3f02b@6 S30-035-c3f02b@7 S30-035-c3f02b@8 S30-035-e804ec S30-035-e804ec@1 S30-035-e804ec@10 S30-035-e804ec@11 S30-035-e804ec@2 S30-035-e804ec@3 S30-035-e804ec@4 S30-035-e804ec@5 S30-035-e804ec@6 S30-035-e804ec@7 S30-035-e804ec@8 S30-037-8dff06@1 S30-037-8dff06@10 S30-037-8dff06@11 S30-037-8dff06@2 S30-037-8dff06@4 S30-037-8dff06@5 S30-037-8dff06@6 S30-037-8dff06@7 S30-037-8dff06@8 S30-037-8dff06@9 S30-037-da7c94@7 S30-037-da7c94@8 S30-037-eead7f@2 S30-037-eead7f@3 S30-037-eead7f@5 S30-037-eead7f@6 S30-053-502a19 S30-053-502a19@10 S30-053-502a19@5 S30-053-502a19@6 S30-054-16b166@2 S30-080-7fe5ee@1 S30-080-7fe5ee@10 S30-080-7fe5ee@11 S30-080-7fe5ee@2 S30-080-7fe5ee@9 S30-102-b86623@4 S30-102-b86623@6 S30-131-6e7bed@5 S30-242-8d745b S30-243-ea0b84@1 S30-243-ea0b84@10 S30-243-ea0b84@8 S30-287-4b512d@3 S30-287-4b512d@4 S30-287-4b512d@5 S30-358-9bd06b@3 S30-365-f06c1c S30-365-f06c1c@1 S30-365-f06c1c@2 S30-365-f06c1c@3 S30-365-f06c1c@4 S30-365-f06c1c@7 S30-366-af7651@2 S30-366-af7651@3 S30-366-af7651@4 S30-381-470f66@5 S30-385-9f51c0@1 S30-386-ad8d0c S30-386-ad8d0c@3 S30-386-ad8d0c@4 S30-387-c11133@1 S30-387-c11133@2 S30-387-c11133@3 S30-387-c11133@4 S30-387-c11133@5 S30-387-c11133@6 S30-390-ff086b@1 S30-390-ff086b@2 S30-394-b186a6@1 S30-394-b186a6@2 S30-394-b186a6@5 S30-394-b186a6@6 S30-394-b186a6@8 S30-397-a7971b@4 S30-403-33be47@1 S30-403-33be47@6 S30-416-9207cd@1 S30-416-9207cd@2 S30-416-9207cd@6 S30-416-9207cd@7 S30-442-3f28c9@2 S30-442-786e59@9 S30-443-948964@3 S30-455-37bf06 S30-455-37bf06@1 S30-455-37bf06@2 S30-455-37bf06@3 S30-455-37bf06@4 S30-455-37bf06@5 S30-455-37bf06@6 S30-455-37bf06@9 S30-461-32773a@1 S30-461-32773a@14 S30-461-32773a@2 S30-461-32773a@3 S30-461-32773a@4 S30-461-32773a@5 S30-461-32773a@7 S30-461-32773a@8 S30-573-fcec89@3 S30-580-0037eb S30-580-0037eb@1 S30-580-0037eb@14 S30-580-0037eb@15 S30-580-0037eb@16 S30-580-0037eb@19 S30-580-0037eb@24 S30-580-0037eb@27 S30-580-0037eb@28 S30-580-0037eb@5 S30-580-0037eb@6 S30-580-0037eb@7 S30-773-59c713 S30-773-59c713@1 S30-773-59c713@2 S30-773-59c713@3 S30-773-59c713@4 S30-773-59c713@5 S30-773-59c713@6 S30-773-59c713@7 S30-773-b201de@1 S30-773-b201de@2 S30-773-b201de@3 S30-773-b201de@4 S30-773-d06153@1 S30-773-d06153@2 S30-783-47614f@10 S30-783-47614f@12 S30-783-47614f@3 S30-783-47614f@5 S30-783-47614f@6 S30-783-e799d1@10 S30-783-e799d1@12 S30-783-e799d1@2 S30-783-e799d1@6 S30-784-79c7b1@10 S30-784-79c7b1@12 S30-784-79c7b1@13 S30-784-79c7b1@2 S30-784-79c7b1@6 S30-784-79c7b1@8 S30-784-9d042c@12 S30-784-9d042c@14 S30-784-9d042c@15 S30-784-9d042c@16 S30-784-9d042c@2 S30-784-9d042c@4 S30-784-9d042c@7 S30-784-9d042c@8 S30-785-38800b@10 S30-785-38800b@11 S30-785-38800b@2 S30-785-38800b@6 S30-945-ac34d5 S30-945-ac34d5@4 S30-945-ac34d5@6 S30-945-cc4b3c S31-031-04ca0c S31-031-04ca0c@1 S31-031-04ca0c@3 S31-031-04ca0c@4 S31-031-265eb8@1 S31-031-265eb8@2 S31-031-265eb8@3 S31-031-265eb8@4 S31-031-265eb8@6 S31-032-703cee@1 S31-032-703cee@2 S31-032-703cee@3 S31-032-703cee@4 S31-032-849355@1 S31-032-849355@2 S31-032-849355@3 S31-032-849355@4 S31-097-c4348e@1 S31-097-c4348e@2 S31-097-c4348e@4 S31-098-5cdbc3 S31-098-5cdbc3@1 S31-098-5cdbc3@10 S31-098-5cdbc3@3 S31-098-b452c2@1 S31-098-b452c2@4 S31-098-b452c2@9 S31-099-e521d9@2 S31-115-0834e2@14 S31-115-1e1bf3@11 S31-115-1e1bf3@16 S31-115-1e1bf3@8 S31-115-7ab79b@6 S31-115-928741@10 S31-116-a1cd21@10 S31-148-e2b2b0@1 S31-150-69befc S31-150-69befc@10 S31-153-434bfb@1 S31-153-434bfb@13 S31-153-434bfb@2 S31-153-434bfb@4 S31-153-434bfb@5 S31-153-434bfb@9 S31-153-f2314c@13 S31-153-f2314c@2 S31-153-f2314c@3 S31-153-f2314c@4 S31-153-f2314c@5 S31-153-f2314c@6 S31-153-f2314c@7 S31-153-f2314c@8 S31-154-2d1851@1 S31-156-1c38ef S31-156-1c38ef@2 S31-156-1c38ef@4 S31-156-7b8008 S31-156-7b8008@4 S31-159-f4fc9a@2 S31-160-c862f8@5 S31-161-aabbe3@10 S31-161-aabbe3@11 S31-161-aabbe3@12 S31-162-54ae95@4 S31-162-54ae95@5 S31-162-54ae95@7 S31-162-d88f09@1 S31-162-d88f09@3 S31-162-d88f09@4 S31-162-d88f09@6 S31-188-ee5a3d@9 S31-190-6bac06@1 S31-190-6bac06@3 S31-190-bd8677@1 S31-190-bd8677@2 S31-195-0f9f96@1 S31-675-6c7876@1 S31-675-6c7876@10 S31-675-6c7876@11 S31-675-6c7876@12 S31-675-6c7876@2 S31-675-6c7876@3 S31-675-6c7876@4 S31-675-6c7876@6 S31-704-6e6d02@1 S31-704-6e6d02@11 S31-704-6e6d02@16 S31-704-6e6d02@8 S31-704-d96a6b@1 S31-704-d96a6b@10 S31-704-d96a6b@12 S31-704-d96a6b@9 S31-714-2aad31@1 S31-714-2aad31@4 S31-714-2aad31@5 S31-714-8e7038@4 S31-714-8e7038@7 S31-714-8e7038@8 S31-733-542bc1 S31-733-6e144d S31-733-9339fb S31-733-b85003 S31-733-c7d5ea S31-733-e744ee S31-733-fc5f73 S31-734-0a921d S31-734-788c52 S31-734-9a303e S31-734-c5b0af S31-734-caa295 S31-734-ddb35d S31-735-38b404 S31-735-610664 S31-735-8f65f3 S31-735-bd40e5 S31-735-ebd920 S31-735-f5587b S31-736-058195 S31-736-43dcc1 S31-736-dc7199 S31-736-de84a2 S31-736-e3b1a6 S32-052-b3d7f0@1 S32-052-dc4bba@1 S32-061-39090a@10 S32-061-39090a@11 S32-061-39090a@9 S32-061-51a799 S32-061-51a799@15 S32-061-51a799@16 S32-061-51a799@17 S32-061-51a799@6 S32-061-a0cc0e@1 S32-061-a0cc0e@18 S32-061-a0cc0e@2 S32-061-a0cc0e@26 S32-061-a0cc0e@27 S32-061-a0cc0e@28 S32-061-a0cc0e@29 S32-061-a0cc0e@3 S32-061-a0cc0e@30 S32-061-a0cc0e@31 S32-061-a0cc0e@32 S32-061-a0cc0e@33 S32-061-a0cc0e@34 S32-061-a0cc0e@35 S32-061-a0cc0e@36 S32-061-a0cc0e@37 S32-061-a0cc0e@38 S32-061-a0cc0e@39 S32-061-a0cc0e@4 S32-061-a0cc0e@41 S32-061-a0cc0e@43 S32-061-a0cc0e@44 S32-061-a0cc0e@45 S32-061-a0cc0e@46 S32-061-a0cc0e@47 S32-061-a0cc0e@48 S32-061-a0cc0e@49 S32-061-a0cc0e@5 S32-061-a0cc0e@50 S32-061-a0cc0e@51 S32-061-a0cc0e@52 S32-061-a0cc0e@53 S32-061-a0cc0e@54 S32-061-a0cc0e@55 S32-061-a0cc0e@56 S32-061-a0cc0e@57 S32-061-a0cc0e@6 S32-061-a0cc0e@64 S32-063-161e84@1 S32-063-161e84@10 S32-063-161e84@11 S32-063-161e84@12 S32-063-161e84@2 S32-063-161e84@21 S32-063-161e84@5 S32-063-161e84@6 S32-063-17cb8d S32-063-17cb8d@1 S32-063-17cb8d@10 S32-063-17cb8d@11 S32-063-17cb8d@16 S32-063-17cb8d@17 S32-063-17cb8d@19 S32-063-17cb8d@20 S32-063-17cb8d@21 S32-063-17cb8d@25 S32-063-17cb8d@27 S32-063-17cb8d@4 S32-063-17cb8d@5 S32-063-17cb8d@6 S32-063-17cb8d@7 S32-063-17cb8d@8 S32-063-17cb8d@9 S32-064-05240f S32-064-05240f@1 S32-064-05240f@10 S32-064-05240f@13 S32-064-05240f@3 S32-064-05240f@7 S32-064-05240f@8 S32-064-05240f@9 S32-064-bd47cb@1 S32-064-bd47cb@11 S32-064-bd47cb@12 S32-064-bd47cb@15 S32-064-bd47cb@2 S32-064-bd47cb@3 S32-064-bd47cb@6 S32-064-bd47cb@7 S32-064-bd47cb@8 S32-066-034db3@12 S32-066-034db3@7 S32-066-034db3@8 S32-066-034db3@9 S32-067-840311@1 S32-067-840311@4 S32-067-840311@5 S32-067-840311@6 S32-067-890518@13 S32-067-890518@2 S32-067-890518@3 S32-067-890518@4 S32-067-890518@5 S32-067-ff1367@1 S32-067-ff1367@4 S32-067-ff1367@5 S32-067-ff1367@6 S32-068-18b23f S32-068-18b23f@1 S32-068-18b23f@2 S32-068-18b23f@3 S32-068-575d9a@1 S32-068-575d9a@11 S32-068-575d9a@12 S32-068-575d9a@18 S32-068-575d9a@2 S32-068-575d9a@3 S32-068-575d9a@4 S32-068-575d9a@5 S32-068-575d9a@6 S32-068-887694@1 S32-068-887694@10 S32-068-887694@2 S32-068-887694@4 S32-068-887694@5 S32-068-887694@6 S32-068-887694@7 S32-068-887694@8 S32-068-887694@9 S32-068-e9f4ca@12 S32-069-03bdb3@12 S32-069-03bdb3@7 S32-069-03bdb3@8 S32-069-1663d8@2 S32-070-dab32e@5 S32-070-dab32e@6 S32-070-dab32e@7 S32-071-8ea76a S32-071-8ea76a@1 S32-071-8ea76a@11 S32-071-8ea76a@2 S32-071-8ea76a@3 S32-071-8ea76a@7 S32-071-8ea76a@8 S32-075-0bfbfc@3 S32-075-e7ee1b@3 S32-075-e7ee1b@6 S32-075-e7ee1b@7 S32-075-f0b432@1 S32-075-f0b432@4 S32-076-91a110@2 S32-076-91a110@4 S32-076-91a110@5 S32-076-91a110@6 S32-076-a0b1f6@1 S32-076-a0b1f6@2 S32-076-a0b1f6@4 S32-077-9e41d3@1 S32-077-9e41d3@2 S32-095-dbe217 S32-095-dbe217@1 S32-095-dbe217@2 S32-095-dbe217@3 S32-095-dbe217@4 S32-095-dbe217@5 S32-095-dbe217@6 S32-095-dbe217@7 S32-095-dbe217@8 S32-095-dd0f9b@7 S32-095-dd0f9b@8 S32-095-dd0f9b@9'.split(' '));
 function mount(){
  const head=app.querySelector('h1');if(!head||app.querySelector('.atReturn'))return;
  const f=new URLSearchParams(location.hash.slice(1)),plate=f.get('plate'),part=f.get('part');
  if(!plate)return;
  const k=plate+(part?'@'+part:'');
  if(!linked.has(k))return;
  const b=create(title(),'atReturn',()=>openAT('',k));head.after(b)
 }
 const token=new URLSearchParams(location.search).get('fromAT');
 function leaveToIndex(e){
  if(!token||history.state?.depth||history.length<2||box?.open)return;
  try{if(sessionStorage.getItem('atlasLinkAT:'+token)!==location.origin+location.pathname)return}catch{return}
  e.preventDefault();e.stopImmediatePropagation();history.back()
 }
 document.querySelector('#prev')?.addEventListener('click',leaveToIndex,true);
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing&&e.keyCode!==229)leaveToIndex(e)},true);
 if(app){new MutationObserver(mount).observe(app,{childList:true,subtree:true});mount()}
 restore()
}else{
 const last=window.addPlateIndex;
 function attachSearch(container,input){
  if(!container||container.closest('#entryLookup'))return;
  if(window===parent&&input?.value&&input===document.activeElement&&!box?.open)openAT.suggest(input.value);
  const b=create(title(),'atEnter atSearch',()=>openAT(input?.value?.trim()||''));b.addEventListener('pointerdown',e=>e.stopPropagation());
  container.querySelector(':scope > .atEnter')?.remove();
  const a=container.querySelector(':scope > .plateLink');if(a)a.after(b);else container.prepend(b)
 }
 if(last)window.addPlateIndex=function(container,input){
  const result=last.apply(this,arguments);
  attachSearch(container,input);
  return result
 };
 // A slow deferred script can arrive after the reader has already drawn its matches.
 for(const a of document.querySelectorAll('#quickX .plateLink,#scatterRoute .plateLink')){
  attachSearch(a.parentElement,a.closest('#quickX')?.querySelector('input')||document.getElementById('gq'))
 }
 function place(){
  const x=document.querySelector('#extra46');if(!x)return;
  let b=x.querySelector('.atEnter');if(!b){b=create(title(),'atEnter',()=>openAT());x.prepend(b)}
  if(b.textContent!==title())b.textContent=title()
 }
 place();window.addEventListener('load',place,{once:true});
 const extra=document.getElementById('extra46');
 if(extra)new MutationObserver(place).observe(extra,{childList:true});
 window.openSpiritAT=openAT;
 openAT.suggest=(q,now=false)=>sourceAV().hints?.query(q,'',now);
 // Delegation also covers the field created by the catalogue after handoff.
 document.addEventListener('input',e=>{
   if(e.isTrusted&&!e.isComposing&&e.target.matches?.('#quickX input,#gq'))openAT.suggest(e.target.value)
 },true);
 openAT.warm=warmNames;
 openAT.primeReader=bridgeBD;
 window.dispatchEvent(new Event('spiritATready'));
 new MutationObserver(place).observe(root,{attributes:true,attributeFilter:['lang','data-lang9']});restore()
}
if(!isPlate&&!stand&&!window.frameElement&&!document.getElementById('gate')){
 if(window.requestIdleCallback)requestIdleCallback(warmNames,{timeout:800});else setTimeout(warmNames,100)
}
window.addEventListener('pageshow',e=>{if(e.persisted)restore()});
})();
