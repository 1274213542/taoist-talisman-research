/* Codex 2026-12-30 | 循愿选符 · local, illustrative only, no wish data persisted. */
(()=>{
'use strict'
const actions=`
愿望里的追问|轻触「学业」，回答两道追问。|随回答改变下一问，保留退回修改的自由。|branch
上一件留在原位|选一个愿望，横滑挑图，细读后返回。|返回保留图带偏移和所选图版。|revisit
带着答案重新选|连选偏好，读图后返回，试着重选。|用逐项提问缩小范围，保留改选入口。|revise
换一问，留住原句|写下几个字，再点「换个问题」。|换掉引导语，输入和光标留在原处。|prompts
带着心愿换主题|输入心愿，切换下方主题。|原句随主题换入下一张笺。|switch
随笔画变化的候选|手写横竖或点下方笔画，撤回再试。|按横竖方向列出示例字，可单笔撤销。|candidate
沿着手本练习|描「十」字，单独撤销一笔再写。|淡字保留，练习的线独立撤销。|trace
看清一笔的来路|播放「日」字的笔画，再点「试写」。|可暂停、逐笔或切换手写。|tutorial
把一句愿望折起|写一句话，按次序折叠、收起和展开。|让文字留在折叠中的愿笺上。|fold
随选项更新图版|切换主题，点图读图录。|保留预览框，替换其中的图、题名与版次。|preview
成对选择图像|连续选择偏爱的图样，回看所选。|在两件实图间作比较，保留每次选择。|pairs
想留下的与想略过的|轻触词条，在保留、略过、不限间切换。|用可撤回的条件解释图版的保留与排除。|exclude
只写一句|写好按回车，再点愿句继续修改。|提问、书写与静读共用一个位置。|sentence
图像旁读题名|点图旁的版次，切换原图与图注。|两种刊本在原位置交替。|caption
近看实物细节|轻触局部题签，在原图和放大之间切换。|把图录里的真实局部推到前景。|texture
从主题进入说明|点开主题，继续挑图，随时退回。|由单个主题依次进入说明与图版。|topic
把话放进图样|输入文字，切换横排与竖排。|预览同一句在实际图版旁的排法。|typeset
从文字走到手写|输入一个字，点「临写」描摹。|临写区保留输入的手本。|custom
可收起的资料栏|轻触资料，观察原图；点空白收回。|读图时让版次、题名和局部退到侧面。|drawer
顺着心情选图|选心情，再挑喜欢的局部。|用心情改变图像的浏览次序。|mood
用图回答问题|以图形回答问题，点局部打开原图。|局部代替文字选项，再回到整幅。|image
带着问题进入选择|切换想回答的问题，再点开始。|在出发前明确提问方向，保留回退。|scope
把开场留给一步|轻触开始，选一个方向。|进入选图之前只显示触发动作。|start
边选边看|改选版次或局部，观察下方候选。|当前条件和候选同屏联动。|live
`.trim().split('\n')
const meta=Object.fromEntries(actions.map((row,i)=>{let [title,hint,change,key]=row.split('|');return ['w'+String(i+1).padStart(4,'0'),{title,hint,change,key,place:'循愿选符'}]}))

function choice(host,d){
 const record=meta[d.id],kind=record.key
 const box=document.createElement('div');host.append(box)
 host.dataset.tech=record.title;host.dataset.hint=record.hint;host.dataset.change=record.change
 const dom=box.attachShadow({mode:'open'})
 dom.innerHTML='<style>'+css+'</style><main><section></section><footer>交互示例　·　图版取自《镇宅灵符》</footer></main>'
 const q=s=>dom.querySelector(s),scene=q('section'),z=window.ZZ
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const btn=(k,t,on,cl='')=>'<button class="'+cl+'" data-k="'+k+'" '+(on==null?'':'aria-pressed="'+on+'"')+'>'+t+'</button>'
 const opts=(key,arr,selection)=>'<div class="opts">'+arr.map((w,i)=>btn(key+':'+i,w,selection===i)).join('')+'</div>'
 const label=r=>esc(r.title)+'<small>'+r.date+'</small>',image=r=>'<img draggable="false" src="'+esc(r.src)+'" alt="'+esc(r.title)+'">'
 const imgBtn=(r,k='read',caption=true)=>btn(k+':'+z.indexOf(r),image(r)+(caption?'<span>'+label(r)+'</span>':''),null,'image')
 const heading=t=>'<h2>'+t+'</h2>'
 const terms=['学业','家人','工作','旅途'],feel=['平静','期待','专注']
 const key=d.id,questions=['今天想为谁许愿？','想把哪句话留给明天？','有什么值得期待？']
 const input=(limit=38)=>'<input autocomplete="off" aria-label="写下心愿" maxlength="'+limit+'" placeholder="'+(limit<=2?'写一个字':'写下心愿')+'" value="'+esc(text)+'">'
 const part=(r,i=0)=>{
  const [name,x,y,w,h]=r.units[i],rWidth=r.w*w,rHeight=r.h*h
  return '<span class="crop" style="aspect-ratio:'+rWidth+'/'+rHeight+';width:min(100%,'+(rWidth/rHeight*26)+'cqh)"><img draggable="false" alt="'+esc(name)+'" src="'+esc(r.src)+'" style="width:'+100/w+'%;height:'+100/h+'%;left:'+(-x/w*100)+'%;top:'+(-y/h*100)+'%"></span>'
 }
 let text='',stage=0,pick=0,notes=[],filtered=new Set(),blocked=new Set(),paper=null,focusLast=null,writing=[],pen=null,timer=0,mode=0,drawChar='',frameNo=0
 const back=btn('back','上一步'),go=btn('go','继续'),reset=btn('reset','重新选择')
 const controls=(...a)=>'<div class="opts">'+a.join('')+'</div>'
 const selectImg=i=>z[(i*2+1)%z.length]
 const detail=(r,t)=>{
  focusLast=t;paper=document.createElement('aside');paper.className=kind==='drawer'?'drawer':''
  scene.inert=true
  paper.innerHTML='<article role="dialog" aria-label="图录资料">'+(kind==='drawer'?'':image(r))+'<h2>'+esc(r.title)+'</h2><small>'+r.date+'　'+r.id+'</small><p>已标局部</p><div class="opts">'+r.units.map((u,i)=>btn('frag:'+i,esc(u[0]),i===0)).join('')+'</div><div class="fragment">'+part(r)+'</div>'+btn('close','返回')+'</article>'
  paper.addEventListener('click',e=>{if(e.target===paper){e.stopPropagation();close()}});q('main').append(paper);paper.querySelector('button').focus({preventScroll:true});paper.selected=r
 }
 const close=()=>{if(!paper)return;paper.remove();paper=null;scene.inert=false;focusLast?.focus({preventScroll:true})}
 const show=markup=>{scene.innerHTML='<div class="stage">'+markup+'</div>';scene.scrollTop=0}
 const cards=(items,row='cards')=>'<div class="'+row+'">'+items.map(r=>imgBtn(r)).join('')+'</div>'
 const selected=()=>notes.reduce((a,i)=>a+i,0)
 const vignettes=[z[1],z[15],z[20],z[36],z[72],z[80]]
 const picks=()=>[...z].slice(selected()*2,selected()*2+12)
 const list=()=>{
  const names=['两道端圈长横','左列横画','下端相向回折']
  const relation=(r,i)=>r.units.some(u=>u[0]===names[i])
  let set=z.filter(r=>[...filtered].every(i=>relation(r,i))&&[...blocked].every(i=>!relation(r,i))&&(kind!=='live'||!pick||r.date===['','明刊','1708'][pick]))
  show(heading('想看哪些局部？')+(kind==='live'?opts('pick',['两版','明刊','1708'],pick):'<p>轻触可保留，再点略过，第三次取消。</p>')+controls(...names.map((name,i)=>btn('filter:'+i,(blocked.has(i)?'略过　':filtered.has(i)?'保留　':'')+name,filtered.has(i)||blocked.has(i))))+'<small>'+set.length+' 幅　'+(filtered.size?'含'+[...filtered].map(i=>names[i]).join('、'):'')+'</small>'+(set.length?cards(set.slice(0,12),'rail'):btn('reset','清除条件')))
 }
 function choose(){
  const branch=kind==='branch',rev=kind==='revise'
  const sequence=branch?[['想为哪件事许愿？',terms],[['有了明确的目标吗？','有想写给的人吗？','有想尝试的新方向吗？','有确定的出发日期吗？'][notes[0]],['有','尚在考虑']], [notes[1]?'想留给自己一点时间吗？':'更期待一段怎样的时光？',notes[1]?['留一点','再想想']:['安静','充实']]]:
    rev?[['此刻的心情',feel],['想看什么图样？',['连圈','横画','折笔']],['想怎样阅读？',['细看一幅','浏览图带']],['想读哪一版？',['明刊','1708']]]:
    kind==='scope'?[['想从哪里开始？',['心情','视觉偏好']],[notes[0]?'选喜欢的图样':'今天的心情',notes[0]?['横画','连圈','回折']:feel]]:
    kind==='topic'?[['想把愿望留给',terms],[['为学习留下一句鼓励','把牵挂写给家人','记下想努力的方向','记下旅途中的期盼'][notes[0]],['挑一幅图']]]:
    [[kind==='mood'?'今天的心情':'想为哪件事许愿？',kind==='mood'?feel:terms]]
  const step=sequence[stage]
  if(kind==='start'&&!stage){show(btn('go','开始许愿',null,'begin'));return}
  if(kind==='start'&&stage===1){show(heading('想为谁许愿？')+opts('answer',['自己','重要的人'])+back);return}
  if(step){show(heading(step[0])+opts('answer',step[1])+(stage?back:''));return}
  let items=picks()
  if(rev)items=z.filter(r=>r.date===['明刊','1708'][notes[3]]&&r.units.some(u=>u[0].includes(['圈','横','折'][notes[1]]))).slice(0,notes[2]?10:1)
  if(kind==='scope'&&notes[0])items=z.filter(r=>r.units.some(u=>u[0].includes(['横','圈','折'][notes[1]]))).slice(0,10)
  const title=branch?terms[notes[0]]+' · '+sequence[2][1][notes[2]]:kind==='mood'?feel[notes[0]]:'图版选择'
  const markup=kind==='mood'?'<div class="rail">'+items.map(r=>btn('read:'+z.indexOf(r),part(r)+'<small>'+esc(r.units[0][0])+'</small>',null,'sample')).join('')+'</div>':cards(items,branch||rev&&!notes[2]?'cards':'rail')
  show(heading(title)+(branch?'<p>愿你有自己的节奏。</p>':'')+(branch?cards(items.slice(0,2)):markup)+controls(back,rev?btn('reset','重选条件'):reset))
 }
 function write(){
  if(kind==='prompts'){show(heading(questions[pick])+input()+btn('prompt','换个问题'));return}
  if(kind==='sentence'){show(stage?btn('edit',esc(text),null,'poem'):input()+btn('save','留在此刻'));return}
  if(kind==='fold'){
   if(!stage){show(heading('把心愿收起来')+input()+btn('fold','折起'));return}
   show('<div class="letter state'+stage+'"><span>'+esc(text||'平安')+'</span></div>'+controls(back,stage<3?btn('fold',stage===1?'再折一次':'收进囊中'):btn('edit','展开')));return
  }
  const typed=kind==='typeset'
  show('<div class="preview">'+image(selectImg(pick*5))+'<span class="wish '+(typed&&pick?'vertical':'')+'">'+esc(text||'愿有所期')+'</span></div>'+input()+opts('appearance',typed?['横排','竖排']:terms,pick))
 }
 function render(){
  clearInterval(timer);timer=0
  if(['candidate','trace','tutorial','custom'].includes(kind)){hand();return}
  if(['prompts','switch','sentence','typeset','fold'].includes(kind)){write();return}
  if(['live','exclude'].includes(kind)){list();return}
  if(kind==='pairs'){
   if(stage<3)show(heading('更喜欢哪一幅？')+'<div class="cards">'+[0,1].map(i=>imgBtn(vignettes[2*stage+i],'pair',false)).join('')+'</div>'+(stage?back:''))
   else show(heading('你选过的图版')+cards(notes.map(i=>z[i]),'rail')+controls(back,reset));return
  }
  if(kind==='image'){
   if(!stage){show(heading('哪一个局部更合心意？')+'<div class="cards">'+vignettes.slice(0,4).map(r=>btn('image:'+z.indexOf(r),part(r),null,'sample')).join('')+'</div>');return}
   show(imgBtn(z[pick])+back);return
  }
  if(['texture','drawer','caption','preview'].includes(kind)){
   const r=kind==='texture'?z[8]:kind==='preview'?selectImg(pick*6):kind==='drawer'?z[20]:z[pick]
   if(kind==='texture')show(btn('full',pick?part(r,pick-1):image(r),null,pick?'texture':'image')+opts('pick',['整幅',...r.units.map(u=>u[0])],pick))
   else if(kind==='drawer')show(imgBtn(r,'read',false)+btn('read:'+z.indexOf(r),'图录资料'))
   else show('<div class="compare">'+imgBtn(r)+'<div><p>'+esc(r.title)+'　'+r.date+'</p>'+opts('pick',kind==='preview'?terms:['明刊','1708'],pick)+'</div></div>');return
  }
  choose()
 }
 const guides={十:[[[18,49],[82,49]],[[50,17],[50,84]]],日:[[[25,14],[25,86]],[[25,14],[75,14],[75,86]],[[25,49],[75,49]],[[25,86],[75,86]]]}
 const stroke=pts=>'<polyline fill="none" stroke="#bccfdc" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" points="'+pts.map(pt=>pt.join(',')).join(' ')+'"/>'
 function ink(){
  const svg=q('svg')
  if(!svg)return
  svg.innerHTML=(drawChar?'<text x="50" y="76" text-anchor="middle" fill="#d5e8ff22" font-size="76">'+esc(drawChar)+'</text>':'')+writing.map(stroke).join('')
  if(kind==='candidate'){
   let dirs=writing.map(p=>{const x=p.at(-1)[0]-p[0][0],y=p.at(-1)[1]-p[0][1];return Math.abs(x)>Math.abs(y)?'横':'竖'}).join('')
   let candidates=dirs.length>3?['日','田','目']:dirs.startsWith('横')?dirs.length===1?['一','二','三']:['十','土','丰']:['丨','口','日']
   q('.matches').innerHTML=writing.length?'<small>方向示例</small>'+opts('guide',candidates):'<small>写一笔，按方向看示例字</small>'
  }
 }
 function hand(){
  if(kind==='custom'&&!stage){show(heading('想写哪个字？')+input(2)+btn('practice','临写'));return}
  if(kind==='tutorial')drawChar='日'
  if(kind==='trace')drawChar='十'
  if(kind==='custom')drawChar=Array.from(text)[0]||'心'
  show('<svg aria-label="临写区" viewBox="0 0 100 100"></svg><div class="matches"></div>'+
   (kind==='tutorial'&&!mode?controls(btn('play','播放'),btn('step','下一笔'),btn('practice','试写')):
   controls(btn('h','横'),btn('v','竖'),btn('undo','撤销'),btn('blank','清空'),kind==='custom'?back:kind==='tutorial'?btn('again','演示'):'')))
  ink()
  const svg=q('svg')
  const point=e=>{const r=svg.getBoundingClientRect();return [(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height]}
  svg.onpointerdown=e=>{if(kind==='tutorial'&&!mode||pen)return;svg.setPointerCapture(e.pointerId);pen=[point(e)];writing.push(pen);ink()}
  svg.onpointermove=e=>{if(pen&&svg.hasPointerCapture(e.pointerId)){pen.push(point(e));ink()}}
  svg.onpointerup=svg.onpointercancel=svg.onlostpointercapture=()=>{pen=null}
 }
 const step=()=>{if(writing.length>=4)writing=[];writing.push(guides.日[writing.length]);ink()}
 dom.addEventListener('click',e=>{
  if(e.target===paper){close();return}
  const t=e.target.closest('[data-k]');if(!t)return
  const [k,a]=t.dataset.k.split(':'),n=+a
  if(k==='read'){detail(z[n],t);return}
  if(k==='frag'){q('.fragment').innerHTML=part(paper.selected,n);paper.querySelectorAll('[data-k^="frag"]').forEach(el=>el.setAttribute('aria-pressed',t===el));return}
  if(k==='close'){close();return}
  if(k==='prompt'){pick=(pick+1)%questions.length;q('h2').textContent=questions[pick];q('input').focus({preventScroll:true});return}
  if(k==='appearance'){pick=n;q('.preview img').src=selectImg(kind==='typeset'?0:n*5).src;q('.preview img').alt=selectImg(kind==='typeset'?0:n*5).title;q('.wish').classList.toggle('vertical',kind==='typeset'&&n===1);scene.querySelectorAll('[data-k^="appearance"]').forEach(el=>el.setAttribute('aria-pressed',el===t));return}
  if(k==='save'&&!text.trim()){q('input').focus();return}
  if(k==='go'||k==='fold'||k==='save')stage++
  if(k==='edit')stage=0
  if(k==='back'){stage=Math.max(0,stage-1);notes.pop();writing=[]}
  if(k==='reset'){stage=pick=0;notes=[];blocked.clear();filtered.clear()}
  if(k==='answer'||k==='pair'){notes.push(n);stage++}
  if(k==='image'){pick=n;stage++}
  if(k==='pick')pick=n
  if(k==='full')pick=pick?0:1
  if(k==='filter'){
   if(filtered.delete(n)){if(kind==='exclude')blocked.add(n)}else if(!blocked.delete(n))filtered.add(n)
  }
  if(k==='guide'){drawChar=t.textContent;ink();return}
  if(k==='h'||k==='v'){let edge=20+writing.length%4*18;writing.push(k==='h'?[[18,edge],[82,edge]]:[[edge,16],[edge,84]]);ink();return}
  if(k==='undo'||k==='blank'){if(k==='undo')writing.pop();else writing=[];ink();return}
  if(k==='practice'){mode=1;stage=1;writing=[]}
  if(k==='again'){mode=0;writing=[]}
  if(k==='play'){
   if(timer){clearInterval(timer);timer=0;t.textContent='继续';return}
   if(writing.length===4)writing=[]
   t.textContent='暂停';step()
   timer=setInterval(()=>{if(writing.length<4)step();if(writing.length===4){clearInterval(timer);timer=0;t.textContent='重播'}},650);return
  }
  if(k==='step'){clearInterval(timer);timer=0;q('[data-k="play"]').textContent='播放';step();return}
  render()
  if(k==='edit')q('input')?.focus()
  else if(e.detail===0)(Array.from(scene.querySelectorAll('[data-k]')).find(l=>l.dataset.k===t.dataset.k)||q('button'))?.focus({preventScroll:true})
 })
 dom.addEventListener('input',e=>{text=e.target.value;if(q('.wish'))q('.wish').textContent=text||'愿有所期'})
 dom.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(paper&&e.key==='Tab'){const tabs=Array.from(paper.querySelectorAll('button'));if(e.shiftKey&&dom.activeElement===tabs[0]){e.preventDefault();tabs.at(-1).focus()}else if(!e.shiftKey&&dom.activeElement===tabs.at(-1)){e.preventDefault();tabs[0].focus()}}
  if(e.key==='Escape'&&paper){e.preventDefault();e.stopPropagation();close();return}
  if(e.key==='Enter'&&e.target.tagName==='INPUT'&&['custom','sentence','fold'].includes(kind)){e.preventDefault();q('button')?.click()}
 })
 render();return()=>{clearInterval(timer);box.remove()}
}

const css=`
:host{display:block;position:absolute;inset:0;container-type:size;isolation:isolate;color:#eff4fd;background:#091529;overflow:hidden;font:300 14px/1.65 system-ui,"PingFang SC","Hiragino Sans",sans-serif;letter-spacing:.055em;color-scheme:dark}
*{box-sizing:border-box;min-width:0;-webkit-tap-highlight-color:transparent}main{position:absolute;inset:0;display:flex;flex-direction:column;background:radial-gradient(ellipse at 56% 35%,#3b557e33,transparent 70%),linear-gradient(#07162b77,#071124bd),url('sky.jpg') center/cover}
section{flex:1;display:flex;flex-direction:column;min-height:0;overflow:auto;padding:clamp(10px,4cqw,25px);overscroll-behavior:contain;scrollbar-width:thin}footer{padding:6px;text-align:center;color:#9caec5;font-size:11px}h2,p{margin:0;font-weight:250}h2{font-size:clamp(19px,4.8cqw,34px);letter-spacing:.07em;line-height:1.5}small{display:block;color:#adc1d9;line-height:1.4;font-size:12px}p{font-size:14px;color:#c7d5e7}button,input{color:inherit;font:inherit;text-align:center;background:#c0e1ff09;border:1px solid #d4e8ff40;border-radius:32px;padding:8px 18px;cursor:pointer;min-height:42px;letter-spacing:inherit;transition:background .24s,border-color .24s;touch-action:manipulation;overflow-wrap:anywhere}button:hover,button[aria-pressed=true]{border-color:#cbddffb0;background:#abc9fd22}input{padding:12px 18px;font-size:16px;color:#f4f9ff;width:min(100%,460px);cursor:text}input::placeholder{color:#a4b5cf}button:focus-visible,input:focus-visible{outline:1.5px solid #b1d4ff;outline-offset:-2px}
.stage{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:clamp(12px,3.5cqh,29px);margin:auto;width:100%;text-align:center;max-width:720px;animation:enter .36s both}.stage>*{flex:none;max-width:100%}.opts{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}.begin{padding:13px 38px;font-size:clamp(18px,3.8cqw,28px);letter-spacing:.16em}.image,.sample,.texture{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;padding:6px;border-radius:8px;background:transparent;border-color:transparent;min-width:0}.image img,article>img,.preview img{object-fit:contain;max-width:100%;width:auto;height:clamp(90px,35cqh,320px);max-height:58cqh}.cards{width:min(100%,480px);display:grid;gap:8px;grid-template-columns:1fr 1fr}.cards .image img{max-height:26cqh}.rail{display:flex;align-items:center;width:100%;gap:8px;overflow:auto;scroll-snap-type:x proximity;overscroll-behavior:contain;scrollbar-width:thin}.rail button{flex:0 0 clamp(106px,28cqw,192px);scroll-snap-align:center}.rail .image img{max-height:23cqh}.compare{display:flex;align-items:center;justify-content:center;gap:20px}.compare>*{flex:1}.compare p{margin-bottom:12px}.compare .image img{max-height:35cqh}
aside{cursor:pointer;touch-action:manipulation;position:absolute;inset:0;display:grid;place-items:center;background:#071325e8;animation:enter .28s both}article{cursor:default;padding:16px;max-width:100%;max-height:100%;overflow:auto;overscroll-behavior:contain;display:flex;flex-direction:column;align-items:center;gap:9px;scrollbar-width:thin}article>*{flex-shrink:0}article>img{height:22cqh}article .opts button{padding:6px 11px;font-size:12px}article>[data-k=close]{order:-1;position:sticky;top:0;align-self:end;background:#17283f;z-index:5}aside.drawer{justify-items:end;background:#0207145c}.drawer article{max-width:min(77%,300px);height:100%;background:#0b1628ea;backdrop-filter:blur(15px);-webkit-backdrop-filter:blur(15px)}.fragment,.sample,.texture{display:flex;align-items:center;width:100%;justify-content:center;min-height:80px}.sample .crop,.fragment .crop{max-width:140px}.crop{position:relative;display:block;overflow:hidden;min-width:1px}.crop img{position:absolute;display:block;object-fit:fill;max-width:none;max-height:none}.preview{display:flex;align-items:center;justify-content:center;gap:16px;overflow:hidden}.preview img{width:100px;height:29cqh}.wish,.poem{display:block;text-align:left;max-width:46cqw;font-weight:250;font-size:clamp(16px,3.2cqw,26px);overflow-wrap:anywhere;white-space:pre-wrap}.wish{max-height:35cqh;overflow:auto}.wish.vertical{writing-mode:vertical-rl}.poem{border-color:transparent;max-width:90%;letter-spacing:.14em;line-height:2;background:none}.letter{border:1px solid #bcd4f989;display:grid;place-items:center;background:linear-gradient(30deg,#8aa6d530 48%,#84a6cc12 49%);width:min(80%,250px);height:25cqh;padding:15px;overflow:hidden;overflow-wrap:anywhere}.state1{animation:fold .7s both}.state2{animation:fold2 .7s both}.state3{animation:fold3 .8s both}svg{display:block;width:min(53cqh,74cqw,320px);aspect-ratio:1;touch-action:none;border:1px solid #d2e3ff32;border-radius:12px;background:#14283d52;cursor:crosshair}.matches:empty{display:none}svg polyline:last-child{stroke-dasharray:180;animation:draw .55s both}svg:active polyline:last-child{animation:none}.matches .opts button{margin-top:4px;min-height:38px}
@keyframes enter{from{opacity:0;translate:0 7px}}@keyframes draw{from{stroke-dashoffset:180}to{stroke-dashoffset:0}}@keyframes fold{from{transform:perspective(600px) rotateX(-80deg)}to{transform:scaleY(.7)}}@keyframes fold2{from{transform:scaleY(.7)}to{transform:scale(.5,.7) rotate(8deg)}}@keyframes fold3{from{transform:scale(.5,.7) rotate(8deg)}to{transform:scale(.33) rotate(45deg);border-radius:30%}}
@container(max-width:420px){.opts button{padding:7px 13px}.compare{flex-direction:column;gap:8px}.compare .image img{height:24cqh}.rail .image img{height:20cqh}}
@container(max-height:390px){.stage{gap:9px}section{padding:8px}.opts button{min-height:35px;padding:6px 12px}.compare{flex-direction:row}.preview img{height:26cqh}svg{width:min(43cqh,66cqw)}footer{padding:1px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`
choice.ids=Object.keys(meta);choice.meta=meta;window.choice93=choice
})()
