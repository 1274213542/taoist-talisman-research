/* Codex · 2026-12-29 */
(()=>{const el=id=>document.getElementById(id),field=el("haze"),words=el("words"),nav=el("path"),books=window.wishImages;const params=new URLSearchParams(location.search);let ja=params.get('lang')==='ja';
const origin=history.length;const returnAtlas=true;
if(returnAtlas){
 const home=document.querySelector('header a');home.href='../universe.html?sky='+document.documentElement.dataset.draft55;
 home.setAttribute('aria-label',ja?'宇宙に戻る':'返回宇宙');
 let via=false;
 try{let link=JSON.parse(sessionStorage.getItem('atlas.wish61.return'));via=params.get('from')==='atlas'&&!!link?.url&&/\/atlas\/(?:index\.html|universe\.html)?$/.test(new URL(link.url).pathname)}catch{}
 home.onclick=e=>{if(ja!==(params.get('lang')==='ja')||!via||origin<2||e.metaKey||e.ctrlKey)return;e.preventDefault();history.go(-1-(history.state?.depth||0))}
}
const t=(zh,jp)=>ja?jp:zh,tr=pair=>pair[+ja],svg='<svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10H17M11 4L17 10L11 16"/></svg>';
const btn=(cmd,s,cls='')=>'<button class="'+cls+'" data-cmd="'+cmd+'">'+s+'</button>',escape=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
let brightness=0;function stars(items){brightness=1-items.length/22}
const pen='<svg viewBox="0 0 24 24" width="16" height="16"><path d="m15 5 3.5 3.5M5 15l-1 5 5-1 11.5-11.5a2.5 2.5 0 0 0-3.5-3.5z"/></svg>';
(()=>{let r=3656,random=()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296),C=field.getContext('2d'),A=Array.from({length:560},()=>[random(),random(),random(),random()*6.28,random()]),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,old=0;
 function paint(now){if(now-old<(document.body.classList.contains('acting')?100:32)&&!reduced){requestAnimationFrame(paint);return}old=now;let W=innerWidth,H=innerHeight,D=Math.min(devicePixelRatio,2);
 if(field.width!==Math.round(W*D)||field.height!==Math.round(H*D)){field.width=Math.round(W*D);field.height=Math.round(H*D);C.setTransform(D,0,0,D,0,0)}
 C.clearRect(0,0,W,H);C.fillStyle=document.documentElement.dataset.draft55==='line'?'#234470':'#eff8ff';let time=now/1e3;for(let [x,y,v,k,z] of A.slice(0,Math.min(560,W*H/1450))){let R=Math.hypot(x-.5,y-.5);
 if(R<.2)continue;let m=.34+z**4*.85;C.globalAlpha=(.25+.57*v)*Math.min(1,(R-.2)*3.9)*(.78+.2*Math.sin(k+time*.6));C.beginPath();C.arc(W*x+10*Math.sin(k+time*.033*v)+brightness*.25,H*y+4*Math.cos(k+time*.09),m,0,Math.PI*2);C.fill()}
 window.codeSky.sky(C,W,H,time);if(!reduced)requestAnimationFrame(paint)
 }
 const boot100=()=>{paint(100);if(reduced)addEventListener('resize',()=>paint(100))};
 if(window.frameElement?.hasAttribute('data-wait100'))addEventListener('resume100',boot100,{once:true});
 else boot100()
})();

const {categories,rows,analyze:match,suggest}=wishIntent;
const methods=[['焚化','焚く'],['朱书','朱書き'],['佩带','身につける'],['张贴','貼る'],['悬挂','掛ける'],['投水','水に投じる'],['钤印','押印'],['入囊','袋に入れる'],['服符','符水']];
const done=[
 ['愿落笔时，想起每一道答案。','試験で、覚えたことをすらすら思い出せますように。'],
 ['愿今天读过的，都能化作明天的底气。','日々の学びが実を結びますように。'],
 ['愿你等的那扇门，恰好为你打开。','希望する仕事に就けますように。'],
 ['愿你的才华，能被看见。','あなたの力が認められますように。'],
 ['愿是非渐远，心有清静。','心ない言葉に悩まされずにすみますように。'],
 ['愿你与珍惜的人，常有笑意。','大切な人と笑顔で過ごせますように。'],
 ['愿纷争早日平息。','争いが早く収まりますように。'],
 ['愿每次归来，都有一盏灯。','帰るたびに、温かな明かりが迎えてくれますように。'],
 ['愿珍惜之物，安然在侧。','大切なものが、いつもそばにありますように。'],
 ['愿你的辛劳，早有回报。','これまでの苦労が報われますように。'],
 ['愿积攒的每一分，都留给明天。','大切な蓄えが、明日の支えになりますように。'],
 ['愿一觉醒来，已是天明。','朝までぐっすり眠れますように。'],
 ['愿心里的波澜，慢慢平静。','心が少しずつ落ち着きますように。']
];
const general=[['愿你所盼，终有回音。','願いが届きますように。'],['愿你的心愿，早日实现。','願いが叶いますように。']];
const st={view:'start',typed:'',group:-1,row:-1,k:0,method:0,via:'topic',phrase:0};
let composing=false,stopFx=null,stamp=0;
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

const groupBtns=(g=categories.map((_,i)=>i))=>'<div class="answers">'+g.map(i=>btn('a'+i,tr(categories[i]))).join('')+'</div>';
const sourceRow72=()=>st.via==='write'?(st.resume72||suggest(st.row,st.typed)):rows[st.row],row=()=>grouped72(sourceRow72()),key=()=>row().ids[st.k],shelf=()=>books[key()];
function navTo(view,data={},replace=false){
 if(!['gallery','action'].includes(view)||typeof data.row==='number')delete st.resume72;

 if(view!=='action'){st.alts72={};st.prep=false;st.proof=0}Object.assign(st,data,{view});const state={w61:true,jp72:ja,depth:(history.state?.depth||0)+(replace?0:1),view,group:st.group,row:st.row,k:st.k,method:st.method,prep:st.prep,proof:st.proof,impression:st.impression,alts72:st.alts72,via:st.via,hint81:st.hint81,phrase:st.phrase};
 if(st.via==='write'&&['gallery','action'].includes(view))state.resume72=sourceRow72();
 history[replace?'replaceState':'pushState'](state,'');render()
}
function rewind(){if(st.view==='start')return;history.back()}
function remember(){history.replaceState({...history.state,alts72:st.alts72,k:st.k,method:st.method},'')}
function chooseRow(x,via){navTo('gallery',{group:rows[x].group,row:x,k:0,via,hint81:window.wishTone81(x,via==='write'?st.typed:'',st.view==='clarify')})}

const cache=new Map(),sheets100=new Map();
function sheet100(url,priority){
 const hit=sheets100.get(url);
 if(hit){
   if(priority==='high')hit.im.fetchPriority=priority;
   sheets100.delete(url);sheets100.set(url,hit);return hit.pending
 }
 const im=new Image();im.fetchPriority=priority;im.decoding='async';im.src=url;
 const pending=im.decode().then(()=>im);
 const entry={im,pending};sheets100.set(url,entry);
 pending.catch(()=>{if(sheets100.get(url)===entry)sheets100.delete(url)});
 if(sheets100.size>5)sheets100.delete(sheets100.keys().next().value);
 return pending
}
async function ink(n,priority='auto'){
 if(cache.has(n))return cache.get(n);
 const pending=(async()=>{const [,px,py,pw,ph]=books[n].publicImage,im=await sheet100(await window.wishArt(n),priority);
 const [left,top,right,bottom]=books[n].window||[0,0,pw,books[n].showHeight||ph];
 let c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),w=c.width=right-left,h=c.height=bottom-top;g.drawImage(im,px+left,py+top,w,h,0,0,w,h);
 const raw=g.getImageData(0,0,w,h),d=raw.data,clip=x=>Math.max(0,Math.min(1,x));
 {
  const a=new Uint8Array(w*h),ii=new Float64Array((w+1)*(h+1));
  for(let y=0;y<h;y++){let total=0;for(let x=0;x<w;x++){let p=y*w+x;total+=a[p]=d[p*4+1];ii[(y+1)*(w+1)+x+1]=ii[y*(w+1)+x+1]+total}}
  let radius=Math.max(4,Math.round(w*.034));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let p=y*w+x,x1=Math.max(0,x-radius),x2=Math.min(w,x+radius),y1=Math.max(0,y-radius),y2=Math.min(h,y+radius),stride=w+1;
   let avg=(ii[y2*stride+x2]+ii[y1*stride+x1]-ii[y1*stride+x2]-ii[y2*stride+x1])/((x2-x1)*(y2-y1));
   let strength=Math.max(clip((150-a[p])/67),clip((avg-a[p]-18)/51)*clip((214-a[p])/43));
   d[p*4]=212;d[p*4+1]=246;d[p*4+2]=247;d[p*4+3]=Math.round(255*strength)
  }
 }
 g.putImageData(raw,0,0);return c})();cache.set(n,pending);pending.catch(()=>cache.delete(n));if(cache.size>22)cache.delete(cache.keys().next().value);return pending
}
window.renderWishInk=ink;

// One same-origin sheet per category. The same WebP can hold several plates.
const first100=categories.map((_,idx)=>rows.find(r=>r.group===idx)).filter(Boolean);
function ahead100(list,state,group){
 const seen=new Set();
 for(const row of list){
   const n=row.ids.find(n=>books[n]?.publicImage),url=books[n]?.publicImage?.[0];
   if(!url||seen.has(url))continue;
   seen.add(url);idle100.later(220+seen.size*235,()=>{
     if(document.body.dataset.mode===state&&(group==null||st.group===group))idle100.pre(url)
   })
 }
}
addEventListener('load',()=>ahead100(first100,'start'),{once:true});
addEventListener('resume100',()=>ahead100(first100,'start'),{once:true});
// Press, hover, or focus a question to prepare that one canvas.

function lead83(i){
 const row=rows[i];
 if(!row||!idle100.can())return;
 const n=grouped72(row).ids[0];
 if(books[n]?.publicImage)ink(n,'low').catch(()=>{})
}
for(const event of ['pointerover','pointerdown','focusin'])words.addEventListener(event,e=>{
 const id=e.target?.closest?.('[data-cmd]')?.dataset.cmd;
 if(id&&/^b\d+$/.test(id))lead83(+id.slice(1))
},{passive:true});


function start(){
 words.innerHTML='<h1>'+t('你想为哪件事祈愿？','いま、何を願いますか？')+'</h1>'+groupBtns()+
 '<form id="petition" novalidate><div class="write">'+pen+'<input type="text" id="wish" name="wish" enterkeyhint="go" autocomplete="off" maxlength="150" aria-label="'+t('写下自己的心愿','願いを書く')+'" placeholder="'+t('写下自己的心愿','願いごとをひと言で')+'"><button type="submit">'+t('选符','探す')+'</button></div><p id="answer" role="status"></p></form>';
 let input=el('wish');input.value=st.typed;composing=false;

 let draftTimer;
 function schedule100(){
    clearTimeout(draftTimer);
    if(composing||!input.value.trim()||!idle100.can())return;
    draftTimer=setTimeout(()=>{
      if(input.isConnected&&!composing&&idle100.can()&&input.form?.getAttribute('aria-busy')!=='true')
        window.stageWish100(input.value)
    },260)
 }
 input.addEventListener('focus',()=>{if(idle100.can())semantic75.warm()},{once:true});
 input.oncompositionstart=()=>{composing=true;clearTimeout(draftTimer)};
 input.oncompositionend=()=>{composing=false;st.typed=input.value;schedule100()};
 input.oninput=e=>{st.typed=input.value;el('answer').textContent='';input.removeAttribute('aria-invalid');if(!e.isComposing)schedule100()};
 el('petition').onsubmit=async e=>{e.preventDefault();if(composing||input.form.getAttribute('aria-busy')==='true')return;st.typed=input.value.trim();
 if(!st.typed){input.setAttribute('aria-invalid','true');el('answer').textContent=t('写下一句心愿，或点选上面的主题。','願いごとを入力するか、上の項目から選んでください。');input.focus();return}
 const form=input.form,phrase=st.typed,send=form.querySelector('button');form.setAttribute('aria-busy','true');send.disabled=true;
 input.blur();let ping=setTimeout(()=>{if(form.isConnected)el('answer').textContent=t('正在读你的心愿…','願いに合う符を探しています…')},300);
 const found=await matchWish68(phrase);clearTimeout(ping);send.disabled=false;form.removeAttribute('aria-busy');
 if(!form.isConnected)return;el('answer').textContent='';if(phrase!==input.value.trim())return;
 if(found.length===0||found.dual||!found.sure&&found.length>1&&found[0].group!==found[1].group&&found[0].score-found[1].score<.52&&found[1].score>=1.45){navTo('clarify');return}
 chooseRow(found[0].id,'write')}
}
function more(){
 let found=match(st.typed),list=found.filter((r,i)=>(found.dual||r.score>=1.45)&&i<4);if(list.length===1&&st.view==='clarify'){list=[];found=[]}
 words.innerHTML='<h1>'+(!found.length?t('这次更牵挂哪一件事？','願いにいちばん近いのはどれですか？'):t('哪件事更重要？','いちばん気になるのは？'))+'</h1><p class="echo">'+escape(st.typed)+'</p>'+
 (list.length?'<div class="answers">'+list.map(r=>btn('intent'+r.id,tr(r.label))).join('')+'</div>':groupBtns())+btn('back',t('改写心愿','書き直す'),'quiet')
}
function topic(){
 const leader=rows.find(r=>r.group===st.group);
 if(leader)lead83(leader.id);
 ahead100(rows.filter(r=>r.group===st.group&&r!==leader).slice(0,5),'topic',st.group);
 words.innerHTML='<h1>'+tr(categories[st.group])+'</h1><div class="answers">'+rows.filter(r=>r.group===st.group).map(r=>btn('b'+r.id,tr(r.label))).join('')+'</div>'+btn('back',t('换个主题','テーマを変える'),'quiet')
}
// Present a reading once. Preserve every independent source occurrence.
function label72(d){return (d.reader72||d.name)+(d.aspect72?'　'+tr(d.aspect72):'')}
const groups100=new WeakMap();
function grouped72(r){
 const saved=groups100.get(r.ids);
 if(saved&&saved.alts===st.alts72)return {...r,ids:saved.ids,sheets:saved.sheets};
 const deck=new Map();
 for(const id of r.ids){
   const plate=books[id],shared=JSON.stringify([plate.book,plate.reader72||plate.name,plate.aspect72||null,plate.reading]);
   if(!deck.has(shared))deck.set(shared,[]);
   deck.get(shared).push(id)
 }
 const pile=[...deck.values()].sort((a,b)=>Number(!!books[b[0]].publicImage)-Number(!!books[a[0]].publicImage)),sheets=[],ids=[];
 while(pile.length){
   const last=books[ids.at(-1)],ix=last?pile.findIndex(a=>books[a[0]].name!==last.name&&books[a[0]].reading[0][0]!==last.reading[0][0]):0;
   const a=pile.splice(Math.max(0,ix),1)[0],pick=st.alts72?.[a[0]];
   sheets.push(a);ids.push(a.includes(pick)?pick:a[0])
 }
 groups100.set(r.ids,{alts:st.alts72,ids,sheets});return {...r,ids,sheets}
}
function moreArt72(){
 const r=row(),a=r.sheets[st.k],old=key(),source=books[old];
 if(a.length<2||document.querySelector('#other72'))return;
 const dlg=document.createElement('dialog');dlg.id='other72';dlg.setAttribute('aria-labelledby','group72');
 dlg.innerHTML='<header><h2 id="group72">'+escape(label72(source))+'</h2><button type="button" aria-label="'+t('关闭','閉じる')+'"><svg width="23" height="23" viewBox="0 0 24 24"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="1.3"/></svg></button></header><div class="sheet72"></div>';
 // This is a secondary view of the same entry. It never opens an action.
 const grid=dlg.querySelector('div'),exit=()=>{if(dlg.open)dlg.close();dlg.remove()};
 dlg.querySelector('button').onclick=exit;
 dlg.onclose=()=>dlg.remove();
 dlg.onclick=e=>{if(e.target===dlg){const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)exit()}};
 const observer=new IntersectionObserver(list=>{
   for(const entry of list)if(entry.isIntersecting){
    const btn=entry.target;observer.unobserve(btn);
    ink(+btn.dataset.art).then(pic=>{
      if(!btn.isConnected)return;
      const c=document.createElement('canvas');c.width=pic.width;c.height=pic.height;
      c.getContext('2d').drawImage(pic,0,0);btn.replaceChildren(c)
    }).catch(()=>{btn.textContent=t('重试','再読込');btn.onclick=()=>{btn.onclick=null;btn.textContent='';observer.observe(btn)}})
   }
 },{root:grid,rootMargin:'120px'});
 for(const n of a){
   const b=document.createElement('button'),d=books[n];
   b.dataset.art=n;b.setAttribute('aria-label',label72(d)+' '+tr(d.position));b.title=label72(d)+' '+tr(d.position);b.setAttribute('aria-pressed',String(n===old));
   b.addEventListener('click',()=>{
    if(!b.querySelector('canvas'))return;
    exit();if(n===old)return;
    st.alts72={...st.alts72,[a[0]]:n};remember();
    const cap=el('caption');cap.dataset.item='';
    const tile=el('rail').querySelector('[aria-pressed=true]');tile.replaceChildren();tile.setAttribute('aria-label',label72(d)+' '+tr(d.position));
    move(st.k,0,true);el('siblings72')?.focus({preventScroll:true})
   });
   grid.append(b);observer.observe(b)
 }
 document.body.append(dlg);dlg.showModal();
 grid.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
 dlg.addEventListener('close',()=>observer.disconnect(),{once:true})
}
function siblingButton72(){
 const group=row().sheets[st.k],pager=el('pager');
 pager.querySelector('#siblings72')?.remove();
 if(st.view!=='gallery')return;
 const alone=row().ids.length===1;
 for(const x of pager.children)x.hidden=alone;
 pager.style.visibility=alone&&group.length===1?'hidden':'visible';
 pager.classList.toggle('solo72',alone);
 if(group.length<=1)return;
 const b=document.createElement('button');b.type='button';b.id='siblings72';
 b.innerHTML='<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="M1 1h5v5H1z M10 1h5v5h-5z M1 10h5v5H1z M10 10h5v5h-5z"/></svg><span>'+t('同题符图','ほかの図')+'</span>';
 b.setAttribute('aria-haspopup','dialog');b.onclick=moreArt72;pager.append(b)
}

function caption(){
 const n=key(),d=books[n];
 const details=el('source')||document.createElement('details');details.id='source';details.open=false;const cap=el('caption'),title=ja?d.book.replace('《','『').replace('》','』').replace('卷','巻'):d.book;
 const place=d.position?tr(d.position):(ja?d.place.replace('影像 ','画像').replaceAll(' · ','・').replace('张八','張八').replace('栏','欄'):d.place);
 const text=tr(d.reading).filter(Boolean);
 if(!d.publicImage)text.push(t('本站未附符图，可在原典中查看。','この符の図は本サイトに掲載していません。原典でご覧ください。'));
 cap.innerHTML='<h2>'+escape(d.snippet72?'「'+d.snippet72+'」':(d.reader72||d.name))+(d.aspect72?'<span class="aspect72">'+escape(tr(d.aspect72))+'</span>':'')+'</h2>';
 cap.dataset.item=d.id;
 if(st.view==='gallery'){
  const block=document.createElement('div');block.className='folio';
  const volume=document.createElement('small');volume.textContent=title;
  const line=document.createElement('p');
  for(const sentence of text){let phrase=document.createElement('span');phrase.textContent=sentence;line.append(phrase)}
  block.append(line,details);cap.append(block);
  if(!reduced())block.animate([{opacity:.05,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:415,easing:'ease-out'})
 }
 if(!reduced())cap.firstChild.animate([{opacity:.12,transform:'translateY(6px)',filter:'blur(4px)'},{opacity:1,filter:'blur(0px)',transform:'none'}],{duration:370,easing:'ease-out'});
 const dots=el('count');if(!dots.children.length)for(let i=0;i<Math.min(7,row().ids.length);i++)dots.append(document.createElement('i'));
 [...dots.children].forEach((p,i)=>p.classList.toggle('here',i===Math.round((dots.children.length-1)*st.k/Math.max(1,row().ids.length-1))));
 siblingButton72();
 const scope=d.id.startsWith('ZZ-')?t('原书中这道符的名称','原典に記された符の名'):tr(({one:['这道符的记载','この符についての記述'],group:['这几道符共用的说明','複数の符に共通する記述'],part:['局部旁的注解','図の一部に添えられた注記'],section:['这组符在书中的名称','これらの符に共通する見出し']})[d.scope]);
 if(st.view==='action')el('how65').append(details);
 details.innerHTML='<summary aria-label="'+t('出处与原文　','出典と原文　')+escape(title)+'"><span>'+escape(title)+'</span><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" stroke-width="1.15"/></svg></summary><p><a href="'+escape(d.url)+'" rel="noreferrer" target="_blank">'+escape(title+' '+place)+' ↗</a></p><p class="excerpt">'+scope+'<br>「'+escape(d.excerpt.replaceAll('｜','」「'))+'」</p>'+(d.located?'<p><a href="../universe.html?sky='+document.documentElement.dataset.draft55+'&lang='+(ja?'ja':'zh')+'#loc='+d.id+'~0" target="_blank" rel="noreferrer">'+t('原图与部件','原図と構成要素')+' ↗</a></p>':'');
 {
   const cite=document.createElement('div');cite.className='cite';
   const src=el('source');if(d.snippet72){const p=document.createElement('p');p.textContent=t('原书组题　','原典の見出し　')+d.name;cite.append(p)}
   cite.append(...Array.from(src.querySelectorAll('p')));
   for(const [page,topic] of [[d.headPage72,t('组题','見出し')],[d.notePage72,d.scope==='section'?t('篇名','見出し'):t('原注','原注')]]){
     if(!page)continue;
     const ref=document.createElement('a'),line=document.createElement('p');
     ref.href=d.url.split('#')[0]+'#page='+page;ref.target='_blank';ref.rel='noreferrer';
     ref.textContent=topic+'　'+t('影印第 '+page+' 页','影印本 第'+page+'頁')+' ↗';line.append(ref);cite.append(line)
   }
   src.append(cite);
 }
}
function move(k,slip=0,initial=false){
 const old=st.k;
 st.k=(k+row().ids.length)%row().ids.length;remember();caption();
 const current=row().ids,count=current.length;
 const fill=async(b,num)=>{
  if(b.firstChild||b.dataset.rendering){if(st.view==='gallery'&&b.dataset.abs==='0')window.make70.prepare100(b.querySelector('canvas'));return}
  b.dataset.rendering='true';
  try{
   if(!books[num].publicImage){
    const p=document.createElement('span');p.className='source73';p.textContent=books[num].name;b.replaceChildren(p);return
   }
   const src=await ink(num,+b.dataset.abs===0?'high':'low');
   if(!b.isConnected||Number(b.dataset.abs)>4)return;
   const c=document.createElement('canvas');c.width=src.width;c.height=src.height;
   const brush=c.getContext('2d');brush.drawImage(src,0,0);
   if(st.view==='action'&&st.proof){
     window.make70.paint(brush,src);c.dataset.cinnabar='1'
   }
   b.replaceChildren(c);if(st.view==='gallery'&&b.getAttribute('aria-pressed')==='true')window.make70.prepare100(c);
   if(b.getAttribute('aria-pressed')==='true')words.querySelector('[data-cmd=send],[data-cmd=pick]').disabled=false
  }catch{
   if(b.isConnected){b.dataset.fail='1';b.textContent=t('重新加载','再読み込み')}
  }finally{delete b.dataset.rendering}
 };
 const commit=words.querySelector('[data-cmd=send],[data-cmd=pick]');
 if(st.view==='gallery'){
   const citation=!shelf().publicImage;
   commit.textContent=citation?t('查看原典 ↗','原典を開く ↗'):t('选这一张','この符を選ぶ');
   commit.disabled=false
 }
 commit.disabled=!!shelf().publicImage&&!el('rail').querySelector('[data-cmd="k'+st.k+'"] canvas');
 el('rail').querySelectorAll('button').forEach((b,i)=>{let pos=i-st.k;if(pos>count/2)pos-=count;if(pos< -count/2)pos+=count;
 b.style.setProperty('--pos',pos);b.style.setProperty('--abs',Math.abs(pos));b.setAttribute('aria-pressed',String(pos===0));b.tabIndex=pos===0?0:-1;b.dataset.abs=Math.abs(pos);b.dataset.hide=String(Math.abs(pos)>2);b.style.zIndex=5-Math.abs(pos);
 b.dataset.origin100=String(current[i]);
 if(!pos)fill(b,current[i]);
 else if(st.view==='gallery'&&Math.abs(pos)<=3){
   // Defer secondary processing while preserving the selected card's priority.
   const delay=Math.abs(pos)===1?18:Math.abs(pos)===2?86:240;
   if(Math.abs(pos)<=2||idle100.can())setTimeout(()=>{
     if(!b.isConnected||+b.dataset.abs>3||st.view!=='gallery'||b.dataset.origin100!==String(current[i]))return;
     fill(b,current[i])
   },delay)
 }else if(b.firstChild&&Math.abs(pos)>4)b.replaceChildren();
 });
 if(st.view==='gallery'){
  const rail=el('rail');glide65(rail,rail.querySelectorAll('button'),old,st.k,slip,initial);
  if(!initial&&old!==st.k&&matchMedia('(pointer:coarse)').matches&&!reduced())try{navigator.vibrate?.(9)}catch{}
 }
}
function display(action){
 const first83=key();
 if(books[first83]?.publicImage)ink(first83,'high').catch(()=>{});
 if(action)window.make70.restore(st.impression);
 let list=row().ids;
 document.body.dataset.step69=action?'use':'';
 const label=action?t('用符','符の用い方'):tr(row().reason||row().label);
 const choices=[0,2,3,4,5,7,8];
 words.innerHTML='<div class="browseTop">'+btn('back',t('返回','戻る'),'back')+'<h1>'+escape(label)+'</h1></div>'+
 '<div id="rail">'+list.map((n,i)=>'<button class="plate" aria-label="'+escape(label72(books[n])+(books[n].position?tr(books[n].position):''))+'" data-cmd="k'+i+'"></button>').join('')+'</div>'+
 '<div id="pager">'+btn('prev','<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m14 5-7 7 7 7"/></svg><span class="sr">'+t('上一张','前へ')+'</span>')+'<span id="count" aria-hidden="true"></span>'+btn('next','<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m10 5 7 7-7 7"/></svg><span class="sr">'+t('下一张','次へ')+'</span>')+'</div>'+
 '<div id="caption" aria-live="polite"></div>'+
 (action?'<fieldset id="methods"><legend class="sr">'+t('选择演示方式','符の用い方を選ぶ')+'</legend>'+choices.map(i=>btn('m'+i,tr(methods[i]),'pill')).join('')+'</fieldset><p class="tip"></p>'+'<div class="stageActions">'+btn('send',t('寄放心愿','願いを託す'),'commit')+'</div>':
 btn('pick',t('选这一张','この符を選ぶ'),'commit')+
 (st.via==='write'?btn('reword',t('改选主题','テーマを選び直す'),'quiet revise'):''));
 if(action){
  const info=document.createElement('div');info.id='how65';info.setAttribute('role','status');
  info.setAttribute('aria-atomic','true');info.innerHTML='<span></span><small></small>';
  words.querySelector('.tip').replaceWith(info);
  words.querySelector('[data-cmd="send"]').setAttribute('aria-describedby','how65');
 }
 let rail=el('rail'),gesture=null;
 move(st.k,0,true);
 if(action){wirePreview();method(st.method);measure72();return}
 const listButtons=rail.querySelectorAll('button');
 rail.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;gesture=[e.clientX,e.clientY,e.pointerId,false]};
 rail.onpointercancel=()=>{if(gesture)move(st.k);gesture=null};
 rail.onpointermove=e=>{
   if(!gesture||e.pointerId!==gesture[2])return;
   let dx=e.clientX-gesture[0];
   if(!gesture[3]&&Math.abs(dx)>6&&Math.abs(dx)>Math.abs(e.clientY-gesture[1])){rail.setPointerCapture(e.pointerId);gesture[3]=true}
   if(gesture[3])drag65(rail,listButtons,st.k,dx)
 };
 rail.onpointerup=e=>{if(!gesture||e.pointerId!==gesture[2])return;let dx=e.clientX-gesture[0];
  if(gesture[3]){stamp=performance.now()+110;move(st.k-(Math.abs(dx)>24?Math.sign(dx):0),dx)}
  gesture=null
 };
 let lastWheel=0;rail.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<3)return;
  e.preventDefault();let now=performance.now();if(now-lastWheel>240)move(st.k+Math.sign(e.deltaX));lastWheel=now
 },{passive:false});
}
function describeMethod(n,preview=false){
 const info=el('how65'),box=el('methods');
 if(!info||!box)return;
 const prev=info.dataset.which;
 box.querySelectorAll('button').forEach(b=>b.toggleAttribute('data-hover72',preview&&n!==st.method&&b.dataset.cmd==='m'+n));
 if(preview&&prev===String(n))return;
 info.dataset.which=String(n);
 if(preview)window.preview72(n,ja);
 else window.riteNote(n,tr(methods[n]),ja);
 if(prev&&prev!==String(n)&&!reduced()){
   info.getAnimations().forEach(a=>a.cancel());
   info.animate([{opacity:.46,transform:'translateY(2px)'},{opacity:1,transform:'none'}],{duration:165,easing:'ease-out'})
 }
}
// Measure all seven notes offscreen once. No active text, focus or
// scroll position is changed while the actual user moves between pills.
function measure72(){
 const info=el('how65');
 if(!info||!info.clientWidth)return;
 const sample=info.cloneNode(true);
 sample.setAttribute('aria-hidden','true');sample.inert=true;sample.removeAttribute('role');
 sample.style.cssText='position:fixed;top:0;left:-200vw;min-height:0;visibility:hidden;pointer-events:none;width:'+info.getBoundingClientRect().width+'px;max-width:none';
 sample.querySelectorAll('[open]').forEach(e=>e.removeAttribute('open'));
 words.append(sample);
 let mx=0;
 for(const n of [0,2,3,4,5,7,8]){
   const [label,gesture,book]=window.text72(n,ja);
   sample.querySelector('span').textContent=label;sample.querySelector('small').textContent=gesture;
   const h=sample.querySelector('summary span');if(h)h.textContent=book;
   mx=Math.max(mx,sample.offsetHeight)
 }
 sample.remove();info.style.setProperty('--descSpace',(mx+1)+'px')
}
let measureFrame;
addEventListener('resize',()=>{cancelAnimationFrame(measureFrame);measureFrame=requestAnimationFrame(measure72)});
document.fonts.ready.then(measure72);
function wirePreview(){
 const box=el('methods');
 let pointed=null,focused=null;
 const preview=()=>{
   if(!box.isConnected||document.body.classList.contains('acting')||document.body.dataset.inking)return;
   const selected=pointed??focused??st.method;
   describeMethod(selected,true)
 };
 for(const b of box.querySelectorAll('button')){
   const n=Number(b.dataset.cmd.slice(1));
   b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen'){pointed=n;preview()}});
   b.addEventListener('pointerleave',e=>{if(pointed===n){pointed=null;preview()}});
   b.addEventListener('focus',()=>{if(b.matches(':focus-visible')){focused=n;preview()}});
   b.addEventListener('blur',()=>{focused=null;preview()})
 }
 box.addEventListener('pointerdown',()=>{focused=null});
 box.addEventListener('keydown',()=>{pointed=null;preview()})
}

function method(n){st.method=n;remember();el('methods').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cmd==='m'+n)));
 describeMethod(n,false);
 document.querySelector('[data-cmd=send]').textContent=[['点燃','火をつける'],['落笔','書く'],['系上','結ぶ'],['贴上','貼る'],['悬起','掛ける'],['投水','水に投じる'],['落印','押す'],['入囊','袋に入れる'],['演示','再現を見る']][n][+ja];
}
const verses102={"0":[["愿你从容应考，顺利过关。","落ち着いて試験に臨み、合格できますように。"],["愿平日所学，考时都用得上。","試験で日頃の勉強が生かせますように。"],["愿你拿到考卷，心里就有底。","問題を見て、これならできると思えますように。"],["愿难题也能找到解法。","難しい問題も解き方がひらめきますように。"],["愿你答完最后一题，还有时间检查。","最後の一問まで解いて、見直す時間もありますように。"],["愿你考出平日的好水平。","本番でいつもの力を出し切れますように。"],["愿你的成绩如你所盼。","目標の点数に届きますように。"],["愿放榜那天，传来好消息。","合格発表の日に、うれしい知らせが届きますように。"]],"1":[["愿你静得下心，读得进书。","心静かに勉強に集中できますように。"],["愿你读到难处，也能豁然开朗。","分からなかったことが、ふと腑に落ちますように。"],["愿你读到好书，遇到良师。","よい本とよい先生に出会えますように。"],["愿新学的本领，越用越熟。","新しく学んだことが、使うたびに身につきますように。"],["愿你的好奇心，常有新发现相伴。","知りたいことを追いかけて、新しい発見ができますように。"],["愿你能把所学讲得明明白白。","学んだことを自分の言葉で分かりやすく伝えられますように。"],["愿你常有一起切磋的良伴。","一緒に学び、教え合える仲間に恵まれますように。"],["愿用功的日子，换来学业长进。","勉強に励んだ分だけ、力がつきますように。"]],"2":[["愿你遇到适合自己的工作。","自分に合う仕事に巡り会えますように。"],["愿你投出的简历，早有回音。","応募した先から、うれしい返事が届きますように。"],["愿面试时，你能自在地说出所想。","面接で気負わずに自分の思いを話せますように。"],["愿你的长处，恰是对方所求。","自分の強みと、相手の求めるものが合いますように。"],["愿有人赏识你积累的经验。","これまでの経験を買ってくれる人に出会えますように。"],["愿面试时，你能从容谈起自己的长处。","面接で、自分の良さを伝えられますように。"],["愿你找到能安心久留的地方。","安心して長く働ける職場が見つかりますように。"],["愿你如愿获聘，欢喜上任。","希望の職場に採用され、晴れやかに初日を迎えられますように。"]],"3":[["愿手头的事，从头到尾都顺利。","今の仕事が、最後まで順調に進みますように。"],["愿你的好主意有机会实现。","よいアイデアを形にする機会に恵まれますように。"],["愿共事的人彼此合拍。","一緒に働く人と息が合いますように。"],["愿你得心应手，也有新的长进。","仕事をうまくこなしながら、新しい力も身につきますように。"],["愿紧要关头，恰有得力帮手。","ここぞというときに、頼もしい助けが得られますように。"],["愿商谈顺利，合作长久。","商談がまとまり、末永いお付き合いになりますように。"],["愿你做出的成绩，得到应有的肯定。","仕事の成果が正当に評価されますように。"],["愿你有机会一展所长，担当重任。","得意なことを生かせる大役を任されますように。"]],"4":[["愿流言止于耳边，不扰你心。","うわさ話を耳にしても、心穏やかでいられますように。"],["愿你说过的话，不被曲解。","言葉の真意が、誤解なく伝わりますように。"],["愿无凭无据的话，无人再传。","根も葉もない話が広がりませんように。"],["愿与你来往的人，表里如一。","陰でも表でも変わらず誠実な人に恵まれますように。"],["愿你远离口舌，安心做事。","人のうわさに煩わされず、やることに打ち込めますように。"],["愿你不被卷入旁人的纷争。","人の争いに巻き込まれずにすみますように。"],["愿是非面前，有人肯听你说。","何かあったとき、言い分を聞いてくれる人がいますように。"],["愿你所做的一切，都有人公正看待。","自分のしたことを、公平に見てもらえますように。"]],"5":[["愿你与人相处，轻松自在。","人といるときも、自然体でいられますように。"],["愿你遇到聊得来的人。","話の合う人に出会えますように。"],["愿彼此珍惜的心意，都能传到。","お互いを大切に思う気持ちが伝わり合いますように。"],["愿偶有误会，也能一笑说开。","行き違いがあっても、笑って話し合えますように。"],["愿意见不同，仍能好好说话。","意見が違っても、穏やかに話せますように。"],["愿久未相见，再会依然亲近。","久しぶりに会っても、前と変わらず親しく話せますように。"],["愿你与亲近的人常有相聚的时光。","親しい人と過ごせる時間がたくさんありますように。"],["愿好缘分有个好开头，也能长久。","よいご縁に恵まれ、末永く続きますように。"]],"6":[["愿纷争有个公道的结果。","争いに公正な決着がつきますように。"],["愿双方都能安心说出原委。","双方が安心して事情を話せますように。"],["愿有争议的地方，早日查明。","争いのもとになった事実が早く明らかになりますように。"],["愿有公正的人从中调解。","公平な立場で間に入ってくれる人に恵まれますように。"],["愿各有难处，也能找到两全之策。","互いの事情をくみ、双方が納得できる道が見つかりますように。"],["愿该澄清的事，说得清也听得明。","誤解を解くための説明が、きちんと相手に届きますように。"],["愿谈妥的事，双方都能守约。","話し合いで決めたことを、お互いに守れますように。"],["愿风波平息，日子安稳如常。","もめごとが収まり、穏やかな日常が戻りますように。"]],"7":[["愿阖家平安，四季安康。","家族みんなが一年を通して健やかに過ごせますように。"],["愿家人出门顺遂，归来无恙。","家族が行く先々で無事に過ごし、元気に帰れますように。"],["愿一家人常能围坐吃饭。","家族そろって食卓を囲める日がたくさんありますように。"],["愿相隔再远，也常有平安的消息。","遠く離れていても、元気な便りが届きますように。"],["愿风雨来时，家中安然。","雨風の強い日も、家族が無事でいられますように。"],["愿你所住之处，安稳舒心。","住まいが心からくつろげる場所でありますように。"],["愿家里老少，日日有笑声。","家族みんなの笑い声が毎日聞こえますように。"],["愿一家人日间无忧，夜里安睡。","家族が昼は心穏やかに、夜はぐっすり眠れますように。"]],"8":[["愿出门安心，归来一切安好。","留守の間も、家に何事もありませんように。"],["愿随身之物，出门归来一样不少。","大事な持ち物を一つもなくさず、家に帰れますように。"],["愿人来人往处，钱物无失。","人混みでも、お金や持ち物を盗まれませんように。"],["愿远行归来，家中一切如旧。","長く家を空けても、留守宅が無事でありますように。"],["愿旅途平顺，行李无恙。","旅先で荷物をなくさず、無事に過ごせますように。"],["愿心爱之物，长久留在身边。","愛着のある品を、いつまでも手元に置いておけますように。"],["愿一时遗落的物件，能遇上好心人。","落とし物をしたときは、親切な人に拾ってもらえますように。"],["愿重要的东西，要用时就在原处。","大事なものが、必要なときにいつもの場所にありますように。"]],"9":[["愿财源广进，日子宽裕。","収入が増えて、暮らしにゆとりが生まれますように。"],["愿生意兴隆，常有新客。","商売が繁盛し、新しいお客さんに恵まれますように。"],["愿来过的客人，还想再来。","一度来たお客さんが、また足を運んでくれますように。"],["愿买卖双方都称心。","売る人も買う人も満足できる取引になりますように。"],["愿好货遇到知音，卖个好价钱。","品物のよさが伝わり、よい値で売れますように。"],["愿每一分付出，都有相称的收入。","働きに見合う収入が得られますように。"],["愿有长久的进项，淡季也安心。","安定した収入があり、閑散期も安心して過ごせますように。"],["愿和气生财，好生意做得长久。","人の和に恵まれ、商売が末永く栄えますように。"]],"10":[["愿辛苦攒下的钱，守得住。","こつこつ貯めたお金を大切に守れますように。"],["愿每月开销过后，都有结余。","毎月の支払いを済ませても、手元にお金が残りますように。"],["愿少些意外花销，多些余裕。","思わぬ出費が少なく、家計にゆとりがありますように。"],["愿要紧时有钱可用。","いざというときに使える蓄えがありますように。"],["愿你花得称心，也攒得如意。","好きなことにお金を使いながら、貯金もできますように。"],["愿大笔开销都有着落，无须借贷。","大きな支払いも、借りずにまかなえますように。"],["愿钱款往来，分毫无损。","お金のやり取りで損をせずにすみますように。"],["愿为心愿攒的钱，如期攒足。","目標の金額を、予定どおりに貯められますように。"]],"11":[["愿今夜一躺下，就有睡意。","今夜は横になるとすぐに眠くなりますように。"],["愿夜深人静，心也清静。","夜が更けるころには、心も静まりますように。"],["愿放下白天的事，踏实睡一觉。","昼間のことを忘れて、ぐっすり眠れますように。"],["愿今夜的梦，醒来还想回味。","目が覚めても思い出したくなるような夢を見られますように。"],["愿半夜偶醒，也能安然再睡。","夜中に目が覚めても、またすんなり眠れますように。"],["愿一夜好眠，晨光里自然醒来。","ぐっすり眠って、朝の光で自然に目覚められますように。"],["愿无论睡在哪里，都像在家一样安稳。","どこにいても、わが家のように安心して眠れますように。"],["愿睡足一觉，醒来神清气爽。","たっぷり眠って、すっきり目覚められますように。"]],"12":[["愿此刻能安心地松一口气。","今、ほっとひと息つけますように。"],["愿纵有惊吓，也能很快定下心来。","驚くことがあっても、すぐに落ち着けますように。"],["愿心里不安时，有人陪你说说话。","心細いとき、話し相手がいてくれますように。"],["愿独处的时候，也能感到安心。","一人でいるときも安心して過ごせますように。"],["愿等待消息的日子，心里安定。","知らせを待つ間も、穏やかな気持ちでいられますように。"],["愿走到陌生的地方，也不慌张。","初めての場所でも、慌てずに過ごせますように。"],["愿夜幕落下，心头也有安宁。","日が暮れても、心安らかに過ごせますように。"],["愿你随时都有个安心歇脚的地方。","いつでも安心してひと休みできる場所がありますように。"]],"13":[["愿心头的愁，今夜轻些。","今夜は心の重荷が軽くなりますように。"],["愿思念里也有暖意。","懐かしさに心が温まりますように。"],["愿想说话时，有人静静听。","話したいとき、聞いてくれる人がいますように。"],["愿独处时也能心安。","ひとりの時間も心安らかに過ごせますように。"],["愿回想往事时，还记得笑容。","懐かしい笑顔を思い出せますように。"],["愿难过时，身边有个依靠。","つらいときに、頼れる人がそばにいますように。"],["愿你能自在地哭，也开怀地笑。","泣きたいときに泣き、心から笑えますように。"],["愿明天有件让你欢喜的小事。","明日は小さな喜びに出会えますように。"]],"14":[["愿心底的疑问有个明白的答案。","心に残る疑問が解けますように。"],["愿你看清最珍视的事。","大切にしたいものが見えてきますように。"],["愿你有余裕，把事情想清楚。","納得のいくまで考える時間がありますように。"],["愿犹豫时，有人一语点明。","迷ったとき、よい助言に恵まれますように。"],["愿众说纷纭时，仍听得见心声。","周りの声に惑わされず、本心を見つめられますように。"],["愿下一步往哪里走，心里有数。","次の一歩をどこへ踏み出すか、見えてきますように。"],["愿做决定时，心里踏实。","自分で納得して決められますように。"],["愿往后回想，仍庆幸这次选择。","いつか、選んでよかったと思えますように。"]],"15":[["愿搬家顺利，行李完好。","引っ越しの荷物が無事に届きますように。"],["愿新居的第一夜，安稳好眠。","新居での最初の夜、ぐっすり眠れますように。"],["愿新家有一角，正合你心意。","新しい家にお気に入りの場所ができますように。"],["愿在新住处，遇见好邻居。","引っ越し先でよい隣人に恵まれますように。"],["愿新家附近，有你喜欢的风景。","新居の近くで好きな景色に出会えますように。"],["愿新居常有饭香和笑声。","新居にごはんの香りと笑い声が満ちますように。"],["愿推开新家的门，就能松口气。","新しい家の扉を開けるたび、ほっとできますように。"],["愿新居四季舒适。","新しい家で一年中心地よく暮らせますように。"]],"16":[["愿启程顺利，一路顺风。","よい旅立ちになりますように。"],["愿沿途天气晴好，视野开阔。","道中はよく晴れて、遠くまで見渡せますように。"],["愿一路畅通，如期抵达。","順調に進み、予定どおり着けますように。"],["愿赶路之余，也有歇脚的好去处。","道すがら、ひと息つける場所が見つかりますように。"],["愿路上遇事，有人相助。","旅先で困ったとき、助けが得られますように。"],["愿走到哪里，都能报一声平安。","行く先々で、無事を知らせることができますように。"],["愿此行顺心，所办之事顺利。","道中無事で、旅の目的を果たせますように。"],["愿平安归来，带回一段好回忆。","よい思い出とともに、無事に帰れますように。"]],"17":[["愿平安常伴左右。","いつも無事でいられますように。"],["愿你出入平安，远近无忧。","近くへも遠くへも、安心して出かけられますように。"],["愿平日忙碌，也免磕碰受伤。","忙しい日も、けがなく過ごせますように。"],["愿身处陌生之地，依然安稳。","見知らぬ土地でも、無事に過ごせますように。"],["愿独自走夜路，也能一路平安。","夜道をひとりでも無事に歩けますように。"],["愿遇险时，来得及避开。","危険をとっさに避けられますように。"],["愿紧要关头，有人伸手相助。","いざというとき、助けの手が届きますように。"],["愿与牵挂的人，彼此无恙。","大切な人とお互い無事でいられますように。"]],"18":[["愿邪祟远离，日子清静。","災いを遠ざけ、穏やかに暮らせますように。"],["愿家门之内，不受侵扰。","家の中の安らぎが乱されませんように。"],["愿夜里安宁，梦中无惊。","夜は静かに、怖い夢を見ずに眠れますように。"],["愿夜再深，也能独处无惧。","夜更けもひとりで安心して過ごせますように。"],["愿心神安定，不为怪声所惊。","聞き慣れない音にも心を乱されませんように。"],["愿心中安定，不为怪谈所扰。","怖い話を耳にしても心が騒ぎませんように。"],["愿家中避邪迎福。","家に魔が寄りつかず、福が訪れますように。"],["愿所珍惜的人，也免受惊扰。","大切な人の平穏も守られますように。"]],"19":[["愿家中四季无火患。","一年を通じて、家が火災に遭いませんように。"],["愿一日三餐，灶上平安。","毎日の炊事で火の事故が起きませんように。"],["愿用火之人，免受灼伤。","火を扱う人がやけどをしませんように。"],["愿睡下时，炉火已熄，心里安稳。","火の始末を終えて、安心して眠れますように。"],["愿外出时，家中免受火患。","留守の間も、家が火事に遭いませんように。"],["愿天干风大时，也无火患。","乾いた風の強い日も、火事が起きませんように。"],["愿一街一巷，灯火平安。","この町のどの家も、火の難を免れますように。"],["愿山林草木，免遭野火。","野山の草木が火災から守られますように。"]],"20":[["愿风雷过境，人安屋稳。","嵐が過ぎても、人も家も無事でありますように。"],["愿雷声早歇，夜里好眠。","雷が早くやんで、ぐっすり眠れますように。"],["愿大风吹过，门窗完好。","強風でも戸や窓が無事でありますように。"],["愿雷雨来时，身边有处可避。","雷雨のとき、すぐに避難先が見つかりますように。"],["愿赶在风雨前，人人都能到家。","嵐が来る前に、みんな家に帰れますように。"],["愿家园免遭雷击。","住まいが落雷の被害に遭いませんように。"],["愿风过田间，庄稼不倒。","強い風が吹いても、作物が倒れませんように。"],["愿风雨过后，万家灯火依然明亮。","嵐のあとも、町の明かりが消えませんように。"]],"21":[["愿你岁岁安康，长享好时光。","いつまでも健やかに、長生きできますように。"],["愿三餐有味，夜里好眠。","ごはんをおいしく食べ、夜はよく眠れますように。"],["愿四季更替，身体安泰。","季節の変わり目も、元気に過ごせますように。"],["愿年岁添了，脚步依旧轻快。","年を重ねても、軽やかに歩けますように。"],["愿病痛少些，日子舒心。","体のつらさが和らぎ、楽に過ごせますように。"],["愿日日有精神，做喜欢的事。","毎日元気に好きなことを楽しめますように。"],["愿你与牵挂的人，常能健康相聚。","大切な人と、何度でも元気に会えますように。"],["愿年年有好身体，去看花开。","いつまでも元気に花見を楽しめますように。"]],"22":[["愿盼望的小生命，平安到来。","待ち望む赤ちゃんを無事に迎えられますように。"],["愿这份期盼，迎来好消息。","心待ちにしている知らせが届きますように。"],["愿小生命健康长成。","小さな命が健やかに育ちますように。"],["愿等待相见的日子，身心安好。","会える日まで、心身ともに健やかでありますように。"],["愿有人陪你一起期盼。","同じ願いを分かち合える人がいますように。"],["愿盼着孩子的日子里，夜夜好眠。","赤ちゃんを待つ間、毎晩よく眠れますように。"],["愿有天听见小小的心跳。","小さな鼓動が聞こえる日が来ますように。"],["愿怀中有个安睡的宝宝。","赤ちゃんを腕に抱いて、寝顔を見られますように。"]],"23":[["愿分娩顺利，母子平安。","母子ともに無事にお産を終えられますように。"],["愿临产时，身边有信得过的人。","お産のとき、信頼できる人がそばにいますように。"],["愿生产时少些疼痛。","お産の痛みが少しでも軽くすみますように。"],["愿迎接孩子时，心里安定。","穏やかな気持ちで出産を迎えられますように。"],["愿分娩时，你的意愿受到尊重。","お産の希望を尊重してもらえますように。"],["愿平安迎来一声响亮的啼哭。","元気な産声が聞けますように。"],["愿初次相见，满心欢喜。","赤ちゃんと初めて会う瞬間が喜びに満ちますように。"],["愿产后安心休养，恢复顺利。","産後はゆっくり休めて、順調に回復しますように。"]],"24":[["愿孩子平安长大。","子どもが無事に育ちますように。"],["愿孩子吃得香，睡得甜。","おいしく食べて、ぐっすり眠れますように。"],["愿孩子自在玩耍，平安归来。","思いきり遊んで、けがなく帰れますように。"],["愿孩子身边常有人疼爱。","子どもが周りの人に愛されますように。"],["愿孩子遇到难处，敢开口求助。","困ったときに「助けて」と言えますように。"],["愿孩子在陌生的地方也能安心。","初めての場所でも安心して過ごせますように。"],["愿孩子有说有笑，身边有伴。","子どもに一緒に笑い合える仲間ができますように。"],["愿孩子四季少病，日日有精神。","一年中、病気をせず元気に過ごせますように。"]],"25":[["愿久旱之地，得一场甘霖。","日照りの続く土地に、恵みの雨が降りますように。"],["愿今夜檐下听得雨声。","今夜は軒先に雨音が聞こえますように。"],["愿雨水浸透泥土，润到根底。","土の奥まで雨がしみて、根に届きますように。"],["愿新播的种子，赶上及时雨。","まいたばかりの種に、折よく雨が降りますように。"],["愿雨落山间，溪水复流。","山に雨が降り、沢に流れが戻りますように。"],["愿一场好雨，蓄满池塘。","ひと雨で、ため池が水で満ちますように。"],["愿雨量恰好，滋润田地。","畑を潤す、ほどよい雨が降りますように。"],["愿清晨推窗，正逢好雨。","朝、窓を開けたら雨が降っていますように。"]],"26":[["愿檐下的雨声，今夜就停。","今夜は軒の雨音がやみますように。"],["愿明早推窗，满眼晴光。","朝、窓を開けたら晴れていますように。"],["愿云散以后，山也露出来。","雲が切れて、山が見えますように。"],["愿连日的阴雨，到今天为止。","降り続いた雨が今日で上がりますように。"],["愿午后能收起伞，好好走一走。","午後は傘を閉じて散歩できますように。"],["愿门前的小路早些晒干。","家の前の道が、日差しで乾きますように。"],["愿天光穿过云层，照进屋里。","雲間から部屋に光が差しますように。"],["愿今晚雨过，抬头有星。","今夜は雨が上がって、星が見えますように。"]],"27":[["愿播下的种子，齐齐发芽。","まいた種がそろって芽を出しますように。"],["愿春有好雨，秋有好收成。","春は雨に恵まれ、秋は豊作になりますように。"],["愿田里的庄稼，长得齐整。","作物がむらなく育ちますように。"],["愿这一季，穗穗饱满。","穂にぎっしりと実が入りますように。"],["愿收获时节，天公作美。","収穫の時期に晴天が続きますように。"],["愿一年的辛劳，换来满仓新粮。","一年の苦労が実り、蔵が穀物で満ちますように。"],["愿丰收的喜气，传遍乡里。","豊作の喜びが村じゅうに広がりますように。"],["愿收成足够过冬，也够来年留种。","冬の蓄えも来年の種も残せますように。"]],"28":[["愿桑树发新叶，正赶上蚕儿出壳。","桑が芽吹く頃に、蚕がかえりますように。"],["愿今年的桑叶，又嫩又足。","今年は柔らかな桑の葉が豊かに茂りますように。"],["愿蚕儿吃桑，满室沙沙作响。","蚕室に桑の葉を食む音が響きますように。"],["愿小蚕每次蜕皮都顺利。","蚕が無事に脱皮を重ねますように。"],["愿春蚕安好，吐丝有力。","春の蚕が元気に糸を吐きますように。"],["愿结下的茧，个个厚实。","一つひとつ、厚みのある繭ができますように。"],["愿收茧时，筐筐都装得满。","繭を摘む日に、かごがいっぱいになりますように。"],["愿新茧缫出的丝，细长有光。","繭から細くつやのある糸が長く取れますように。"]],"29":[["愿大大小小的牲畜都安好。","家畜が親子そろって健やかでありますように。"],["愿新生的小家伙，站得稳，长得壮。","生まれた子がしっかり立って、丈夫に育ちますように。"],["愿草料丰足，饮水清凉。","餌が十分にあり、きれいな水が飲めますように。"],["愿天热时，牲畜都有阴凉处歇脚。","暑い日も家畜が木陰で休めますように。"],["愿风雪天，圈舍里也暖和。","雪の日も小屋の中は暖かでありますように。"],["愿早晨添料时，个个胃口都好。","朝の餌をみんながよく食べますように。"],["愿傍晚归栏，一头也不少。","夕暮れには一頭残らず小屋へ戻れますように。"],["愿人安康，六畜兴旺。","家畜がよく育ち、育てる人も健やかでありますように。"]],"30":[["愿夜里听不到蚊声，一觉睡得香。","蚊の羽音に起こされず、ぐっすり眠れますように。"],["愿开窗纳凉，只有清风进来。","窓を開けたら、涼しい風だけが入りますように。"],["愿家里的米粮，免遭虫鼠糟蹋。","蓄えたお米が虫やネズミの害に遭いませんように。"],["愿灶间清爽，饭菜不招虫。","台所の食べ物に虫が寄りませんように。"],["愿墙角再无窸窣声。","部屋の隅で、もう物音がしませんように。"],["愿箱里的衣裳，换季时还完好。","衣替えまで、大切な服を虫に食われませんように。"],["愿院里花木，安然度过虫多的时节。","虫の多い季節も庭の草木が元気でありますように。"],["愿夏夜能在门前自在乘凉。","夏の夕べに、軒先でゆっくり涼めますように。"]],"31":[["愿这一年，从头到尾都平安。","年の初めから終わりまで、無事でありますように。"],["愿四时更替，身心轻安。","季節が巡っても、心も体も軽やかでありますように。"],["愿今年出门顺利，到家安心。","今年も出かけるたびに無事に帰れますように。"],["愿这一年，少些波折，多些欢喜。","心配が少なく、喜びの多い年になりますように。"],["愿岁末回望，惦念的人都好。","年の暮れに、皆の元気な顔が見られますように。"],["愿今年要办的事，件件顺心。","今年の計画が順調に進みますように。"],["愿这一岁常有亲友相伴。","この一年、親しい人と過ごす時間に恵まれますように。"],["愿今年的每个月，都有好消息。","今年は月ごとに、うれしい便りが届きますように。"]],"32":[["愿远近的人，都能安睡到天亮。","どこに暮らす人も、朝まで安心して眠れますように。"],["愿战火早息，离家的人有路可归。","戦火がやみ、故郷に帰れる日が来ますように。"],["愿孩子们能安心走在上学路上。","子どもたちが安心して学校へ通えますように。"],["愿每座城，都有寻常的清晨。","どの町にも、いつもの朝が訪れますように。"],["愿隔着山海，也能互报平安。","海を隔てても、互いの無事を伝え合えますように。"],["愿人们的分歧，能坐下来好好谈。","意見が違っても、話し合いで道が開けますように。"],["愿各地的街巷，常有笑声。","どの町の路地にも笑い声が響きますように。"],["愿世间长享太平。","幾年先までも、平和な世が続きますように。"]],"33":[["愿井水清，灶上有热汤。","井戸の水が澄み、台所に湯気が立ちますように。"],["愿日常用水，四季都够。","一年を通して、暮らしに必要な水が足りますように。"],["愿清早汲水，井里映着天光。","朝、水をくむ井戸に空が映りますように。"],["愿忙完一天，还有口热饭吃。","一日の終わりに、温かいご飯が食べられますように。"],["愿厨房里，照旧飘着家常饭香。","台所に、いつものご飯の香りが漂いますように。"],["愿烧水做饭，样样顺手。","お湯を沸かし、手際よく食事を作れますように。"],["愿家里人，常能围坐吃饭。","家族で食卓を囲む日が多くありますように。"],["愿一碗清水，一餐好饭，日日不缺。","きれいな水と食事に、毎日恵まれますように。"]],"34":[["愿破土这天，风和日暖。","工事の初日が穏やかな晴れの日になりますように。"],["愿地基打得牢，屋子住得久。","土台がしっかりして、末永く住めますように。"],["愿从开工到落成，人人平安。","工事に関わる人が皆、無事でありますように。"],["愿工地上，事事衔接顺当。","現場の作業が段取りよく進みますように。"],["愿四邻和气，施工顺利。","ご近所と仲よく、工事を進められますように。"],["愿你心里的那座家，如期落成。","思い描いた家が予定どおり建ちますように。"],["愿屋檐下，风雨无忧。","雨風の強い日も、家で安心して過ごせますように。"],["愿新屋落成，往后的日子安稳。","家が建ち、穏やかな暮らしが始まりますように。"]],"35":[["愿眼前这道坎，能平安迈过去。","目の前の難所を無事に越えられますように。"],["愿接连的烦心事，到这里就停。","重なった心配事が、ここで収まりますように。"],["愿为难的时候，有人搭把手。","困ったときに力を貸してくれる人がいますように。"],["愿遇到变故，也有时间从容应对。","不意の出来事にも、落ち着いて向き合えますように。"],["愿难办的事有转机。","行き詰まりを抜け出す糸口が見つかりますように。"],["愿担心的事，到头来只是虚惊。","心配していたことが取り越し苦労で済みますように。"],["愿明天比今天顺遂。","明日は今日より物事がうまく運びますように。"],["愿风波过后，能彼此报声平安。","ひと段落して、互いの無事を喜べますように。"]],"36":[["愿那些莫名的声响，今夜就歇了。","今夜は気になる物音がやみますように。"],["愿让你不安的事，早些弄明白。","気がかりなことのわけが早く分かりますように。"],["愿夜里醒来，也能安心睡回去。","夜中に目が覚めても、安心してまた眠れますように。"],["愿推开家门，还是熟悉的安稳。","家に帰って、いつものようにほっとできますように。"],["愿家人说起这件事时，都能松口气。","家族で話して、ほっとできますように。"],["愿独自在家，也能踏实自在。","家に一人でいるときも、くつろげますように。"],["愿屋里屋外，一切如常。","家の中も外も、いつもどおりでありますように。"],["愿今夜关灯时，心里没有牵挂。","今夜は心配なく明かりを消せますように。"]],"37":[["愿相隔两地，彼此都健康。","離れていても、お互い元気でいられますように。"],["愿牵挂的人，早日捎来平安信。","気にかけている人から無事の知らせが届きますように。"],["愿疫病早日平息。","病気の流行が早く収まりますように。"],["愿照料别人的人，也有人惦记。","看病する人にも、気遣ってくれる人がいますように。"],["愿相见的那天，大家都健健康康。","みんな元気に顔を合わせる日が来ますように。"],["愿街坊四邻，家家安康。","ご近所の皆さんが健やかに過ごせますように。"],["愿早日安心出门，见想见的人。","心置きなく、会いたい人に会いに行けますように。"],["愿病中的人，能安心休养。","病気の人が安心して療養できますように。"]],"38":[["愿今天，身上能轻快些。","今日は体が少しでも楽になりますように。"],["愿今晚不被疼痛惊醒。","今夜は痛みで目を覚まさずにすみますように。"],["愿胃口好些，饭菜吃得香。","食欲が戻り、ご飯をおいしく食べられますように。"],["愿难受时，有人听你说。","つらいときに、話を聞いてくれる人がいますように。"],["愿能放下手边的事，好好歇一歇。","用事をいったん置いて、体を休められますように。"],["愿不舒服的日子少一些。","体調のよい日が増えますように。"],["愿醒来时，精神比昨天好。","昨日より気持ちよく朝を迎えられますように。"],["愿早些有力气，做你喜欢的事。","好きなことを楽しめる元気が戻りますように。"]],"39":[["愿故人长眠安宁。","亡き人の眠りが穏やかでありますように。"],["愿送别的路，走得平安。","つつがなくお見送りができますように。"],["愿来不及说的话，也能寄托在花里。","言えなかった思いも、花に託せますように。"],["愿怀念时，有人与你说起往事。","懐かしい思い出を語り合う人がいますように。"],["愿想起故人的时候，也想起笑声。","あの人の笑い声も思い出せますように。"],["愿告别的这一天，有亲友相伴。","お別れの日に、親しい人がそばにいますように。"],["愿留下来的人，今夜能睡安稳。","見送った人たちが今夜は穏やかに眠れますように。"],["愿从前的好时光，能给你安慰。","共に過ごした日々が、心の支えになりますように。"]],"general":[["愿这份心意，能传到你惦念的人那里。","大切な人に、この思いが伝わりますように。"],["愿你等的消息，来得正好。","待っていた便りが、いい頃に届きますように。"],["愿今天有件值得高兴的小事。","今日、ささやかな喜びに出会えますように。"],["愿明早醒来，心头轻松些。","明日の朝は、心が少し軽くなっていますように。"],["愿想说的话，能好好说出口。","伝えたいことを、自分の言葉で話せますように。"],["愿珍惜的人和事，常在身边。","大切な人やものが、いつも身近にありますように。"],["愿出门有好天气，回家有好心情。","晴れた日に出かけて、いい気分で帰れますように。"],["愿忙碌之余，也有自己的时间。","忙しい日にも、自分の時間が持てますように。"],["愿你用心做的事，有个好结果。","心を込めたことが、よい結果につながりますように。"],["愿想见的人，恰好也有空。","会いたい人と、うまく都合が合いますように。"],["愿往后的日子，常有开怀的时候。","これからも声を上げて笑える日が増えますように。"],["愿此刻许下的心愿，早日实现。","今ここで願ったことが、近いうちにかないますように。"],["愿你所盼，终有回音。","あなたの願いが届きますように。"]]};
const memoryP102=new Map();
function drawLine102(){
 const topic=String(st.row in verses102?st.row:'general'),bank=verses102[topic],key='wishes.v3.'+topic;
 const extra=({0:8,1:11,2:1,3:7,4:4,5:0,6:10,7:5,11:3,14:12,16:6,31:2,37:9})[topic];
 const bonus=Number.isInteger(extra)?1:0;
 let deck=memoryP102.get(key);
 if(!deck){
   try{const saved=JSON.parse(sessionStorage.getItem(key));
    if(saved?.remaining?.every(i=>Number.isInteger(i)&&i>=0&&i<bank.length+bonus))deck=saved}catch{}
 }
 deck||={remaining:[],last:-1};
 if(!deck.remaining.length){
  const a=deck.remaining=Array.from({length:bank.length+bonus},(_,i)=>i);
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  if(a.at(-1)===deck.last&&a.length>1)[a[a.length-1],a[0]]=[a[0],a[a.length-1]];
 }
 deck.last=deck.remaining.pop();memoryP102.set(key,deck);
 try{sessionStorage.setItem(key,JSON.stringify(deck))}catch{}
 if(deck.last===bank.length)return 1000+40*16+extra;
 return 1000+(topic==='general'?40:+topic)*16+deck.last
}
function readLine102(i){
 const key=Math.floor((i-1000)/16);
 return verses102[key===40?'general':key]?.[(i-1000)%16]
}

function finish(reopen=false){
 const endings=done.concat([
 ['愿思念有处安放。','あの人を思う心が、そっと安らぎますように。'],
 ['愿你心里，渐渐有了答案。','心の迷いが晴れますように。'],
 ['愿新居的每个清晨，都让你安心。','新しい住まいで穏やかな朝を迎えられますように。'],
 ['愿你一路平安，归来如期。','旅を終え、無事に帰れますように。'],
 ['愿你所到之处，皆有平安。','行く先々で無事に過ごせますように。'],
 ['愿纷扰远去，身心清宁。','心身ともに穏やかに過ごせますように。'],
 ['愿灯火温暖，家宅平安。','温かな明かりのもと、家族が無事に過ごせますように。'],
 ['愿风雨过后，家中一切安好。','嵐が過ぎたあとも、家が無事でありますように。'],
 ['愿你和牵挂的人，岁岁安康。','大切な人と健やかに過ごせますように。'],
 ['愿这份期盼，有温柔的回音。','待ち望んだ知らせが届きますように。'],
 ['愿母子平安，相见欢喜。','母子ともに健やかに、喜びの日を迎えられますように。'],
 ['愿孩子平安长大。','健やかに育ちますように。'],
 ['愿久旱之地，得一场好雨。','乾いた大地に恵みの雨が降りますように。'],
 ['愿长雨初歇，云开日出。','長雨がやみ、日が差しますように。'],
 ['愿耕耘有收获。','豊かな実りに恵まれますように。'],
 ['愿春蚕结茧，丝满筐。','春の蚕が、たくさんの繭を作りますように。'],
 ['愿家畜安健。','家畜が健やかに育ちますように。'],
 ['愿家中不再受扰。','家に静けさが戻りますように。'],
 ['愿一岁平安。','一年を無事に過ごせますように。'],
 ['愿万家灯火，长久安宁。','どの家にも穏やかな日々が続きますように。'],
 ['愿一日三餐，平安如常。','明日もいつもどおり食卓を囲めますように。'],
 ['愿动土顺遂，家宅长安。','工事が無事に終わり、末永く安心して暮らせますように。'],
 ['愿难关平安度过。','困難を無事に乗り越えられますように。'],
 ['愿家中渐复安宁。','家に安らぎが戻りますように。'],
 ['愿彼此无恙，早日相聚。','お互い元気で、近いうちにまた会えますように。'],
 ['愿苦痛渐消，日子安稳。','痛みが少しずつ和らぎ、穏やかな日々が戻りますように。'],
 ['愿故人安息，生者心安。','故人が安らかに眠り、残された人の心も穏やかになりますように。']]);
 const src=document.querySelector('[aria-pressed=true].plate canvas');if(!src||stopFx)return;
 const phrase=reopen&&Number.isInteger(history.state?.phrase)?history.state.phrase:drawLine102();
 st.phrase=phrase;const line=tr(readLine102(phrase)||[...endings,...general][phrase]||general[0]);

 const r=src.getBoundingClientRect();document.body.classList.add('acting');
 let layer=document.createElement('div');layer.id='finish';if(st.method===2&&!reduced())layer.classList.add('worn');layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label',t('心愿','願い'));layer.innerHTML='<canvas></canvas>'+btn('skip',t('跳过','スキップ'))+'<div id="blessing" hidden><p></p><h2></h2><div>'+btn('chooseMethod',t('换种方式','別の方法を試す'),'pill')+btn('new',t('再许一愿','別の願いを込める'),'pill')+'</div></div>';
 layer.wishTone81=st.hint81||window.wishTone81(st.row);
 if(reopen)layer.replay81=history.state?.sky81;
 document.body.append(layer);movement65.stage();words.closest('main').inert=true;document.querySelector('header').inert=true;
 let skip=layer.querySelector('button');skip.focus({preventScroll:true});let revealed=false;
 const reveal=()=>{if(!layer.isConnected||revealed)return;revealed=true;skip.hidden=true;layer.style.removeProperty('--peak');
 const msg=el('blessing');msg.hidden=false;window.wishLines91(msg.querySelector('p'),st.via==='write'&&st.typed||tr(row().label),ja?'ja':'zh');window.wishLines91(msg.querySelector('h2'),line,ja?'ja':'zh');msg.querySelector('h2').tabIndex=-1;msg.querySelector('h2').focus({preventScroll:true})};
 const scene=window.riteScenes[st.method];
 if(!reopen){history.pushState({...history.state,rite65:true,phrase,sky81:null,depth:1+(history.state?.depth||0)},'')}
 const release=scene?window.riteStart(layer,src,r,st.method,tr(methods[st.method]),ja,reduced(),reveal):
  window.wishShow(layer.querySelector('canvas'),src,r,st.method,reveal,reduced());
 stopFx=release;
 if(!scene)skip.onclick=()=>{stopFx?.();layer.classList.remove('worn');reveal()}
 if(!scene)layer.addEventListener('keydown',e=>{
   if(e.key!=='Tab')return;
   const items=Array.from(layer.querySelectorAll('button')).filter(b=>!b.hidden&&b.getClientRects().length&&!b.disabled);
   const pos=items.indexOf(document.activeElement);
   if(items.length&&(pos<0||(e.shiftKey?pos===0:pos===items.length-1))){
     e.preventDefault();items[e.shiftKey?items.length-1:0].focus({preventScroll:true})
   }
 })
}
function clear(){if(stopFx){movement65.leave();stopFx();stopFx=null}el('finish')?.remove();document.body.classList.remove('acting');words.closest('main').inert=false;document.querySelector('header').inert=false}
let cancel70=null;
function begin70(){
 if(cancel70||st.view!=='gallery')return;
 if(!shelf().publicImage){window.open(shelf().url,'_blank','noopener,noreferrer');return}
 const image=words.querySelector('.plate[aria-pressed=true] canvas');
 if(!image||!image.isConnected)return;
 const r=image.getBoundingClientRect();
 navTo('action',{prep:false,proof:2,impression:window.make70.choose(),method:0});
 if(reduced())return;
 cancel70=window.make70.run(image,r,ja,()=>{cancel70=null})
}
addEventListener('pagehide',()=>cancel70?.());
function render(focus=true){document.querySelector('#other72')?.close();cancel70?.();const prev65=movement65.before();clear();document.documentElement.lang=ja?'ja':'zh-Hans';el('lang').textContent=t('日本語','中文');el('lang').lang=t('ja','zh-Hans');document.body.dataset.mode=st.view;
const logo=document.querySelector('header a');
 if(returnAtlas){const loc=new URL(logo.href);loc.searchParams.set('lang',ja?'ja':'zh');logo.href=loc.href}
 document.title=t('循愿选符','願いから選ぶ');logo.setAttribute('aria-label',returnAtlas?t('返回宇宙','宇宙に戻る'):t('返回参考页','参考サイト一覧に戻る'));
 el('dots').innerHTML=['start','topic','gallery','action'].map(s=>'<i class="'+(s===(st.view==='clarify'?'topic':st.view)?'on':'')+'"></i>').join('');
 ({start,clarify:more,topic,gallery:()=>display(false),action:()=>display(true)})[st.view]();
 if(focus){window.scrollTo(0,0);words.querySelector('h1').tabIndex=-1;words.querySelector('h1').focus({preventScroll:true})}
 movement65.after(prev65,st.view);
}
let focusMethod=false;
function restoreFocus(){
 const target=(focusMethod&&document.querySelector('#methods button[aria-pressed=true]'))||document.querySelector('[data-cmd=send]');
 focusMethod=false;target?.focus({preventScroll:true});
}
function cmd(c){
 if(cancel70&&c!=='back')return;
 let x=+c.slice(1);
 if(c==='back')return rewind();
 if(c==='new'){clear();st.typed='';if(history.state?.depth){history.go(-history.state.depth);return}return navTo('start',{group:-1,row:-1,k:0,method:0},true)}
 if(c==='again'||c==='chooseMethod'){
  if(c==='chooseMethod')focusMethod=true;if(history.state?.rite65){history.back();return}clear();restoreFocus();return}
 if(c==='reword')return navTo('clarify');
 if(c==='prev'||c==='next')return move(st.k+(c==='prev'?-1:1));
 if(c==='pick')return begin70();
 if(c==='send')return finish();
 if(c.startsWith('intent'))return chooseRow(+c.slice(6),'write');
 if(c.startsWith('a'))return navTo('topic',{group:x});
 if(c.startsWith('b'))return chooseRow(x,'topic');
 if(c.startsWith('m')){el('source').open=false;method(x);movement65.detail();return}
 if(c.startsWith('k')&&performance.now()>stamp){
 const target=el('rail').querySelector('[data-cmd="'+c+'"]');if(target?.dataset.fail){delete target.dataset.fail;target.replaceChildren();move(x);return}if(st.view==='action')return finish();if(x!==st.k)return move(x);return begin70()}
}
function positionSource69(e,reset=true){
 if(!e.target||e.target.id!=='source'||!e.target.open)return;
 const box=e.target.querySelector('.cite');if(reset)box.scrollTop=0;
 const r=e.target.querySelector('summary').getBoundingClientRect();
 const top=Math.max(0,el('site72')?.getBoundingClientRect().bottom||0,
    document.querySelector('#words .browseTop')?.getBoundingClientRect().bottom||0);
 const a=r.top-top,b=innerHeight-r.bottom;
 e.target.dataset.side=a>=b?'above':'below';
 e.target.style.setProperty('--space',Math.floor(Math.max(80,Math.max(a,b)-14))+'px');
 const x=r.x+r.width*.5,bw=Math.min(350,innerWidth-32);
 e.target.style.setProperty('--offset',(Math.min(innerWidth-16-bw*.5,Math.max(16+bw*.5,x))-x)+'px')
}
document.addEventListener('toggle',e=>positionSource69(e),true);
window.addEventListener('resize',()=>requestAnimationFrame(()=>positionSource69({target:el('source')},false)));
// The first tap outside a source closes it without selecting an item underneath.
function outsideSource74(e){
 const popup=el('source');
 if(!popup?.open||!e.target.closest('#words')||popup.contains(e.target))return;
 if(e.type!=='click'){e.stopPropagation();return}
 e.preventDefault();e.stopPropagation();
 popup.open=false;popup.querySelector('summary')?.focus({preventScroll:true})
}
document.addEventListener('pointerdown',outsideSource74,true);
document.addEventListener('click',outsideSource74,true);
document.addEventListener('click',e=>{let b=e.target.closest('[data-cmd]');if(b)cmd(b.dataset.cmd);
 if(el('source')&&!e.target.closest('details,#lang'))el('source').open=false
});
document.addEventListener('keydown',e=>{if(document.querySelector('#other72[open]'))return;if(e.isComposing||e.target.tagName==='INPUT'&&e.key!=='Escape')return;
 if(e.key==='Escape'){if(stopFx)return cmd('again');if(el('source')?.open){el('source').open=false;el('source').querySelector('summary').focus({preventScroll:true});return}if(st.view!=='start')rewind();return}
 if(st.view==='gallery'&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();move(st.k+(e.key==='ArrowRight'?1:-1));if(e.target.matches('.plate'))document.querySelector('.plate[aria-pressed=true]').focus({preventScroll:true})}
});
addEventListener('popstate',e=>{if(e.state?.w61){
  const prev=!!stopFx;delete st.resume72;Object.assign(st,e.state);
  if(prev&&!e.state.rite65&&st.view==='action'&&document.body.dataset.step69==='use'){clear();movement65.again();restoreFocus();return}
  render();if(e.state.rite65&&st.view==='action'){const state=e.state;ink(key()).then(()=>requestAnimationFrame(()=>{if(history.state?.rite65&&st.k===state.k&&st.method===state.method)finish(true)}))}
 }});
el('lang').onclick=()=>{
 const open=el('source')?.open,focus=el('caption')?.dataset.item,u=new URL(location.href);
 ja=!ja;u.searchParams.set('lang',ja?'ja':'zh');
 history.replaceState({...history.state,jp72:ja,k:st.k,method:st.method,alts72:st.alts72},'',u);
 render(false);if(open&&focus&&focus===el('caption')?.dataset.item&&el('source'))el('source').open=true
};
if(history.state?.w61&&!history.state.rite65&&history.state.jp72!==undefined){
 Object.assign(st,history.state);if(!params.has('lang'))ja=!!history.state.jp72;render(false)
}else{history.replaceState({w61:true,view:'start',group:-1,row:-1,k:0,method:0},'');render(false)}
})();
