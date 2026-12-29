// Codex · 2026-12-30 · 入口与切换动作。只在读者主动选择后装载本地版资料页或许愿流程。
(()=>{
const table=[
 ['split','两扇入口','悬停一侧，或轻触标题进入。','电脑左右分开，手机上下排列。选中半幅沿原边界放大。'],
 ['oblique','斜面穿行','沿分界移动，选一边进入。','两层星云向相反方向倾转，选中的路径向前推进。'],
 ['focus','上下伸缩','上下移动，再点放大的影像。','圆形游标贴着指针，经过的画面向另一边舒展。'],
 ['paths','两条星流','选星流末端的入口。','跟随两条粒子路径，分别进入图录或祈愿问答。'],
 ['wings','折叠书翼','拖动图卷自由浏览，或选择导览。','自由翻动书影，切入导览时两翼合拢到当前图版。'],
 ['threshold','两角换场','选择上方两端，观察符影。','符影承接扩散的亮色，随入口切换。'],
 ['desk','图版桌面与索引','拖动书影，切回索引，点图进入。','手机从索引起步，桌面可重排图版，记录自由排列的位置。'],
 ['depth','书群纵深','拖动切换近景，或选平面图录。','转动图版层，切到平面仍可选中原图。'],
 ['text','星空与字符','切到文本，点选符名。','保留图号，将图版索引转为可读文字与字符画。'],
 ['film','网格与横卷','切换横卷，再左右滑动图带。','重排同批图版，选择一件进入阅读。'],
 ['scroll','从序页进入双窗','向下滚动，或点序页题名。','序页滑离后分出两路。移入时画面与字分别靠近。'],
 ['guided','随手转动与归位','拖动书影，再切回导览。','自由移动切断镜头追踪，回到导览后沿原视角前进。'],
 ['panorama','全景与导读','缩放图卷，或展开导读。','大图保留拖动位置，导读先显示对应书名和图版入口。'],
 ['time','球面与年序','转动球面，切换年序。','两种读法共享选中的版次，时间索引按刊本分段。'],
 ['dawn','浅幕退场','点进入，或单独切换动静。','浅色前景淡出，沿星河驶入数据库。'],
 ['doors','开扉入卷','选择入口，看两扇书页打开。','半透明文字退场，左右扉页沿纵轴旋开。'],
 ['headline','题名留场','悬停或点选题名。','所选符名短暂停留，周围条目退去，转入原图。'],
 ['full','完整目录与预视','打开目录，移到分区或轻触预览。','整屏目录将预览放在入口旁，确认后进入。'],
 ['sheet','由星空转到纸面','点图录，选择原图。','保留星场，打开浅色的图版目录。'],
 ['drawer','右缘展开','从右上打开侧栏，再选分区。','从右侧拉出目录，另一侧保留当前星图。'],
 ['ladder','层层选图','打开目录，选书后再选符。','背景失焦，子目录在原面板向前推进一层。'],
 ['switch','切换主视觉','切换上方入口，点下方进入。','选项带动主标题与星云同时移动。'],
 ['direct','顶栏直达','点击另一项直接进入。','常用资料入口保留，选择祈愿后直接进入体验。'],
 ['blur','近景失焦','悬停顶部入口，移出还原。触屏点开。','展开时星图失焦，离开时沿相反次序恢复。'],
 ['beam','雾后光带','移到资料或祈愿，展开对应选项。','目录跟随两处入口变换，彩色流光在背景继续移动。'],
 ['glass','左起透景目录','点左上，沿横向展开的目录进入。','贴着书影伸出半透明入口。'],
 ['day','明暗菜单','点右上胶囊，原位开合。','界面由浅入深，关闭后仍在原来的阅读入口。'],
 ['explore','浏览与体验','切换到许愿，挑选主题，再进入。','顶栏承接两类内容，主题切换只更新下方预览。'],
 ['custom','从原图切入体验','选中书影，切换到祈愿。','入口原位切换背景，保留所选图号作为视觉线索。'],
 ['two','图像与题名各有去向','点图展开空间预览，点题名细读。','书影和题名分别承担空间浏览与原图释读。'],
 ['constellate','沿星座浏览','点相邻星点，沿线索逐幅查看。','以图版为节点连接阅读路径，选中后可打开原图。'],
 ['jump','快速定位','点短目录定位分区，或纵向滚动。','在长页中直接跳到书影和体验入口。'],
 ['chapter','章节预览','先点章节，确认说明后进入。','主题图下排列可切换的短目录。'],
 ['phrase','保留词语，返回改选','选择词语，预览组合，再修改。','逐项改写短句，其他选择保留。文字仅供本页预览。'],
 ['ink','旋转与着色','拖动画面，切到着色并划过图版。','两种操作共享图版和视角，颜色仅留在试演。'],
 ['lab','从作品进入实验','在图版列表或导航中选祈愿。','两处入口都可进入祈愿简介，确认后启动。'],
 ['story','由图入愿或由愿选图','选一条路径，补上图或文字。','文字和图号只保留在本页，来回切换时可继续。']
];
const names=['Database','Make a Wish'],meta={};
table.forEach(([key,title,hint,change],i)=>{let id='b'+String(i+1).padStart(4,'0');meta[id]={title,hint,change,key:'entry/'+key,place:window.trials.cases.find(x=>x.id===id)?.where||'双入口'}});
const css=`
*{user-select:none}.live,.screen,.fork,.air,.fold,.reader{position:absolute;inset:0}.live{isolation:isolate;letter-spacing:.03em;background:linear-gradient(#07142570,#07142594),url("sky.jpg") center/cover;overflow:hidden}
.live>.sky{opacity:.76;transition:filter .32s,transform .64s}.air{pointer-events:none;z-index:0}.screen{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;transition:filter .32s,opacity .48s,transform .58s cubic-bezier(.2,.7,.26,1)}button{font-weight:350;overflow-wrap:anywhere;border-radius:22px}button:focus-visible{outline-color:#76b3ff}.nav{position:sticky;top:0;display:flex;align-items:center;gap:4px;z-index:6;padding:12px clamp(12px,3cqw,36px);flex-wrap:wrap;background:linear-gradient(#03112677,transparent);justify-content:center}.nav.right{justify-content:flex-end}.nav.left{justify-content:flex-start}.nav button{font-size:13px}.nav button:hover,.nav button[aria-pressed=true]{background:#7193b333}.nav.centered{width:fit-content;margin:auto}.deck{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;min-height:calc(100% - 70px);padding:14px clamp(12px,5cqw,40px) 30px;text-align:center}.deck>p{max-width:30em;font-weight:350;text-wrap:balance}.deck h2,.title{font:300 clamp(24px,5.6cqw,56px)/1.2 "Helvetica Neue","PingFang SC",sans-serif;letter-spacing:-.025em}.deck img,.big{height:min(35cqh,290px);max-width:min(80%,250px);margin:auto;object-fit:contain}.art{filter:contrast(1.72) grayscale(1) invert(1);mask-image:linear-gradient(90deg,transparent,black 8% 92%,transparent)}.nav button:only-child{border:1px solid var(--edge)}
.fork{display:flex;gap:3px;padding:3px;background:#02070e;overflow:hidden}.half{flex:1 1 50%;position:relative;padding:0;min-width:0;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:16px;background:#050e1f;transition:flex-basis .86s cubic-bezier(.19,.68,.26,1),opacity .5s,transform .89s}.half::before,.half::after{content:'';position:absolute;inset:-8%;pointer-events:none;z-index:-1;transition:filter .68s,opacity .7s,transform .94s}.half::before{background:linear-gradient(transparent 12%,#02112488 53%,#050b1b77),url("sky.jpg") center/cover;filter:blur(6px);transform:scale(1.12);opacity:.76;animation:flow 23s infinite alternate ease-in-out}.half:nth-child(2)::before{background:radial-gradient(ellipse at 17% 33%,#c890ca7a,transparent 46%),radial-gradient(ellipse at 83% 78%,#83d6e683,transparent 43%),linear-gradient(145deg,#25367d88,#aca5cc50),url("sky.jpg") 87% 16%/cover}.half::after{background:radial-gradient(ellipse at 40% 42%,#b6def0b0,transparent 37%);opacity:0;transform:translateY(14%)}.half .title{font-size:clamp(18px,4.4cqw,56px);transition:transform .7s;white-space:nowrap}.half.here{flex-basis:69%}.split .half.here{flex-basis:50%}.focus .half.here{flex-basis:78%}.focus .half{border-radius:0;align-items:end;justify-items:start;padding:clamp(20px,6cqw,62px)}.focus .half .title{font-size:clamp(24px,6cqw,56px)}.focus .half:before{filter:blur(1px)}.focus .half img,.split .half img,.oblique .half img{position:absolute;width:26%;height:56%;object-fit:contain;opacity:.44;transition:opacity .64s,transform .79s;transform:translate(0,-10%)}.focus .half img{right:12%;top:25%;transform:rotate(9deg);opacity:.68}.fork .half.here img{opacity:.98;transform:rotate(0) scale(1.11)}.split .half img,.oblique .half img{filter:blur(5px) grayscale(1) invert(1)}.split .half.here img,.oblique .half.here img{filter:grayscale(1) invert(1)}.split .half.here .title,.oblique .half.here .title{transform:translateY(min(15cqh,110px));text-shadow:0 2px 13px #001126}.split .half.here img,.oblique .half.here img{transform:translateY(-11%);height:49%}.oblique .half.here img{height:42%}.half.here::before{filter:blur(0);opacity:1}.half.here::after{opacity:.34;transform:translateY(-8%)}.half.here .title{transform:translateY(-6px) scale(1.07)}
.focus .fork,.vertical{flex-direction:column}.oblique .half{border-radius:0;clip-path:polygon(0 0,100% 0,78% 100%,0 100%);margin-right:-12.2%;transform:perspective(570px) rotateY(var(--tilt,0deg))}.oblique .half+button{clip-path:polygon(22% 0,100% 0,100% 100%,0 100%);margin-right:0}.oblique .fork{gap:1px}.oblique .half.here{flex-basis:50%}.oblique .half img{width:22%}.oblique .half::before{filter:blur(1.5px)}.oblique .half:first-child::before{background-position:13% 64%}.oblique .half:last-child::before{background:linear-gradient(70deg,#24447799,#c8dce088),url('sky.jpg') 87% 22%/cover}.lumen{position:absolute;pointer-events:none;border:1px solid #deefffa8;border-radius:50%;width:48px;height:48px;transform:translate(-50%,-50%)}
.paths .deck{justify-content:flex-end;align-items:flex-end;padding-bottom:13cqh}.paths .deck button{font-size:clamp(18px,4cqw,32px)}.threshold .nav{justify-content:space-between}.threshold .deck .big{height:48cqh}
.door{position:absolute;top:0;bottom:0;width:50%;background:linear-gradient(45deg,#071624d4,#112239d9);border:1px solid #adcfff33;transform-origin:left;transition:transform .92s;display:grid;place-items:center}.door.right{right:0;transform-origin:right}.door img{width:24%;opacity:.65}.doors .deck{position:absolute;inset:0}.doors .deck button{backdrop-filter:blur(18px);padding:11px 23px}.diving .door{transform:perspective(720px) rotateY(-98deg)}.diving .door.right{transform:perspective(720px) rotateY(98deg)}
.touched .sky{filter:blur(20px)}.touched .field{filter:blur(20px)}.field{transition:filter .32s,transform .53s}.beam .field,.hot .field{position:relative;overflow:clip}.beam .sky,.switch.hot .sky,.custom.hot .sky{filter:hue-rotate(53deg) saturate(.75)}.beam .field:before,.hot .field:before{content:'';position:absolute;inset:12% 0 0;background:radial-gradient(ellipse at 27% 43%,#bfaabc8c,transparent 44%),radial-gradient(ellipse at 68% 55%,#66c5ed88,transparent 48%);animation:flow 8s infinite alternate;pointer-events:none}.hot .field{transform:translateY(-4px)}.light .screen,.sheet.touched .screen{background:#edf1f5;color:#102138}.light .nav,.sheet.touched .nav{background:transparent}.light .art,.sheet.touched img{mix-blend-mode:multiply;filter:grayscale(1) contrast(1.5)}.light button,.sheet.touched button{border-color:#14253644;background:transparent}
.overlay{position:absolute;inset:64px 0 0;background:#09192ce0;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);display:flex;flex-direction:column;justify-content:flex-start;gap:10px;padding:clamp(16px,4cqw,54px);overflow:auto;overscroll-behavior:contain;animation:lift .46s both;z-index:5}.overlay button{text-align:left;font-size:clamp(16px,3.3cqw,32px);border-radius:7px;display:flex;align-items:center;gap:13px;min-height:46px}.overlay img{height:60px;max-width:42px;margin:0}.full .overlay{justify-content:center}.drawer .overlay,.ladder .overlay{width:min(74%,380px);left:auto;animation-name:across}.ladder .overlay{right:auto;left:0;animation-name:acrossL}.glassbox .overlay,.blur .overlay,.beam .overlay{bottom:auto;max-height:calc(100% - 64px)}.glassbox .overlay{right:auto;width:fit-content;border-radius:18px;left:14px;background:#11223c63;animation-name:acrossL}.day.touched .overlay{background:#060e19}.beam .overlay{flex-direction:row;flex-wrap:wrap;border-radius:21px;margin:0 8px}.beam .overlay button{font-size:15px}.overlay .miniTitle{font-size:12px;opacity:.72}
.slides{overflow:clip;position:relative;min-height:170px;height:48cqh;max-height:440px;perspective:700px;width:100%;touch-action:none}.slides button{position:absolute;top:3%;height:94%;left:32%;width:36%;padding:0;transform:translate3d(var(--x),var(--y),var(--z)) rotateY(var(--r)) scale(var(--s));transition:transform .3s cubic-bezier(.12,.72,.27,1),opacity .26s;display:grid;align-items:center;justify-items:center;grid-template-rows:minmax(0,1fr) auto;gap:8px;mix-blend-mode:screen;touch-action:none}.slides img{width:100%;height:100%;max-height:100%;object-fit:contain;min-height:0}.slides.seizing button{transition:none}.slides button span,.tiles span{font-size:12px}.slides button[data-center]{z-index:4}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(118px,42%),1fr));gap:9px;width:100%;align-self:flex-start}.tiles button{border-radius:14px;min-width:0;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:center;mix-blend-mode:screen}.tiles img{height:clamp(98px,23cqh,187px);width:100%;margin:0}.tiles.rowwise{display:flex;flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x proximity}.tiles.rowwise button{min-width:min(164px,45%);scroll-snap-align:start}.tiles.rowwise img{height:37cqh}.desk button{touch-action:manipulation}.tiles .twoitem{display:grid;grid-template-rows:1fr auto}.twoitem button:last-child{min-height:42px;border-radius:23px;border:1px solid var(--edge)}
.choice{width:min(620px,100%);text-align:left;display:flex;align-items:center;gap:10px;justify-content:space-between;border-bottom:1px solid #b9d8f32e;border-radius:0;line-height:1.4;padding:10px;white-space:normal}.choice span{font:400 11px monospace;opacity:.61}.headline .choice{font-size:clamp(20px,3.4cqw,36px)}.titleOnly .choice:not(.selected),.titleOnly .big{opacity:0}.titleOnly .choice.selected{transform:scale(1.06)}.choice{transition:opacity .3s,transform .42s}
.letters{font:12px/1.05 monospace;color:#bfdbff;letter-spacing:.15em;white-space:pre;margin:0;user-select:text}
.landscape,.cluster{position:relative;width:100%;height:48cqh;min-height:180px;touch-action:none}.cluster button{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;display:flex;align-items:center;gap:5px;font-size:13px;text-shadow:0 1px 6px #041225}.cluster button:before{content:'';width:5px;height:5px;background:currentColor;border-radius:50%;box-shadow:0 0 9px #9fd9ff}.cluster button[aria-pressed=true]{background:#abd6ff21}.cluster svg{width:100%;height:100%;position:absolute;inset:0}.time .slides:before,.time .slides:after{content:'';width:min(64cqw,42cqh);aspect-ratio:1;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border:1px solid #bedfff40;border-radius:50%;background:repeating-radial-gradient(ellipse at center, transparent 0 12%,#bcdcff30 12.2%,transparent 12.6%);mask-image:linear-gradient(90deg,#000,transparent 44%,#000);pointer-events:none}.time .slides:after{transform:translate(-50%,-50%) rotate(-22deg) scaleX(.6)}.time .tiles button span{font-size:13px}.constellate .deck button img{height:58px}.tiles button[aria-pressed=true]{outline:1px solid #b5d9ff88}.deck,.nav,.screen,.field{max-width:100%}.nav button{min-height:42px}.full .overlay{background:#071726ab}.full .overlay button:hover img{transform:scale(1.25);transition:transform .35s}.full .overlay img{filter:invert(1) contrast(1.7)}.day .nav button,.dawn .nav button{color:inherit}.wordbox{display:flex;gap:7px;flex-wrap:wrap;justify-content:center}.wordbox button{border:1px solid var(--edge)}textarea{width:min(100%,390px);min-height:88px;border-radius:16px;resize:none;padding:13px;background:#11243bb3;border:1px solid var(--edge);user-select:text}
.canvaspad{position:relative;width:min(80cqw,300px);height:40cqh;min-height:140px;touch-action:none;transform:perspective(550px) rotateY(var(--angle,0deg))}.canvaspad img{height:100%;max-width:100%}.canvaspad canvas{position:absolute;inset:0;width:100%;height:100%}
.reader{display:flex;flex-direction:column;z-index:9;background:#040e1b}.reader nav{display:flex;align-items:center;gap:12px;padding:4px 10px;min-height:50px}.reader nav button{border:1px solid #adcfff3d;font-size:13px;min-height:38px}.reader iframe{border:0;flex:1;min-height:0;width:100%;animation:lift .5s ease-out both}.reader nav small{color:#bbd2ea;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.waiting{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:13px}.veilIn{position:absolute;inset:0;pointer-events:none;opacity:0;z-index:8;transform:scale(.95);transition:opacity .64s,transform .82s;background:radial-gradient(ellipse at var(--cx,50%) var(--cy,50%),#9ddadabb,#162139)}.diving .veilIn{opacity:.77;transform:scale(1.65)}.threshold.diving .veilIn{background:radial-gradient(closest-side,#a4e4d8,#698ba7);opacity:.92}.diving .half.here{flex-basis:100%}.diving .half:not(.here){flex-basis:0;opacity:0}.diving>.sky{transform:scale(1.95)}.diving:not(.doors,.headline) .screen{transform:scale(1.38);opacity:.25}.diving .screen{pointer-events:none}
@keyframes flow{to{transform:scale(1.24) translateX(4%)}}@keyframes lift{from{opacity:0;transform:translateY(-10px)}}@keyframes across{from{opacity:0;transform:translateX(100%)}}@keyframes acrossL{from{opacity:0;transform:translateX(-100%)}}
@container (max-width:560px){.fork{flex-direction:column}.half .title{font-size:clamp(22px,7cqw,36px)}.oblique .half{clip-path:polygon(0 0,100% 0,100% 75%,0 100%);margin:0 0 -14cqh}.oblique .half+button{clip-path:polygon(0 25%,100% 0,100% 100%,0 100%);margin:0}.deck{gap:12px}.deck .big{height:28cqh}}
@container (max-height:380px){.nav{padding-block:6px}.overlay{top:51px}.deck{padding-block:6px 15px;gap:7px}.deck h2{font-size:21px}.slides,.cluster{min-height:123px}.full .overlay{justify-content:flex-start}}
`;
function entries93(host,d){
 const B=window.labBase,n=Number(d.id.slice(1)),[mode]=table[n-1],sel=meta[d.id],ctx=B.shell(host,'<main class="live '+(n===26?'glassbox':mode)+'"><canvas class="sky"></canvas><canvas class="air sky"></canvas><section class="screen"></section><div class="veilIn"></div></main>',css);
 Object.assign(host.dataset,{tech:sel.title,hint:sel.hint,change:sel.change});
 const {s,q,a,wrapper,reduced,draw,animate,bye}=ctx,main=q('main'),screen=q('.screen'),ink=window.ZZ.filter((x,i)=>!(i%2)).slice(0,12),books=trials.books,coords=[[15,28],[38,58],[64,26],[84,54],[60,83],[24,81]];
 const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const button=(op,label,style='',attr='')=>'<button type="button" data-op="'+op+'" class="'+style+'" '+attr+'>'+label+'</button>';
 const text=t=>'<p>'+t+'</p>',h=t=>'<h2>'+t+'</h2>',tag=t=>'<span class="caps">'+t+'</span>',deck=(c,cl='')=>'<article class="deck '+cl+'">'+c+'</article>',nav=(c,cl='')=>'<nav class="nav '+cl+'">'+c+'</nav>';
 const pill=(op,label)=>button(op,label,'glass'),pair=x=>names.map((name,i)=>button(i?'wish':'db',name,x)).join(''),img=(i,cl='')=>'<img draggable="false" alt="'+esc(ink[i].title)+'" class="art '+cl+'" src="'+esc(ink[i].src)+'">',two=(l,r)=>'<div class="wordbox">'+pill(...l)+pill(...r)+'</div>';
 let pick=0,layer=n===7&&wrapper.clientWidth<570?1:0,opened=0,sub=0,hold=false,paused=false,zoom=1,turn=0,moment=0,hover=-1,letter='',route=0,words=[0,0,0],stored=[],exiting=false,dy=0,release=0,ret=null,reader=null,alive=true,paint=[],rot=0;
 const dragPos=Array.from({length:6},()=>[0,0]);
 const classes=(opts)=>opts.map((t,i)=>button('state:'+i,t,'','aria-pressed="'+(layer===i)+'"')).join('');
 const item=(i,cls='',text='')=>button('item:'+i,text||img(i)+'<span>'+esc(ink[i].title)+'</span>',cls,'data-id="'+i+'"');
 const tiles=(count=8,cl='',custom=false)=>'<div class="tiles '+cl+'">'+ink.slice(0,count).map((x,i)=>custom?button('select:'+i,img(i)+'<span>'+x.title+'</span>','','aria-pressed="'+(i===pick)+'"'):item(i)).join('')+'</div>';
 const index=()=>ink.slice(0,8).map((x,i)=>item(i,'choice',x.title+'<span>'+x.id+'</span>')).join('');
 const carousel=()=>'<div class="slides">'+ink.slice(0,6).map((x,i)=>item(i)).join('')+'</div>';
 const turner=()=>two(['prev','上一幅'],['next','下一幅']);
 const entry=(k=0)=>pill(k?'wish':'db',names[k]),region=(idx=pick)=>button('item:'+idx,img(idx,'big')+'<span>'+ink[idx].title+'</span>','','aria-label="'+ink[idx].title+'"');
 const featured=()=>deck(tag(layer?'愿望':'太上祕法鎮宅靈符')+h(names[layer?1:0])+img(layer?4:pick,'big')+pill(layer?'wish':'db','进入'),'field');
 const notice=t=>'<small>'+t+'</small>',cover=(i=pick)=>deck(nav(pair('glass'))+img(i,'big')+tag('太上祕法鎮宅靈符'));
 function slides(){
  const stage=q('.slides');if(!stage)return;
  stage.querySelectorAll('button').forEach((b,i)=>{
   const z=(i-pick+9)%6-3,v=n===7?i%3-1:z;
   let x=v*84,y=0,r=z*-29,depth=-Math.abs(z)*115,scale=zoom;
   if(n===7){x+=dragPos[i][0];y=(i<3?-24:24)+dragPos[i][1];r=0;scale=.49;depth=0}
   if(n===8){x=v*48;y=v*9;r=35-v*6;depth=-Math.abs(z)*138}
   if(n===12){r=(v+turn)*-35;x=v*78+turn*32;y=Math.sin((i+turn)*.78)*5;depth=-Math.abs(z)*86}
   if(n===14){let angle=z*Math.PI/3+turn;x=Math.sin(angle)*96;y=Math.sin(angle)*-12;r=Math.sin(angle)*37;depth=Math.cos(angle)*90-118;y-=Math.cos(angle)*-17;scale=.61+.082*Math.cos(angle);b.querySelector('span').style.visibility=Math.cos(angle)>.08?'visible':'hidden'}
   if(n===13){r=0;x=v*81+turn*37;y=dy;scale=zoom;depth=0}
   const active=!(n===7||n===14)&&Math.abs(z)>1;b.toggleAttribute('data-center',v===0);b.style.setProperty('--x',x+'%');b.style.setProperty('--y',y+'%');b.style.setProperty('--r',r+'deg');b.style.setProperty('--s',scale);b.style.setProperty('--z',depth+'px');b.style.opacity=active?0:n===14?.52+.48*Math.cos(z*Math.PI/3+turn):n===7||!z?1:.57;b.style.zIndex=n===14?Math.round(depth+300):8-Math.abs(z);b.inert=active;
  })
 }
 function ascii(){
  let el=q('.letters');if(!el)return;const source=new Image();
  source.onload=()=>{if(!alive||!el.isConnected)return;try{
   let c=document.createElement('canvas');c.width=21;c.height=24;const g=c.getContext('2d');g.drawImage(source,0,0,21,24);let data=g.getImageData(0,0,21,24).data,t='';for(let i=0;i<504;i++){t+=data[4*i]<134?'1':data[4*i]<188?'0':' ';if(i%21===20)t+='\n'}el.textContent=t
  }catch{el.textContent=ink[pick].id+'\n'+ink[pick].title}};source.src=ink[pick].src
 }
 function scene(){
  let content='',toggle=button('menu',opened?'关闭':'目录','glass','aria-expanded="'+!!opened+'"'),book=tag('太上祕法鎮宅靈符');
  main.classList.toggle('touched',!!opened);main.classList.toggle('hot',!!layer);main.classList.toggle('light',n===15||n===27&&!opened);
  if([1,2,3,11].includes(n)){
   let fork='<div class="fork">'+names.map((name,i)=>button(i?'wish':'db',img(i?4:0)+'<span class="title">'+name+'</span>','half')).join('')+(n===3&&!reduced?'<i class="lumen" hidden></i>':'')+'</div>';
   content=n===11?'<div style="height:100%;display:grid;place-items:center">'+button('jump:fork',img(0,'big')+h('Talisman Atlas')+notice('进入'))+'</div><section id="fork" style="position:relative;height:100%">'+fork+'</section>':fork;
  }else if(n===4)content=deck(pair('glass'));
  else if(n===5)content=nav(two(['db','自由浏览'],['item:'+pick,'从本图开始导览']))+deck(carousel()+turner());
  else if(n===6)content=nav(pair('glass'))+deck(img(pick,'big')+book);
  else if(n===7)content=nav(classes(['桌面','索引']))+deck(layer?index():carousel()+button('reset','还原排列','glass'));
  else if(n===8)content=nav(classes(['空间','平面']))+deck(layer?tiles():carousel()+turner());
  else if(n===9)content=nav(classes(['星空','文本']))+deck(layer?'<pre class="letters"></pre>'+index():region()+turner());
  else if(n===10)content=nav(classes(['网格','横卷']))+deck(tiles(12,layer?'rowwise':''));
  else if(n===12)content=nav(classes(['导览','自由移动']))+deck(carousel()+turner()+entry());
  else if(n===13)content=nav(classes(['全景','导读']))+deck(layer?book+region()+entry():carousel()+two(['smaller','缩小'],['larger','放大'])+turner());
  else if(n===14)content=nav(classes(['球面','年序']))+deck(layer?[0,1].map(j=>h(j?'1708':'明刊')+'<div class="tiles rowwise">'+ink.slice(0,6).map((x,i)=>button('stamp:'+(i*2+j),'<img class="art" src="'+esc(window.ZZ[i*2+j].src)+'" alt=""><span>'+esc(window.ZZ[i*2+j].title)+'</span>')).join('')+'</div>').join(''):carousel()+turner());
  else if(n===15)content=nav(pill('pause',paused?'恢复星空':'暂停星空'),'right')+deck(img(2,'big')+h('Database')+pill('db','进入'));
  else if(n===16)content='<div class="door">'+img(0)+'</div><div class="door right">'+img(3)+'</div>'+deck(pair('glass'));
  else if(n===17)content=deck(img(pick,'big')+index());
  else if([18,19,20,21,24,25,26,27].includes(n)){
   const hoverBar=[24,25].includes(n);
   let controls=hoverBar?names.map((x,i)=>button('show:'+(i+1),x,'','aria-expanded="'+(opened===i+1)+'"')).join(''):toggle;
   content=nav(controls,n===26||n===21?'left':hoverBar?'':'right')+deck(n===19&&opened?tiles(9):book+img(pick,'big')+h(ink[pick].title),'field');
   if(opened&&n!==19){
    let list=n===18?names.map((x,i)=>button(i?'wish':'db',img(i*3)+x)).join(''):
     n===21?sub?button('level:0','返回符书')+index():button('level:1',books[0].title)+entry(1):
     hoverBar?opened===1?entry()+item(0,'','釜鳴')+item(1,'','陰陽不和'):entry(1)+button('endings','结局试看'):
     pair('')+(n===20?button('endings','结局试看'):'');
    content+='<section class="overlay">'+list+'</section>';
   }
  }else if(n===22)content=nav(classes(names))+featured();
  else if(n===23)content=nav(pair('glass'),'left')+deck(region()+book+turner());
  else if(n===28)content=nav(classes(names))+deck(layer?choices(['家宅','出行','学业'],sub,'level')+img([0,3,5][sub],'big')+entry(1):tiles(6));
  else if(n===29)content=nav(classes(names),'left')+deck(layer?img(pick,'big')+text('写下心愿，进入选符。')+entry(1):tiles(6,'',true)+pill('state:1','以此图预览'));
  else if(n===30)content=nav(classes(['图录','沉浸']))+deck(layer?carousel()+turner()+entry():'<div class="tiles">'+ink.slice(0,6).map((x,i)=>'<div class="twoitem">'+button('spatial:'+i,img(i))+item(i,'',x.title)+'</div>').join('')+'</div>');
  else if(n===31)content=deck('<div class="cluster"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="'+coords.map(c=>c.join(',')).join(' ')+'" fill="none" stroke="#a4def760" stroke-width=".3"/></svg>'+coords.map(([x,y],i)=>button('node:'+i,ink[i].title,'','style="left:'+x+'%;top:'+y+'%" aria-pressed="'+(i===pick)+'"')).join('')+'</div>'+button('item:'+pick,img(pick)+' '+ink[pick].title,'glass','style="display:flex;align-items:center;gap:10px"')+turner());
  else if(n===32)content=nav(two(['jump:plates','图录'],['jump:play','许愿']))+'<section id="plates">'+deck(h('Database')+tiles(6)+entry())+'</section><section id="play" style="min-height:90%;padding-top:72px">'+deck(h('Make a Wish')+img(4,'big')+entry(1))+'</section>';
  else if(n===33)content=deck(img([0,3,4][layer],'big')+choices(['图版','许愿','结局试看'],layer,'state')+text(['查阅原图和部件。','写下心愿，选择符图。','从用符动作开始浏览。'][layer])+pill(['db','wish','endings'][layer],'进入'));
  else if(n===34){
   let sets=[['愿','惟愿','盼'],['家人','朋友','彼此'],['安好','顺遂','常相伴']];
   content=deck(h(words.map((x,i)=>sets[i][x]).join(''))+(layer?img(pick,'big')+two(['state:0','改选'],['wish','进入许愿']):sets.map((arr,i)=>choices(arr,words[i],'word:'+i)).join('')+pill('state:1','预览')))
  }else if(n===35)content=nav(classes(['转动','着色']))+deck('<div class="canvaspad">'+img(pick)+'<canvas width="420" height="540"></canvas></div>'+two(['reset','还原'],['item:'+pick,'原图']));
  else if(n===36)content=nav(classes(['图录','许愿']))+deck(layer?img(2,'big')+h('Make a Wish')+entry(1):tiles(4)+pill('state:1','祈愿体验'));
  else if(n===37)content=nav(classes(['从图开始','从心愿开始']))+deck((layer||sub?'<textarea aria-label="心愿" maxlength="80" placeholder="写下心愿">'+esc(letter)+'</textarea>':'')+tiles(4,'',true)+(layer||sub?two(['item:'+pick,'查看图版'],['wish','进入许愿']):pill('level:1','写下心愿'))+notice('试写内容只留在此处。'));
  const pos=screen.scrollTop;screen.innerHTML=content;screen.scrollTop=pos;
  slides();if(n===9&&layer)ascii();if(n===35)repaint()
 }
 function choices(arr,i,cmd){return '<div class="wordbox">'+arr.map((x,j)=>button(cmd+':'+j,x,'','aria-pressed="'+(i===j)+'"')).join('')+'</div>'}
 function repaint(){
  const pad=q('.canvaspad');if(!pad)return;pad.style.setProperty('--angle',rot+'deg');const canvas=pad.querySelector('canvas'),c=canvas.getContext('2d');c.clearRect(0,0,420,540);c.lineCap='round';c.strokeStyle='#ff715b';c.lineWidth=8;
  paint.forEach(a=>{c.beginPath();a.forEach(([x,y])=>c.lineTo(x,y));c.stroke()});canvas.style.mixBlendMode='multiply'
 }
 function retreat(){
  clearTimeout(release);exiting=false;reader?.remove();reader=null;main.classList.remove('diving');screen.classList.remove('titleOnly');a('.here,.selected').forEach(x=>x.classList.remove('selected','here'));if(n===5){scene();ret=q('.nav [data-op^="item"]')}screen.inert=false;ret?.focus({preventScroll:true})
 }
 function enter(op,target){
  if(exiting)return;
  let [key,v]=op.split(':'),id=key==='item'?ink[+v]?.id:key==='stamp'?window.ZZ[+v]?.id:'';
  const src=key==='wish'?'../wish/index.html?lang=zh':key==='endings'?'../wish/preview/index.html#02-3':'../universe.html?lang=zh'+(id?'#loc='+id+'~0':'');
  const title=key==='wish'?names[1]:key==='endings'?'结局试看':id||names[0];
  ret=target;exiting=true;
  if(n===17){screen.classList.add('titleOnly');target.classList.add('selected')}
  if(n===5)for(const el of a('.slides button'))if(!el.hasAttribute('data-center'))el.style.transform='translateX(0) rotateY(85deg)';
  target.classList.add('here');main.classList.add('diving');
  const div=reader=document.createElement('div');div.className='reader';div.style.visibility='hidden';div.innerHTML='<nav>'+pill('back','返回试演')+'<small>'+title+'</small></nav><small class="waiting">载入中</small>';
  const frame=document.createElement('iframe');frame.title=title;frame.style.opacity=0;frame.onload=()=>{if(!alive||reader!==div)return;frame.style.opacity=1;div.querySelector('.waiting')?.remove()};frame.src=src;div.append(frame);main.append(div);
  release=setTimeout(()=>{if(!alive||reader!==div)return;screen.inert=true;div.style.visibility='visible';div.querySelector('button').focus({preventScroll:true})},reduced?0:n===16?920:650)
 }
 function setOpen(i,focus=false){
  if(opened===i)return;opened=i;sub=0;scene();if(focus)(q('.overlay button')||q('.tiles button')||q('.nav button'))?.focus({preventScroll:true})
 }
 let grabbing=null,blocked=0;
 function click(e){
  const b=e.target.closest('button');if(!b)return;
  const op=b.dataset.op,[k,v,j]=op.split(':');
  if(k==='back'){retreat();return}
  if(exiting||performance.now()<blocked)return;
  if(['wish','db','item','stamp','endings'].includes(k)){enter(op,b);return}
  if(k==='jump'){const dest=q('#'+v);screen.scrollTo({top:dest.offsetTop-(n===32?66:0),behavior:reduced?'instant':'smooth'});return}
  if(k==='state'){layer=+v;sub=0;if(n===12&&!layer){turn=0;moment=0}}
  if(k==='show'){setOpen(+v,true);return}
  if(k==='menu'){setOpen(opened?0:1,true);return}
  if(k==='word')words[+v]=+j;
  if(k==='node'||k==='select'||k==='spatial'){pick=+v;if(k==='spatial')layer=1;if(n===37)sub=1}
  if(k==='level')sub=+v;
  if(k==='pause')paused=!paused;
  if(k==='prev'||k==='next'){pick=(pick+(k==='prev'?5:1))%6;if(q('.slides')){slides();if(n===5)q('.nav [data-op^="item"]').dataset.op='item:'+pick;return}}
  if(k==='larger'||k==='smaller'){zoom=Math.max(.65,Math.min(1.85,zoom+(k==='larger'?.22:-.22)));slides();return}
  if(k==='reset'){dragPos.forEach(x=>{x[0]=x[1]=0});paint=[];rot=0}
  const keyboard=e.detail===0;scene();
  if(keyboard)(q('[data-op="'+op+'"]')||q('button'))?.focus({preventScroll:true})
 }
 s.addEventListener('input',e=>{if(e.target.tagName==='TEXTAREA')letter=e.target.value});
 s.addEventListener('click',e=>{if(opened&&!e.target.closest('button,.overlay,.nav'))setOpen(0);else click(e)});
 s.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&(opened||exiting)){e.preventDefault();e.stopPropagation();if(exiting)retreat();else setOpen(0,true)}
  if(e.target.tagName==='TEXTAREA')e.stopPropagation()
 });
 function tilt(e){
  if(exiting)return;
  const r=screen.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  main.style.setProperty('--cx',x*100+'%');main.style.setProperty('--cy',y*100+'%');
  const b=e.target.closest('button');
  if(b?.matches('.half')){for(const el of a('.half'))el.classList.toggle('here',b===el);if(n===2&&!reduced)main.style.setProperty('--tilt',(x-.5)*15+'deg');const pointer=q('.lumen');if(pointer){pointer.hidden=false;pointer.style.left=x*100+'%';pointer.style.top=y*100+'%'}}
  if((n===24||n===25)&&e.pointerType==='mouse'&&b?.dataset.op?.startsWith('show:'))setOpen(+b.dataset.op.slice(-1));
  if(n===17&&b?.dataset.id){pick=+b.dataset.id;q('.big').src=ink[pick].src}
  if(n===18&&b?.closest('.overlay')){let t=q('.field .big');if(t)t.src=ink[b.dataset.op==='db'?0:4].src}
 }
 screen.addEventListener('pointerover',tilt);screen.addEventListener('pointerleave',()=>{if(exiting)return;a('.half').forEach(x=>x.classList.remove('here'));if(q('.lumen'))q('.lumen').hidden=true;if([24,25].includes(n)&&opened)setOpen(0)});
 function stroke(e){const r=q('.canvaspad').getBoundingClientRect();paint.at(-1).push([(e.clientX-r.left)/r.width*420,(e.clientY-r.top)/r.height*540]);repaint()}
 screen.addEventListener('pointerdown',e=>{
  const box=e.target.closest('.slides,.canvaspad');if(!box||exiting)return;
  const idx=+(e.target.closest('button')?.dataset.id??pick);grabbing=[e.clientX,e.clientY,idx,...dragPos[idx],turn,dy,rot,e.pointerId];
  if(n===35&&layer){paint.push([]);stroke(e)}
 });
 screen.addEventListener('pointermove',e=>{
  if(!grabbing){if(e.pointerType==='mouse'){if([1,2,3,11].includes(n))tilt(e);if([24,25].includes(n)&&opened&&!e.target.closest('.overlay,.nav')&&e.clientY>screen.getBoundingClientRect().top+70)setOpen(0)}return}
  const [x,y,i,u,v,a0,d0,r0,id]=grabbing;if(id!==e.pointerId)return;const dx=e.clientX-x,delta=e.clientY-y;
  if(Math.abs(dx)+Math.abs(delta)<4)return;
  if(!screen.hasPointerCapture(id))screen.setPointerCapture(id);
  hold=true;blocked=performance.now()+200;
  if(n===35){if(layer)stroke(e);else{rot=Math.max(-61,Math.min(61,r0+dx*.64));repaint()}return}
  const box=q('.slides');box.classList.add('seizing');
  if(n===7){dragPos[i][0]=Math.max(-78,Math.min(78,u+dx/(box.clientWidth*.0036)));dragPos[i][1]=Math.max(-60,Math.min(60,v+delta/(box.clientHeight*.0094)))}
  else if(n===13){turn=Math.max(-1,Math.min(1,a0+dx*.009));dy=Math.max(-22,Math.min(22,d0+delta*.15))}
  else if(n===14||n===12){turn=Math.max(-3,Math.min(3,a0+dx*.009));if(n===14)moment=turn*5;if(n===12){layer=1;a('.nav button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===1)))}}
  else box.style.translate=dx*.47+'px 0';slides()
 });
 function end(e){
  if(!grabbing)return;const dx=e.clientX-grabbing[0],moved=hold;grabbing=null;hold=false;if(moved)blocked=performance.now()+120;
  let box=q('.slides');if(!box)return;box.classList.remove('seizing');box.style.translate='';
  if(e.type==='pointerup'&&moved&&[5,8,13,30].includes(n)&&Math.abs(dx)>32){pick=(pick+(dx>0?5:1))%6;if(n===13)turn=0;slides();if(n===5)q('.nav [data-op^="item"]').dataset.op='item:'+pick}
 }
 screen.addEventListener('pointerup',end);screen.addEventListener('pointercancel',end);
 B.stars(ctx,q('.sky'),()=>({stop:paused||!!reader&&screen.inert,zoom:1+zoom*.035,mode:n===9&&layer?1:n===12?2:0,shift:turn*4}));
 if(n===4||n===6||n===25||n===2)draw(q('.air'),(c,w,h,t)=>{
  if(reduced)t=0;c.clearRect(0,0,w,h);
  for(let j=0;j<2;j++)for(let k=0;k<156;k++){
   const p=(k/156+t*.054)%1,a=j?1:-1;
   let x=n===4?w*(.12+.77*p):w*(.49+a*.38*p),y=n===4?h*(.42+p*(j?.38:.23)+a*Math.sin(p*6)*.134):h*(.5+.17*Math.sin(p*4.6+j)+.22*a*p);
   x+=Math.sin(k*6.9+t)*p*7;y+=Math.cos(k*14+t)*p*9;c.beginPath();c.arc(x,y,.3+p*1.25,0,6.29);c.fillStyle=j?'#ddb6ecae':'#a9d8f4ca';c.fill()
  }
 });
 if([12,14].includes(n)&&!reduced)animate((t,dt)=>{if(hold||exiting||layer||!q('.slides'))return;moment+=dt*.001;turn=n===12?Math.sin(moment*.63)*.48:moment*.2;slides()});
 scene();return()=>{alive=false;clearTimeout(release);reader?.remove();bye()}
}
entries93.ids=Object.keys(meta);entries93.meta=meta;window.entries93=entries93;
})();
