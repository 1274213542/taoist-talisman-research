/* 符图志 · 试演所用图录与检索 | Codex 2026-12-30
   Each editorial score names the actual trigger, arrangement and operation.
   No automatic variants. Equal scores share a fingerprint. */
(()=>{
'use strict'
const scores=`
d003 键盘指令检索 command lines arrow
12 图阵下展条件 lower grid region
228 分类与双列藏品 top twins topics
229 透景分类与件数 sheet grid counts
230 横向专题与目录 input strips fields
231 失焦底图上的检索雾幕 veil shelf terms
282 双层纱幕下的题签 frost lines letters
284 独立滚动的筛选目录 right grid contents
290 半透明悬浮检索 frost shelf terms
367 右角轻触与焦点回收 pop wall fields
448 书目与日程分查 lower dates fields
449 筛选与图录分屏 right wall ranges
451 书名与局部双入口 full grid fields
452 带数量的类别列表 input shelf counts
453 集中确认筛选 sheet twins apply
454 书目与刊年分栏 left lines advanced
455 题名、部件、刊年逐行查 full lines advanced
456 部件图样与高级检索 twinsbar grid fragments
457 双列主题入口 input twins categories
458 页首就地替换输入 swap wall counts
459 书下折叠标签 lower grid topics
460 图上居中检索 center hero terms
461 图名与版本双列 input twins editions
462 全屏推荐词 full shelf terms
463 拇指上推的底部检索 foot hero terms
464 简查与详查切换 twinsbar shelf advanced
465 目录内逐层检索 top lines contents
466 首图常驻查找 input hero fields
467 图与条目分栏查询 input split terms
468 保留检索的侧栏筛选 left grid ranges
469 层层展开的分类 center grid categories
470 图下检索与角标题 after hero topics
471 题材词自动换排 input grid tags
472 独立筛选行 lower lines ranges
473 侧栏条件随屏宽折叠 left twins advanced
474 通栏查找与原比例图 input masonry terms
475 横幅内的手稿查询 banner grid editions
476 深底纵向原图 input poster terms
477 图文之后的全屏检索 after split fields
478 区域与图录双视窗 map map pair
479 圆形局部分类入口 input grid circles
480 原图上叠进阶条件 center hero advanced
481 纯文字题签索引 input lines contents
482 横幅局部与署名 banner lines terms
483 滚动至下一件 poster poster editions
484 并置图名与原图 poster split fields
485 年代目录独立查询 input dates editions
486 海报与刊期逐幅浏览 poster poster dates
487 图上查找与下拉进阶 banner grid advanced
488 检索与资料通告分区 input lines fields
489 书名引入图版 input split editions
490 版次贴签与侧栏 input shelf editions
491 局部轮播与固定整幅 input strips detail
492 分类侧列与缩图墙 left wall topics
493 预览下方分行题签 poster poster terms
494 图上标题与顶部检索 input hero terms
496 单独展开的分类面板 full grid contents
497 逐项日期与题名 input poster dates
499 题名与书目共查 input grid fields
500 居中整图与下置题名 poster single detail
501 首图内按编号检索 center hero code
502 原件与横滑局部 poster strips detail
503 图录上方独立详查 twinsbar grid advanced
504 图文分栏与窄屏下排 input split fields
505 大小交错的图像检索 banner masonry topics
506 表列分类检索 full lines categories
507 主题横幅与目录分离 banner shelf contents
508 侧栏记录局部数 poster single counts
510 输入预览与独立部件栏 left split fragments
511 图标类别与检索接力 veil wall fragments
513 双列分类按钮 pop twins categories
514 窄栏与图阵计数 left wall counts
515 主图前的检索层 full poster dates
516 专题内嵌检索入口 banner hero fields
517 标题旁的检索目录 pop grid contents
518 中央常驻搜索长栏 wide grid terms
519 角落快捷词弹层 pop grid terms
520 侧边记录检索入口 edge lines fields
521 竖排的侧边索引 edge shelf contents
522 小窗版次筛选 pop grid editions
523 底角固定题名查询 float grid fields
524 右上局部图样选择 pop wall fragments
525 条件计数浮层 pop lines counts
526 收拢的居中搜索栏 wide shelf fields
527 底角部件筛选 float twins fragments
528 右上角复选查找 pop twins ranges
529 跨页条件侧签 edge grid ranges
530 角落整页分区入口 full grid topics
531 横贯图版的搜索框 wide hero advanced
532 贴底检索与结果上翻 foot grid editions
533 紧凑索引与分类 pop shelf categories
534 标题侧边的图录入口 edge wall counts
535 中段悬浮词条 edge hero terms
536 正中下拉图形检索 middle grid fragments
537 右上角题名索引 pop shelf tags
538 右侧检索与排序 right shelf order
539 左侧原位收起 back grid terms
646 左栏检索与即时条件 left grid counts
647 右栏多层筛选 right shelf ranges
648 独立排序与逐项撤销 input grid order
649 跨栏地区与年代联查 wide dates region
650 左侧详查入口 left grid advanced
651 竖列版次条件 left shelf editions
652 右侧精确查找 right grid advanced
653 右上分层条件 pop shelf advanced
654 左上类别计数 back shelf counts
655 左下检索签 foot lines ranges
656 居中条件撤销 middle dates ranges
708 条件沿图录上缘展开 lower grid ranges
x0144 图样组合检索 input wall mix
x0155 原位筛选缩图 input fixed editions
x0161 折叠分布与原条目 chart time graph
x0132 地区筛选与图录互换 map map filter
x0142 由题材查到各地名称 map map theme
x0157 从地名索引到位置 map map list
x0209 地点回看与视窗复原 map map restore
x0220 原地资料独立滚动 map map read
x0230 地域、题名与资料编号 map map fields
x0228 年份滑轨与地点 map map time
705 地点总图与逐级缩放 map map zoom
623 通栏维度切换 view wall tabs
633 角落收放的视图控件 view grid top
634 底部浮动的视图选择 view grid bottom
635 左下缩放与还原 view grid low
636 右侧缩放阅读 view grid high
637 右侧版次切换 view grid switch
706 视图与阅读位置保持 view grid retain
640 右上字号连动 type shelf steps
641 中央字号滑轨 type lines range
642 图旁题签字号 type twins steps
643 行距与字号联动 type lines lead
644 横排题签缩放 type strips range
645 单件大字阅读 type single steps
657 分组标题与版本目录 type dates bold
658 细题与刊年大字 type split thin
659 大标题入图 type hero impact
660 由卷末进入分图 type shelf next
192 年代堆叠与连续推近 chart time stack
x0125 按题材切换年代图 chart time theme
x0140 由年代改按地区分组 chart time axis
x0151 收起侧栏看年代 chart time side
x0162 年代横卷 chart time rail
x0163 区间分列与题名 chart time range
x0218 纪年竖列展开 chart time towers
x0221 柱状图与条目互查 chart time bars
x0117 留存层级与复位 graph net tree
x0118 标题随视距显现 map map labels
x0120 图形描述与原书次序 graph net similarity
x0123 版次与部件重新排布 graph net sort
x0124 从档案展开局部 graph net pieces
x0126 固定位置缩图群 graph net tiles
x0127 分区与共用题签 graph net groups
x0128 由书名放大到局部 graph net levels
x0133 图上显示关系依据 graph net evidence
x0134 切换关系维度 graph net edges
x0135 直接关系与间接关系 graph net steps
x0136 连续换取邻图 graph net neighbors
x0139 密排缩图悬停显名 graph net hover
x0141 图旁题名直达 graph net lookup
x0145 近邻索引与原件 graph net nearby
x0148 搜索命中后移近 graph net approach
x0149 内部图样与外圈版次 graph net spoke
x0152 邻项留影的缩放 graph net zoom
x0153 两版分区聚落 graph net pack
x0156 原序前后翻读 graph net order
x0160 扇形版次索引 graph net fan
x0210 点图查著录编号 graph net id
x0219 邻图原位下钻 graph net drill
x0222 星尘中的邻图 graph net stars
`.trim().split('\n')
const spec={},meta={};for(const line of scores){
 let [id,title,start,board,mode]=line.split(' ')
 if(!isNaN(+id))id='u'+id.padStart(4,'0')
 const key=[start,board,mode].join('/')
 spec[id]={start,board,mode}
 const place=id==='x0161'?'检索':['chart','graph','type','view'].includes(start)||['u0705','x0228','x0118'].includes(id)?'图录年表':'检索'
 meta[id]={title,place,key}
}
const cues={
command:'输入「火」，点结果或用方向键选图后回车。',
top:'从页头打开检索，轻触词条或输入「犬」。',lower:'展开检索栏下的条件，选中后可单独撤销。',sheet:'从底部拉起筛选，改选条件后回到图阵。',input:'输入「火」缩小范围，点图后可原位返回。',veil:'轻触检索，让原图退到失焦背景，点空白收起。',frost:'滚动时观察透景栏，轻触检索展开。',right:'从右侧打开检索，选择条件后收回。',pop:'点右上检索，在浮层中改选，再点空白。',full:'打开全屏检索，选词后回看原位置。',twinsbar:'展开检索旁的进阶条件，改选或撤销。',swap:'点检索替换页头，输入「犬」后收起。',left:'展开左侧筛选，保留条件回到图录。',center:'轻触中央输入框，输入「口」或选词。',foot:'从底栏展开检索，选词后收起。',after:'点首幅图下的检索，尝试输入「夢」。',banner:'在图像上的检索区输入「官」，再选图。',poster:'点图细读，切换局部，再返回原位置。',wide:'在宽检索栏输入「風」或改选条件。',edge:'轻触右侧签条，试着缩小范围。',float:'点右下检索，保留条件回到原图。',middle:'轻触顶部中央的检索，试选条件。',back:'点左侧检索，再从原处收回。',view:'调节图录视图，再点开图版并返回。',type:'调节题签，打开单件核对字号与图形。',chart:'点年代看条目，点图细读再返回。',map:'点地名定位，点条目读资料，返回保留位置。',graph:'选图换取关联，点「细读」核对局部。'
}
const operation={
terms:'以题名词逐次缩小范围',tags:'按题名用字查找，可取消选中项',topics:'选择题材或名称中的词',fields:'在题名、部件名与图号之间换查',contents:'按原序分段跳读',counts:'按编目形态及对应图数筛选',arrow:'方向键预选并回车打开',apply:'暂选版次后一次应用',advanced:'版次、部件和序位叠加查询',editions:'在明刊和 1708 年图版间切换',ranges:'版次和原序区间分别撤销',order:'改按刊本或已标局部数量排列',fragments:'凭图样限定部件',mix:'并选部件交叉检索',letters:'缩放题签与原书序号',categories:'从并列题材进入',dates:'按刊期分组',detail:'整幅和选定局部并看',circles:'按圆形图样选出对应图版',code:'以图版编号查找',region:'用地点与年代交叉筛选',steps:'逐级调整',lead:'字号和行距一起改变',range:'连续调整读图尺度',bold:'紧凑题签与年代组联动',thin:'大号细题与版次对读',impact:'从大题名折入单幅',next:'按图册顺序切换',tabs:'切换图阵、分期与题名索引',top:'固定顶部缩放，放大单件后回原位',bottom:'底部切换图版排布',low:'左下缩放与复位',high:'右侧连续放大缩小',switch:'从右侧切换版次',retain:'切换排布仍保留所选图版',stack:'拖动横卷或用加减号展开年代图列',theme:'按题材对照年代与条目',axis:'原位切换年代和地区',side:'折叠文字栏扩大年代视野',rail:'横向移动年表选择条目',towers:'点开叠合的纪年列，逐件下钻',bars:'按年代柱切换下方条目',graph:'按分布图切换，收起后保留结果',filter:'地点和图录共享筛选',pair:'题名检索与地点并看',list:'从地名定位对应资料',restore:'由位置进入详情再原位回看',read:'保留区域，独立阅读资料',time:'拖动年代滑轨观察地域变化',zoom:'用加减号推近或退远',labels:'逐级放大查看地名',tree:'按书、图版和局部进入并复位',similarity:'切换编目近形与原顺序',sort:'选图后按刊本或部件次序移动',pieces:'以局部题签反查',tiles:'固定图位下读取图版',groups:'分开两版并查同名部件',levels:'放大后显示下一层题签',evidence:'点图核对连线所据的题签',edges:'同序号和同部件名分别查',neighbors:'选邻图作为新的参考',hover:'悬停或点图读取题签',lookup:'按名称查图，点图重新定向',nearby:'从序位邻近处进入细读',approach:'查找题名并移到对应图',spoke:'切换中心图样，核对外围版次',pack:'点左右两组里的任一图',fan:'按扇区展开两版题签',id:'点图读取原编号',drill:'下钻单件后回原位置',stars:'在星点间移动焦点，读当前图名'
}
const layouts={grid:'图版阵列',twins:'双列目录',wall:'缩图墙',lines:'文字索引',strips:'横向图带',shelf:'图文并列',dates:'刊年目录',hero:'首幅主图',masonry:'错落图录',split:'分栏图录',poster:'纵向图册',single:'逐幅读图',fixed:'固定缩图',time:'纪年图录',net:'图版关系',map:'地点索引'}
for(const id in spec){
 const {start:s,mode:m,board:b}=spec[id],info=meta[id]
 let purpose=operation[m]
 if(s==='map'&&m==='fields')purpose='由地名查题名与资料编号'
 if(s==='graph'&&m==='steps')purpose='区分直接关联和再下一层邻项'
 if(s==='chart'&&m==='range')purpose='选择世纪分组，进入单件'
 if(s==='graph'&&m==='order')purpose='循图版原序翻阅前后件'
 if(s==='type'&&m==='range')purpose='连续调节题签字号'
 info.hint=['map','graph','chart','view'].includes(s)?purpose+'，点图可细读。':m==='mix'?'依次选「两道端圈长横」与「左列横画」，再撤销其一。':m==='region'?'选地区或年代，逐个撤回条件。':m==='code'?'输入「ZZ-02」，比较两件图版。':s==='type'&&m==='next'?'轻触下一幅，继续读局部。':cues[s]
 info.change=layouts[b]+'中'+purpose+'。'
}
const css=`
:host{display:block;position:absolute;inset:0;overflow:hidden;background:#081321;color:#e0e9f2;isolation:isolate;font:300 14px/1.55 system-ui,"PingFang SC","Hiragino Sans",sans-serif;letter-spacing:.03em;container-type:size;color-scheme:dark}
*{box-sizing:border-box;min-width:0;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}button,input,select{font:inherit;color:inherit;background:none;border:0;outline-offset:-2px}button,select{cursor:pointer;touch-action:manipulation}button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:36px;padding:6px 12px;border:1px solid #c1d6fa30;border-radius:24px;transition:.22s ease;line-height:1.5;font-size:13px;background:#cce4ff06;white-space:normal}
button:focus-visible,input:focus-visible,select:focus-visible{outline:1.7px solid #bbdbff}button:hover,button[aria-pressed=true]{background:#8bc2ff20;border-color:#c9e0ff99;color:#fff}button:disabled{opacity:.3;cursor:default}small,.sub{font-size:11px;color:#a2b5ce;line-height:1.6;letter-spacing:.04em}b,h2,p,figure{font-weight:inherit;margin:0}h2{font-size:clamp(18px,4.4cqw,31px);line-height:1.25;font-weight:250;letter-spacing:.09em}input[type=search]{display:block;border:1px solid #aac4e342;border-radius:26px;min-height:42px;padding:8px 15px;background:#0c1828b3;font-size:16px;flex:1;width:100%}input[type=range]{max-width:145px;accent-color:#a9cffb;min-height:35px}input::placeholder{color:#aab8ca}img{display:block;max-width:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}
main{position:absolute;inset:0;display:flex;flex-direction:column;overflow:hidden;background:radial-gradient(ellipse at 66% 12%,#3149674f,transparent 75%),linear-gradient(175deg,#0d192688,#08111ef7 74%),url('sky.jpg') center/cover}
.row,.flow,.bar,header{display:flex;align-items:center;gap:7px}.bar,header{justify-content:space-between;flex:none;gap:8px}header{min-height:57px;padding:10px clamp(12px,3.5cqw,28px);background:linear-gradient(#08132391,transparent);z-index:2}.flow{flex-wrap:wrap}.flow>*{flex-shrink:0}
.wrap{padding:0 clamp(12px,3.5cqw,28px) 16px}.scroll{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#a5bad74f transparent}.grow{flex:1;min-height:0}.column{display:flex;flex-direction:column;min-height:0}.pad{padding:14px}.tag{display:inline-block;padding-block:2px}.lite{color:#a2bcd7;font-size:12px}.count{font-variant-numeric:tabular-nums;font-size:12px;color:#b4c4d9;white-space:nowrap}.space{flex:1}.line{border-top:1px solid #b1d8ff20;margin-top:8px;padding-top:10px}.fit{height:100%;width:100%;object-fit:contain}.contain{position:relative;display:grid;place-items:center;height:100%;min-height:0;overflow:hidden}.crop{position:relative;display:inline-block;overflow:hidden;background:#131e2a;flex:none}.crop img{position:absolute;max-width:none;object-fit:fill}
.board{display:grid;gap:14px 10px;padding:12px 0;grid-template-columns:repeat(auto-fill,minmax(clamp(88px,20cqw,155px),1fr));align-content:start}.entry{display:flex;flex-direction:column;gap:7px;align-items:stretch;text-align:left;border:0;border-radius:4px;padding:4px;background:transparent;min-height:0;justify-content:start}.entry .print{height:clamp(86px,26cqw,160px);position:relative;display:block;background:#b1cde908;overflow:hidden}.entry img{transition:transform .36s}.entry:hover img{transform:scale(1.05)}.entry span{display:block}.caption{line-height:var(--lead,1.5);font-size:var(--size,13px);overflow-wrap:anywhere}.entry small{display:block;margin-top:3px}.entry:hover,.entry[aria-pressed=true]{background:#b7defc15}.entry[aria-pressed=true]{box-shadow:0 0 0 1px #b7defc80 inset}
.twins{grid-template-columns:repeat(2,minmax(0,1fr))}.twins .print{height:clamp(90px,36cqw,224px)}
.wall{grid-template-columns:repeat(auto-fill,minmax(var(--tile,60px),1fr));gap:6px}.wall .print{height:calc(var(--tile,60px) * 1.18)}.wall .caption{font-size:11px}.wall small{display:none}
.lines,.shelf,.single,.split,.poster,.hero{grid-template-columns:1fr}.lines,.shelf{row-gap:0}.lines .entry,.shelf .entry,.split .entry{border-bottom:1px solid #b8ccdb16;border-radius:0;flex-direction:row;align-items:center;padding:11px 4px;gap:20px}.lines .print{width:32px;height:42px}.lines small{display:inline;margin-left:10px}.shelf .print{width:24%;height:97px}.split .print{width:55%;height:clamp(120px,32cqh,260px)}.split .entry:nth-child(even){flex-direction:row-reverse;justify-content:space-between}
.poster .print,.hero .print,.single .print{height:clamp(120px,45cqh,420px)}.poster .entry,.single .entry{text-align:center}.single{scroll-snap-type:y proximity}.single .entry{scroll-snap-align:start}.hero .entry{position:relative}.hero .caption{position:absolute;bottom:4px;left:6px;right:0;background:linear-gradient(transparent,#091624dd);padding:36px 14px 8px}.hero .print{background:radial-gradient(#6a7d9233,transparent)}
.masonry{display:block;column-width:120px;column-gap:10px}.masonry .entry{break-inside:avoid;width:100%;margin-bottom:14px}.masonry .print{height:clamp(110px,30cqh,250px)}.masonry .entry:nth-child(3n) .print{height:135px}
.strips{display:flex;overflow-x:auto;scroll-snap-type:x proximity}.strips .entry{width:clamp(94px,37cqw,205px);flex-shrink:0;scroll-snap-align:center}.strips .print{height:clamp(105px,36cqh,300px)}.dates h2{grid-column:1/-1;padding-top:10px}.fixed .dim{opacity:.13}.fixed .entry:disabled{pointer-events:none}
.fader{animation:reveal .3s both}@keyframes reveal{from{opacity:.05;translate:0 7px}}
.under{cursor:pointer;touch-action:manipulation;position:absolute;inset:0;background:#02081080;z-index:4;animation:fade .24s both}.pane,.paper{cursor:default;position:absolute;inset:0;padding:18px;background:#0c1929f9;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 60px #03091750;animation:reveal .3s both;overflow-y:auto;overscroll-behavior:contain}.pane{padding:16px}.pane>*{flex-shrink:0}.pane.left,.pane.right,.pane.edge{width:min(82%,340px);right:auto;animation-name:fromleft}.pane.right,.pane.edge{right:0;left:auto;animation-name:fromright}.pane.pop,.pane.back,.pane.middle,.pane.float,.pane.frost{inset:11px 11px auto auto;max-height:calc(100% - 22px);border-radius:22px;width:min(86%,338px);border:1px solid #d0edff26}.pane.float{inset:auto 11px 11px auto}.pane.back{left:11px;right:auto}.pane.middle{margin:auto;left:0;right:0}.pane.sheet,.pane.foot{inset:auto 0 0;max-height:88%;border-radius:24px 24px 0 0;animation-name:slideup}.pane.top,.pane.veil{bottom:auto;max-height:84%;border-radius:0 0 22px 22px}.blur{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
@keyframes fade{from{opacity:0}}@keyframes fromleft{from{translate:-100%}}@keyframes fromright{from{translate:100%}}@keyframes slideup{from{translate:0 100%}}
.paper{z-index:7;padding:clamp(10px,3cqw,30px);background:radial-gradient(ellipse at top,#152738,#091322);overflow:hidden}.paper .plate{display:grid;grid-template-columns:minmax(0,1.16fr) minmax(0,1fr);gap:15px;flex:1;min-height:0}.paper .plate .rightside{display:flex;flex-direction:column;min-height:0;justify-content:center;align-items:center;gap:12px}.paper .bar h2{font-size:clamp(16px,3.5cqw,24px)}.paper .crop{max-width:100%;max-height:100%}.paper .bar small{display:block}.paper .fit{height:100%;width:100%;max-height:100%;position:absolute;inset:0}.strip{display:flex;gap:7px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;flex:none;align-items:center;padding:3px 0}.strip>*{flex-shrink:0}.plate p{font-size:var(--size,14px)}.plate .piece{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;width:100%;overflow:hidden}
@container (max-height:390px){header{min-height:44px;padding-block:5px}.paper,.pane{padding:10px;gap:8px}.paper .plate{gap:8px}.wrap{padding-bottom:8px}}
@container (max-width:450px){.row{gap:5px}button{padding:6px 10px}.split .entry:nth-child(n){flex-direction:column;align-items:stretch;gap:6px}.split .print{width:100%}.masonry{column-count:2}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`


const extraCSS=`
.find{display:flex;flex-direction:column;flex:1;min-height:0}.search{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.search input{min-width:90px}.intro{font-size:13px;opacity:.7}.filters{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-block:8px}.filters .label{flex-basis:100%;color:#b5c6dd;font-size:12px;padding-top:6px}.filters .crop{width:38px}.filters button{padding-inline:10px}.filters.counts{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr))}.counts button{justify-content:space-between}.filters.categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.filters.circles button{flex-direction:column;padding:5px;border-color:transparent;border-radius:6px}.circles .crop{border-radius:50%}
.frostbar{position:absolute;top:0;left:0;right:0;background:linear-gradient(180deg,#0a162595,#0a162532);backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px)}
.float-btn{position:absolute;right:10px;bottom:14px;z-index:3;background:#132438ed}.edge-btn{top:45%;bottom:auto;writing-mode:vertical-rl;padding:14px 10px}.banner{background:linear-gradient(90deg,#101c32bf,#14223681),url('sky.jpg') center/cover;position:relative;min-height:90px;display:grid;align-items:center;overflow:hidden;border-radius:8px}.banner .fit{position:absolute;inset:0;opacity:.45;object-fit:cover;object-position:center 20%}.banner .search{position:relative;margin:12px}.banner button{background:#0b1b32e0}.active{display:flex;align-items:center;min-height:0;gap:5px;overflow-x:auto;white-space:nowrap}.active>*{flex-shrink:0}.active button{padding:2px 9px;min-height:31px;font-size:12px}.action{padding:8px 16px;display:flex;gap:6px;align-items:center;flex-wrap:wrap}.center{margin:auto;width:min(100%,490px);padding:18px 4px 4px}.wide .search{max-width:760px;margin:auto}.wide input{min-height:50px}.find .headerplate{height:clamp(72px,27cqh,260px);display:block;position:relative;padding:2px;width:100%;border:0;border-radius:7px}.headerplate .fit{height:100%}.headerplate span{position:absolute;bottom:6px;left:10px;padding:4px 9px;background:#0a1625d4;border-radius:12px}.footing{background:#0c1b2e95;padding:10px 18px}.subtle{color:#cddbec}.find .inline{max-height:35cqh;overflow:auto;margin-top:7px}.find .inline .filters{padding-top:0}.tall button{min-height:42px}.table button{justify-content:space-between;border-radius:0;border-width:0 0 1px;background:none}.blank{padding:30px 6px;grid-column:1/-1}.readtools{display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex-shrink:0}.readtools .entry{min-height:38px}.textpad{padding:8px 0 12px}.row small{flex-shrink:0}
.contour{display:grid;grid-template-columns:1fr 1fr;gap:10px}.contour .entry{min-height:110px}.mapbox{position:relative;overflow:hidden;flex:1.4;min-height:128px;background:linear-gradient(#162c4890,#0c1e36a0);border-radius:8px}.mapbox svg{position:absolute;width:100%;height:100%;inset:0}.place{position:absolute;translate:-50% -50%;border:0;padding:5px 9px;white-space:nowrap;font-size:12px;text-shadow:0 0 4px #000;background:none;transition:left .42s,top .42s;min-height:34px}.place:before{content:'';width:5px;height:5px;border-radius:50%;background:#aacde8;box-shadow:0 0 9px #a0cdf4}.place[aria-pressed=true]{z-index:2;background:#345e84;box-shadow:0 1px 10px #0c1b37}.maplist{flex:1;min-height:75px}.maplist .entry{gap:10px;flex-direction:row;align-items:center;border-bottom:1px solid #adc4e322;border-radius:0;padding:8px;width:100%}.maplist .print{width:50px;height:60px}.maplist small{margin:0}.miniMap{max-height:150px}.area{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0}.axis{display:flex;gap:10px;align-items:flex-end;overflow:auto;min-height:86px;position:relative;flex:1;padding:0 0 8px;touch-action:pan-x pan-y;cursor:grab;overscroll-behavior:contain}.axis>section{display:flex;flex-direction:column;min-width:var(--w,88px);gap:4px;max-height:100%;flex:1}.axis .tower{overflow:auto;display:flex;flex-direction:column-reverse;gap:3px}.axis .entry{flex:none;position:relative;min-height:42px;justify-content:center;align-items:center;text-align:center}.axis .print{width:100%;height:var(--h,68px)}.axis .caption{font-size:11px}.axis .caption small{display:none}.axis .tick{border:0;border-top:1px solid #b1d2ff4d;border-radius:0;font-size:12px}.axis .stick{min-height:22px;background:#7a9bb866;border:0;border-radius:2px}.axis .stick[aria-pressed=true]{background:#6789ad}.axis .marked{color:#edf7ff;background:#4f729875}.axis .rail .print{height:32cqh}.axis section.rail{min-width:135px}.axis.bars>section{min-width:58px}.axis .tower.wraptext .entry{background:#94bfe01a;min-height:61px}.net{flex:1;min-height:124px;position:relative;overflow:hidden;background:radial-gradient(ellipse at center,#375d7b35,transparent 80%)}.net svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.vertex{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:3px;border-radius:4px;min-height:0;border-color:transparent;transition:left .45s,top .45s,opacity .25s,width .35s,height .35s;background:#142338aa}.vertex img{pointer-events:none;width:100%;height:100%}.vertex[aria-pressed=true]{background:#193853;border-color:#bfdfff9c;z-index:3}.vertex span{position:absolute;bottom:0;left:50%;translate:-50% 100%;color:#c0d7e7;white-space:nowrap;font-size:11px;text-shadow:0 1px 2px #08101c;background:#0a1724e0;padding:0 4px;max-width:88px;text-overflow:ellipsis;overflow:hidden}.vertex:hover{z-index:4;border-color:#9fbedf}.vertex.dust{border-radius:50%;box-shadow:0 0 11px #88b0eb25}.dust img{opacity:.45}.dust:hover img{opacity:1}.netbadge{position:absolute;top:6px;background:#142a42ab;padding:3px 6px;border-radius:10px;font-size:11px;pointer-events:none}.network .search{margin-bottom:7px}.network .bar{min-height:44px}.network .note{font-size:12px;color:#b7d1e5;min-height:20px}.net .info{position:absolute;top:50%;left:50%;translate:-50% -50%;pointer-events:none;text-align:center;max-width:40%;font-size:13px}.rail-controls{position:absolute;display:flex;gap:6px;right:15px;bottom:15px;z-index:2}.rail-controls button{background:#152b45e6}.rail-controls.high,.rail-controls.top{bottom:auto;top:72px}.rail-controls.high{flex-direction:column}.rail-controls.low{right:auto;left:15px}.rail-controls.bottom{right:50%;transform:translateX(50%);width:max-content}
@container (min-width:670px){.area.pair{flex-direction:row}.pair .maplist{flex:.78}.axis>section{min-width:var(--w,108px)}.mapbox{min-height:200px}.center{padding:38px 4px 14px}.summary{display:flex;align-items:center;justify-content:space-between}.summary .search{flex:1;max-width:490px}.filters.categories{grid-template-columns:repeat(3,minmax(0,1fr))}.shelf .entry .print{height:135px}.wrap{padding-bottom:16px}.lines .entry{min-height:76px}.board.poster{grid-template-columns:repeat(2,1fr)}.banner{min-height:145px}}
@container (max-height:385px){.area{flex-direction:row}.area>*{min-height:0}.mapbox{min-height:96px}.maplist .entry{padding:4px}.axis{min-height:98px}.network .note{font-size:11px}.net{min-height:90px}.network .bar{min-height:38px}.axis .stick{max-height:40px}.axis .print{height:46px}.axis .entry{min-height:30px}.network .strip{padding-block:0}.network .bar .lite{font-size:10px}}
`
function build(host,d){
 const {start:s,board:b,mode:m}=spec[d.id],old=meta[d.id]
 const container=document.createElement('div');host.append(container)
 const dom=container.attachShadow({mode:'open'})
 dom.innerHTML='<style>'+css+extraCSS+'</style><main></main>'
 const root=dom.querySelector('main'),q=(sel,r=root)=>r.querySelector(sel),all=(sel,r=root)=>Array.from(r.querySelectorAll(sel))
 const esc=a=>String(a??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
 const attrs=(k,value)=>' '+k+'="'+esc(value)+'"'
 const btn=(label,key,extra='',on)=>'<button type="button" data-k="'+esc(key)+'" '+extra+(on==null?'':attrs('aria-pressed',on))+'>'+label+'</button>'
 const act=(label,key,on)=>btn(esc(label),key,'',on),pic=(r,cls='fit')=>r.src?'<img draggable="false" alt="'+esc(r.title)+'" class="'+cls+'" src="'+esc(r.src)+'" loading="lazy">':''
 const z=window.ZZ.map(r=>({...r,units:r.units||[]})),l=(d.list||[]).map(r=>({...r,src:d.textOnly?'':r.img,date:r.year,units:[],yearN:+String(r.year).replace(/[^0-9]/g,'')*(/世纪/.test(r.year)?100:1)}))
 const raw=[...z,...l],get=id=>raw.find(r=>r.id===id),clusters=[...new Set(l.map(r=>r.city))]
 const selectedBook='鎮宅靈符',tall=()=>container.clientHeight>390
 const fold=a=>String(a||'').toLowerCase().replace(/[\s·._-]/g,'').replace(/[鎮靈陰風盜惡門戶銀鳴蟲龍氣夢]/g,c=>('镇灵阴风盗恶门户银鸣虫龙气梦')['鎮靈陰風盜惡門戶銀鳴蟲龍氣夢'.indexOf(c)])
 const about=r=>[r.date,r.city].filter(Boolean).join('　')
 const header=(title,tools='',sub='')=>'<header><div><h2>'+title+'</h2>'+(sub?'<small>'+sub+'</small>':'')+'</div>'+tools+'</header>'
 const err='<div role="status" class="blank">未找到相应条目　'+act('清除条件','clear')+'</div>'
 const card=(r,extra='',on=null,details='',key='read')=>btn((r.src?'<span class="print">'+pic(r)+'</span>':'')+'<span class="caption">'+esc(r.title)+'<small>'+esc(about(r))+(details?'　'+esc(details):'')+'</small></span>',key+':'+r.id,'class="entry '+extra+'"'+attrs('title',r.title+' · '+about(r)),on)
 const frag=(r,unit,maxW,maxH)=>{
  const [label,x,y,w,h]=unit,scale=Math.min(maxW/(r.w*w),maxH/(r.h*h))
  return '<span class="crop" style="width:'+r.w*w*scale+'px;height:'+r.h*h*scale+'px"><img draggable="false" alt="'+esc(label)+'" src="'+esc(r.src)+'" style="width:'+r.w*scale+'px;height:'+r.h*scale+'px;left:'+(-x*r.w*scale)+'px;top:'+(-y*r.h*scale)+'px"></span>'
 }
 const apart=(key,opts,active)=>opts.map(([v,label])=>act(label,key+':'+v,v===active)).join('')
 const input=(placeholder='题名、部件或图号')=>'<input type="search" autocomplete="off" spellcheck="false" aria-label="'+esc(placeholder)+'" placeholder="'+esc(placeholder)+'">'
 const unique=(a)=>Array.from(new Set(a))
 let handle=()=>{},change=()=>{},hover=()=>{},resize=()=>{},keydo=()=>{},escape=()=>false,box=null,view=null,mainLast=null,paperLast=null,active=null,unitNo=0,observer
 let abort=new AbortController(),signal=abort.signal
 const focus=e=>e?.focus({preventScroll:true}),within=e=>e?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
 const toggleLayer=(layer,on)=>{
  for(const n of root.children)if(n!==layer)n.inert=on
 }
 function panel(markup,kind,caller,focusInput=false){
  if(box)closePanel(false)
  mainLast=caller||dom.activeElement;box=document.createElement('div')
  box.className='under '+(kind==='veil'||kind==='frost'?'blur':'')
  box.innerHTML='<section role="dialog" aria-label="检索条件" class="pane '+kind+'">'+markup+'</section>'
  box.addEventListener('click',e=>{if(e.target===box){e.stopPropagation();closePanel()}});root.append(box);toggleLayer(box,true);focus((focusInput&&q('input[type=search]',box))||q('button',box))
 }
 function closePanel(recover=true){if(!box)return;toggleLayer(box,false);box.remove();box=null;if(recover)focus(mainLast)}
 function closeRead(){if(!view)return;toggleLayer(view,false);view.remove();view=null;active=null;focus(paperLast)}
 function piece(i){
  if(!view||!active?.units.length)return
  const area=q('.piece',view);unitNo=i
  area.innerHTML=frag(active,active.units[i],Math.max(80,area.clientWidth*.96),Math.max(40,area.clientHeight*.94))
  q('.local',view).textContent=active.units[i][0]
  all('.strip [data-k^="unit:"]',view).forEach((t,n)=>t.setAttribute('aria-pressed',n===i))
 }
 function read(id,caller){
  let r=get(id);if(!r)return
  if(box)closePanel()
  active=r;paperLast=caller?.isConnected?caller:dom.activeElement
  view=document.createElement('section');view.className='paper fader';view.setAttribute('role','dialog');view.setAttribute('aria-label',r.title)
  view.innerHTML='<div class="bar"><div><h2>'+esc(r.title)+'</h2><small>'+esc(about(r))+'</small></div>'+act('返回','return')+'</div><div class="plate"><div class="contain">'+(r.src?pic(r):'<h2>'+esc(r.date)+'</h2>')+'</div><div class="rightside">'+(r.units.length?'<div class="piece"></div><p class="local" aria-live="polite"></p>':'<p>'+esc(r.city)+'</p><small>图录条目</small>')+'<small>'+esc(r.id)+'</small></div></div>'+(r.units.length?'<div class="strip">'+r.units.map((u,i)=>btn(frag(r,u,52,30),'unit:'+i,attrs('aria-label',u[0]),i===0)).join('')+'</div>':'')
  root.append(view);toggleLayer(view,true);focus(q('button',view));piece(0)
 }
 const branch=(e,k)=>{const t=e.target.closest('[data-k]');if(!t||!root.contains(t))return;let [action,...a]=t.dataset.k.split(':');k(action,a.join(':'),t,e)}
 root.addEventListener('click',e=>{
  if(box&&e.target===box){closePanel();return}
  branch(e,(a,v,t,ev)=>{
   if(a==='read')read(v,t)
   else if(a==='unit')piece(+v)
   else if(a==='return')closeRead()
   else if(a==='exit')closePanel()
   else handle(a,v,t,ev)
  })
 })
 root.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')branch(e,hover)})
 root.addEventListener('input',e=>{if(!e.isComposing)change(e.target)})
 root.addEventListener('compositionend',e=>change(e.target))
 root.addEventListener('keydown',e=>{
  if(e.isComposing||e.keyCode===229)return
  const top=view||box
  if(e.key==='Escape'){
   if(view||box||escape()){e.preventDefault();e.stopPropagation();if(view)closeRead();else if(box)closePanel()}
   return
  }
  if(top&&e.key==='Tab'){
   const tabs=all('button:enabled,input:enabled,select:enabled',top).filter(n=>n.getClientRects().length)
   if(!tabs.length)return
   if(e.shiftKey&&dom.activeElement===tabs[0]){e.preventDefault();focus(tabs.at(-1))}
   if(!e.shiftKey&&dom.activeElement===tabs.at(-1)){e.preventDefault();focus(tabs[0])}
  }
  if(!view)keydo(e)
 })


 function search(){
  let term='',f={},draft={},cursor=-1,items=[],step=0
  const region=m==='region',base=region?l:z
  const miniature=['circles','fragments','mix'].includes(m)
  const names=['两道端圈长横','左列横画','下端相向回折','一道端圈长横','辐射连点','双列连续卷线']
  const options=['火','口','家','蠶','牛','官','刀','夢','土氣','銀','鬼','龍']
  const ranges=[['1','一至十二'],['13','十三至二十四'],['25','二十五至三十六'],['37','三十七至四十八'],['49','四十九至六十'],['61','六十一至七十二']]
  const always=['input','command','twinsbar','lower','center','wide','banner','poster','after'].includes(s)
  const query=()=>input(region?'地点、资料编号':m==='code'?'例　ZZ-02':m==='fields'?({部件:'部件名，例如端圈',图号:'图号，例如 ZZ-10',题名:'查询题名'}[f.field]||'题名、部件或图号'):'题名、部件或图号')
  const check=(r)=>{
   const key=fold(term.trim()),strings={题名:r.title,图号:r.id,部件:r.units.map(u=>u[0]).join(' ')}
   return (!key||fold(strings[f.field]||[r.city,r.title,r.id,r.date,strings.部件,region?'':selectedBook].join(' ')).includes(key))&&
    (!f.word||fold(r.title).includes(fold(f.word)))&&(!f.date||r.date===f.date)&&(!f.city||r.city===f.city)&&(!f.age||(r.yearN>=1000)===(f.age==='千年以后'))&&
    (!f.range||(r.n>=+f.range&&r.n<+f.range+12))&&(!f.unit||r.units.some(u=>u[0]===f.unit))&&
    (!f.mix||f.mix.every(k=>r.units.some(u=>u[0]===k)))
  }
  const reveal=(set,mode)=>{
   const buttons=(k,labels)=>labels.map(v=>act(v,'set:'+k+':'+v,set[k]===v)).join('')
   const label=name=>'<span class="label">'+name+'</span>'
   const volumes=()=>buttons('date',['明刊','1708'])
   const sections=()=>ranges.map(([n,name])=>act(name,'set:range:'+n,set.range===n)).join('')
   let mark=''
   if(region)mark=buttons('age',['千年以前','千年以后'])+buttons('city',clusters)
   else if(m==='fields')mark=buttons('field',['题名','部件','图号'])+label('查找示例')+['官','端圈','ZZ-10'].map(w=>act(w,'example:'+w)).join('')
   else if(m==='contents')mark=label('按原序进入')+sections()+label('版次')+volumes()
   else if(m==='advanced')mark=label('版次')+volumes()+label('局部')+buttons('unit',names.slice(0,3))+label('原序')+sections()
   else if(m==='ranges'||m==='apply')mark=label('版次')+volumes()+label('图版顺序')+sections()
   else if(m==='order')mark=buttons('order',['刊本分组','局部多在前','逆序'])+volumes()
   else if(m==='counts')mark=names.map(n=>btn(esc(n)+' <small>'+z.filter(r=>r.units.some(u=>u[0]===n)).length+'</small>','set:unit:'+n,'',n===set.unit)).join('')
   else if(miniature){
    if(m==='mix')mark=label('同时含有所选图样')
    mark+=names.slice(0,m==='mix'?4:6).map(n=>{let r=z.find(a=>a.units.some(u=>u[0]===n)),unit=r.units.find(u=>u[0]===n)
      return btn(frag(r,unit,m==='circles'?48:41,27)+esc(n),'set:'+(m==='mix'?'mix':'unit')+':'+n,'',m==='mix'?!!set.mix?.includes(n):set.unit===n)
    }).join('')
   }else if(m==='editions'||m==='dates')mark=volumes()
   else if(m==='categories')mark=options.slice(0,6).map(w=>btn(w+'　<small>'+z.filter(r=>r.title.includes(w)).length+' 幅</small>','set:word:'+w,'',set.word===w)).join('')
   else if(m==='letters')mark=act('减小','size:-1')+act('放大题签','size:1')
   else if(m==='code')mark=['ZZ-01','ZZ-11','ZZ-25'].map(n=>act(n,'example:'+n)).join('')
   else if(m==='detail')mark=volumes()+buttons('unit',names.slice(0,2))
   else if(m==='arrow')mark=['釜','火','夢','端圈'].map(w=>act(w,'example:'+w)).join('')
   else mark=buttons('word',options.slice(0,m==='tags'?12:m==='topics'?8:5))
   return '<div class="filters '+m+'">'+mark+'</div>'
  }
  const open=caller=>{
   draft={...f}
   const top='<div class="bar"><h2>检索</h2>'+act('收起','exit')+'</div>'
   panel(top+'<div class="search">'+query()+'</div><div class="panelCond"></div><div class="bar">'+act('清除','clear')+btn('查看图录','do','class="done"')+'</div><div class="panelResult"></div>',s,caller,!['left','right','sheet','edge'].includes(s))
   q('input',box).value=term;refresh()
  }
  const toggle=()=>act(['left','right','sheet','lower'].includes(s)?'筛选':'检索','toggle')
  const show=()=>'<div class="search">'+query()+(['lower','twinsbar'].includes(s)?act(s==='lower'?'筛选':'进阶','toggle'):'')+'</div>'
  const feature=()=>btn(pic(z[1])+'<span>'+z[1].title+'　'+z[1].date+'</span>','read:'+z[1].id,'class="headerplate"')
  let trigger=toggle(),initialHeader='<small>'+selectedBook+'</small>'
  if(s==='swap')trigger='<div class="bar" hidden data-swap>'+query()+act('收起','toggle')+'</div>'+trigger
  let heading='<header class="'+(s==='frost'?'frostbar':'')+'">'+(s==='back'?toggle():'')+'<div class="brand"><h2>'+(region?'地点索引':'图录')+'</h2>'+(!region&&tall()?initialHeader:'')+'</div>'+(s==='middle'?trigger:'')+'<div class="count" role="status"></div>'+(!always&&!['foot','edge','float','back','middle'].includes(s)?trigger:'')+'</header>'
  const panelButton='<div class="active"></div>'
  root.innerHTML=heading+'<div class="find '+s+'"><div class="scroll grow wrap" data-result '+(s==='frost'?'style="padding-top:82px"':'')+'>'+
    (s==='after'?feature():'')+
    (always?(s==='banner'?'<div class="banner">'+pic(z[12])+show()+'</div>':'<div class="'+(s==='center'?'center':'')+'">'+show()+'</div>'):'')+
    '<div class="inline scroll" '+(!always||s==='lower'||s==='twinsbar'?'hidden':'')+'></div>'+panelButton+
    '<div class="board '+b+'"></div></div>'+
    (['edge','float'].includes(s)?btn('检索','toggle','class="float-btn '+(s==='edge'?'edge-btn':'')+'"'):'')+
    (s==='foot'?'<div class="bar footing"><small>'+selectedBook+'</small>'+trigger+'</div>':'')+'</div>'
  const board=q('.board'),inline=q('.inline'),area=q('[data-result]')
  const pressed=()=>{
    const tags=Object.keys(f).flatMap(k=>k==='mix'?f[k].map(n=>act(n+' ×','set:mix:'+n)):act((k==='range'?ranges.find(a=>a[0]===f[k])?.[1]:f[k])+' ×','set:'+k+':'+f[k]))
    return (term&&!always?[act(term+' ×','example:')]:[]).concat(tags).join('')
  }
  const refresh=(keepFilter=false)=>{
   items=base.filter(check)
   const draftOnly=m==='apply'&&box
   if(b==='dates'||f.order==='刊本分组')items.sort((x,y)=>x.date==='明刊'?(y.date==='明刊'?0:-1):y.date==='明刊'?1:0)
   if(f.order==='逆序')items.reverse()
   if(f.order==='局部多在前')items.sort((x,y)=>y.units.length-x.units.length)
   let last='',markup=''
   for(const r of b==='fixed'?base:items){
    if(b==='dates'&&last!==r.date&&!region){last=r.date;markup+='<h2>'+esc(last)+'</h2>'}
    const no=b==='fixed'&&!items.includes(r)
    markup+=card(r,no?'dim':'',m==='arrow'?items.indexOf(r)===cursor:null,m==='counts'||m==='order'?r.units.length+' 处局部':'')
   }
   board.innerHTML=items.length?markup:err
   for(const t of all('.dim',board))t.disabled=true
   q('.count').textContent=items.length+' 件'
   q('.active').innerHTML=pressed()
   if(!keepFilter&&!inline.hidden)inline.innerHTML=reveal(f)
   if(m==='fields')for(const t of all('input[type=search]'))t.placeholder=({部件:'部件名，例如端圈',图号:'图号，例如 ZZ-10',题名:'查询题名'}[f.field]||'题名、部件或图号')
   if(box){
    if(!keepFilter)q('.panelCond',box).innerHTML=reveal(draftOnly?draft:f)
    q('.done',box).textContent=draftOnly?'应用条件':'查看 '+items.length+' 件'
    if(q('.panelResult',box)&&['full','veil','top'].includes(s))q('.panelResult',box).innerHTML='<div class="board shelf">'+items.slice(0,5).map(r=>card(r)).join('')+'</div>'
   }
  }
  const searchTerm=value=>{term=value;cursor=-1;for(const t of all('input[type=search]'))if(t.value!==term)t.value=term;refresh(true)}
  const hideSwap=()=>{q('[data-swap]').hidden=true;q('.brand').hidden=false;q('header>button').hidden=false;focus(q('header>button'))}
  escape=()=>{if(s==='swap'&&!q('[data-swap]').hidden){hideSwap();return true}if(always&&['lower','twinsbar'].includes(s)&&!inline.hidden){inline.hidden=true;focus(q('[data-k="toggle"]'));return true}return false}
  handle=(k,v,t)=>{
   if(k==='toggle'){
    if(s==='swap'){
     if(!q('[data-swap]').hidden){hideSwap();return}
     q('[data-swap]').hidden=false;q('.brand').hidden=true;q('header>button').hidden=true;focus(q('[data-swap] input'));return
    }
    if(always){inline.hidden=!inline.hidden;t.setAttribute('aria-expanded',!inline.hidden);refresh();return}
    open(t);return
   }
   if(k==='do'){if(m==='apply')f={...draft};closePanel();refresh();return}
   if(k==='size'){step=Math.max(-1,Math.min(step+Number(v),5));root.style.setProperty('--size',14+step*2+'px');return}
   if(k==='example'){
    if(m==='fields'){f.field=v==='端圈'?'部件':v==='ZZ-10'?'图号':'题名'}
    searchTerm(v);refresh();focus(q('input',box||root));return
   }
   if(k==='clear'){f={};draft={};searchTerm('');refresh();focus(q('input',box||root));return}
   if(k==='set'){
    const [name,value]=v.split(':'),filter=m==='apply'&&box?draft:f
    if(name==='mix')filter.mix=filter.mix?.includes(value)?filter.mix.filter(n=>n!==value):[...(filter.mix||[]),value]
    else if(filter[name]===value)delete filter[name];else filter[name]=value
    cursor=-1;refresh();const replacement=all('[data-k]',box||inline).find(n=>n.dataset.k===t.dataset.k)
    focus(replacement||q('input')||q('[data-k="toggle"]'))
   }
  }
  change=t=>{if(t.type==='search')searchTerm(t.value)}
  keydo=e=>{if(e.target.type!=='search'||!items.length)return
    if(e.key==='Enter'){e.preventDefault();if(box)handle('do');else read(items[Math.max(0,cursor)].id,e.target);return}
    if(m==='arrow'&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();cursor=(cursor+(e.key==='ArrowUp'?-1:1)+items.length)%items.length;all('.entry',board).forEach((n,i)=>n.setAttribute('aria-pressed',i===cursor));within(all('.entry',board)[cursor])}
  }
  refresh()
 }
 function typography(){
  let size=15,layout=b,selected=z[0].id,limit=82,j=0,ed=''
  const plus=act('−','step:-1')+act('＋','step:1'),reset=act('复位','reset')
  const choices=()=>apart('layout',[['wall','缩图'],['lines','索引'],['dates','刊年']],layout)
  const tool=()=>m==='range'?'<input type="range" min="12" max="28" value="'+size+'" aria-label="文字大小">':m==='next'?act('上一幅','next:-1')+act('下一幅','next:1'):
   ['steps','bold','thin','impact','lead'].includes(m)?act('小','step:-1')+act('大','step:1')+reset:
   ['high','low','top'].includes(m)?plus+reset:m==='switch'?apart('ed',[['','合阅'],['明刊','明刊'],['1708','1708']],ed):choices()
  let floating=['high','low','top','bottom'].includes(m)
  const sizeLabel=m==='thin'?'clamp(28px,6cqw,60px)':m==='impact'?'clamp(32px,7cqw,76px)':m==='bold'?'24px':'19px'
  root.innerHTML='<header><h2 style="font-size:'+sizeLabel+';font-weight:'+(['impact','bold'].includes(m)?600:250)+'">图录</h2><div class="'+(floating?'rail-controls '+m:'readtools')+'">'+tool()+'</div></header><div class="grow scroll wrap"><div class="board"></div></div>'
  const board=q('.board')
  const render=()=>{
   let items=ed?z.filter(r=>r.date===ed):z.slice()
   if(m==='next')items=[items[j]]
   if(layout==='dates')items.sort((x,y)=>x.date===y.date?0:x.date==='明刊'?-1:1)
   board.className='board '+layout
   let last=''
   board.innerHTML=items.map(r=>{let h='';if(layout==='dates'&&last!==r.date){last=r.date;h='<h2>'+r.date+'</h2>'}return h+card(r,'',r.id===selected,m==='next'?r.units.length+' 处局部':'')}).join('')
   const target=q('[aria-pressed=true]',board)
   if(target)within(target)
  }
  const adjust=()=>{
   root.style.setProperty('--size',size+'px');root.style.setProperty('--lead',m==='lead'?(1.4+(size-12)/22):1.5)
   if(s==='view'){root.style.setProperty('--tile',limit+'px');if(['low','top','high'].includes(m)){layout='wall';board.className='board wall'}}
  }
  adjust();render()
  handle=(k,v,t)=>{
   if(k==='step'||k==='reset'){
    size=k==='reset'?15:Math.max(11,Math.min(29,size+Number(v)*2));limit=k==='reset'?82:Math.max(42,Math.min(215,limit+Number(v)*22));adjust()
   }
   if(k==='next'){j=(j+Number(v)+z.length)%z.length;selected=z[j].id;render()}
   if(k==='ed'){ed=v;render()}
   if(k==='layout'){layout=v;render()}
   if(k==='layout'||k==='ed')all('button',t.parentElement).forEach(n=>n.setAttribute('aria-pressed',n===t))
  }
  root.addEventListener('click',e=>{const item=e.target.closest('.entry');if(item){selected=item.dataset.k.slice(5);all('.entry',board).forEach(n=>n.setAttribute('aria-pressed',n===item))}},true)
  change=t=>{if(t.type==='range'){size=+t.value;adjust()}}
 }


 function map(){
  const xy={始兴:[114.07,24.96],仁化:[113.75,25.08],吐鲁番:[89.19,42.95],咸阳:[108.71,34.33],敦煌:[94.66,40.14],成都:[104.06,30.67],巴中:[106.75,31.86],平武:[104.53,32.41],南城:[116.64,27.55]}
  const rich=m==='read'||m==='fields',zooming=['zoom','labels','restore'].includes(m)
  let city='',zoom=1,term='',age=0,category='',isGrid=false
  const areaType=['filter','pair','read','fields','list'].includes(m)
  const tools=zooming?act('−','zoom:-1')+act('＋','zoom:1'):m==='filter'?act('图录','grid'):''
  const listFirst=m==='list'
  let settings=['pair','filter','fields','labels'].includes(m)?input('地名、题名或图号'):
   m==='time'?'<input type="range" min="0" max="'+(l.length-1)+'" value="0" aria-label="选择年份"><span class="date"></span>':
   m==='theme'?['地券','真文','墓'].map(v=>act(v,'theme:'+v)).join(''):''
  root.innerHTML=header('地域图录','<div class="row">'+tools+act('复位','clear')+'</div>')+'<div class="wrap grow column">'+(settings?'<div class="search">'+settings+'</div>':'')+'<div class="strip"></div><div class="area '+(areaType?'pair':'')+'"><div class="mapbox"></div><div class="maplist grow scroll"></div></div><small class="textpad" style="padding-bottom:0">按图录地名示意　·　地点不代表流传路径</small></div>'
  const plot=q('.mapbox'),list=q('.maplist'),strip=q('.strip')
  if(listFirst)list.parentElement.prepend(list)
  const ground=(window.land60||[]).map(j=>[(j%300)*1.2-180,90-Math.floor(j/300)*1.2]).filter(([x,y])=>x>65&&x<145&&y>6&&y<60)
  function render(){
   const rows=l.filter(r=>(m!=='time'||r===l[age])&&(!category||r.title.includes(category))&&(!term||fold(r.title+' '+r.city+' '+r.id).includes(fold(term))))
   const points=unique(rows.map(r=>r.city)),marked=rows.filter(r=>!city||r.city===city)
   strip.innerHTML=points.map(v=>act(v,'city:'+v,v===city)).join('')
   if(m==='time')q('.date').textContent=l[age].date
   for(const a of all('[data-k^="theme:"]'))a.setAttribute('aria-pressed',a.dataset.k==='theme:'+category)
   let [cx,cy]=zoom>1&&city?xy[city]:[103,34]
   const w=plot.clientWidth,h=plot.clientHeight,factor=Math.min(w/42,h/27)*zoom
   const point=([x,y])=>[w/2+(x-cx)*factor,h/2-(y-cy)*factor*1.14]
   const grid=ground.map(p=>{const [x,y]=point(p);return x<0||x>w||y<0||y>h?'':'M'+x.toFixed(1)+','+y.toFixed(1)+'h.1'}).join('')
   const placed=[],pos=points.sort((a,b)=>a===city?-1:b===city?1:0).map(name=>{
    const [x,y]=point(xy[name])
    if(x<0||x>w||y<0||y>h)return null
    let cost=Infinity,best=null
    for(let xx=24;xx<w-22;xx+=5)for(let yy=14;yy<h-12;yy+=6){
     let score=Math.hypot(x-xx,y-yy)+1000*placed.filter(p=>Math.abs(p[0]-xx)<57&&Math.abs(p[1]-yy)<29).length
     if(score<cost){best=[xx,yy];cost=score}
    }
    if(!best||cost>500)return null
    placed.push(best)
    return {name,x,y,px:best[0],py:best[1]}
   }).filter(Boolean)
   plot.innerHTML='<svg aria-hidden="true"><path fill="none" stroke="#4d7396" opacity=".45" stroke-width="'+Math.max(1,Math.min(2,factor*.25))+'" stroke-linecap="round" d="'+grid+'"/>'+pos.map(t=>'<path fill="none" stroke="#87aaca77" stroke-width=".8" d="M'+t.x+','+t.y+'L'+t.px+','+t.py+'"/><circle cx="'+t.x+'" cy="'+t.y+'" r="1.85" fill="#bfd9f8"/>').join('')+'</svg>'+pos.map(t=>btn(m==='labels'&&zoom===1?'':t.name,'city:'+t.name,'class="place" style="left:'+t.px+'px;top:'+t.py+'px" aria-label="'+t.name+'"',city===t.name)).join('')
   list.innerHTML=marked.length?marked.map(r=>card(r,'',null,rich?r.id:'')).join(''):err
   plot.hidden=isGrid
   if(isGrid)list.innerHTML='<div class="board grid">'+list.innerHTML+'</div>'
  }
  handle=(k,v,t)=>{
   if(k==='city'){city=city===v?'':v;if(zooming||listFirst)zoom=city?2:1}
   if(k==='theme'){category=category===v?'':v;city=''}
   if(k==='zoom')zoom=Math.max(1,Math.min(5,zoom+Number(v)))
   if(k==='grid'){isGrid=!isGrid;t.textContent=isGrid?'位置':'图录'}
   if(k==='clear'){city=term=category='';age=0;zoom=1;if(isGrid){isGrid=false;q('[data-k=grid]').textContent='图录'}if(q('input'))q('input').value=m==='time'?0:''}
   render()
   if(k==='city')focus(all('[data-k^="city:"]').find(t=>t.dataset.k==='city:'+v))
  }
  change=t=>{if(m==='time')age=+t.value;else term=t.value;city='';render()}
  resize=render;render()
 }
 function chart(){
  let scale=1,category='',chosen='',city=false,folded=m==='graph',openSide=true
  const bars=m==='bars'||m==='graph',stack=m==='stack'||m==='towers',range=m==='range'
  const tools=m==='theme'?['真文','地券','墓'].map(v=>act(v,'theme:'+v)).join(''):m==='axis'?act('按地区','axis'):m==='side'?act('收起条目','side'):m==='graph'?act('展开分布','fold'):stack?act('−','scale:-1')+act('＋','scale:1'):act('全部','reset')
  root.innerHTML=header('纪年','<div class="row">'+tools+'</div>')+'<div class="wrap grow column"><div class="lite line">图录纪年　·　约年沿用原著录</div><div class="area '+(m==='side'?'pair':'')+'"><div class="axis '+(bars?'bars':'')+'"></div><div class="maplist scroll"></div></div></div>'
  const axis=q('.axis'),list=q('.maplist')
  let pan=null
  axis.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')pan=[e.clientX,axis.scrollLeft,e.pointerId]})
  axis.addEventListener('pointermove',e=>{if(pan&&e.buttons&&Math.abs(e.clientX-pan[0])>5){axis.setPointerCapture(pan[2]);axis.scrollLeft=pan[1]+pan[0]-e.clientX}})
  for(const evt of ['pointerup','pointercancel','lostpointercapture'])axis.addEventListener(evt,()=>pan=null)
  axis.addEventListener('wheel',e=>{if(!stack||Math.abs(e.deltaY)<10)return;e.preventDefault();zoom(e.deltaY<0?1:-1)}, {passive:false})
  const zoom=step=>{
   const a=(axis.scrollLeft+axis.clientWidth/2)/axis.scrollWidth
   scale=Math.max(.65,Math.min(2.6,scale+step*.22));axis.style.setProperty('--w',Math.round(82*scale)+'px');axis.style.setProperty('--h',Math.round(62*scale)+'px')
   axis.scrollLeft=a*axis.scrollWidth-axis.clientWidth/2
  }
  function render(){
   const buckets={}
   for(const r of l){
    if(category&&!r.title.includes(category))continue
    const k=city?r.city:range||bars||m==='towers'?(Math.ceil(r.yearN/100)+' 世纪'):r.date
    ;(buckets[k]||=[]).push(r)
   }
   const labels=unique(l.map(r=>city?r.city:range||bars||m==='towers'?Math.ceil(r.yearN/100)+' 世纪':r.date)).filter(k=>buckets[k])
   axis.innerHTML=labels.map(k=>{
    const items=buckets[k],on=k===chosen
    let size=m==='towers'&&on?'style="min-width:145px"':''
    let stackBody=items.map(r=>card(r,on?'marked':'')).join('')
    if(m==='towers'&&!on)stackBody=btn(items.length+' 件','period:'+k)
    const line=bars?btn(items.length,'period:'+k,'class="stick" style="height:'+Math.min(28,items.length*7)+'cqh"',on):'<div class="tower '+(d.textOnly?'wraptext':'')+'">'+stackBody+'</div>'
    return '<section '+size+' class="'+(m==='rail'?'rail':'')+'">'+line+btn(k,'period:'+k,'class="tick"',on)+'</section>'
   }).join('')
   const items=buckets[chosen]||labels.flatMap(k=>buckets[k])
   axis.hidden=folded;list.hidden=!openSide||m==='rail';list.innerHTML=items.map(r=>card(r,'',null,r.id)).join('')
   if(stack)list.style.flex='.62'
   if(m==='theme')for(const t of all('header button'))t.setAttribute('aria-pressed',t.dataset.k==='theme:'+category)
  }
  handle=(k,v,t)=>{
   if(k==='period')chosen=chosen===v?'':v
   if(k==='theme'){chosen='';category=category===v?'':v}
   if(k==='axis'){chosen='';city=!city;t.textContent=city?'按年代':'按地区'}
   if(k==='scale'){zoom(+v);return}
   if(k==='reset'){chosen='';axis.scrollLeft=0}
   if(k==='fold'){folded=!folded;t.textContent=folded?'展开分布':'收起分布'}
   if(k==='side'){openSide=!openSide;t.textContent=openSide?'收起条目':'展开条目'}
   render()
   if(k==='period'){const tick=all('.tick').find(t=>t.dataset.k==='period:'+v);focus(tick);within(tick)}
  }
  render()
 }


 function graph(){
  const sequence=['nearby','order','id','tiles','hover','zoom','drill','approach','stars','tree','levels'].includes(m)
  const round=['spoke','fan','groups','pack'].includes(m)
  const searching=['lookup','approach'].includes(m)
  const precision=['tree','levels','zoom','drill','approach'].includes(m)
  const direct=['steps','pieces','similarity','spoke','edges','evidence','groups','neighbors','lookup'].includes(m)
  const dense=['tiles','hover','stars'].includes(m)
  let target=z[0],dim=0,depth=1,scale=1,term='',example=0
  const examples=['两道端圈长横','左列横画','下端相向回折']
  const nearby=()=>z.filter(r=>Math.abs(r.n-target.n)<=3)
  const relation=()=>target.units[example]?.[0]||target.units[0][0]
  const options=()=>m==='steps'?apart('depth',[['1','直接'],['2','再一层']],String(depth)):
   m==='spoke'?examples.map((w,i)=>act(w,'example:'+i,i===example)).join(''):
   ['similarity','edges','sort'].includes(m)?apart('dim',[['0',m==='sort'?'刊本':'原序'],['1','部件题签']],String(dim)):
   m==='order'?act('前件','near:-1')+act('后件','near:1'):
   precision?act('退远','zoom:-1')+act('移近','zoom:1'):
   m==='pieces'?target.units.map((u,i)=>act(u[0],'piece:'+i,i===example)).join(''):
   m==='fan'?apart('dim',[['0','明刊'],['1','1708']],String(dim)):
   m==='evidence'?act(relation(),'piece:'+((example+1)%target.units.length)):''
  root.innerHTML=header(direct?'图形索引':'镇宅灵符',act('复位','reset'))+'<div class="wrap grow column network">'+(searching?'<div class="search">'+input('查题名，如「鬼」')+'</div>':'')+'<div class="strip"></div><div class="net"></div><div class="bar"><div><div class="name"></div><small class="id"></small></div>'+act('细读','open')+'</div><div class="note"></div></div>'
  const plot=q('.net'),tools=q('.strip'),note=q('.note')
  let list=[],seen=new Map(),relation2=new Set()
  const name=r=>{q('.name').textContent=r.title+'　'+r.date;q('.id').textContent=r.id}
  function render(){
   const w=plot.clientWidth,h=plot.clientHeight
   if(!w||!h)return
   const basis=m==='spoke'?examples[example]:relation()
   const same=r=>r.units.some(u=>u[0]===basis)
   const tie=r=>r.n===target.n
   const first=direct&&!(dim===0&&['edges','similarity'].includes(m))
   const edgeOne=z.filter(same),more=unique(edgeOne.flatMap(r=>r.units.map(u=>u[0])))
   relation2.clear()
   if(m==='steps'&&depth===2){
    relation2=new Set(z.filter(r=>!same(r)&&r.units.some(u=>more.includes(u[0]))))
    list=edgeOne.slice(0,5).concat([...relation2].slice(0,5))
   }else if(first)list=edgeOne.slice(0,14)
   else if(m==='fan')list=z.filter(r=>r.date===(dim?'1708':'明刊')).slice(0,9)
   else if(m==='pack')list=z.slice(0,14)
   else if(sequence&&!dense)list=nearby()
   else list=z.slice(0,dense?96:18)
   if(searching&&term)list=z.filter(r=>fold(r.title+' '+r.id).includes(fold(term))).slice(0,14)
   if(m==='sort'&&dim)list.sort((x,y)=>x.units[0][0].localeCompare(y.units[0][0]))
   if(m==='sort'&&!dim)list.sort((x,y)=>x.date===y.date?0:x.date==='明刊'?-1:1)
   if(!list.includes(target)&&!(searching&&term)&&m!=='fan')list.unshift(target)
   if(m==='neighbors')list=[target,...list.filter(r=>r!==target)]
   if(!list.includes(target)&&list.length)target=list[0]
   tools.innerHTML=options();tools.hidden=!tools.children.length;name(target)
   note.textContent=first?'依局部题签「'+basis+'」关联，未判同源。':m==='pack'||m==='fan'?'按刊本分区。':m==='sort'?'按'+(dim?'首处部件题签':'刊本')+'排列。':m==='id'?'图录编号　'+target.id:m==='levels'&&scale<1.5?'移近后显示题名与邻接。':'按原图序位排列。'
   q('[data-k="open"]').disabled=!list.length
   if(!list.length){plot.innerHTML='<p class="pad">未找到相应图版</p>';seen.clear();return}
   const n=list.length,col=Math.ceil(Math.sqrt(n*w/h*.77)),rows=Math.ceil(n/col),cw=w/col,ch=h/rows
   const pos=new Map(),live=new Set(),quarter=round&&['pack','groups'].includes(m)
   if(!q('svg',plot))plot.innerHTML='<svg aria-hidden="true"></svg>'
   list.forEach((r,i)=>{
    let x=(i%col+.5)*cw,y=(Math.floor(i/col)+.5)*ch,sz=Math.min(cw*.78,ch*.63,dense?58:88)
    if(round||['neighbors','steps','evidence','pieces'].includes(m)){
     const left=quarter&&r.date==='明刊',arr=quarter?list.filter(t=>t.date===r.date):list
     const ix=arr.indexOf(r),count=arr.length,mid=!round&&r===target
     let a=m==='fan'?Math.PI*(1+ix/Math.max(1,count-1)):2*Math.PI*(ix-(round?0:1))/Math.max(1,count-(round?0:1))
     const rx=quarter?w*.17:w*.4,ry=h*(m==='fan'?.6:.34),centre=quarter?w*(left?.255:.745):w/2
     x=mid?w/2:centre+rx*Math.cos(a);y=mid?h/2:h*(m==='fan'?.82:.48)+ry*Math.sin(a)
     sz=mid?Math.min(h*.3,w*.2):Math.min(w*.118,h*.22,Math.min(rx,ry)*(m==='fan'?2.4:4)/count,60)
    }
    if(m==='stars'){x+=(Math.sin(i*2.22)*cw*.18);y+=Math.cos(i*1.37)*ch*.18}
    if(precision&&scale>1){
     const index=list.indexOf(target),tx=(index%col+.5)*cw,ty=(Math.floor(index/col)+.5)*ch
     x=w/2+(x-tx)*scale;y=h/2+(y-ty)*scale;sz*=scale
    }
    pos.set(r,[x,y]);live.add(r.id)
    let t=seen.get(r.id)
    if(!t){
     t=document.createElement('button');t.dataset.k='node:'+r.id;t.title=r.title+'　'+r.date;t.className='vertex'
     t.innerHTML=pic(r)+'<span>'+esc(r.title)+'</span>';plot.append(t);seen.set(r.id,t)
    }
    t.classList.toggle('dust',m==='stars'&&r!==target)
    const size=Math.max(8,Math.min(h*.66,sz*(m==='stars'&&r!==target?.39:1)))
    const hit=x>=0&&x<=w&&y>=0&&y<=h
    Object.assign(t.style,{left:x+'px',top:y+'px',width:size+'px',height:size*1.2+'px',opacity:!hit?'0':relation2.has(r)?'.43':'1'})
    t.disabled=!hit;t.setAttribute('aria-pressed',r===target)
    q('span',t).hidden=dense||quarter||round||sz<44||m==='levels'&&scale<1.5||h<204
   })
   for(const [id,node]of seen)if(!live.has(id)){node.remove();seen.delete(id)}
   const center=pos.get(target)
   const lines=first||m==='levels'&&scale>1||m==='edges'
   q('svg',plot).innerHTML=lines&&center?list.filter(r=>r!==target&&!relation2.has(r)&&(first?same(r):tie(r))).map(r=>'<path stroke="#98c9ff66" stroke-width=".8" d="M'+center.join(' ')+'L'+pos.get(r).join(' ')+'"/>').join(''):''
   for(const n of all('.netbadge,.info',plot))n.remove()
   if(quarter)plot.insertAdjacentHTML('beforeend','<small class="netbadge" style="left:5%">明刊</small><small class="netbadge" style="right:5%">1708</small>')
   if(m==='spoke')plot.insertAdjacentHTML('beforeend','<div class="info">'+basis+'<br>'+edgeOne.length+' 幅</div>')
  }
  handle=(k,v,t)=>{
   if(k==='open'){read(target.id,t);return}
   if(k==='node'){
    target=get(v);if(m!=='spoke')example=0
    if(['drill','tree','approach'].includes(m))scale=1.72
    if(m==='id'){name(target);note.textContent='图录编号　'+target.id}
   }
   if(k==='dim')dim=+v
   if(k==='depth')depth=+v
   if(k==='piece'||k==='example'){example=+v;if(k==='example')target=z.find(r=>r.units.some(u=>u[0]===examples[example]))}
   if(k==='zoom')scale=Math.max(1,Math.min(2.6,scale+.6*Number(v)))
   if(k==='near')target=z[Math.max(0,Math.min(z.length-1,z.indexOf(target)+Number(v)*2))]
   if(k==='reset'){target=z[0];scale=depth=1;term='';if(q('input'))q('input').value='';dim=example=0}
   render()
   if(k==='node')focus(seen.get(v));else if(!t.isConnected)focus(all('button',tools).find(x=>x.dataset.k===k+':'+v))
  }
  if(m==='hover')hover=(k,v)=>{if(k==='node'){target=get(v);name(target);for(const [id,t] of seen)t.setAttribute('aria-pressed',id===v)}}
  change=t=>{term=t.value.trim();scale=m==='approach'&&term?1.72:1;render()}
  resize=render;render()
 }
 const launch={graph,chart,map,type:typography,view:typography}[s]||search
 host.dataset.tech=old.title;host.dataset.hint=old.hint;host.dataset.change=old.change
 launch();observer=new ResizeObserver(()=>{if(view)piece(unitNo);else resize()});observer.observe(container)
 return ()=>{abort.abort();observer.disconnect();container.remove()}
}
build.ids=Object.keys(spec);build.meta=meta;window.find93=build
})()

