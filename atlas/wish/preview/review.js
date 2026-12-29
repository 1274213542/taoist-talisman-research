/* Codex · 2026-12-30 · Standalone end-to-end screenings. Decisions stay local. */
(()=>{
'use strict';
const $=id=>document.getElementById(id), tree=document.documentElement, body=document.body;
const text={
 catalog:['目录','一覧'],auto:['连播','連続'],keep:['保留','残す'],edit:['要改','要修正'],memo:['备注','メモ'],
 select:['全选','すべて選択'],copy:['复制清单','リストをコピー'],save:['保存','保存'],close:['关闭','閉じる'],
 prev:['上一条','前の演出'],next:['下一条','次の演出'],play:['播放','再生'],pause:['暂停','一時停止'],
 replay:['从用符开始重播','符を使うところから再生'],retry:['重新加载','再読み込み'],
 all:['全部','すべて'],open:['待选','未選択'],empty:['暂无记录','該当する演出はありません'],
 library:['结局目录','演出一覧'],modes:['用符方式','符の使い方'],notes:['备注','メモ'],export:['选择清单','選択リスト'],
 local:['仅存于此浏览器','このブラウザに保存'],storage:['仅在本次打开期间保留，请复制清单','一時保存です。リストをコピーしてください'],
 saved:['备注已保存','メモを保存しました'],removed:['已删除备注','メモを削除しました'],copied:['已复制清单','コピーしました'],
 prompt:['哪里想调整？','調整したいところは？'],title:['许愿终章 · 试看','願いの結び · プレビュー'],
 hide:['隐藏控制栏','操作パネルを隠す'],show:['显示控制栏','操作パネルを表示'],
 soft:['柔光','ソフト'],original:['原版','オリジナル'],flash:['切换至','切り替え'],
 grade:['柔光与原版对比','ソフトとオリジナルの比較'],ended:['本轮播放结束','連続再生が終わりました']
};
const modes=new Map([[0,['焚化','焚く']],[2,['佩带','身につける']],[3,['张贴','貼る']],[4,['悬挂','掛ける']],[5,['投水','水に投じる']],[7,['入囊','袋に入れる']],[8,['服符','符水']]]);
const names='星の降る夜|星の橋で|ペルセウス座流星群|入り江の星|光のしずく|天の川の滝|夕空のつばめ|湖を渡る星|雪の静寂|揺れるオーロラ|星の波しぶき|光の幕が晴れて|遠い山なみ|水平線の光|光を織る|水底のきらめき|蛍の原|海に注ぐ天の川|渦の芽吹き|双星の潮|銀河を横切る|星をかすめて|昇る星雲|漂う星団|潮が戻る湾|島めぐり|星の渦を抜けて|綿毛の旅立ち|金のしだれ柳|雲の上の花便り|遠くのこだま|絹の牡丹|風に舞う羽|星くずの息吹|散りゆく花|真珠のゆらめき|星を追う夜|潮のトンネル|星雲の航路|星の幕が昇る|光の海へ|銀河に沿って|双星の導き|光のうねり|遠い岸の夜明け|桜の滝'.split('|');
const icons={
 index:'<path d="M8 6h12M8 12h12M8 18h12M3.6 6h.15M3.6 12h.15M3.6 18h.15"/>',down:'<path d="m5 9 7 7 7-7"/>',
 replay:'<path d="M3 10a9 9 0 1 1 1 7m-1-7V4m0 6h6"/>',
 play:'<path d="M6 4.5Q6 3 7.4 3.7l13 7.5q1.25.85 0 1.65l-13 7.5Q6 21 6 19.5Z"/>',
 pause:'<rect x="5.8" y="4" width="4.2" height="16" rx="1.2"/><rect x="14" y="4" width="4.2" height="16" rx="1.2"/>',
 prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
 keep:'<path d="m4 12 5 5 11-11"/>',edit:'<path d="m4 16 12-12q1.6-1.6 3.7.5t.3 3.8L8 20l-5 1 1-5Zm10-10 4 4"/>',
 note:'<path d="M6 3h12q2 0 2 2v10l-6 6H6q-2 0-2-2V5q0-2 2-2ZM14 21v-5q0-1 1-1h5M8 8h8M8 12h5"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5q0-2-2-2H6Q3 3 3 6v7q0 2 2 2"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',
 grade:'<circle cx="12" cy="12" r="8.5"/><path fill="currentColor" stroke="none" d="M12 3.5a8.5 8.5 0 0 0 0 17z"/>'
};
const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[k]+'</svg>';
document.querySelectorAll('i[data-icon]').forEach(i=>i.innerHTML=svg(i.dataset.icon));
const storageKey='atlas.screening.82',marksKey=storageKey+'.votes';
let local=true;
function load(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{local=false;return {}}}
let settings=load(storageKey),marks=load(marksKey);
function store(k,val){
 try{localStorage.setItem(k,JSON.stringify(val))}catch{local=false;notice(t('storage'))}
}
const initial=new URL(location.href),match=initial.hash.match(/^#(\d{1,2})(?:-(\d))?$/);
let jp=initial.searchParams.has('lang')?initial.searchParams.get('lang')==='ja':!!settings.jp;
let choice=match?Number(match[1])-1:settings.i||0, mode=match&&match[2]?+match[2]:settings.mode||0;
if(!modes.has(mode))mode=0;
let soft=settings.soft!==false,chain=false,filter='all',frame,items=[],started=false;
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
let paused=reduce.matches,ended=false,raf=0,last=0,feedback=0,autoWait=0;
const t=k=>text[k][+jp],title=i=>jp?names[i]:items[i].name,no=i=>String(i+1).padStart(2,'0');
const mark=i=>marks[items[i].id]||{},label=m=>modes.get(m)[+jp],style=()=>t(soft?'soft':'original');
const actionKey=()=>mode+'-'+(soft?'s':'o');
const drawer=$('drawer'),stage=$('stage');
function save(){
 store(storageKey,{i:choice,mode,jp,soft});
 const u=new URL(location.href);u.hash=no(choice)+'-'+mode;
 if(u.searchParams.has('lang'))u.searchParams.set('lang',jp?'ja':'zh');
 try{history.replaceState(null,'',u)}catch{}
}
function notice(msg,sheet=false){
 const box=sheet?$('status'):$('feedback');
 clearTimeout(feedback);$('status').classList.remove('show');$('feedback').classList.remove('show');
 box.textContent=msg;box.classList.add('show');feedback=setTimeout(()=>box.classList.remove('show'),1900)
}
function aria(id,s){$(id).setAttribute('aria-label',s);$(id).title=s}
function press(id,v){$(id).setAttribute('aria-pressed',String(!!v))}
function language(){
 tree.lang=jp?'ja':'zh-Hans';document.title=t('title');$('lang').textContent=jp?'中文':'日本語';
 document.querySelectorAll('[data-t]').forEach(b=>b.textContent=t(b.dataset.t));
 document.querySelectorAll('[data-aria]').forEach(b=>aria(b.id,t(b.dataset.aria)));
 for(const k of ['memo','keep','edit','auto'])aria(k,t(k));
 aria('player',t('title'));aria('stage',t('title'));
 aria('view',t(body.classList.contains('clean')?'show':'hide'));
 frame?.locale(jp)
}
function paintMarks(){
 const current=mark(choice);
 press('keep',current.vote==='keep');press('edit',current.vote==='edit');
 $('memo').classList.toggle('hasNote',!!Object.keys(current.notes||{}).length);
}
function paintTransport(){
 const key=ended?'replay':paused?'play':'pause';
 $('pause').innerHTML=svg(key);aria('pause',t(key));press('auto',chain);
 body.dataset.play=ended?'ended':paused?'paused':'playing'
}
function paint(){
 $('name').textContent=title(choice);$('pos').textContent=no(choice);
 $('total').textContent=items.length;$('modeLabel').textContent=label(mode);
 $('grade').querySelector('span').textContent=style();press('grade',soft);
 aria('grade',t('grade')+' · '+style());aria('catalog',t('library'));aria('action',t('modes')+' · '+label(mode));
 body.dataset.mode=mode;body.dataset.score=choice;
 paintMarks();paintTransport()
}
function visible(show){
 body.classList.toggle('clean',!show);
 for(const el of [document.querySelector('.top'),$('transport')])el.inert=!show;
 press('view',!show);aria('view',t(show?'hide':'show'))
}
function stopClock(){
 if(raf)cancelAnimationFrame(raf);
 raf=0;last=0
}
function running(){return started&&!paused&&!drawer.open&&!document.hidden&&(!ended||chain)}
function resume(){
 if(!raf&&running())raf=requestAnimationFrame(step)
}
function step(now){
 raf=0;if(!running())return;
 const elapsed=last?Math.min(90,Math.max(0,now-last)):0;last=now;
 if(ended){
  autoWait+=elapsed;
  if(autoWait>=1320){
   if(choice===items.length-1){chain=false;paintTransport();visible(true);notice(t('ended'));return}
   choose(choice+1);return
  }
 }else{
  const phase=frame.tick(elapsed);
  if(phase!==body.dataset.phase)body.dataset.phase=phase;
  if(phase==='ended'){ended=true;paintTransport();if(!chain)visible(true)}
 }
 resume()
}
function choose(i,play=true){
 stopClock();choice=(i+items.length)%items.length;
 ended=false;autoWait=0;paused=!play;save();paint();
 frame.start(choice,mode,jp);frame.grade(soft);body.dataset.phase='action';
 if(!reduce.matches){
  stage.getAnimations().forEach(a=>a.cancel());
  stage.animate([{opacity:.24,filter:'blur(5px)'},{opacity:1,filter:'blur(0px)'}],{duration:385,easing:'ease-out'});
  $('track').animate([{opacity:.18,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:360})
 }
 resume()
}
function pause(){
 if(ended){choose(choice);return}
 paused=!paused;paintTransport();paused?stopClock():resume()
}
function go(delta){choose(choice+delta)}
function tally(key){
 return items.map((_,i)=>i).filter(i=>key==='all'||(mark(i).vote||'open')===key)
}
function commitMark(entry){
 const k=items[choice].id;
 if(!entry.vote&&!Object.keys(entry.notes||{}).length)delete marks[k];else marks[k]=entry;
 store(marksKey,marks);paintMarks()
}
function vote(which){
 const current=mark(choice),same=current.vote===which;
 commitMark({...current,vote:same?'':which,take:same?'':actionKey()});
 if(local&&mark(choice).vote)notice(no(choice)+'  ·  '+t(which))
}
function row(className,str){
 const n=document.createElement('span');n.className=className;n.textContent=str;return n
}
function icon(key,className=''){
 const el=document.createElement('i');el.className=className;el.innerHTML=svg(key);return el
}
function catalog(follow){
 const box=$('list');box.replaceChildren();
 const count=items.length-tally('open').length;
 $('progress').textContent=(jp?'選択済み ':'已选 ')+count+' / '+items.length;
 $('filters').replaceChildren();
 for(const k of ['all','open','keep','edit']){
  const b=document.createElement('button');b.append(t(k),row('count',tally(k).length));
  b.setAttribute('aria-pressed',String(k===filter));
  b.onclick=()=>{filter=k;catalog(false);$('filters').querySelector('[aria-pressed=true]').focus({preventScroll:true})};
  $('filters').append(b)
 }
 for(const i of tally(filter)){
  const b=document.createElement('button'),m=mark(i);
  b.dataset.score=i;b.setAttribute('aria-current',String(i===choice));
  const pic=row('poster','');pic.style.setProperty('--px',i%5*25+'%');pic.style.setProperty('--py',Math.floor(i/5)*12.5+'%');
  if(items[i].id==='sakura-fall')pic.style.background="url('sakura89.jpg') center/cover";
  b.append(row('num',no(i)),pic,row('nm',title(i)));
  if(Object.keys(m.notes||{}).length)b.append(icon('note'));
  if(m.vote)b.append(icon(m.vote,m.vote==='keep'?'yes':'mod'));
  b.setAttribute('aria-label',no(i)+' '+title(i)+' '+t(m.vote||'open'));
  b.onclick=()=>{drawer.close();choose(i)};
  box.append(b)
 }
 if(!box.children.length)box.append(row('empty',t('empty')));
 box.scrollTop=0;
 if(follow)requestAnimationFrame(()=>{
   const b=box.querySelector('[aria-current=true]');
   if(b)box.scrollTop=b.offsetTop-box.offsetTop-(box.clientHeight-b.offsetHeight)*.5
 })
}
function describeTake(key){
 const [m,s]=key.split('-');return label(+m)+' · '+t(s==='s'?'soft':'original')
}
function writeList(){
 const lines=[t('title')];
 for(const key of ['keep','edit','open']){
  const ids=tally(key);if(!ids.length)continue;
  lines.push('',t(key)+'  '+ids.length);
  if(key==='open')lines.push(ids.map(no).join(' · '));
  for(const i of ids){
   const notes=Object.entries(mark(i).notes||{});
   if(key==='open'&&!notes.length)continue;
   const take=mark(i).take;
   lines.push(no(i)+'  '+title(i)+(take?'  ·  '+describeTake(take):''));
   for(const [k,msg] of notes){
    const [m,s]=k.split('-');lines.push('    '+label(+m)+' · '+t(s==='s'?'soft':'original')+'　'+msg)
   }
  }
 }
 return lines.join('\n')
}
function panel(id){
 stopClock();drawer.dataset.panel=id;$('heading').textContent=t(id);
 for(const k of ['library','modes','notes','export'])$(k).hidden=id!==k;
 if(!drawer.open)drawer.showModal();
 if(id==='library'){filter='all';catalog(true)}
 if(id==='modes'){
  $('modes').replaceChildren();
  for(const [key,labels]of modes){
   const button=document.createElement('button');button.dataset.mode=key;button.textContent=labels[+jp];
   button.setAttribute('aria-current',String(key===mode));if(key===mode)button.append(icon('keep','yes'));
   button.onclick=()=>{mode=key;drawer.close();choose(choice)};$('modes').append(button)
  }
  $('modes').querySelector('[aria-current=true]').scrollIntoView({block:'nearest'})
 }
 if(id==='notes'){
  const other=$('otherNotes');other.replaceChildren();
  for(const [k,msg] of Object.entries(mark(choice).notes||{})){
   if(k===actionKey())continue;
   const b=document.createElement('button');
   b.append(row('where',describeTake(k)),row('what',msg));
   b.onclick=()=>{
    if($('text').value!==(mark(choice).notes?.[actionKey()]||'')){
     const entry=mark(choice),notes={...entry.notes},msg=$('text').value.trim();
     if(msg)notes[actionKey()]=msg;else delete notes[actionKey()];
     commitMark({...entry,notes})
    }
    const [m,s]=k.split('-');soft=s==='s';mode=+m;choose(choice);panel('notes')
   };
   other.append(b)
  }
  const ctx=no(choice)+'  '+title(choice)+'  ·  '+label(mode)+'  ·  '+style();
  $('noteFor').textContent=ctx;aria('text',ctx);
  $('text').placeholder=t('prompt');$('text').value=mark(choice).notes?.[actionKey()]||'';
  $('local').textContent=t(local?'local':'storage');$('text').focus({preventScroll:true})
 }
}
function saveNote(){
 const m=mark(choice),notes={...m.notes},entry=$('text').value.trim();
 if(entry)notes[actionKey()]=entry;else delete notes[actionKey()];
 commitMark({...m,notes});drawer.close();if(local)notice(t(entry?'saved':'removed'))
}
function readyControls(){
 $('next').onclick=()=>go(1);$('prev').onclick=()=>go(-1);$('pause').onclick=pause;
 $('replay').onclick=()=>choose(choice);
 $('auto').onclick=()=>{
  chain=!chain;paintTransport();
  if(chain&&ended)go(1);else if(chain&&paused)pause();else if(ended)stopClock()
 };
 $('lang').onclick=()=>{jp=!jp;save();language();paint()};
 $('grade').onclick=()=>{soft=!soft;frame.grade(soft);save();paint()};
 $('keep').onclick=()=>vote('keep');$('edit').onclick=()=>vote('edit');
 $('catalog').onclick=()=>panel('library');$('action').onclick=()=>panel('modes');
 $('memo').onclick=()=>panel('notes');$('save').onclick=saveNote;
 $('close').onclick=()=>drawer.close();
 drawer.addEventListener('close',()=>{resume()});
 drawer.addEventListener('click',e=>{
  if(e.target!==drawer)return;
  const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)drawer.close()
 });
 $('copy').onclick=async()=>{
  const log=writeList();
  try{await navigator.clipboard.writeText(log);notice(t('copied'),true)}
  catch{if(drawer.open){panel('export');$('report').value=log;$('report').select()}}
 };
 $('select').onclick=()=>$('report').select();
 let touch,swiped=0;
 $('view').addEventListener('pointerdown',e=>{touch=e.isPrimary?[e.clientX,e.clientY]:null});
 $('view').addEventListener('pointercancel',()=>touch=null);
 $('view').addEventListener('pointerup',e=>{
  if(!touch||!e.isPrimary)return;
  const dx=e.clientX-touch[0],dy=e.clientY-touch[1];touch=null;
  if(Math.abs(dx)>57&&Math.abs(dy)<Math.abs(dx)*.64){go(dx<0?1:-1);swiped=performance.now()+410}
 });
 $('view').onclick=()=>{if(performance.now()>swiped)visible(body.classList.contains('clean'))};
 document.addEventListener('keydown',e=>{
  if(drawer.open||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
  if(e.key==='Tab'||e.key==='Escape')visible(true);
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();pause()}
 });
 document.addEventListener('visibilitychange',()=>document.hidden?stopClock():resume());
 window.addEventListener('pagehide',stopClock);window.addEventListener('pageshow',resume)
}
function fail(){
 $('loading').hidden=false;
 $('loading').firstElementChild.hidden=true;$('retry').hidden=false;$('retry').onclick=()=>location.reload()
}
let waiting=false;
async function init(){
 if(waiting||started)return;
 frame=stage.contentWindow.screening;
 if(!frame){fail();return}
 waiting=true;
 try{
  if(!await frame.ready)throw Error('plate');
  items=frame.list;
  if(items.length!==names.length)throw Error('incomplete preview');
  if(!items[choice])choice=0;
  language();readyControls();started=true;body.dataset.ready='true';
  $('loading').hidden=true;$('player').removeAttribute('aria-busy');
  choose(choice,!reduce.matches)
 }catch(e){fail();console.error(e.message)}
}
language();$('player').setAttribute('aria-busy','true');
stage.addEventListener('load',init);
if(stage.contentWindow?.screening)init();
window.addEventListener('load',()=>{if(!waiting&&!started)init()},{once:true});
if(document.readyState==='complete'&&!started)init();
})();
