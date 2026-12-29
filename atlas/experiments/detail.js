/* Codex · 2026-12-30 · 符图志 | 单符与局部
   Explicit stage, primary operation and reading layer chosen from each observation.
   ZZ crops use their own original image geometry; no inferred strokes. */
(()=>{
'use strict';
const catalog=`
d006 chord dial index 越界弧段与合圆
d007 epicycle dial parts 偏心轮与连动局部
2 lead parts credit 大题与图像组
3 glow open notes 星点间的题名
4 parallel twin captions 双图各自署题
5 right expand record 题录下展开图注
6 lead open notes 长符旁留题
7 study play chapters 分节导读
8 right full cite 收起资料阅图
9 sky zoom notes 暗场边角缩放
13 prose parts notes 窄栏图文连读
14 pointer pins notes 画外索引
15 lead source steps 图解回到原版
16 left chapter record 常驻章节
17 parallel next steps 流程连读
18 banner tabs list 原图与目录页签
19 prose chapter numbered 依次展开考注
20 prose open roll 逐图跟随位置码
21 left expand chapters 对分专题
22 right select roll 按位置检阅
23 centered parts roll 三列分图
24 glow zoom intro 暗场近观
25 pointer wire notes 顺引线定位
26 banner chapter steps 由题录至局部
27 banner versions record 双本换读
28 unequal equal captions 双本等高对照
29 left drawer chapters 类目缩起
30 right tabs record 版本与观察分读
31 study next steps 分图回到总图
32 banner drawer credit 图下节名
33 lead drawer notes 贴图章节栏
34 banner menu notes 图上独立目录
35 right pins roll 题名旁的局部列
36 glow source record 封面进入原版
38 prose sticky numbered 滚动章节
39 left source credit 书名下溯源
40 parallel twin matrix 对照字段
41 study parts notes 细读窄栏
42 pedestal count record 越过图文边缘
43 sky source path 图外路径
45 glow menu path 切到篇内目录
46 centered reveal cite 轻触横排类目
48 glow chapter matrix 片名下读图录
49 sky next intro 低照度渐进释图
50 parallel linked captions 同步对读
51 glow expand credit 深空转入题录
52 banner focus intro 由全貌到特写
53 centered play intro 独立试阅
54 right versions fold 异本与折页
55 right parts notes 整图不动换释读
56 banner expand chapters 通栏拆读
57 sky open intro 题名下的引言
59 study parts strip 薄栏分图选读
60 study parts metrics 局部尺幅
61 centered open intro 居中单入口
63 study chapter cite 文献紧邻图版
64 banner index record 由图退回原位
65 book page record 双页进度
66 right parts strip 整图与分层细图
67 tools zoom notes 立排放大镜
68 right zoom cite 图标与短名
69 glow index captions 暗角图录
70 sky tabs matrix 图下明细表
71 banner reveal credit 图下分列标目
72 centered tabs intro 平行入口
73 parallel versions strip 双幅下方横览
74 glow versions captions 从暗景挑版本
75 paper source intro 从暗底进入原纸
76 sky expand record 让出图面
77 centered sticky notes 轻导航随读
78 centered play matrix 自行巡读与数据
79 parallel frame record 选定版面再看工具
80 centered side captions 两翼翻到局部
81 tools full chapters 图下切换探索
82 centered versions captions 总题下切两本
83 centered count captions 总图与分幅
84 single index list 单幅与纵目
85 single open credit 带系列名入图
86 left search list 按原题查图
87 left next matrix 小栏与大图
88 right reveal list 资料与探索
89 left source notes 从著录开图
90 right select metrics 编号与位置信息
91 right tabs metrics 影像与尺寸分签
92 surround zoom metrics 图中列与两侧资料
93 right full metrics 取样像素
94 tools full matrix 右缘工具与出处
95 prose expand record 分开纪年与判读
96 book versions credit 保留跨幅题录
97 banner pins notes 题头下读图中方位
98 right index cite 分类回图
99 left full captions 原位遮罩
100 pedestal index captions 按原比例返目
101 centered side record 双翼翻整图
102 left zoom path 长幅放大
103 left parts strip 矩形图窗与横带
104 centered menu list 中轴目录
105 study expand captions 对读与资料展开
106 banner count record 图序与题录
107 centered index credit 另列同书图幅
108 right parts credit 题签旁调局部
109 left sticky chapters 窄栏与顶章
110 centered reveal matrix 图下分读尺寸
112 left zoom list 主图下联读
113 left tabs cite 记录号引文
114 prose open strip 由题记进入图组
115 banner reveal chapters 分题解图
116 prose source roll 窄栏展开整图
117 prose next record 随图三行题录
118 left sticky roll 题名定住图像流动
119 centered play credit 图下停播与序号
120 banner full credit 上半屏独幅
121 banner sticky intro 常驻主操作
122 banner play path 题头与播放分层
123 banner tabs path 书名轨迹
124 lead chapter notes 特写边的分节
125 study parts swatch 局部实样挑选
126 pedestal full metrics 图面下资料带
127 paper focus roll 放大到局部
128 right versions strip 异本与横览
129 banner next roll 纵列分幅推进
130 left play list 目录点读
131 lead expand intro 从短题到长注
132 centered chapter cite 解说与查阅
133 right parts swatch 主图下横预览
134 right select swatch 部件与说明异位
135 parallel parts swatch 双本换局部
136 right versions list 异本旁同卷小图
137 lead next roll 单幅到图组
138 right side notes 侧翻分图
139 lead expand notes 窄题与后注
140 right select list 选件同步题录
141 rail parts record 竖排图带
142 right reveal swatch 一轴细目
143 single side metrics 全屏图序
661 medallions parts captions 圆窗纹样
662 study open steps 整图与局部并读
663 glow open list 展场进入图录
664 sky parts captions 横笔全长
665 paper index credit 保留原件空隙
666 study versions captions 纹样和全貌
667 left index roll 从图组选择单件
668 crop chapter record 局部横幅
669 glow full path 满幅环境
670 book index metrics 同书图幅比例
671 parallel index captions 列式对读
672 sky focus swatch 轮廓显隐
673 parallel full list 双图中的单件
674 right open intro 图旁独立题名
675 right sticky notes 原图与说明分滚
676 banner tabs cite 同级查阅入口
677 prose select matrix 图外查部位
679 single expand record 原位退回
682 single index roll 原位返回图带
683 paper index list 纸本目录
684 banner index swatch 横向图目
685 right versions cite 每版自带出处
686 prose play notes 跟随图注导读
687 left drawer record 目录与概要并置
688 sky index metrics 从图目查尺幅
691 study reveal notes 分读观察与限制
692 rail source cite 保留原位号
693 study open cite 解释边界先行
694 centered index matrix 图目与字段
695 rail count list 章节与总目联动
696 centered select cite 图位与材料分类
x0073 remote pad captions 双区指向
x0119 bridge trace notes 从两端到中段
x0121 desk reflow captions 固定主图重排
x0122 left search chapters 页边搜索
x0129 pointer play notes 自选导览停靠
x0131 prose pins phrase 图注回指
x0137 parallel linked notes 异本图形并读
x0138 crop search list 从局部返回原图
x0143 study pins phrase 图引出题记
x0154 study index swatch 保留对照位
x0158 tree branch steps 全图分层展开
x0159 tree branch captions 成组部件
x0224 spiral dial credit 题名绕弧展开
x0226 orbital dial notes 随刻度移读`;
const layout={
lead:'左题右图，窄屏移至图下',glow:'主图悬在星空前',parallel:'并排保留两个版本',right:'图在左，说明在右',left:'题录与图像分列',study:'整图与局部并置',sky:'标题下留出完整图场',prose:'图文沿窄栏纵向排列',pointer:'沿图边标出位置',banner:'图版横跨题头',centered:'主图上下安排题录和选项',unequal:'两个版本分别署题',pedestal:'整图跨过图文交界',paper:'保留原纸的明暗',tools:'工具停在图外',book:'整图成对排开',single:'放大单幅，题签留在下沿',surround:'资料分列图版两侧',rail:'分图沿图侧排列',medallions:'局部嵌入圆窗',crop:'从局部开始读图',remote:'触控区控制上方选位',bridge:'两版整图之间插入局部',desk:'原图固定在取样桌中央',tree:'以图版为根逐层显示局部',chord:'局部随圆弧从画外靠近',epicycle:'偏心圆的端点标出选区',spiral:'局部沿弧段展开',orbital:'由内向外排列图位刻度'};
const ops={
parts:'点分图切换局部',dial:'拖动轨道，或点弧上的刻度',open:'点图进入细读，再点收起',twin:'点任一版，再对照另一版',expand:'展开图注，点图察看细部',play:'开始巡读，点分图可停靠',full:'点图放大，再用加减调节',zoom:'试用缩放，放大后拖动图像',pins:'点图外部位名，原处随之标出',source:'打开原图，回到图版原处',chapter:'选节名，切换下方的图文',next:'点下一处，跟随局部移动',tabs:'在图下切换资料页签',select:'打开下拉项选择图位',wire:'点中部位，沿线找到右侧图注',versions:'选版本，对照题名和图像',equal:'交替试用等高和分级陈列',drawer:'展开目录，跳到所选分图',menu:'展开目录，点题名查阅',sticky:'切换章节，上下滑动阅读',count:'点前后键，在总图与分幅间翻阅',reveal:'切换小标题，复点合起',focus:'点分图，让镜头移到细笔',index:'打开图目，选图后可原位返回',linked:'点局部，同步查看两版',page:'拖动进度，或用前后键翻页',frame:'点选整图，再放大当前版本',side:'点图两侧翻阅，或用方向键',search:'检索图名或局部，点选结果',pad:'在下方滑动，或点部位名',trace:'指定两端版本，点图展开对应部位',reflow:'选定局部，观察周边异本的排序',branch:'点总图展开，选择下层局部'};
const panels={index:'图位顺序',parts:'局部题名',credit:'书名与题签',notes:'图注',captions:'分幅图注',record:'题录与观察',chapters:'分节资料',cite:'图版出处',path:'分层题名',list:'同书目录',steps:'局部与整图',numbered:'图序注解',roll:'纵向分图',intro:'简要图说',matrix:'对读表',fold:'折叠资料',strip:'横滑分图',metrics:'图像尺寸',swatch:'局部小样',phrase:'图位词'};
const meta={},spec={};
for(const row of catalog.trim().split('\n')){
 const [ref,stage,op,layer,title]=row.split(' '),id=/^\d/.test(ref)?'u'+ref.padStart(4,'0'):ref;
 const key=[stage,op,layer].join('-');
 meta[id]={title,hint:ops[op]+'。',change:layout[stage]+'，搭配'+panels[layer]+'。',key,place:'单符与局部'};
 spec[id]={stage,op,layer,title};
}
const css=`
:host{display:block;position:absolute;inset:0;background:#0a1019;color:#ebeff6;container:reader / size;isolation:isolate;font:300 14px/1.55 "Helvetica Neue","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;letter-spacing:.025em;-webkit-font-smoothing:antialiased;--muted:#a5b3c5;--bright:#b9e0ff;--rule:rgba(174,203,237,.18)}
*{box-sizing:border-box;min-width:0}button,input,select{font:inherit;letter-spacing:inherit;color:inherit}button,select{border:0;background:none;cursor:pointer;touch-action:manipulation;padding:7px 11px;min-height:40px;transition:background .24s,color .24s,border-color .24s;border-radius:22px}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--bright);outline-offset:-2px}button:hover,select:hover,button[aria-pressed=true]{color:#fff;background:#aac9f01a}button[aria-pressed=true]{box-shadow:inset 0 0 0 1px #a7ceff57}button:disabled{opacity:.4}button:active{background:#b4ddff30}h1,h2,p,figure{margin:0}h1,h2,strong{font-weight:300}h1{font-size:clamp(21px,3.8cqw,35px);line-height:1.4;letter-spacing:.11em;text-wrap:balance;overflow-wrap:anywhere}h2{font-size:17px;line-height:1.55;letter-spacing:.05em}small,figcaption{font-size:12px;color:var(--muted);line-height:1.55;font-variant-numeric:tabular-nums}p{font-size:14px;line-height:1.88;color:#c2ccdb;text-wrap:pretty}small{display:block}svg{display:block;width:100%;height:100%;overflow:hidden}svg image{pointer-events:none}button svg{pointer-events:none}img{pointer-events:none}svg.ink{filter:grayscale(1) invert(1) brightness(1.06) contrast(1.18);mix-blend-mode:screen}
.read{overflow:auto;overscroll-behavior:contain;height:100%;scrollbar-width:thin;scrollbar-color:#62738980 transparent;padding:clamp(12px,3cqw,34px);--art:min(56cqh,510px);background:radial-gradient(ellipse 68% 54% at 50% 12%,#1b2839a3,transparent),#090f18}
.shell{margin:auto;display:grid;align-items:center;grid-template-columns:minmax(0,1fr);gap:18px;max-width:1050px}.art{display:flex;flex-direction:column;gap:10px}.top{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:40px}.top>small{letter-spacing:.1em}.top>button{white-space:nowrap}article{display:flex;flex-direction:column;gap:15px;max-height:82cqh;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#62738980 transparent;padding:2px 0 8px}.introgroup{display:grid;gap:9px}.introgroup small:first-child{letter-spacing:.14em}.stage{height:clamp(155px,var(--art),660px);position:relative;isolation:isolate;display:flex;align-items:stretch;justify-content:center;gap:clamp(6px,1.6cqw,24px);overflow:hidden}.stage>figure{display:flex;align-items:stretch;justify-content:center;flex:1;position:relative;min-height:0;flex-direction:column;gap:6px}.stage>figure figcaption{text-align:center;padding:0 7px}.plate{min-height:0;flex:1;display:flex;align-items:stretch;justify-content:center;background:transparent;position:relative;width:100%;overflow:hidden;padding:4px;border-radius:2px;isolation:isolate}.read:not(.paper) .plate,.overlay .plate{mix-blend-mode:screen}.plate:hover{background:#bec8db08}.plate>svg{height:auto;min-height:0;min-width:0;flex:auto;object-fit:contain}.stage .plate[aria-pressed=true]{border-radius:2px}.stage .detailpane{flex:.84;align-self:center;max-height:74%;height:64%;padding:12px 2px;background:linear-gradient(135deg,#badaff0b,#a5c1e603);border-block:1px solid var(--rule)}.stage .detailpane svg{max-width:100%}
.bar,.tabs,.stepper,.choices{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px}.bar{font-size:13px}.tabs,.stepper{min-height:44px;gap:3px;justify-content:flex-start;font-size:13px}.tabs{border-bottom:1px solid var(--rule)}.tabs button,.tabs button[aria-pressed=true]{border-radius:0;box-shadow:none;font-size:13px}.tabs button[aria-pressed=true]{box-shadow:inset 0 -1px 0 var(--bright);background:none;color:var(--bright)}.stepper{justify-content:space-between}.stepper button,.round{border-radius:99px;border:1px solid var(--rule);display:grid;place-items:center;min-width:40px;white-space:nowrap}.stepper small{text-align:center;flex:1}.stepper svg,.flanks svg,.round svg{width:16px;height:16px}.flanks{position:absolute;display:flex;align-items:center;justify-content:space-between;left:1%;right:1%;inset-block:0;pointer-events:none;z-index:2}.flanks button{pointer-events:auto;background:#0d1724a6}.flanks+figure{margin:0 37px}.bar>.focus,.focus{border:1px solid #b5dcff64;padding-inline:17px;background:#b6dcff0a}
.rack{display:flex;align-items:stretch;gap:7px;overflow:auto;scroll-snap-type:x proximity;padding:4px 1px;scrollbar-width:thin;scrollbar-color:#63788d70 transparent;max-width:100%;margin-inline:auto}.rack .thumb{flex:1 0 66px;max-width:108px}.thumb{padding:7px;display:grid;gap:6px;grid-template-rows:48px auto;text-align:center;scroll-snap-align:center;border-radius:9px;background:#bedfff07}.thumb small{font-size:11.5px;line-height:1.4;text-wrap:balance}.thumb[aria-pressed=true] small{color:#e9f3ff}.thumb .ink{max-width:100%;max-height:100%}.row{display:flex;gap:12px;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--rule)}.row small{flex-shrink:0}.row>span{font-size:13px;text-align:right;overflow-wrap:anywhere}.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(90px,100%),1fr));gap:8px}.tiles .thumb{grid-template-rows:84px auto}.column{display:grid;gap:12px}.column .thumb{grid-template-rows:96px auto;align-items:center}.column .thumb small{text-align:left}.spread{display:grid;gap:8px}.spread button,.column .label{text-align:left;font-size:13px;min-height:42px}.spread button{padding:7px 10px;display:flex;align-items:center;gap:8px;justify-content:space-between;line-height:1.4;border-radius:8px}.spread button small{margin-left:auto}.wirewrap{flex:1;display:grid;place-items:center}.wirewrap .wireTarget{padding:6px 8px;border-radius:8px;max-width:100%;min-width:70%;background:#91c4e20a}.wireTarget svg{height:62px;width:100%}.wirewrap button{padding:6px 8px;line-height:1.45;text-align:left;font-size:13px;color:var(--bright)}
input[type=range]{accent-color:var(--bright);height:28px;max-width:100%}select,input[type=search]{background:#121d2b;border:1px solid var(--rule);padding:8px 13px;width:100%;border-radius:18px;font-size:16px;color:#e8f0f9}select{font-size:14px}input::placeholder{color:#91a0b2}details{display:block;border-bottom:1px solid var(--rule);padding:8px 0}summary{cursor:pointer;min-height:34px}summary::marker{color:var(--muted)}.rule{height:1px;background:var(--rule);margin-block:7px}.section{display:grid;gap:11px}.section h2{font-size:16px}.num{font-feature-settings:"tnum";font-variant-numeric:tabular-nums}
.lead .introgroup h1,.glow h1{font-size:clamp(28px,5.6cqw,50px)}.lead .stage{padding-block:6cqh}.banner .stage{background:linear-gradient(135deg,#e2ebff07,#aecceb03);border-block:1px solid var(--rule);padding:13px}.banner article,.pedestal article,.glow article,.sky article,.centered article,.single article{max-width:620px;width:100%;margin:auto}.banner .introgroup,.pedestal .introgroup{grid-template-columns:1fr auto;align-items:baseline}.banner .introgroup small:first-child,.pedestal .introgroup small:first-child{grid-column:1/-1}.glow,.sky{background:linear-gradient(to bottom,rgba(6,12,24,.45),#090e17 95%),url('sky.jpg') center/cover}.glow .stage{background:radial-gradient(ellipse closest-side,#8da8db1a,transparent);--art:55cqh}.glow .plate{animation:rise .8s backwards}.sky{background:radial-gradient(ellipse at top,#132338,#080c13 70%)}.sky .top{justify-content:center}.sky .stage{padding:8px 0 12px}.pedestal{background:linear-gradient(to bottom,#182330 0 48%,#0d121b 48%)}.paper{background:linear-gradient(145deg,#dddddf,#fafafa 58%,#d5d9df);color:#202735;--rule:#17293d35;--muted:#485465;--bright:#103865}.paper p{color:#303f4f}.paper .ink{filter:grayscale(1);mix-blend-mode:multiply}.paper button:hover,.paper button[aria-pressed=true]{color:#101927;background:#19355212;box-shadow:inset 0 0 0 1px #18294354}.prose .shell{max-width:430px}.prose .stage{--art:43cqh}.prose article,.sticky article{overflow:visible;max-height:none}.prose .column .thumb{background:none;grid-template-rows:128px auto}.centered .introgroup,.centered .section,.single .introgroup{text-align:center}.centered .tabs{justify-content:center}.single .stage{--art:63cqh}.unequal .stage>figure:first-child{height:68%;align-self:center}.unequal .stage.equal>figure{height:100%}.unequal .stage>figure{transition:height .42s}.book .stage{gap:1px;background:linear-gradient(90deg,transparent 49.85%,var(--rule) 50%,transparent 50.15%);padding:5px}.tools .stage{padding-right:41px}.toolrail{position:absolute;right:0;display:flex;flex-direction:column;gap:8px;inset-block:0;justify-content:center}.toolrail button{padding:6px;min-width:40px;border:1px solid var(--rule);font-size:13px}.surround .sideinfo{flex:0 0 18%;align-self:center}.surround .sideinfo .row{display:grid;gap:2px}.surround .sideinfo .row span{text-align:left}.plate.zoomer{touch-action:none;cursor:grab}.plate.zoomer:active{cursor:grabbing}.plate.zoomer>svg{transform-origin:center;transition:transform .32s}.plate.drag>svg{transition:none}.overlay{position:absolute;inset:0;z-index:10;background:rgba(6,10,17,.97);display:grid;grid-template-rows:auto 1fr auto;padding:14px;gap:10px;overflow:hidden;color:#e1e6ed;--muted:#a5b3c5;--bright:#b9e0ff;--rule:rgba(174,203,237,.22)}.overlay>.stage{height:100%;min-height:0}.overlay .ink{filter:grayscale(1) invert(1) brightness(1.06) contrast(1.18);mix-blend-mode:screen}.overlay .catalogue{overflow:auto;scrollbar-width:thin}.catalogue .tiles{grid-template-columns:repeat(auto-fit,minmax(100px,1fr));align-content:start}.catalogue .tiles .thumb{grid-template-rows:125px auto}.search{display:grid;gap:8px}.results{max-height:34cqh;overflow:auto;display:grid;gap:4px}.results button{text-align:left;border-bottom:1px solid var(--rule);border-radius:0}.results svg{width:44px;height:35px;flex:0 0 44px}.results button{display:flex;gap:12px;align-items:center;font-size:13px}.schedule{position:sticky;top:0;z-index:5;background:#0d1622ed;backdrop-filter:blur(9px);padding-inline:7px;margin-bottom:6px}.read.sticky{padding-top:0}.read.sticky .top{display:none}.read.sticky .column button{grid-template-rows:160px auto}.read.sticky .column{gap:30px}.pad{position:relative;background:linear-gradient(110deg,#b3d8fd15,#b3d8fd03);color:var(--muted);height:95px;touch-action:none;cursor:crosshair;border:1px solid var(--rule);border-radius:12px;display:grid;place-items:center;font-size:13px;overflow:hidden}.pad i{width:18px;height:18px;border:1px solid var(--bright);border-radius:50%;position:absolute;transition:background .2s;transform:translate(-50%,-50%);pointer-events:none;background:#badfff34}
.dial{display:block;cursor:crosshair;touch-action:none}.dial text{font-size:10px;fill:#99b4cc;letter-spacing:.6px}.orb{animation:drift 35s linear infinite;transform-origin:210px 148px}.dial .orbitField{cursor:pointer;fill:transparent;stroke-width:16;stroke:transparent}.dial .active{fill:#d7edff}.dial .ring{stroke:#a8cdec88;stroke-width:.7;fill:none}.medallions .thumb svg{clip-path:circle(47%);background:#abbfd22b}.medallions .thumb{grid-template-rows:65px auto}.medallions .rack{position:relative}.medallions .plate{clip-path:circle(48%)}.deskgrid{position:relative;flex:1;perspective:820px;transform-style:preserve-3d}.deskgrid button{position:absolute;left:50%;top:50%;width:23%;height:30%;padding:5px;border-radius:6px;transition:transform .7s cubic-bezier(.2,.8,.2,1),opacity .45s}.deskgrid button:first-child{height:62%;transform:translate(-50%,-50%)}.bridge .stage figure{transition:flex .42s}.bridge .stage figure.middle{align-self:center;height:68%;flex:1.3}.bridge .stage figure.middle svg{height:42%}.tree .stage{display:grid;grid-template-rows:1fr auto;grid-template-columns:1fr;gap:0}.tree .stage>figure{min-height:0}.branch{display:flex;gap:6px;justify-content:center;position:relative;padding-top:20px}.branch button{flex:1 1 0;max-width:120px;min-height:0;height:56px;background:#bccfe210;border-radius:6px;padding:6px}.branch:before{content:'';position:absolute;top:7px;width:84%;height:1px;background:var(--rule)}.branch button::after{content:'';position:absolute;width:1px;height:13px;top:7px;background:var(--rule)}.stage .photoCorner{position:absolute;right:0;top:0}.num{font-size:12px;letter-spacing:.065em;color:var(--muted)}
@container reader (min-width:580px){
 .read:not(.sticky):is(.lead,.left,.right,.study,.pointer,.tools,.rail,.parallel,.unequal,.surround,.paper,.desk,.bridge,.crop,.medallions,.epicycle,.spiral,.orbital,.chord,.remote,.tree) .shell{grid-template-columns:minmax(0,1.55fr) minmax(200px,1fr);gap:clamp(22px,4cqw,55px);min-height:calc(100cqh - 7cqw);--art:62cqh}
 .read:is(.lead,.left) .shell{grid-template-columns:minmax(200px,1fr) minmax(0,1.7fr)!important}.read:not(.sticky):is(.lead,.left) article{grid-column:1;grid-row:1}.read:is(.lead,.left) .art{grid-column:2}.read.left.sticky .art{grid-column:auto}.rail .art{display:grid;grid-template-columns:80px 1fr}.rail .top,.rail .bar{grid-column:1/-1}.rail .rack{grid-column:1;grid-row:2;flex-direction:column;max-height:62cqh;scroll-snap-type:y proximity}.rail .thumb{flex:0 0 auto;min-height:92px;grid-template-rows:42px auto}.rail .stage{grid-column:2;grid-row:2}.rail .rack .thumb small{font-size:11px}
 .read.left.sticky .shell{grid-template-columns:1fr 1fr;align-items:start}.read.left.sticky .art{position:sticky;top:50px}.read.right.sticky .shell{grid-template-columns:1.25fr 1fr;align-items:start}.read.right.sticky .art{position:sticky;top:50px}
 .read:is(.banner,.pedestal,.centered,.glow,.sky,.book,.single) .introgroup h1{font-size:29px}.read:is(.banner,.centered,.glow,.sky,.book,.single) article{max-height:none;overflow:visible}
}
@container reader (max-width:579px){.read{--art:45cqh;padding:14px}.top{min-height:30px}.shell{gap:14px}article{max-height:none;overflow:visible}.stage{max-height:430px}.tools .stage{padding-right:44px}.stage .detailpane{padding:8px 2px}.surround .sideinfo{display:none}.unequal .stage{flex-direction:column;--art:53cqh}.unequal .stage>figure{flex-direction:row;width:100%}.unequal .stage>figure:first-child{flex:.65}.unequal .stage.equal>figure{flex:1}.unequal figcaption{width:40%;align-self:center}.top small{font-size:11.5px}.single .stage{--art:54cqh}.plate{padding:2px}.medallions .stage{--art:38cqh}.introgroup{gap:5px}.op-drawer,.op-menu{width:auto}.overlay .stage{max-height:none}}
@container reader (max-height:440px){.read{padding:9px;--art:47cqh}.stage{min-height:104px}.art{gap:5px}.shell{gap:9px}.thumb{grid-template-rows:35px auto}.rack .thumb{width:60px}.top{min-height:25px}.tools .stage{min-height:146px}.stage .detailpane{height:80%;max-height:88%}.tree .stage{min-height:165px}.read:is(.lead,.left,.right,.study,.pointer,.tools,.rail,.parallel,.unequal,.surround,.paper,.desk,.bridge,.crop,.medallions,.epicycle,.spiral,.orbital,.chord,.remote,.tree) .shell{--art:49cqh}.read .art{align-self:start}.overlay .stage{min-height:0}.read:is(.chord,.spiral,.epicycle,.orbital) .stage{min-height:195px}}
@keyframes rise{from{opacity:0;transform:translateY(11px)}to{opacity:1;transform:none}}@keyframes drift{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(n,a,b)=>Math.min(b,Math.max(n,a)),mod=(n,k)=>(n%k+k)%k;
const num=n=>String(n+1).padStart(2,'0');
const btn=(job,label,on,cls='',alt='')=>'<button type="button" data-a="'+esc(job)+'" class="'+cls+'"'+(on===undefined?'':' aria-pressed="'+on+'"')+(alt?' aria-label="'+esc(alt)+'"':'')+'>'+label+'</button>';
const way=n=>'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+(n>0?'M7 3L14 10L7 17':'M13 3L6 10L13 17')+'" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const arrow=n=>btn(n>0?'next':'back',way(n),undefined,'round',n>0?'下一幅':'上一幅');
const row=(l,r)=>'<div class="row"><small>'+l+'</small><span>'+r+'</span></div>';
const book='鎮宅靈符';
const edition=v=>v.date==='1708'?'1708 年刊本':'明刊本';
function img(v,i=-1,annotate=-1,wire=false){
 const u=v.units[i],a=v.units[annotate];
 const box=u?[0,0,u[3]*v.w,u[4]*v.h]:[0,0,v.w,v.h];
 const paper='<image href="'+esc(v.src)+'" x="'+(u?-u[1]*v.w:0)+'" y="'+(u?-u[2]*v.h:0)+'" width="'+v.w+'" height="'+v.h+'" preserveAspectRatio="none"/>';
 const visible=u?'<svg x="0" y="0" style="overflow:hidden;width:'+box[2]+'px;height:'+box[3]+'px">'+paper+'</svg>':paper;
 let shape='';
 if(a&&!u){
   const x=a[1]*v.w,y=(a[2]+a[4]/2)*v.h,w=a[3]*v.w,h=a[4]*v.h;
   shape='<rect x="'+x+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="3" fill="#ee7e1d" fill-opacity=".17"/><path d="M'+(x+w)+' '+(y-h/2)+'v'+h+(wire?' M'+(x+w)+' '+y+'H'+v.w:'')+'" stroke="#df7728" vector-effect="non-scaling-stroke" stroke-width="1.4"/>';
 }
 return '<svg class="ink" viewBox="'+box.join(' ')+'" role="img" aria-label="'+esc(v.title+(u?'・'+u[0]:''))+'" preserveAspectRatio="xMidYMid meet">'+visible+shape+'</svg>'
}
function detail93(host,d) {
 const {stage:L,op:O,layer:P,title}=spec[d.id],a=window.ZZ;
 const root=document.createElement('div');root.className='detail93';host.append(root);
 const dom=root.attachShadow({mode:'open'}),$=q=>dom.querySelector(q),$$=q=>[...dom.querySelectorAll(q)],ratio=window.matchMedia('(prefers-reduced-motion:reduce)');
 const is=(...l)=>l.includes(L),op=(...l)=>l.includes(O),panel=(...l)=>l.includes(P);
 const s={idx:4,u:1,tab:0,chapter:0,opened:false,zoom:1,dx:0,dy:0,menu:false,expanded:false,playing:false,blink:false,equal:false,branch:true,overlay:'',query:'',focus:op('count','side','focus')?-1:1};
 const v=()=>a[s.idx],other=()=>a[s.idx^1],cur=()=>v().units[s.u],count=()=>v().units.length;
 let timer=0,dead=false,drag=null,raf=0,clicked=0,searchTimer=0;
 const inputSignal=new AbortController(),on=(key,fn)=>dom.addEventListener(key,fn,{signal:inputSignal.signal});
 root.atlasTarget=()=>({loc:v().id+'~'+s.u,lang:'zh'});
 const hostInfo=meta[d.id];Object.assign(host.dataset,{tech:title,hint:hostInfo.hint,change:hostInfo.change});
 const reduced=()=>ratio.matches;
 const resetZoom=()=>{s.zoom=1;s.dx=0;s.dy=0};
 function pickIndex(i){
   const prev=cur()?.[0];s.idx=clamp(i,0,a.length-1);
   const match=v().units.findIndex(x=>x[0]===prev);
   s.u=match>=0?match:0;s.focus=s.u;resetZoom();
 }
 function pickUnit(i){s.u=mod(i,count());s.focus=s.u;resetZoom()}
 function atPair(w){return w.units.findIndex(t=>t[0]===cur()[0])}
 const itemName=(w,k=-1)=>esc(k>=0?w.units[k][0]:w.title);
 const label=(w,i=-1)=>itemName(w,i)+'<small>'+edition(w)+'</small>';
 const pos=(u=cur())=>{const x=u[1]+u[3]/2,y=u[2]+u[4]/2;return (y<.34?'上段':y>.66?'下段':'中段')+(x<.4?'偏左':x>.6?'偏右':'')};
 const px=(w,k=-1)=>k<0?w.w+' × '+w.h:Math.round(w.units[k][3]*w.w)+' × '+Math.round(w.units[k][4]*w.h);
 function thumb(w,i,job,active,cap){
   return btn(job,img(w,i)+'<small>'+esc(cap|| (i<0?w.title:w.units[i][0]))+'</small>',active,'thumb', (i<0?w.title:w.units[i][0])+' '+edition(w))
 }
 const parts=(kind='rack',w=v())=>'<div class="'+kind+'" data-pos="parts">'+w.units.map((u,i)=>thumb(w,i,'u:'+i,s.u===i&&s.focus>=0,kind==='column'?u[0]+' ・ '+w.id+'~'+i:u[0])).join('')+'</div>';
 const twin=(kind='rack')=>'<div class="'+kind+'" data-pos="versions">'+[s.idx&~1,s.idx|1].map(i=>thumb(a[i],-1,'i:'+i,s.idx===i,edition(a[i]))).join('')+'</div>';
 function indexItems(all=false){
   let start=all?0:clamp((s.idx&~1)-4,0,a.length-12);
   return '<div class="tiles">'+a.slice(start,all?a.length:start+12).map((w,j)=>(j%2!==s.idx%2?'':thumb(w,-1,'i:'+(start+j),s.idx===start+j,w.title+' · '+num((start+j)>>1)))).join('')+'</div>'
 }
 const pins=()=>'<div class="spread">'+v().units.map((u,i)=>btn('u:'+i,esc(u[0])+'<small>'+pos(u)+'</small>',s.u===i)).join('')+'</div>';
 const regular=()=>'<h2>'+itemName(v(),s.u)+'</h2><small>'+pos()+'　'+esc(v().id)+'~'+s.u+'</small>';
 const record=()=>row('图名',itemName(v()))+row('版本',edition(v()))+row('图号',v().id);
 const dim=()=>row('整图像素',px(v()))+row('局部像素',px(v(),s.u))+row('位置',pos());
 const citation=()=>'<p>《'+book+'》'+edition(v())+'，'+itemName(v())+'。</p>'+row('图版',v().id)+row('局部',v().id+'~'+s.u)+'<small>局部名称沿用图版标注，仅供辨认位置。</small>';
 const zoomTools=()=>btn('minus','−',undefined,'round','缩小')+btn('reset',Math.round(100*s.zoom)+'%',undefined,'','还原比例')+btn('plus','＋',undefined,'round','放大');
 const versions=()=>[s.idx&~1,s.idx|1].map(i=>btn('i:'+i,edition(a[i]),i===s.idx)).join('');
 const pager=()=>'<div class="stepper">'+arrow(-1)+'<small>'+(!op('page')?op('count','side')&&s.focus<0?'整图':num(s.u)+' / '+String(count()).padStart(2,'0'):num(s.idx>>1)+' / 72')+'</small>'+arrow(1)+'</div>';
 function mark(mode,i=-1){return '<button type="button" class="plate'+(s.zoom>1?' zoomer':'')+'" data-a="'+mode+'" aria-label="'+(i>=0?'放大局部':'放大整图')+'">'+img(v(),i)+'</button>'}
 function plate(w,k=-1,job='full',annotated=false,selected,caption='',cls=''){
    const g=btn(job,img(w,k,annotated?atPair(w):-1,op('wire')),selected,'plate'+(op('zoom')&&s.zoom>1?' zoomer':''),itemName(w,k)+' · '+edition(w));
    return '<figure class="'+cls+'">'+g+(caption?'<figcaption>'+caption+'</figcaption>':'')+'</figure>';
 }
 function double(){
    return [s.idx&~1,s.idx|1].map(i=>{
      const w=a[i],u=atPair(w),k=op('linked')?u:-1,cap=label(w,k)+(op('linked')&&u<0?'<small>未列同名局部</small>':'');
      return plate(w,k,op('full')||s.idx===i&&!op('twin','linked')?'full:'+i:'i:'+i,op('twin')||panel('matrix'),op('frame','versions','twin','linked')?i===s.idx:undefined,cap)
    }).join('')
 }
 function dial(){
   const m=count(),nodes=[],spiral=is('spiral'),orbit=is('orbital'),epi=is('epicycle'),chord=is('chord');
   let out='<svg class="dial" viewBox="0 0 420 296" role="img" aria-label="沿弧选择局部"><g class="orb">';
   for(let i=0;i<(epi||chord?3:2);i++)out+='<circle class="ring" cx="'+(210+(epi?i*25:chord?i*65:0))+'" cy="148" r="'+(epi?123-i*26:chord?160-i*31:95+31*i)+'" stroke-dasharray="'+(i?'1 4':'')+'"/>';
   out+='</g>';
   for(let i=0;i<m;i++){const ang=(i/m-.25)*Math.PI*2,r=spiral?78+58*i/m:orbit?(i%2?122:85):113;
     const x=210+r*Math.cos(ang),y=148+r*Math.sin(ang),active=s.u===i;
     nodes.push([x,y]);out+='<g data-a="u:'+i+'"><circle cx="'+x+'" cy="'+y+'" r="'+(active?8:4)+'" fill="'+(active?'#cdf1ff':'#7b9eba')+'"/><circle cx="'+x+'" cy="'+y+'" r="19" class="orbitField"/><text x="'+(x+12)+'" y="'+(y+4)+'" class="'+(active?'active':'')+'">'+num(i)+'</text></g>'
   }
   let [x,y]=nodes[s.u];
   if(spiral)out+='<polyline points="'+Array.from({length:120},(_,i)=>{const t=i/120*Math.PI*2-Math.PI/2,r=78+58*i/120;return [210+r*Math.cos(t),148+r*Math.sin(t)].join(',')}).join(' ')+'" class="ring"/>';
   if(orbit)out+='<circle cx="210" cy="148" r="122" class="ring" stroke-dasharray="1 7"/>';
   out+='<path d="M210 148 '+(chord?'Q'+x+' 148 ':'L')+x+' '+y+'" class="ring"/>';
   if(epi)out+='<circle cx="'+(210+x)/2+'" cy="'+(148+y)/2+'" r="56.5" class="ring"/>';
   return out+img(v(),s.u).replace('<svg ','<svg x="154" y="120" width="112" height="56" style="width:112px;height:56px" ')+'</svg>'
 }
 function desk(){
   let html='<div class="deskgrid">'+btn('full',img(v(),-1,s.u),undefined,'','放大整图');
   for(let i=0;i<count();i++)html+=btn('u:'+i,img(other(),atPairIndex(i)),s.u===i,'',itemName(v(),i));
   return html+'</div>';
   function atPairIndex(i){return other().units.findIndex(u=>u[0]===v().units[i][0])}
 }
 function art(){
   const w=v(),name=itemName(w,s.u),cap=panel('captions')?label(w):'';
   if(op('dial'))return dial();
   if(op('wire'))return plate(w,-1,'full',true,undefined)+'<div class="wirewrap">'+btn('cut',img(w,s.u)+name,undefined,'wireTarget')+'</div><svg class="leader" style="position:absolute;inset:0;pointer-events:none;width:100%;height:100%"><path fill="none" stroke="#8ac1dc" stroke-width=".85"/></svg>';
   if(is('desk'))return desk();
   if(is('bridge')){
     const first=a[s.idx&~1],last=a[s.idx|1],i=atPair(first),j=atPair(last);
     return plate(first,-1,'i:'+(s.idx&~1),true,s.idx%2===0,edition(first))+(s.expanded?'<figure class="middle">'+img(first,i)+img(last,j)+'<figcaption>'+name+'</figcaption></figure>':'')+plate(last,-1,'i:'+(s.idx|1),true,s.idx%2===1,edition(last))
   }
   if(is('tree'))return plate(w,-1,'branch',s.branch,undefined,cap)+(s.branch?'<div class="branch">'+w.units.map((u,i)=>btn('u:'+i,img(w,i),i===s.u,'',u[0])).join('')+'</div>':'');
   if(is('parallel','unequal','book'))return double();
   const detail=is('study','crop')||op('wire'),near=op('focus','count','side')&&s.focus>=0,fh=op('side')?'<div class="flanks">'+arrow(-1)+arrow(1)+'</div>':'';
   const mainJob=op('zoom')?'zoom':op('open','source','full','focus')?O:op('side','count')?'next':'full';
   let body=fh+plate(w,near?s.u:-1,mainJob,detail||op('pins','pad','play','next'),undefined,near?name:cap);
   if(detail)body+=plate(w,s.u,'cut',false,undefined,name,'detailpane');
   if(is('crop'))body=plate(w,s.u,'cut',false,undefined,name);
   if(is('tools'))body+='<div class="toolrail">'+(op('zoom')?zoomTools():btn('full','放大')+btn('expand',s.expanded?'收起':'资料'))+'</div>';
   if(is('surround'))body='<div class="sideinfo">'+record()+'</div>'+body+'<div class="sideinfo">'+dim()+'</div>';
   return body;
 }
 function tabData(){
  if(op('chapter','sticky')||panel('chapters'))return ['总图','图位','出处'];
  if(panel('matrix','metrics'))return ['题录','图像','局部'];
  if(panel('list'))return ['原图','同书图目','题录'];
  if(panel('cite'))return ['原图','版本','出处'];
  return ['整幅','局部','资料'];
 }
 const tabbar=()=>'<div class="tabs">'+tabData().map((x,i)=>btn('tab:'+i,x,s.tab===i)).join('')+'</div>';
 function controls(){
  const pick='<div class="bar">'+btn('full','放大原图',undefined,'focus')+'</div>';
  if(op('parts','focus','dial','play','linked','reflow')){
   return (op('play')?'<div class="bar">'+arrow(-1)+btn('play',s.playing?'暂停巡读':'开始巡读',s.playing,'focus')+arrow(1)+'</div>':'')+(op('dial')?pager():'')+parts()
  }
  if(op('versions'))return twin();
  if(op('twin'))return '<div class="bar">'+versions()+btn('both','查看局部')+'</div>';
  if(op('trace'))return '<div class="bar">'+btn('expand',s.expanded?'合起局部':'展开对应部位',s.expanded,'focus')+'</div>'+parts();
  if(op('branch'))return '<div class="bar">'+btn('branch',s.branch?'收起分图':'展开分图',s.branch,'focus')+'</div>';
  if(op('frame'))return '<div class="bar">'+btn('full','放大'+edition(v()),undefined,'focus')+btn('cut','查看局部')+'</div>';
  if(op('equal'))return '<div class="bar">'+btn('equal',s.equal?'分级陈列':'等高并读',s.equal,'focus')+'</div>';
  if(op('page'))return '<div class="stepper">'+arrow(-1)+'<input type="range" min="1" max="72" value="'+((s.idx>>1)+1)+'" aria-label="图序"><small>'+num(s.idx>>1)+' / 72</small>'+arrow(1)+'</div>';
  if(op('count','next'))return pager();
  if(op('side'))return '<small style="text-align:center">'+(s.focus<0?'整图':num(s.u)+' ・ '+itemName(v(),s.u))+'</small>';
  if(op('index'))return '<div class="bar">'+btn('index','图目',false,'focus')+btn('full','放大')+'</div>';
  if(op('search'))return '<div class="search"><input type="search" placeholder="搜题名、局部或图号" aria-label="搜题名、局部或图号" value="'+esc(s.query)+'"><div class="results">'+searchResults()+'</div></div>';
  if(op('full'))return is('tools')?'':pick;
  if(op('zoom'))return is('tools')?'':'<div class="bar">'+zoomTools()+btn('full','展开')+'</div>';
  if(op('expand'))return '<div class="bar">'+btn('expand',s.expanded?'收起图注':'展开图注',s.expanded,'focus')+'</div>';
  if(op('open','source'))return '<div class="bar">'+btn('full',op('source')?'查看原图':'进入细读',undefined,'focus')+'</div>';
  if(op('pad'))return '<div class="pad"><i></i>滑动选取图位</div>';
  if(op('select'))return '<select aria-label="图位">'+v().units.map((u,i)=>'<option value="'+i+'" '+(i===s.u?'selected':'')+'>'+esc(u[0])+'</option>').join('')+'</select>';
  if(op('menu','drawer'))return '<div class="bar">'+btn('menu',s.menu?'收起目录':'图位目录',s.menu,'focus')+'</div>'+(s.menu?pins():'');
  if(op('chapter','tabs','reveal'))return tabbar();
  if(op('wire'))return parts();if(op('pins'))return pins();
  return '';
 }
 function searchResults(){
   const query=s.query.trim().toLowerCase();
   if(!query)return '<small>可输入「横」「圈」或「釜鳴」</small>';
   const hits=[];
   for(const [i,w] of a.entries()){
     if((w.title+' '+w.id).toLowerCase().includes(query))hits.push([i,-1,w.title]);
     for(const [j,u] of w.units.entries())if(u[0].includes(query))hits.push([i,j,u[0]]);
   }
   return hits.length?hits.map(([i,j,name])=>btn('find:'+i+':'+j,img(a[i],j)+'<span>'+esc(name)+'<small>'+esc(a[i].title)+' ・ '+edition(a[i])+'</small></span>')).join(''):'<small>未找到这项，试试「圈」。</small>';
 }
 function explanation(){
  const w=v(),a0=cur();
  return '<p>'+itemName(w,s.u)+'位于本幅'+pos()+'。'+(other().title!==w.title?'另一版本题作「'+itemName(other())+'」。':'')+'</p>';
 }
 function info(){
   if(s.tab===-1&&op('reveal'))return '';
   if(op('tabs','reveal','chapter','sticky')&&s.tab>0){
     const choice=tabData()[s.tab];
     if(choice==='同书图目')return indexItems();
     if(choice==='图像')return dim();
     if(choice==='版本')return twin();
     if(choice==='出处'||choice==='题录'||choice==='资料')return citation();
     return regular()+parts('tiles')+explanation();
   }
   let body='';
   if(panel('credit'))body=row('图版',v().id)+row('版本',edition(v()));
   else if(panel('path'))body=row('图位',v().id+'~'+s.u)+regular();
   else if(panel('index'))body=regular()+pins();
   else if(panel('captions','parts'))body=regular()+explanation();
   else if(panel('notes'))body=regular()+explanation()+btn('cut','看局部',undefined,'focus');
   else if(panel('record'))body=record()+(!op('expand')||s.expanded?regular()+explanation():'');
   else if(panel('metrics'))body=dim();
   else if(panel('matrix'))body=row('图版',v().id)+dim()+row('对照本',edition(other()))+row('对照图名',other().title);
   else if(panel('roll','numbered'))body=(panel('numbered')?'<small>按图版标注次序</small>':'')+parts('column');
   else if(panel('swatch','strip'))body=panel('swatch')?parts('tiles'):parts();
   else if(panel('list'))body=(op('tabs','reveal')?regular():indexItems());
   else if(panel('steps'))body=regular()+parts('tiles')+row('总图',v().id)+btn('full','回看整幅',undefined,'focus');
   else if(panel('fold'))body='<details><summary>图版资料</summary>'+record()+'</details><details open><summary>局部</summary>'+parts()+'</details>';
   else if(panel('phrase'))body='<p>图内标注</p><div class="choices">'+v().units.map((u,i)=>btn('u:'+i,esc(u[0]),i===s.u)).join('')+'</div>'+explanation();
   else if(panel('intro'))body=explanation();
   else if(panel('chapters'))body=record()+(!op('tabs','chapter','reveal')?parts('tiles'):'');
   else if(panel('cite'))body=citation();
   if(op('expand')||is('tools')&&op('full')){
     return s.expanded?body+parts()+citation():'<small>'+itemName(v(),s.u)+' ・ '+pos()+'</small>'
   }
   if(op('sticky')&&s.tab===0&&!panel('roll','numbered'))body+=parts('column');
   if(op('parts','linked')&&panel('swatch','strip'))body=regular()+explanation()+(panel('swatch')?twin():'');
   if(op('drawer','menu','dial','pad','branch','next','play','count','side','select','pins','wire','search')&&!panel('captions','notes','index','steps','path','record','parts')&&!op('side','count')||op('versions')&&panel('strip'))body=regular()+body;
   if(op('linked'))body+='<small>仅比较两个版本中同名的局部，未判定同源。</small>';
   if(op('equal'))body+='<small>只调整显示高度，图像保留原比例。</small>';
   return body;
 }
 function overlay(){
   const kind=s.overlay,w=v();
   if(!kind)return '';
   const cat=kind==='index',paired=kind==='both',k=kind==='cut'?s.u:-1;
   let mid=cat?'<div class="catalogue" data-pos="catalogue">'+indexItems(true)+'</div>':'<div class="stage">'+(paired?[w,other()].map(x=>plate(x,atPair(x),'close',false,undefined,label(x))).join(''):mark('zoom',k))+'</div>';
   return '<div class="overlay" role="dialog" aria-modal="true" aria-label="图版细读"><div class="top"><small>'+esc(cat?'同书图目':paired?'两版局部':itemName(w,k))+'</small>'+btn('close','返回',undefined,'round')+'</div>'+mid+'<div class="bar">'+(cat?'':paired?pager():zoomTools()+(k<0?btn('cut','局部'):btn('full','完整图版')))+'</div></div>';
 }
 dom.innerHTML='<style>'+css+'</style><div class="read '+L+' op-'+O+' '+(op('sticky')?'sticky':'')+'" tabindex="0" role="region" aria-label="'+esc(title)+'"></div><div class="popup"></div>';
 let lastFocus='',previousRect=null;
 function render(focusId='',anim=true){
   if(dead)return;
   const read=$('.read'),x=v(),existing=dom.activeElement,oldFocus=existing?.dataset.a,oldOffset=read.scrollTop;
   let rackPos={};for(const r of $$('[data-pos]'))rackPos[r.dataset.pos]=[r.scrollLeft,r.scrollTop];
   const articleTop=$('article')?.scrollTop||0;
   const intro='<div class="introgroup"><h1>'+itemName(x)+'</h1><small>'+x.id+'</small></div>';
   const top='<div class="top"><small>'+book+'　/　'+num(s.idx>>1)+'</small><small>'+edition(x)+'</small></div>';
   const fl=is('rail')&&!op('parts')?parts():'';
   const line=op('sticky')?'<div class="schedule">'+tabbar()+'</div>':'';
   const under='<div class="section">'+info()+'</div>';
   const inside=(is('left','right','lead')&&op('tabs','chapter','reveal','select'))||op('pins','wire')&&!is('pointer');
   const ctrl=controls();
   read.innerHTML=line+'<div class="shell"><div class="art">'+top+fl+'<div class="stage '+(s.equal?'equal':'')+'">'+art()+'</div>'+(inside?'':ctrl)+'</div><article>'+intro+(inside?ctrl:'')+under+'</article></div>';
   read.inert=!!s.overlay;
   $('.popup').innerHTML=overlay();
   if(anim&&!reduced()){
     for(let x of $$('.section,.detailpane,.stage .middle,.overlay,.branch'))x.animate([{opacity:.6,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
   }
   const target=focusId||oldFocus;
   if(target){
     const t=$$('button[data-a]').find(b=>b.dataset.a===target&&(!!s.overlay===!!b.closest('.overlay')));
     if(t)t.focus({preventScroll:true})
   }
   for(let r of $$('[data-pos]')){
     const p=rackPos[r.dataset.pos];if(p){r.scrollLeft=p[0];r.scrollTop=p[1]}
     const active=r.querySelector('[aria-pressed=true]');
     if(active&&r.classList.contains('rack')){
       const rc=r.getBoundingClientRect(),ac=active.getBoundingClientRect();
       if(ac.left<rc.left||ac.right>rc.right)r.scrollLeft+=ac.left-rc.left-rc.width/2+ac.width/2;
       if(ac.top<rc.top||ac.bottom>rc.bottom)r.scrollTop+=ac.top-rc.top-rc.height/2+ac.height/2;
     }
     if(active&&r.classList.contains('catalogue'))r.scrollTop+=active.getBoundingClientRect().top-r.getBoundingClientRect().top-r.clientHeight/3
   }
   $('article').scrollTop=articleTop;
   read.scrollTop=oldOffset;
   adjust();
 }
 function lead(){
   const from=$('.plate .ink rect'),to=$('.wireTarget'),path=$('.leader path');
   if(!from||!to||!path)return;
   const f=from.getBoundingClientRect(),t=to.getBoundingClientRect(),b=$('.stage').getBoundingClientRect();
   const x=f.right-b.left,y=f.top+f.height/2-b.top,end=t.left-b.left,h=t.top+t.height/2-b.top;
   path.setAttribute('d','M'+x+' '+y+' H'+(x+6)+' L'+(end-7)+' '+h+' H'+end);
 }
 const ro=op('wire')?new ResizeObserver(lead):null;ro?.observe(root);
 function adjust(){
   if(op('wire'))lead();
   const pad=$('.pad i');if(pad){const a=cur();pad.style.left=(a[1]+a[3]/2)*100+'%';pad.style.top=(a[2]+a[4]/2)*100+'%'}
   const cards=$$('.deskgrid button');
   for(let i=1;i<cards.length;i++){
     const a=(i-1-s.u)*Math.PI*2/count(),z=i-1===s.u;
     cards[i].style.transform='translate(-50%,-50%) translate('+(Math.cos(a)*150)+'%,'+(Math.sin(a)*118)+'%) rotateY('+Math.cos(a)*-22+'deg) scale('+(z?1.12:.8)+')';
     cards[i].style.opacity=z?1:.6;
   }
   for(let p of $$(s.overlay?'.overlay .plate>svg':'.art .plate>svg'))p.style.transform='translate('+s.dx+'px,'+s.dy+'px) scale('+s.zoom+')';
 }
 function stop(){clearInterval(timer);s.playing=false}
 function next(step){
   if(op('page'))pickIndex(mod((s.idx>>1)+step,72)*2+s.idx%2);
   else if(op('side','count')&&!s.overlay){
     if(panel('record')&&op('side')){pickIndex(mod((s.idx>>1)+step,72)*2+s.idx%2);s.focus=-1}
     else {const i=mod((s.focus<0?0:s.u+1)+step,count()+1)-1;if(i<0)s.focus=-1;else pickUnit(i)}
   }else pickUnit(s.u+step)
 }
 function play(){if(s.playing){stop();return}next(1);s.playing=true;
   timer=setInterval(()=>{if(!dead&&root.isConnected&&!document.hidden){next(1);render()}},reduced()?4500:2300)}
 function act(cmd){
   const [job,n,k]=cmd.split(':'),idx=Number(n);
   let focus=cmd;
   if(job!=='play')stop();
   const old=s.overlay;
   switch(job){
    case 'u':
      const wasSelected=s.focus===idx;pickUnit(idx);if(s.menu){s.menu=false;focus='menu'}
      if(op('focus')&&wasSelected&&s.blink){s.focus=-1;s.blink=false}else if(op('focus'))s.blink=true;
      break;
    case 'i':pickIndex(idx);s.overlay='';if(old)focus=lastFocus;break;
    case 'find':pickIndex(idx);if(+k>=0)pickUnit(+k);s.query='';focus='full';break;
    case 'full':case 'index':case 'cut':case 'both':case 'open':case 'source':
     if(n!==undefined)pickIndex(idx);
     if(!s.overlay)lastFocus=cmd;
     s.overlay=['open','source'].includes(job)?'full':job;focus='close';resetZoom();break;
    case 'close':s.overlay='';focus=lastFocus;resetZoom();break;
    case 'plus':case 'minus':case 'zoom':case 'reset':
     if(job==='reset'||job==='zoom'&&s.zoom>1)resetZoom();
     else{s.zoom=clamp(s.zoom*(job==='plus'?1.35:job==='minus'?1/1.35:1.85),1,5);if(s.zoom===1)resetZoom()}
     break;
    case 'equal':s.equal=!s.equal;break;
    case 'next':next(1);break;
    case 'back':next(-1);break;
    case 'play':play();break;
    case 'menu':s.menu=!s.menu;break;
    case 'branch':s.branch=!s.branch;break;
    case 'expand':s.expanded=!s.expanded;break;
    case 'focus':if(s.focus>=0){s.focus=-1;s.blink=false}else{s.focus=s.u;s.blink=true}break;
    case 'tab':s.tab=op('reveal')&&s.tab===idx?-1:idx;break;
    default:return;
   }
   render(focus,old!==s.overlay||!['zoom','plus','minus','reset'].includes(job));
   if(op('menu','drawer')&&job==='menu'&&s.menu||job==='expand'&&s.expanded||job==='tab'){
     const target=job==='menu'?$('.spread'):$('.section'),read=$('.read');if(target){
       const off=target.getBoundingClientRect().top-read.getBoundingClientRect().top;
       if(off>read.clientHeight*.75)read.scrollBy({top:off-read.clientHeight*.39,behavior:reduced()?'auto':'smooth'})
     }
   }
 }
 on('click',e=>{
   const t=e.target.closest('[data-a]');if(!t||e.detail&&performance.now()-clicked<230)return;
   act(t.dataset.a)
 });
 on('input',e=>{
   const el=e.target;
   if(el.type==='search'){s.query=el.value;$('.results').innerHTML=searchResults()}
   if(el.type==='range'){pickIndex((+el.value-1)*2+s.idx%2);$('.stage').innerHTML=art();$('.stepper small').textContent=num(s.idx>>1)+' / 72';$('.top small').textContent=book+'　/　'+num(s.idx>>1);$('.section').innerHTML=info();$('h1').textContent=v().title;$('.introgroup small:last-child').textContent=v().id}
   if(el.tagName==='SELECT'){pickUnit(+el.value);render();$('select').focus({preventScroll:true})}
 });
 on('keydown',e=>{
   if(e.key==='Escape'&&(s.overlay||s.menu||s.playing||s.zoom>1)){
     e.preventDefault();e.stopPropagation();act(s.overlay?'close':s.menu?'menu':s.playing?'play':'reset');return
   }
   if(s.overlay&&e.key==='Tab'){
    const b=$$('.overlay button');if(e.target===b.at(-1)&&!e.shiftKey){e.preventDefault();b[0].focus()}else if(e.target===b[0]&&e.shiftKey){e.preventDefault();b.at(-1).focus()}return
   }
   if(e.target.matches('input,select,summary')||s.overlay)return;
   if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();e.stopPropagation();stop();next(e.key==='ArrowRight'?1:-1);render()}
 });
 function point(e){
   const state=drag;if(!state)return;const r=state.rect;
   const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   if(Math.hypot(e.clientX-state.x,e.clientY-state.y)>4)state.moved=true;
   if(state.type==='zoom'){
      const el=state.node;if(!state.moved)return;el.classList.add('drag');
      s.dx=clamp(state.dx+e.clientX-state.x,-r.width*(s.zoom-1)/2,r.width*(s.zoom-1)/2);
      s.dy=clamp(state.dy+e.clientY-state.y,-r.height*(s.zoom-1)/2,r.height*(s.zoom-1)/2);
      adjust();return;
   }
   let idx;
   if(state.type==='dial')idx=mod(Math.round((Math.atan2((y-.5)*r.height,(x-.5)*r.width)/Math.PI*.5+.25)*count()),count());
   else{let best=Infinity;v().units.forEach((u,i)=>{let m=Math.hypot(x-u[1]-u[3]/2,y-u[2]-u[4]/2);if(m<best){best=m;idx=i}})}
   if(idx===s.u)return;
   pickUnit(idx);
   if(state.type==='dial'){
     const temp=document.createElement('div');temp.innerHTML=dial();state.node.innerHTML=temp.firstChild.innerHTML
   }else $('.stage').innerHTML=art();
   $('.section').innerHTML=info();const counter=$('.stepper small');if(counter)counter.textContent=num(s.u)+' / '+String(count()).padStart(2,'0');
   for(const b of $$('.rack button'))b.setAttribute('aria-pressed',String(b.dataset.a==='u:'+s.u));
   adjust()
 }
 on('pointerdown',e=>{
   const el=e.target.closest('.dial,.pad,.zoomer');if(!el||drag||e.button!==0)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:s.dx,dy:s.dy,type:el.classList.contains('dial')?'dial':el.classList.contains('pad')?'pad':'zoom',node:el,rect:el.getBoundingClientRect()};
   el.setPointerCapture?.(e.pointerId);point(e)
 });
 on('pointermove',e=>{if(e.pointerId===drag?.id)point(e)});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])on(event,e=>{
    if(drag?.id!==e.pointerId)return;
    if(drag.moved)clicked=performance.now();
    drag.node.classList.remove('drag');drag=null
 });
 render('',false);
 return ()=>{dead=true;ro?.disconnect();stop();clearTimeout(searchTimer);cancelAnimationFrame(raf);inputSignal.abort();root.remove()}
}
detail93.ids=Object.keys(spec);detail93.meta=meta;window.detail93=detail93;
})();
