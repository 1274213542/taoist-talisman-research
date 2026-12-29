/* Codex · 2026-12-29 */
(()=>{const el=id=>document.getElementById(id),field=el("haze"),words=el("words"),nav=el("path"),books=window.wishImages;const params=new URLSearchParams(location.search);let ja=params.get('lang')==='ja';
const origin=history.length;const returnAtlas=true;
if(returnAtlas){
 const home=document.querySelector('header a');home.href='../universe.html';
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
 function paint(now){if(now-old<32&&!reduced){requestAnimationFrame(paint);return}old=now;let W=innerWidth,H=innerHeight,D=Math.min(devicePixelRatio,2);
 if(field.width!==Math.round(W*D)||field.height!==Math.round(H*D)){field.width=Math.round(W*D);field.height=Math.round(H*D);C.setTransform(D,0,0,D,0,0)}
 C.clearRect(0,0,W,H);C.fillStyle='#eff8ff';let time=now/1e3;for(let [x,y,v,k,z] of A.slice(0,Math.min(560,W*H/1450))){let R=Math.hypot(x-.5,y-.5);
 if(R<.2)continue;let m=.34+z**4*.85;C.globalAlpha=(.25+.57*v)*Math.min(1,(R-.2)*3.9)*(.78+.2*Math.sin(k+time*.6));C.beginPath();C.arc(W*x+10*Math.sin(k+time*.033*v)+brightness*.25,H*y+4*Math.cos(k+time*.09),m,0,Math.PI*2);C.fill()}
 window.codeSky.sky(C,W,H,time);if(!reduced)requestAnimationFrame(paint)
 }paint(100);if(reduced)addEventListener('resize',()=>paint(100))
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
 ['愿你的辛劳，慢慢有了回报。','これまでの苦労が報われますように。'],
 ['愿积攒的每一分，都留给明天。','大切な蓄えが、明日の支えになりますように。'],
 ['愿一觉醒来，已是天明。','朝までぐっすり眠れますように。'],
 ['愿心里的波澜，慢慢平静。','心が少しずつ落ち着きますように。']
];
const general=[['愿你所盼，终有回音。','願いが届きますように。'],['愿你的心愿，慢慢成真。','願いが少しずつ叶いますように。']];
const st={view:'start',typed:'',group:-1,row:-1,k:0,method:0,via:'topic',phrase:0};
let composing=false,stopFx=null,stamp=0,previous=-1;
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
const cache=new Map();
async function ink(n,priority='auto'){
 if(cache.has(n))return cache.get(n);
 const pending=(async()=>{let im=new Image;im.fetchPriority=priority;im.decoding='async';const [,px,py,pw,ph]=books[n].publicImage;im.src=await window.wishArt(n);await im.decode();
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
// Only request a leading public plate for the topic the visitor has just opened.
function lead83(i){
 const row=rows[i];
 if(!row||navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'')||document.hidden)return;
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
 input.addEventListener('focus',()=>semantic75.warm(),{once:true});input.oncompositionstart=()=>composing=true;input.oncompositionend=()=>{composing=false;st.typed=input.value};
 input.oninput=()=>{st.typed=input.value;el('answer').textContent='';input.removeAttribute('aria-invalid')};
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
 words.innerHTML='<h1>'+tr(categories[st.group])+'</h1><div class="answers">'+rows.filter(r=>r.group===st.group).map(r=>btn('b'+r.id,tr(r.label))).join('')+'</div>'+btn('back',t('换个主题','テーマを変える'),'quiet')
}
// Present a reading once. Preserve every independent source occurrence.
function label72(d){return (d.reader72||d.name)+(d.aspect72?'　'+tr(d.aspect72):'')}
function grouped72(r){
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
 return {...r,ids,sheets}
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
 details.innerHTML='<summary aria-label="'+t('出处与原文　','出典と原文　')+escape(title)+'"><span>'+escape(title)+'</span><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" stroke-width="1.15"/></svg></summary><p><a href="'+escape(d.url)+'" rel="noreferrer" target="_blank">'+escape(title+' '+place)+' ↗</a></p><p class="excerpt">'+scope+'<br>「'+escape(d.excerpt.replaceAll('｜','」「'))+'」</p>'+(d.located?'<p><a href="../universe.html?lang='+(ja?'ja':'zh')+'#loc='+d.id+'~0" target="_blank" rel="noreferrer">'+t('原图与部件','原図と構成要素')+' ↗</a></p>':'');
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
  if(b.firstChild||b.dataset.rendering)return;
  b.dataset.rendering='true';
  try{
   if(!books[num].publicImage){
    const p=document.createElement('span');p.className='source73';p.textContent=books[num].name;b.replaceChildren(p);return
   }
   const src=await ink(num);
   if(!b.isConnected||Number(b.dataset.abs)>4)return;
   const c=document.createElement('canvas');c.width=src.width;c.height=src.height;
   const brush=c.getContext('2d');brush.drawImage(src,0,0);
   if(st.view==='action'&&st.proof)window.make70.paint(brush,src)
   b.replaceChildren(c);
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
 if(Math.abs(pos)<=(st.view==='action'?0:3))fill(b,current[i]);else if(b.firstChild&&Math.abs(pos)>4)b.replaceChildren();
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
 const phrase=reopen&&Number.isInteger(history.state?.phrase)?history.state.phrase:previous===st.row?endings.length+Math.floor(Math.random()*general.length):st.row;
 previous=phrase;st.phrase=phrase;const line=tr([...endings,...general][phrase]);
 const src=document.querySelector('[aria-pressed=true].plate canvas');if(!src||stopFx)return;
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
 const r=e.target.querySelector('summary').getBoundingClientRect(),a=r.top,b=innerHeight-r.bottom;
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
