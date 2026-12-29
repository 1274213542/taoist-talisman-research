/* Codex 2026-12-30 · controls compared in the Atlas viewport */
(()=>{
const {shell,stamp,s,stars}=labBase,meta={},spec={},defs=Object.fromEntries(trials.cases.map(d=>[d.id,d]))
function add(id,place,title,hint,change,key,x){if(typeof id==='number')id=s(id);spec[id]=x;meta[id]={place,title,hint,change,key:place+'/'+key}}
const circleTitles=['出画的偏心弧','动圆接力描线','地名与经纬分层','弦端依次解开','短线刻出经纬','内切圆与笔端','弧段收锋']
;['k001','k002','k004','p001','p002','p003','p004'].forEach((id,i)=>add(id,i===2?'地域地图':'宇宙首页',circleTitles[i],'左右拖动转轴，点图切换远近，也可用方向键。',defs[id].apply||defs[id].suggest,circleTitles[i],{orbit:i}))
function circles(host,i){
 const ctx=shell(host,'<canvas tabindex="0" role="button" aria-label="转动轨迹或切换远近"></canvas><footer></footer><button class="z">＋</button>',`canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}footer,.z{position:absolute;bottom:18px;color:${i===2?'white':'#263d53'};left:5%;font-size:13px;pointer-events:none}.z{pointer-events:auto;left:auto;right:4%;font:22px system-ui;border-radius:50%;width:42px;padding:0;border:1px solid #809abd5a}`)
 const {q}=ctx,cv=q('canvas'),im=new Image();im.src=ZZ[2].src;let target=0,spin=0,drag,zoom=0,t=0
 const toggle=()=>{target=1-target;q('.z').textContent=target?'−':'＋';q('.z').setAttribute('aria-label',target?'缩小':'放大')}
 q('.z').onclick=toggle;q('.z').setAttribute('aria-label','放大')
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,spin,e.clientY]};cv.onpointermove=e=>{if(drag)spin=drag[1]+(e.clientX-drag[0])*.015};cv.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[2])<6)toggle();drag=null};cv.onpointercancel=()=>drag=null
 cv.onkeydown=e=>{if(e.key.startsWith('Arrow'))spin+=['ArrowLeft','ArrowUp'].includes(e.key)?-.24:.24;else if(e.key==='Enter'||e.key===' ')toggle();else return;e.preventDefault()}
 q('footer').textContent=i===2?'平武　·　王玺墓':'太上祕法鎮宅靈符　·　陰陽不和'
 ctx.draw(cv,(c,w,h,sec,dt)=>{
  if(!ctx.reduced&&!drag)t+=dt*.00029
  zoom+=(target-zoom)*(ctx.reduced?1:1-Math.exp(-dt/340))
  const a=t+spin,r=Math.min(w*.34,h*.32),pi=Math.PI
  c.fillStyle=i===2?'#061322':'#f9fafb';c.fillRect(0,0,w,h);c.save();c.translate(w*.5,h*.47)
  function trace(x,y,rx,ry,ang,l=0,b=pi*2,col='#21354ba8',width=.8){c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),ang,l,b);c.stroke()}
  function line(x,y,u,v,color='#28374a69',width=.68){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
  let R=r*(1+zoom*(i===0?2.05:.36)),accent=i===2?'#accdf4':'#4289cb'
  if(i===0){for(let j=0;j<8;j++){let b=a+j*pi*.25;trace(Math.cos(b)*R*.51,Math.sin(b)*R*.49,R*.72,R*.72,a*.3,b+.15,b+4.7,j===1?accent:'#172c406f');if(j%2===0)line(0,0,R*Math.cos(b),R*Math.sin(b))}}
  if(i===1||i===5){let pts=(f,draw)=>{let x=0,y=0;for(const [n,k] of i===1?[[.58,1],[.27,-3],[.15,6]]:[[.69,1],[.31,-2.23]]){let u=x+R*n*Math.cos(f*k),v=y+R*n*Math.sin(f*k);if(draw){trace(x,y,n*R,n*R,0,0,2*pi,'#22354d55');line(x,y,u,v);trace(u,v,3,3,0,0,pi*2,accent,2)}x=u;y=v}return [x,y]}
   c.beginPath();for(let j=0;j<=360;j++)c.lineTo(...pts(a-(360-j)*.017,false));c.strokeStyle=accent;c.lineWidth=1.3;c.stroke();pts(a,true)
   if(i===5)trace(0,0,R,R,0)
  }
  if(i===2||i===4){trace(0,0,R,R,0,0,2*pi,accent);c.save();c.rotate(i===2?-.29:.35);if(i===4)c.setLineDash([2,5])
   for(let j=-6;j<=6;j++){let k=Math.sin(j*.233),p=R*Math.sqrt(1-k*k);trace(0,R*k,p,.12*p,0,0,2*pi,i===2?'#aaceef50':'#2a405799');trace(0,0,R*Math.abs(Math.sin(a+j*pi/13)),R,0,0,pi*2,i===2?'#aaceef80':'#203653a1')}
   c.restore();if(i===2){line(0,0,r*.7,-r*.42,accent);c.fillStyle='white';c.fillText('平武',r*.7,-r*.44);trace(0,0,4,4,0,0,pi*2,accent,2)}}
  if(i===3){for(let j=0;j<112;j++){let b=j*pi/56+a,p=b*1.87+a*.6,u=1+.52*zoom*Math.sin(j/18)**2;line(R*Math.cos(b),R*Math.sin(b),u*R*Math.cos(p),u*R*Math.sin(p),j%9?'#273c555d':accent)}}
  if(i===6){for(let j=0;j<27;j++){let p=j/27*pi*2+a;for(let k=0;k<25;k++)trace(R*.32*Math.cos(p),R*.32*Math.sin(p),R*.7,R*.7,0,p+k*.052,p+(k+1.1)*.052,j%8?'#273e53b3':accent,.35+Math.sin(k/25*pi)*2.4)}}
  if(i!==2&&zoom>.005&&im.naturalWidth){let h1=r*1.3*zoom;c.globalAlpha=zoom;c.globalCompositeOperation='multiply';c.drawImage(im,-h1*.2,-h1*.5,h1*.4,h1)}
  c.restore()
 })
 return ctx.bye
}
// Each row records the observed header construction followed by the Atlas response.
const glass=`11 暗纹穿过胶囊 hug glow
209 只折射底图 naked pass
210 黑场顶部渐隐 gradient grain
211 贴边薄霜 light edge
212 透明渐入 fixed frost
213 深底随滚动加浓 dark deepen
214 居中渐层浮条 paper inset
215 边缘退入暗场 gradient inset
232 薄栏随底图明暗 light shift
233 只虚化中央窄栏 hug heavy
234 窄栏无投影 hug still
235 经过标题时压暗 dark shade
236 轻度玻璃穿行 dark pass
237 二层空间导航 stack dark
238 通告移走后吸顶 stack paper
239 通告与薄层错速 stack drift
240 触摸加深底色 blue shade
241 透空固定栏 naked edge
242 小屏转为亮底 naked pale
243 主视觉压字 naked glow
244 标题过顶让位 naked retreat
245 轻影悬浮 paper shadow
246 顶部向外虚化 gradient extend
247 窄屏加深玻璃 naked small
248 大屏导航离场 light leave
249 滚动减淡纸面 light loosen
250 固定双层标题 stack bright
251 滑出首屏 dark vanish
252 随首图离场的短栏 hug vanish
253 窄工具栏固定 stack frost
254 滑动才透景 light fade
255 中央渐变底 paper glow
256 小屏柔光 light small
257 底边随滚动显现 light rule
258 长检索框缩为图标 light find
259 章节紧跟书名 light chap
260 按钮独立提亮 dark focus
261 深浅两级吸顶 stack contrast
262 通告退出后留影 stack pass
263 工具靠右折叠 paper tools
264 滑动后加厚玻璃 dark frost
265 通栏分层收边 dark float
266 蓝色透景 blue pass
267 上栏滑走只留图标 stack tools
268 悬浮纸带 paper still
269 侧缘保留工具 light inset
270 通栏缩为浮岛 dark island
271 暖白与蓝分层 stack blue
272 控件保持实色 light focus
273 由字标展开暗玻璃 naked frost
274 插图上方悬停 paper edge
275 窄公告随首屏收起 stack thin
276 深色按钮穿过亮栏 paper shade
277 灰底缓冲明暗 gray pass
278 悬浮条上移贴边 blue pin
279 留边折射大字 paper heavy
280 主图滑过浅底 light grain
281 窄屏收拢链接 light tools
283 九成纸色 paper compact
285 暗底保留细字 dark grain
286 左侧目录与右侧玻璃 light aside
287 地图浮控 gray inset
288 小屏图标同排 light compact
289 滑动后细线分区 paper rule
291 大字化为柔影 light heavy
292 薄层文字残影 light pass`
const compareTips={
 212:'上下滚动，比较透明的开场和透景的薄层。',
 214:'上下滚动，观察居中顶栏边缘透出的星光。',
 248:'上下滚动。窄屏保留工具，宽屏随首图离场。',
 264:'上下滚动，窄屏下会先收住底图，再露出浅透的字影。',
 269:'上下滚动，检索与目录向右侧聚拢。',
 273:'滚过题名后再回到开头，观察字标背后的暗层。',
 286:'点分类中的题名切换图版，再滚动观察当前题名。'
}
for(const row of glass.split('\n')){
 const [n,title,form,motion]=row.split(' ');add(+n,'玻璃顶栏',title,compareTips[n]||'上下滚动，让符线穿过顶栏。点「套入星空」在原站场景中试。',defs[s(+n)].suggest||title,form+'/'+motion,{form,motion,num:+n})
}
const nav=`343 公告离开保留右键 stack thin
344 浅底类别紧随题名 light chap
345 入口沿列线展开 grid tools
346 右侧聚合控件 light compact
347 两端分列中段导航 light still
348 暗场平铺书目 dark chap
349 标志后展开单行 light inset
350 右端实心触发 light focus
351 标题与导航错列 naked drift
352 字标留在图面 naked leave
353 图版与检索分区 paper tools
354 边缘对齐短按钮 light edge
355 通告与短字标 stack dark
356 细通告下暗栏 stack blue
357 白场右侧深按钮 paper focus
358 暗纹渐层置顶 gradient edge
359 黑底右侧目录 dark tools
360 透明栏远端白键 naked focus
361 大字占满前景 naked retreat
362 辅助链接上移 stack paper
363 题头居中两翼展开 hug pale
364 滚动后留下窄条 stack pin
365 搜索随章节停留 dark find
366 横栏附短检索 light find
368 地色双层顶栏 stack contrast
369 通告滑出后露图 stack drift
370 导航与按钮收成短栏 hug drift
371 左侧紧凑目录 paper compact
372 分区检索与书名 stack find
373 折入单行顶部 light float
374 薄边工具靠右 paper edge
375 首屏白底转虚 dark loosen
376 二层索引深浅分区 stack bright
377 留住顶端目录键 light pin
378 上层收起下层保留 stack tools
379 缩为右侧检索键 hug find
380 宽屏等列书目 grid chap
381 窄口深色检索 dark compact
382 滚动折入标题区 light island
383 顶部信息带退场 stack pass
384 侧端短入口 paper pin
385 导航让出主图 dark vanish
386 悬浮目录与标题 dark inset
387 两翼留边排列 paper chap`
// The catalogue actions are Atlas experiments. See the source panel for the extent of the observation.
const routes={
 strip:[343,349,351,354,356,363,365,370,373,377,382,386],
 list:[344,348,352,355,358,362,368,372,376,380,383],
 pair:[345,347,350,357,360,361,366,369,374,378,385],
 grid:[346,353,359,364,371,375,379,381,384,387]
}
const routeHint={strip:'点顶栏图名，横滑缩略图换页。',list:'点顶栏图名，按题名和图号跳转。',pair:'点顶栏图名，预览并切到前后图版。',grid:'点顶栏图名，在缩略图中选取另一页。'}
for(const row of nav.split('\n')){
 const [n,title,form,motion]=row.split(' ');const route=Object.keys(routes).find(k=>routes[k].includes(+n));add(+n,'导航栏',title,routeHint[route],'将首屏的栏目与工具位置移到符书页。展开与滚动是试作。',form+'/'+motion,{form,motion,nav:true,route,num:+n})
}
const titles=['日文长题按语义分行','册页与题名分列','窄屏资料前移','贴图显示图题','章节随画面上推','局部切换字号','标题留驻图像滑走','图右释文下移','原件与题签分开','叠字退出图面','题名落在图下注']
;[37,44,47,58,62,111,680,681,690,678,689].forEach((n,i)=>add(n,'阅读排版',titles[i],'滚动阅读，点题名切换详略。',defs[s(n)].suggest,titles[i],{type:i}))
const langs=['原位换语','双语并列','展开语种列表','窄栏语种替换','题名下并读','右侧独立切换','图注双行','翻面显示对译','小窗与原书分层','题录内切换','侧滑译注','地图地名双读','移动对照界线']
;[558,559,560,561,562,563,564,565,567,571,573,569,570].forEach((n,i)=>add(n,'语言切换',langs[i],'切换中文和日文，再换图核对位置。','保留原题字形，切换图注与导航。',langs[i],{lang:i}))
const alternate={
  612:['环绕图群 · 左右换向','切换转向，看前后两侧的图版交换位置。','reverse',2],
  596:['横向图列 · 变速','点倍速键改变横移速度，暂停后也能预选。','speed',0],
  701:['沿时间回放','拖动进度条，镜头循环推近选中的一幅。','seek',1],
  605:['图列首尾跳转','点两端按钮直达首幅与末幅，再继续横向播放。','ends',0],
  606:['按住保留叠影','按住淡入的图版让前后两幅停下，松开继续。','hold',3],
  613:['图列向后回看','点反向键让图列从上一幅退回。','reverse',0],
  615:['叠印换图 · 变速','调整换图速度，再点图版换到下一幅。','speed',3],
  590:['拖动回看','用长进度条向前后回看叠映，再恢复播放。','bar',3],
  592:['顺序与逆序','点反向键让镜头沿原路回看。','reverse',1],
  599:['停在局部','按住图版暂停并放大，松手后继续巡览。','hold',1],
  601:['逐级变速','点倍速键改变书群转速，暂停时也可以换速。','speed',2],
  603:['首尾直达','点两端的跳转键，切到首幅或末幅。','ends',1],
  702:['纵滚变横览','沿图面上下滚动或上下拖动，横向换图。','cross',0]
}
const runs=['沿途','图下注','镜头','短片','章节','全景','左右','回看','逐幅','细读','连续','故事','页角','长卷','巡览','展柜','缓移','片尾','插页','横移','下缘','题注','前后','成对','刊次','留影','停靠','翻页','跨页','片段','年表','入场','云层','馆藏']
;[582,583,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,701,702].forEach((n,i)=>{
 const note=defs[s(n)].note,side=note.includes('右侧')?'right':note.includes('左侧')?'left':'center',path=[2,0,1,3,2,1,0,3,0,1,2,3,1,0,2,0,1,3,2,0,1,2,0,3,1,3,0,2,3,2,0,1,3,1,0][i],ui=['step','bar','zoom','replay','list','bare','step','replay','bare','zoom','bar','list','step','bar','zoom','list','bare','bar','list','zoom','step','bare','step','list','bar','zoom','replay','replay','bare','step','list','replay','zoom','bare','bar'][i]
 if(alternate[n]){const [title,hint,kind,track]=alternate[n];add(n,'播放与暂停',title,hint,'参考原控件的占位，另试'+title+'。',kind+'/'+track,{path:track,ui:kind,side});return}
 const label=['横向图列' ,'推近局部','环绕书群','叠映换图'][path]+' · '+({step:'逐幅',bar:'拖动进度',zoom:'分离缩放',replay:'从头播放',bare:'原位暂停',list:'图号直达'})[ui]
 add(n,'播放与暂停',label,'点暂停，再点另一幅，播放从新位置继续。','播放键参考原站位置。这里用来控制'+label.split(' · ')[0]+'。',path+'/'+ui+'/'+side,{path,ui,side})
})
add('d001','弹层','全屏目录与焦点','打开目录，试 Tab 与 Esc。','关闭后焦点回到打开目录的按钮。','modal',{modal:true})
add('d005','弹层','地点旁的资料窗','点地名，再点窗外收起。','第一次点外侧只关闭小窗。','popover',{modal:false})


function panel(host,x){
 const {motion:m,form:g,num,route}=x,stack=g==='stack',light=['paper','light'].includes(g)||['paper','bright','contrast','thin','blue','tools','pass'].includes(m)&&stack
 const ctx=shell(host,`<canvas class="sky"></canvas><main tabindex="0" aria-label="可滚动的符书"><div class="rail">${ZZ.filter(z=>z.date==='明刊').slice(0,7).map((z,i)=>`<section id="view${i}"><img class="art" alt="${z.title}" src="${z.src}"><p>${z.title}</p><small>${z.id}</small></section>`).join('')}</div></main>
 <div class="top">${stack?'<aside>太上祕法鎮宅靈符　／　明刊</aside>':''}<header><b>符图志</b><nav><button>釜鳴</button><button>陰陽不和</button><button>猪猫犬</button></nav><button class="quick">检索</button><button class="more" aria-expanded="false" aria-label="翻阅目录"><svg width="21" height="14" viewBox="0 0 21 14"><path stroke="currentColor" d="M1 4H20M1 10H20"/></svg></button></header><div class="popup glass" hidden><input type="search" aria-label="查找本卷" placeholder="查找本卷"><div></div></div></div>
 <div class="dock glass row"><button aria-label="上一道">‹</button><span></span><button aria-label="下一道">›</button></div>`,`
 main{position:absolute;inset:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;scroll-snap-type:y proximity}
 section{scroll-snap-align:start;min-height:100cqh;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;padding:66px 0}
 section img{width:67%;height:55cqh;object-fit:contain;filter:grayscale(1) invert(1) contrast(1.85) brightness(1.25)}p{letter-spacing:.18em;font-size:18px}small{color:#b3c3db;letter-spacing:.1em}
 .top{position:absolute;top:0;left:0;right:0;z-index:3;pointer-events:none;--space:clamp(10px,3cqw,26px);--bar:54px;--pad:0px;--rad:0px;--shade:${light?'235,240,248':g==='blue'?'19,44,90':g==='gray'?'65,76,96':'9,15,26'};--dark:18,31,50;--p:0;--up:0}
 header,aside,.popup{pointer-events:auto}.popup{z-index:10}
 aside{display:grid;place-items:center;height:${m==='thin'?24:34}px;font-size:11px;letter-spacing:.14em;background:${m==='blue'?'#385db7':m==='bright'?'#d6e5fc':'#0d1523bd'};color:${m==='bright'?'#1b2738':'white'}}
 header{display:flex;align-items:center;gap:3px;position:relative;height:var(--bar);padding:0 var(--space);background:rgba(var(--shade),var(--opacity));border-radius:var(--rad);margin-inline:var(--pad);color:${light?'#102139':'#f3f6ff'};backdrop-filter:blur(var(--blur));-webkit-backdrop-filter:blur(var(--blur));font-size:13px}
 b{font-weight:420;font-size:16px;letter-spacing:.15em;white-space:nowrap;margin-right:auto}nav{display:flex;gap:6px}button{white-space:nowrap;font-size:13px;padding-inline:10px;border-radius:24px}.more{display:grid;place-items:center;min-width:40px}.quick{border:1px solid currentColor;min-height:30px}
 .popup{max-height:calc(100cqh - 110px);overflow:auto;position:absolute;top:calc(100% + 5px);right:var(--space);width:min(260px,88cqw);border-radius:18px;padding:12px;background:#0c1528d9}
 .popup button,.popup input{display:block;width:100%;text-align:left;padding-left:16px;min-height:42px}.popup input{border-bottom:1px solid var(--edge)}.popup p{font-size:13px;padding:1em}
 .dock{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);padding:0 4px}.dock button{font:22px system-ui;min-width:40px}.dock span{font-size:12px;letter-spacing:.12em}
 @container(max-width:540px){nav{display:none}header{--bar:48px}.quick{font-size:12px}}
 @container(max-height:420px){section{padding:60px 0 43px;gap:4px}section img{height:42cqh}small{display:none}.dock{bottom:4px}p{font-size:14px}}
 ${g==='grid'?'header nav{gap:0}header button{border-radius:0;border-left:1px solid #ffffff38}header{border-block:1px solid #ffffff38}':''}
 ${g==='hug'?'header{max-width:490px;margin:auto;border-radius:40px}.top{padding:12px 4%}header nav button:nth-child(3){display:none}':''}
 ${g==='paper'?'header{--pad:var(--space);--rad:14px}.top{padding-top:10px}':''}
 ${g==='gradient'?'header{background:linear-gradient(#071225ca,#0a152344)}':''}
 ${m==='chap'?'nav{margin-right:auto}b{margin-right:10px}':''}
 ${m==='focus'?'header .quick{background:currentColor;background:#90c3ff;color:#0b2137;border-color:transparent}':''}
 ${m==='compact'?'header{--bar:44px}header nav button:last-child{display:none}':''}
 ${m==='tools'?'@container(max-width:650px){.quick{border:0;font-size:0}.quick:after{font-size:22px;content:"⌕"}}':''}
 ${m==='edge'?'header{border-bottom:1px solid #91b1d227}.more{margin-right:-8px}':''}
 ${m==='find'?'.quick{min-width:26%;text-align:left;border-color:#808ba744;background:#788ca524}header nav{display:none}':''}
 ${m==='aside'?'@container(min-width:620px){header{margin-left:140px}nav{position:absolute;top:10px;left:-130px;flex-direction:column;color:white}}':''}
 ${m==='inset'?'header{--pad:clamp(14px,4cqw,38px);--rad:8px}.top{padding-top:9px}':''}
 ${m==='extend'?'header{--bar:70px;--pad:6%}:host{--bar:70px}':''}
 ${num===214?'header{--pad:clamp(22px,7cqw,72px);--rad:28px;max-width:720px;margin-inline:auto;background:linear-gradient(107deg,#f7f9ffd9,#e4effbbf 65%,#fff9)}.top{padding-inline:clamp(22px,6.7cqw,52px)}':''}
 ${num===269?'header{padding-inline:18px 8px}.quick{margin-inline-start:auto}.more{padding-left:2px}':''}
 ${num===263?'header nav{margin-left:auto}header .quick{margin-left:9px;border:0;border-radius:0;border-left:1px solid #26394a36}':''}
 ${num===267?'header{--bar:45px}header .quick{margin-left:auto}@container(max-width:540px){aside{display:none}}':''}
 ${num===286?'@container(max-width:619px){header nav{display:flex;position:absolute;top:calc(100% + 6px);left:11px;padding:1px 4px;border-radius:24px;color:white;background:#06142cb3;backdrop-filter:blur(12px);gap:1px}nav button{font-size:12px;padding-inline:8px}}header nav [aria-current]{text-decoration:underline;text-underline-offset:5px}':''}
 .folio{display:inline-flex;align-items:center;gap:7px;margin-right:auto;min-width:0;padding-inline:2px 7px;letter-spacing:.06em;max-width:44%;font-weight:420}
 .folio span{overflow:hidden;text-overflow:ellipsis}.folio:after{content:"";border-right:1px solid currentColor;border-bottom:1px solid currentColor;width:5px;height:5px;transform:translateY(-1px) rotate(45deg);flex:none}
 .folio[aria-expanded=true]:after{transform:translateY(2px) rotate(-135deg)}
 .leaves{display:flex;align-items:stretch;position:absolute;top:calc(100% + 6px);left:12px;max-width:calc(100% - 24px);max-height:calc(100cqh - 106px);background:#0c1528e8;color:#eef5ff;pointer-events:auto;overflow:auto;overscroll-behavior:contain;border-radius:17px;padding:6px;gap:4px}
 .leaves button{display:grid;align-items:center;justify-items:center;gap:5px;font-size:12px;border-radius:11px;min-width:0;padding:8px 6px;flex:0 0 clamp(76px,20cqw,114px)}
 .leaves img{width:100%;height:clamp(42px,11cqh,110px)}.leaves button:is(:focus-visible,:hover,[aria-current]){background:#cbe2ff24}
 .leaves span{max-width:100%;overflow:hidden;text-overflow:ellipsis}
 .list,.grid,.pair{display:grid}.leaves.list{min-width:min(220px,75cqw)}
 .list button{display:flex;justify-content:space-between;padding-inline:12px}.list small{font-size:10px;color:#a5b8d0}
 .grid{grid-template-columns:repeat(4,minmax(0,1fr));width:min(440px,93cqw)}.grid button{padding:6px 2px}
 .pair{grid-template-columns:1fr 1fr;width:min(324px,84cqw)}.pair img{height:clamp(52px,23cqh,158px)}
 .strip{scroll-snap-type:x proximity}.strip button{scroll-snap-align:center}
 @media(prefers-reduced-motion:no-preference){.leaves{animation:reveal .24s ease-out}@keyframes reveal{from{opacity:0;transform:translateY(-6px)}}}
 @container(max-height:300px){.grid button{padding:3px 1px;gap:1px}.grid img{height:30px}.grid{padding:4px;gap:2px}.leaves{max-height:calc(100cqh - 108px)}.leaves.list{padding:3px 6px}.list button{padding-block:4px;min-height:36px}}
 @container(max-width:350px){.folio{letter-spacing:0;font-size:12px}header .quick{padding-inline:6px}header .more{padding-inline:5px;min-width:34px}}
 ${m==='shadow'?'header{box-shadow:0 3px 26px #0006}':''}
 ${m==='glow'?'header{background:linear-gradient(95deg,rgba(var(--shade),var(--opacity)),rgba(var(--shade),.33),rgba(var(--shade),var(--opacity)));border:1px solid #fff3}':''}
 `)
 const {q,a,reduced}=ctx,rail=q('main'),top=q('.top'),h=q('header'),pop=q('.popup'),more=q('.more'),search=q('input'),rows=a('section');let idx=0
 stars(ctx,q('canvas'),()=>({shift:rail.scrollTop,mode:m==='grain'?1:m==='rule'||m==='edge'?2:0}))
 function update(){
  let y=scene?+dial.value:rail.scrollTop,sm=host.clientWidth<540,p=Math.min(1,y/145),u=Math.min(1,y/44)
  idx=scene?0:Math.min(rows.length-1,Math.max(0,Math.round(y/Math.max(1,rows[0].offsetHeight))));q('.dock span').textContent=(idx+1)+' / 7'
  if(route){
    const i=scene?0:idx
    if(folio.dataset.i!==String(i)){
     folio.dataset.i=i;folio.firstChild.textContent=rows[i].querySelector('p').textContent
     folio.setAttribute('aria-label',folio.firstChild.textContent+'，切换图版')
    }
  }
  if(num===286)a('nav button').forEach((btn,i)=>{if(i===idx)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current')})
  let opacity=light?.8:g==='naked'?0:g==='blue'?.52:.37,blur=g==='naked'?0:10,dy=0
  if(stack&&!['dark','bright','frost','contrast'].includes(m))dy=-Math.min(q('aside').offsetHeight,y*(m==='drift'?.36:1))
  switch(m){
   case 'float': case 'island':h.style.marginInline=p*(m==='island'?22:12)+'px';h.style.borderRadius=p*(m==='island'?30:9)+'px';dy=p*(m==='island'?16:6);break
   case 'rule':h.style.boxShadow='0 1px rgba(24,39,59,'+p*.35+')';break
   case 'pin':dy+=12*(1-u);h.style.marginInline=16*(1-u)+'px';break
   case 'small': if(!sm){blur=0;opacity=light?.96:0} else{blur=8;opacity=light?.74:.5}break
   case 'loosen':opacity=.98-.31*p;if(sm)dy=-Math.min(84,y);break
   case 'frost':opacity=(stack?.28:0)+(sm?.54:.42)*p;blur=p*15;break
   case 'fade':opacity=.99-.45*p;blur=p*15;break
   case 'deepen':opacity=.12+.06*p;blur=7+9*p;break
   case 'grain':blur=4;opacity=light?.74:.4;break
   case 'pale':if(sm){h.style.color=p>.53?'#162536':'white';h.style.setProperty('--shade','235,240,248');opacity=.86*p;blur=13*p}break
   case 'leave':if(!sm)dy=-Math.min(112,y);break
   case 'vanish':dy=-Math.min(112,y);break
   case 'retreat':dy=-Math.min(100,Math.max(0,y-85)*.65);break
   case 'drift':if(!stack)dy=-Math.min(16,y*.32);break
   case 'shift':opacity=.7+Math.cos(y/85)*.17;h.style.setProperty('--bar',sm?'48px':'44px');break
   case 'heavy':blur=26;break
   case 'pass':if(g==='naked')blur=15;else blur=6+8*p;break
   case 'shade':opacity+=.2*Math.sin(Math.PI*(y%Math.max(1,rows[0].offsetHeight))/Math.max(1,rows[0].offsetHeight));blur=17;break
  }
  if(num===212){opacity=p*(sm?.30:.49);blur=p*(sm?8:13)}
  if(num===264){opacity=sm?.82+.15*p:.18+p*.64;blur=sm?4:p*22}
  if(num===273){const t=Math.max(0,(p-.35)/.65);opacity=.63*t*t;blur=t*20}
  if(num===269){h.style.paddingLeft=(22+p*8)+'px';opacity=.98-.34*p;blur=9+p*8;h.style.marginInline=(18-10*p)+'px'}
  if(num===238){opacity=.91;blur=12}
  if(num===242&&!sm){h.style.background='linear-gradient(#07091d40,transparent)';blur=0}
  if(num===248&&sm){blur=16;opacity=.86-.18*p}
  if(num===258&&sm){q('.quick').style.minWidth=(26-11*p)+'%'}
  if(num===347){q('.quick').style.marginLeft='auto';h.style.paddingInline=(sm?10:20)+p*10+'px'}
  if(num===363){h.style.borderRadius=(24-p*16)+'px';h.style.maxWidth=490+80*p+'px'}
  if(num===378){h.style.setProperty('--bar',(54-10*p)+'px');h.style.setProperty('--space',(sm?12:24)-4*p+'px')}
  if(num===376)h.style.marginTop=-p*9+'px'
  if((route&&!leaves.hidden)||!pop.hidden||h.matches(':focus-visible')||h.querySelector(':focus-visible'))dy=Math.max(dy,-(q('aside')?.offsetHeight||0))
  h.style.setProperty('--opacity',Math.min(.99,opacity));h.style.setProperty('--blur',blur+'px')
  top.style.transform='translateY('+dy+'px)'
 }
 let folio,leaves
 if(route){
  folio=document.createElement('button');folio.className='folio';folio.setAttribute('aria-expanded','false')
  folio.append(document.createElement('span'));q('header b').replaceWith(folio)
  leaves=document.createElement('div');leaves.className='leaves glass '+route;leaves.hidden=true;leaves.id='leaves'
  folio.setAttribute('aria-controls','leaves');top.append(leaves)
  folio.onclick=()=>{
   if(!leaves.hidden){close();return}
   close();if(control)control.hidden=true
   leaves.replaceChildren();leaves.hidden=false;folio.setAttribute('aria-expanded','true')
   const positions=route==='pair'?[(idx+6)%7,(idx+1)%7]:rows.map((r,i)=>i)
   positions.forEach((n,j)=>{
    const r=rows[n],btn=document.createElement('button'),title=document.createElement('span')
    title.textContent=(route==='pair'?(j?'后页　':'前页　'):'')+r.querySelector('p').textContent
    if(route==='list')btn.append(title,r.querySelector('small').cloneNode(true))
    else btn.append(r.querySelector('img').cloneNode(true),title)
    if(n===idx)btn.setAttribute('aria-current','page')
    btn.onclick=()=>{jump(n);if(!scene)folio.focus({preventScroll:true})}
    leaves.append(btn)
   })
   update()
   const active=leaves.querySelector('[aria-current]')||leaves.firstChild
   leaves.scrollLeft=active.offsetLeft-(leaves.clientWidth-active.offsetWidth)/2
   leaves.scrollTop=active.offsetTop-(leaves.clientHeight-active.offsetHeight)/2
   active.focus({preventScroll:true})
  }
  leaves.onkeydown=e=>{
   if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key))return
   e.preventDefault();e.stopPropagation()
   const buttons=[...leaves.children],step=(e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1)*(route==='grid'&&['ArrowUp','ArrowDown'].includes(e.key)?4:1)
   buttons[(buttons.indexOf(e.target)+step+buttons.length)%buttons.length].focus()
  }
 }
 function close(){if(control)control.hidden=false;if(leaves){leaves.hidden=true;folio.setAttribute('aria-expanded','false')}pop.hidden=true;more.setAttribute('aria-expanded','false')}
 function jump(j){close();if(scene){top.hidden=true;scene.src='../universe.html?lang=zh#loc='+rows[(j+7)%7].querySelector('small').textContent+'~0';return}rail.scrollTo({top:rows[(j+7)%7].offsetTop,behavior:reduced?'instant':'smooth'})}
 function showList(){q('.popup div').replaceChildren();let n=0;rows.forEach((r,i)=>{if(!r.textContent.toLowerCase().includes(search.value.toLowerCase().trim()))return;const btn=document.createElement('button');btn.textContent=r.querySelector('p').textContent;btn.onclick=()=>{jump(i);more.focus({preventScroll:true})};q('.popup div').append(btn);n++});if(!n)q('.popup div').innerHTML='<p>本卷未找到</p>'}
 function open(focus){if(!pop.hidden&&!focus)return close();close();if(control)control.hidden=true;pop.hidden=false;more.setAttribute('aria-expanded','true');showList();if(focus)search.focus()}
 search.oninput=showList;more.onclick=()=>open(false);q('.quick').onclick=()=>open(true)
 let scene,control,dial,monitor
 host.switchView=b=>{
  close();if(!b){monitor?.disconnect();top.hidden=false;scene?.remove();scene=null;control?.remove();control=null;rail.hidden=false;q('canvas').hidden=false;q('.dock').hidden=false;update();return}
  if(scene)return
  top.hidden=false;rail.hidden=true;q('canvas').hidden=true;q('.dock').hidden=true
  scene=document.createElement('iframe');scene.title='符图志 · 交互星空';scene.style.cssText='position:absolute;inset:0;border:0;width:100%;height:100%;background:#08111a'
  scene.onload=()=>{
   try{
    const doc=scene.contentDocument
    if(!doc)return
    monitor?.disconnect()
    const cosmos=doc.querySelector('#cosmos')
    const hide=()=>{top.hidden=!!cosmos?.classList.contains('reading')||!!doc.querySelector('dialog[open]')}
    if(cosmos){monitor=new MutationObserver(hide);monitor.observe(cosmos,{attributes:true,attributeFilter:['class']});monitor.observe(doc.body,{subtree:true,attributes:true,attributeFilter:['open']})}
    hide()
    const style=doc.createElement('style');style.textContent='html[data-look] body #cosmos#cosmos:not(.reading) #gbar#gbar#gbar{visibility:hidden!important;pointer-events:none!important}';doc.head.append(style)
   }catch{}
  }
  scene.src='../universe.html?lang=zh';ctx.s.insertBefore(scene,top)
  control=document.createElement('div');control.className='row glass';control.style.cssText='position:absolute;z-index:4;top:calc(100% + 7px);left:15px;padding:3px 12px;pointer-events:auto;color:#ecf4ff;font-size:11px'
  control.innerHTML='<label>滚动位置　<input aria-label="模拟顶栏滚动位置" style="appearance:auto;vertical-align:middle;width:94px;accent-color:#aacaff" type="range" min="0" max="220" value="0"></label>'
  top.append(control);dial=control.querySelector('input');dial.value=host.atlasDial||'0';dial.oninput=()=>{host.atlasDial=dial.value;update()};update()
 }
 ctx.clean.push(()=>{monitor?.disconnect();delete host.switchView})
 ctx.wrapper.onkeydown=e=>{if(e.key==='Escape'&&leaves&&!leaves.hidden){close();folio.focus();e.stopPropagation();return}if(e.key==='Escape'&&!pop.hidden){close();more.focus();e.stopPropagation()}}
 rail.onclick=()=>close();rail.onscroll=update; a('nav button').forEach((b,i)=>{b.textContent=rows[i].querySelector('p').textContent;b.onclick=()=>jump(i)})
 a('.dock button').forEach((b,i)=>b.onclick=()=>jump(idx+(i?1:-1)))
 ctx.animate(()=>{if(rail.clientWidth!==rail._w){rail._w=rail.clientWidth;update()}});update()
 return ctx.bye
}
function play(host,x){
 const {path,ui,side}=x
 const ctx=shell(host,`<canvas class="sky"></canvas><div class="show">${[0,2,4,6,8].map(n=>`<button class="piece"><img alt="${ZZ[n].title}" class="art" src="${ZZ[n].src}"></button>`).join('')}</div><small></small><div class="tools row glass"><button class="pause"></button>${['bar','seek'].includes(ui)?'<input aria-label="进度" type="range" min="0" max="499">':ui==='list'?'<select aria-label="图版">'+[0,2,4,6,8].map((n,i)=>'<option value="'+i+'">'+ZZ[n].title+'</option>').join('')+'</select>':ui==='reverse'?'<button aria-label="反向播放" class="way">⇄</button>':ui==='speed'?'<button aria-label="播放速度" class="speed">1×</button>':['cross','hold'].includes(ui)?'':ui==='replay'?'<button aria-label="重播" class="replay">↺</button>':ui!=='bare'?'<button class="less">−</button><button class="more">＋</button>':''}</div>`,`
 .show{position:absolute;inset:6% 0 28%;perspective:950px;overflow:hidden}
 .piece{position:absolute;left:50%;top:50%;width:min(40cqw,28cqh);height:67%;padding:0;transition:opacity .15s}
 .piece img{height:100%;width:100%;filter:grayscale(1) invert(1) contrast(1.65)}
 small{font-size:15px;position:absolute;bottom:21%;width:100%;text-align:center;letter-spacing:.14em}
 .tools{position:absolute;bottom:6%;${side==='center'?'left:50%;transform:translateX(-50%)':side+':6%'};padding:2px}
 .pause,.replay,.less,.more{font-size:19px;line-height:1;min-width:40px;border-radius:50%}input{appearance:auto;width:min(30cqw,150px);accent-color:#afcdf6}
 select{padding:6px 10px;background:#19283b;border-radius:20px}
 `),{q,a}=ctx
 let t=0,stop=ctx.reduced,zoom=1,velocity=1,anchor=0
 stars(ctx,q('canvas'),()=>({stop,mode:path===2?2:0}))
 const objs=a('.piece')
 function toggle(){q('.pause').setAttribute('aria-label',stop?'播放':'暂停');q('.pause').innerHTML=stop?'▷':'Ⅱ'}
 toggle();q('.pause').onclick=()=>{stop=!stop;toggle()}
 objs.forEach((obj,i)=>obj.onclick=()=>{anchor=t=Math.round(t)%5===i?Math.round(t)+1:i})
 if(q('input'))q('input').oninput=e=>{t=e.target.value/100;stop=true;anchor=Math.round(t);toggle()}
 if(q('select'))q('select').onchange=e=>t=+e.target.value
 if(q('.replay'))q('.replay').onclick=()=>{t=0;stop=false;toggle()}
 if(q('.way'))q('.way').onclick=e=>{velocity*=-1;e.currentTarget.setAttribute('aria-pressed',velocity<0);e.currentTarget.textContent=velocity<0?'←':'→'}
 if(q('.speed'))q('.speed').onclick=e=>{velocity=velocity===1?2:velocity===2?.5:1;e.currentTarget.textContent=velocity+'×'}
 if(ui==='cross'||ui==='hold'){
  const show=q('.show');let start=null;show.style.touchAction='none'
  show.onpointerdown=e=>{start=[e.clientY,t,stop];show.setPointerCapture(e.pointerId);stop=true;toggle();if(ui==='hold')zoom=1.67}
  show.onpointermove=e=>{if(start&&ui==='cross')t=(start[1]+(start[0]-e.clientY)/140+50)%5}
  show.onpointercancel=show.onpointerup=()=>{if(start&&ui==='hold'){zoom=1;stop=start[2];toggle()}start=null}
  if(ui==='cross')show.onwheel=e=>{e.preventDefault();t=(t+e.deltaY/430+50)%5;stop=true;toggle()}
 }
 if(q('.less'))a('.less,.more').forEach((btn,i)=>{if(ui==='ends'){btn.textContent=i?'›|':'|‹';btn.setAttribute('aria-label',i?'末幅':'首幅');btn.onclick=()=>{t=i?4:0;stop=true;toggle()};return}
 btn.textContent=ui==='step'?(i?'›':'‹'):(i?'＋':'−');btn.setAttribute('aria-label',ui==='step'?(i?'下一幅':'上一幅'):(i?'放大':'缩小'));btn.onclick=()=>{if(ui==='zoom')zoom=Math.min(2,Math.max(.64,zoom+(i?.2:-.2)));else t=Math.round(t)+(i?1:-1)}})
 ctx.animate((_,dt)=>{
  t=(t+(stop?0:velocity*dt/4100)+5)%5;
  if(ui==='seek'&&!stop){if((t-anchor+5)%5>.36&&(t-anchor+5)%5<1)t=(anchor+4.64)%5}
  let focus=Math.round(t)%5
  if(q('select'))q('select').value=focus;if(q('input'))q('input').value=t*100
  q('small').textContent=ZZ[focus*2].title
  objs.forEach((node,i)=>{
   let d=(i-t+7.5)%5-2.5,A=1-Math.min(1,Math.abs(d)),j=d*Math.PI*2/5,z=(1+Math.cos(j))/2
   let [x,y,scale,alpha,tilt]=[ [d*37,0,.64+A*.62,.23+.76*A,0],[d*52,0,.63+A*.84,.16+A*.84,32*d],[Math.sin(j)*37,Math.sin(j)*15,.36+z*.93,.16+.84*z,Math.sin(j)*42],[d*4,d*4,1.08+.22*d,Math.pow(A,.72),0] ][path]
   node.style.transform=`translate(-50%,-50%) translate(${x}cqw,${y}cqh) rotateY(${tilt}deg) scale(${scale*zoom})`;node.style.zIndex=Math.round(A*100+z*20);node.style.opacity=alpha;node.style.pointerEvents=alpha<.1?'none':'auto'
  })
 })
 return ctx.bye
}

const pairs=[
['上缘两道长横，两端各有小圈。','上部の横線二本の両端に小さな輪がある。'],
['竖画之间有并列的短横。','縦画の間に短い横画が並ぶ。']]
function language(host,i){
 let pos=0,ja=false,ratio=.53
 const ctx=shell(host,`<canvas class="sky"></canvas><div class="board">
 <div class="mast"><span>太上祕法鎮宅靈符</span><button class="pick glass"></button></div><figure><img class="art"><figcaption></figcaption></figure><section><p></p><p lang="ja"></p></section><div class="toggle row"></div>
 <button class="next"></button><input aria-label="对照位置" type="range" min="12" max="88" hidden></div>`,`
 .board{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:10px;padding:15px;overflow:auto}
 .mast{width:100%;display:flex;align-items:center;justify-content:space-between;font-size:13px;gap:8px}.pick{white-space:nowrap}
 figure{display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;min-height:105px;gap:8px;width:85%}
 figure img{height:min(38cqh,250px);max-height:44cqh;filter:grayscale(1) invert(1) contrast(1.6)}
 section{display:grid;max-width:530px;gap:9px;width:96%;text-align:center;transition:transform .5s,background .5s;line-height:1.9}
 .toggle{flex-wrap:wrap;gap:0}.toggle:empty{display:none}.toggle button{border-radius:24px}.next{font-size:13px;border-bottom:1px solid #ffffff52}
 input{appearance:auto;accent-color:#b8d8f5}.pop{position:absolute;right:16px;top:65px;border:1px solid var(--edge);border-radius:22px;background:#142031;z-index:3}
 @container(max-height:422px){.board{gap:3px;padding:6px}figure img{height:22cqh}figure{min-height:85px}}
 ${[1,12].includes(i)?'section{grid-template-columns:1fr 1fr;align-items:center;text-align:left;font-size:13px}section p:last-child{border-left:1px solid var(--edge);padding-left:14px}':''}
 ${i===3?'.mast{justify-content:center;border-block:1px solid var(--edge)}':''}
 ${i===4?'.mast{order:1;width:auto}.mast span{display:none}figure{order:0}section,.next{order:2}':''}
 ${i===5?'.pick{position:absolute;right:10px;top:34%;z-index:1}.mast{justify-content:center}':''}
 ${i===6?'section{text-align:left;border-top:1px solid var(--edge);padding-top:5px;font-size:13px}':''}
 ${i===7?'section{padding:15px;border-radius:12px;border:1px solid var(--edge)}.on section{transform:rotateX(360deg);background:#203556}':''}
 ${i===8?'.on section{position:absolute;top:28%;right:5%;max-width:235px;background:#1a2c41ef;box-shadow:0 6px 42px #0005;border-radius:22px;padding:20px}':''}
 ${i===9?'.pick{order:-1}.mast{margin-top:auto;justify-content:center}figure{order:-1}':''}
 ${i===10?'.on section{transform:translateX(3%);background:#162d46;padding:12px;border-radius:13px}section{transform:translateX(-3%)}':''}
 ${i===11?'figure{flex-direction:row}figcaption{border-left:1px solid var(--edge);padding:15px}':''}
 `)
 const {q,a}=ctx;stars(ctx,q('canvas'),{mode:1})
 const set=()=>{q('.board').classList.toggle('on',ja);q('.pick').textContent=ja?'中文':'日本語';q('.pick').setAttribute('aria-pressed',ja);q('.next').textContent=ja?'次の図版':'下一幅';q('figcaption').textContent=ZZ[pos*2].title+'　'+(ja?'明刊本':'明刊');q('img').src=ZZ[pos*2].src;q('img').alt=ZZ[pos*2].title
  let pair=pos?['題名　陰陽不和　／　明刊','図題　陰陽不和　／　明刊本']:pairs[0]
  if(i===11)pair=pos?['成都　西方真文','成都　西方真文']:['平武　王玺墓石诰命符','平武　王璽墓の石誥命符']
  if(i===11){q('img').hidden=true;q('img').style.display='none';q('figcaption').textContent=pos?'1186':'1464';q('.mast span').textContent=ja?'出土地':'出土地点'}
  a('p').forEach((p,j)=>{p.hidden=j===1&&![1,6,11,12].includes(i);p.textContent=pair[(j+(ja?1:0))%2]})
  if(i===12){q('input').hidden=false;q('section').style.gridTemplateColumns=ratio+'fr '+(1-ratio)+'fr'}
 }
 q('input').oninput=e=>{ratio=e.target.value/100;set()}
 q('.pick').onclick=()=>{if(i===2){const t=q('.toggle');t.classList.toggle('pop');if(!t.classList.contains('pop'))return t.replaceChildren();t.innerHTML='<button>中文</button><button>日本語</button>';a('.toggle button').forEach((b,j)=>b.onclick=()=>{ja=!!j;t.replaceChildren();t.classList.remove('pop');set();q('.pick').focus()})}else{ja=!ja;set()}}
 q('.next').onclick=()=>{pos=1-pos;set()};set()
 return ctx.bye
}
function typ(host,i){
 const ctx=shell(host,`<canvas class="sky"></canvas><article><header>太上祕法鎮宅靈符</header>${[0,2,4].map(n=>`<figure><img class="art" src="${ZZ[n].src}" alt="${ZZ[n].title}"><figcaption><button aria-expanded="false">${ZZ[n].title}　＋</button><div hidden><p>太上祕法鎮宅靈符</p><p>明刊本　　${ZZ[n].id}</p>${ZZ[n].units.map(x=>'<p>'+x[0]+'</p>').join('')}</div></figcaption></figure>`).join('')}</article>`,`
 article{position:absolute;inset:0;overflow:auto;overscroll-behavior:contain;padding-inline:7%}
 header{position:${[1,6,7].includes(i)?'sticky':'relative'};top:0;background:#081324ac;z-index:2;text-align:${i===4?'right':'left'};padding:14px}
 figure{min-height:87cqh;display:flex;flex-direction:${i===1?'row':i===2||i===6?'column-reverse':i===7?'row-reverse':'column'};align-items:center;justify-content:center;gap:16px;padding:15px 0}
 figure img{height:48cqh;width:min(65%,270px);filter:invert(1) grayscale(1) contrast(1.5)}figcaption{position:relative;text-align:${i===1||i===2||i===7?'left':'center'};line-height:2;max-width:96%}
 p{margin:6px 0;font-size:${i===0?'16':'13'}px;line-break:strict}button{font-size:20px;letter-spacing:.12em}button[aria-expanded=true]{color:#a8ccff}
 ${[3,9].includes(i)?'figcaption{margin-top:-60px;padding:12px;background:#14202dde;border-radius:20px}':''}
 ${i===3?'figcaption{align-self:flex-end}':''}
 ${i===4?'figcaption{position:sticky;bottom:15px}':''}
 ${i===6?'figcaption{position:sticky;top:60px;z-index:1}':''}
 ${i===7?'@container(max-width:520px){figure{flex-direction:column}figcaption{width:100%}}':''}
 ${i===8?'figcaption{width:100%;border-top:1px solid #ffffff44}':''}
 ${i===9?'figure:hover figcaption,figcaption:focus-within{transform:translateY(36px)}figcaption{transition:transform .4s}':''}
 ${i===10?'figure img{height:61cqh}figcaption{align-self:flex-start}':''}
 `)
 const {a,q}=ctx;stars(ctx,q('canvas'),{stop:true})
 if(i===5){let b=document.createElement('button');b.textContent='字号　＋';q('header').append(b);b.onclick=()=>{const big=b.textContent.includes('＋');a('p,figcaption button').forEach(n=>n.style.fontSize=big?'21px':'');b.textContent=big?'字号　−':'字号　＋'}}
 a('figcaption button').forEach(b=>b.onclick=()=>{const panel=b.nextElementSibling;panel.hidden=!panel.hidden;b.setAttribute('aria-expanded',!panel.hidden);b.textContent=b.textContent.slice(0,-1)+(panel.hidden?'＋':'−');b.scrollIntoView({block:'nearest'})})
 return ctx.bye
}
function popup(host,m){
 const ctx=shell(host,`<canvas class="sky"></canvas><div class="center"><button class="glass open">${m?'目录':'平武'}</button></div><dialog><button>关闭</button><p>${m?'太上祕法鎮宅靈符':'平武　·　王玺墓石诰命符'}</p><button>返回</button></dialog>`,`dialog{color:white;border:1px solid var(--edge);background:#122035dd;backdrop-filter:blur(14px);border-radius:16px;width:${m?'100%':'min(90%,300px)'};height:${m?'100%':'auto'};text-align:center;position:absolute;inset:0;margin:auto;max-height:100%;max-width:100%}dialog::backdrop{background:#10182a99}p{padding:26px 0}`)
 const {a,q}=ctx;stars(ctx,q('canvas'))
 let dlg=q('dialog');q('.open').onclick=()=>m?dlg.showModal():dlg.show();a('dialog button').forEach(b=>b.onclick=()=>dlg.close());q('.center').onclick=e=>{if(dlg.open&&e.target===q('.center'))dlg.close()};return ctx.bye
}
function render(host,d){
 const x=spec[d.id]
 if('orbit'in x)return circles(host,x.orbit)
 if('type'in x)return typ(host,x.type)
 if('modal'in x)return popup(host,x.modal)
 if('lang'in x)return language(host,x.lang)
 if('path'in x)return play(host,x)
 return panel(host,x)
}
window.controls93=stamp(render,meta)
})();
