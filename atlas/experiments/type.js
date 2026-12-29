/* Codex 2026-12-30 · Editorial controls for 符图志. */
(()=>{
'use strict';
const refs=[
 ['veil','薄透入口','滚动图文，再点右上角的「願い」。','循愿选符的入口常驻。图像退到文字后，选择题从原处展开。'],
 ['thread','贴字的轮廓','选择日文短语，再从下一组中返回。','心愿选项随词长收口，选中的词紧跟下一步。'],
 ['bilingual','日文图说与原题','翻动图版，点「原題」对照原字。','同一图版的原题、英文栏目与日文图注按列排印。'],
 ['leading','疏排导语与书目','向下滑到版本记录，点年代换图。','题名留白随滑动收窄，纪年留在图版旁。'],
 ['gallery','横览露出下一图','横滑图带，或点下一幅的边缘。','整幅与题名固定在各自的区域，图注跟随停靠位置。'],
 ['origin','地域与纪年','滚到正文，切换两个刊本。','书籍的版本地域和年份各占一行，题名渐移到浅色栏。'],
 ['editions','刊本进度','横滑两个版本，或点下方年份。','同题异本共用日文图注区，细线表明当前图次。'],
 ['exhibit','图下展签','下滑到图题，点「部分図」查看细部。','展签贴近图像下沿，长题在外，状态签单列。'],
 ['anchor','上下分区阅读','选择部位，单独滚动下方题解。','整符和局部保持等大，篇幅不同的日文说明可独立阅读。'],
 ['question','宽字距提问','选心愿，观察短句收回正文，再返回。','短问句松排居中，所选内容转为左对齐的小字。'],
 ['timeline','分开的暂停与详情','暂停自动换图，点「詳細」选择版本。','轮播的控制和详细资料分开，版本、图题和种类逐行排列。'],
 ['variant','只点明异文','点亮题名的差字，再切换整图。','题名对读只强调两版的异字，图像本身保持原样。'],
 ['contents','短行进入图目','滚动或点「図版へ」，在图目中选图。','细体短行随着卷名让位给图版，背景保持连续。'],
 ['offset','错行英文提问','在英日中之间切换，点短语选择意向。','英文错行，中文和日文在语义停顿处断行。'],
 ['light','局部序号与浅光','点前后键，或在图上滑动切换局部。','序号固定在右上，局部随手势换位，浅光停在文字旁。']
];
const meta=Object.fromEntries(refs.map(([key,title,hint,change],i)=>['j'+String(i+1).padStart(4,'0'),{title,hint,change,place:'阅读排版',key:'jp-'+key}]));
const css=`
:host{display:block;position:absolute;inset:0;container:typ / size;color:#eaf0f7;background:#0a1019;--soft:#b1becf;--r:#c0d8ed3a;--blue:#bbdcfa;font:300 15px/1.72 "Helvetica Neue",-apple-system,"Hiragino Kaku Gothic ProN","Hiragino Sans","Yu Gothic","PingFang SC",sans-serif;-webkit-font-smoothing:antialiased}
*{box-sizing:border-box;min-width:0}main{position:absolute;inset:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#9db2c950 transparent;background:linear-gradient(#060e1b7a,#070d17ed),url(sky.jpg) center/cover;padding:0 clamp(16px,5cqw,56px) 7cqh;isolation:isolate;--g:clamp(16px,5cqw,56px)}
h1,h2,p,figure{margin:0;font-weight:inherit}h1{font-size:clamp(25px,4.5cqw,42px);line-height:1.45;letter-spacing:.054em;text-wrap:balance}h2{font-size:clamp(18px,2.6cqw,26px);line-height:1.6;letter-spacing:.055em}p{line-height:1.9;letter-spacing:.04em;text-wrap:pretty;max-width:34em;color:#cbd4e2}i{font-style:normal}small{display:block;color:var(--soft);font-weight:300;line-height:1.6;font-size:12px;letter-spacing:.08em}button{font:inherit;letter-spacing:.045em;color:inherit;padding:8px 17px;line-height:1.55;border:1px solid var(--r);background:#b9d3ff0d;border-radius:30px;cursor:pointer;min-height:42px;touch-action:manipulation;transition:background .25s,box-shadow .25s;border-color:var(--r);backdrop-filter:blur(8px)}button:focus-visible,a:focus-visible,nav:focus-visible,.track:focus-visible,article:focus-visible{outline:2px solid var(--blue);outline-offset:-2px}button:hover,button[aria-pressed=true]{border-color:#bbd8f67a;background:#b9d3ff19}button[aria-pressed=true]{color:var(--blue)}
header,footer,.row{display:flex;align-items:center;justify-content:space-between;gap:10px}header{position:sticky;top:0;padding:10px var(--g);margin-inline:calc(-1 * var(--g));min-height:55px;z-index:3;font-size:13px;letter-spacing:.05em}header strong{font-weight:300}header .number{font-variant-numeric:tabular-nums;letter-spacing:.08em}header:before{content:'';position:absolute;inset:0;background:linear-gradient(#0b1321d9,#0c1323ac 72%,transparent);z-index:-1;pointer-events:none}
article,section{display:grid;gap:16px;align-content:center;justify-items:start;max-width:680px;margin-inline:auto;width:100%}section{padding:4cqh 0 9cqh}.choices{display:flex;gap:8px;flex-wrap:wrap}.choices button{font-size:14px}.plate{display:flex;align-items:stretch;justify-content:center;height:clamp(136px,42cqh,460px);width:100%;gap:12px;mix-blend-mode:screen}.plate svg,.crop svg{width:100%;height:100%;overflow:hidden;filter:grayscale(1) invert(1) contrast(1.23);mix-blend-mode:screen}.crop{width:100%;height:clamp(64px,18cqh,210px);display:grid;place-items:center}.piece{display:flex;align-items:center;justify-content:center;gap:15px;width:100%}.piece>*{flex:1}.center{justify-items:center;text-align:center}.jumper{width:100%;height:1px;background:var(--r);margin-block:7px}.article-list{display:grid;gap:4px;width:100%}.article-list button{display:grid;grid-template-columns:minmax(75px,1fr) 1.6fr 1fr;align-items:center;border:none;background:transparent;border-top:1px solid var(--r);text-align:left;border-radius:0;padding:14px 0}.article-list button:hover,.article-list button[aria-pressed=true]{background:#c3d4ff0a}.article-list small:last-child{text-align:right}.article-list span{letter-spacing:.06em}.capsule{padding:7px 20px;font-size:14px}.quiet{border:none;background:none;color:var(--soft);font-size:13px;padding-inline:8px}
.veil header button{background:#0c172370;border-color:#d4e9ff52;font-size:15px;font-weight:300}.veil .plate{height:58cqh;transform-origin:center;transition:opacity .4s}.veil section{gap:30px}.veil header.active{background:#0a1323bf;backdrop-filter:blur(10px)}.veil .choice,.question .choice,.thread .choice,.offset .choice{min-height:calc(100cqh - 105px);align-content:center;gap:26px}.veil .choice .choices{max-width:21em}
.thread .choices{display:grid;gap:11px;justify-items:start}.thread .choices button{border:none;background:none;font-size:clamp(19px,3cqw,24px);padding:5px 1px;backdrop-filter:none;border-radius:0;position:relative}.thread .choices button:after{content:'';position:absolute;bottom:2px;left:0;width:100%;height:1px;background:#b3cde288;transform-origin:left;transition:transform .28s}.thread .choices button:hover:after{transform:scaleX(.68)}.thread .choices:has(button:hover) button:not(:hover){opacity:.7}.thread section{max-width:450px}.thread .choice h1{font-weight:300}
.bilingual{background:#f2f3f5;color:#172234;--r:#24415b38;--soft:#576473;--blue:#18558e}.bilingual header:before{background:#f2f3f5}.bilingual p,.origin .after p{color:#343e4b}.bilingual .plate{mix-blend-mode:multiply}.bilingual .plate svg{filter:grayscale(1);mix-blend-mode:multiply}.bilingual section{gap:18px}.bilingual h2{font-size:18px}.bilingual .plate{height:34cqh}.bilingual h1{font-size:30px}.bilingual button[aria-pressed=true],.bilingual button:hover{background:#b0c5d942}.bilingual .choices{padding-top:14px}
.leading .opening{padding-top:31cqh;padding-bottom:12cqh}.leading .opening p{font-size:19px;line-height:1.58;letter-spacing:.045em;color:#e8edf4}.leading .plate{height:39cqh}.leading header{font-size:13px}
.track{display:flex;width:calc(100% + var(--g));padding-right:var(--g);overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;gap:12px}.track button{flex:0 0 83%;border-radius:0;border:none;padding:0;background:radial-gradient(#50627940,#05112012);scroll-snap-align:start;backdrop-filter:none}.track button[aria-pressed=true]{background:linear-gradient(145deg,#dce6ff1b,#394c6008)}.track:after{content:'';flex:0 0 14%}.track .plate{height:43cqh;padding:8px}.track button[aria-pressed=false] .plate svg{transform:translateX(-30%);opacity:.7}.track .plate svg{transition:transform .38s,opacity .38s}.gallery h2{letter-spacing:1.28px;font-size:18px;line-height:27px;font-weight:500}.gallery main{background:#121c2a}.legend{width:100%;display:grid;gap:7px;min-height:110px;align-content:start}.legend p{font-size:14px}.progress{height:1px;position:relative;background:var(--r);width:100%}.progress i{display:block;height:1px;background:#d9eeff;transition:transform .38s}
.origin header{transition:color .3s}.origin header.light{color:#14202e}.origin header:before{transition:background .25s}.origin header.light:before{background:#f3f5f9}.origin .after{background:#f3f5f9;color:#162331;--r:#385d8530;--soft:#476078;--blue:#265684;padding:9cqh var(--g);margin-inline:calc(var(--g) * -1);width:auto;max-width:none;min-height:78cqh}.origin .opening{min-height:74cqh}.origin .opening h1{font-size:27px;line-height:1.6}.origin .after button[aria-pressed=true]{background:#607f9f20}.editions .legend p{font-size:16px;line-height:28.8px}.editions .track button{flex-basis:84%}.editions .track button:last-of-type{flex-basis:84%}
.exhibit figure{position:relative;width:100%}.exhibit .plate{height:58cqh}.exhibit figcaption{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--r);padding-top:10px;margin-top:12px;gap:10px}.exhibit figcaption span{font-size:12px;border:1px solid var(--r);padding:2px 8px}.exhibit h2{font-weight:500}.anchor{display:grid;grid-template-rows:auto minmax(84px,42cqh) auto minmax(80px,1fr);gap:7px;overflow:hidden;padding-bottom:8px}.anchor .piece .plate{height:100%;min-height:0}.anchor .piece{min-height:0}.anchor .choices{flex-wrap:nowrap;width:100%;overflow:auto;scrollbar-width:thin}.anchor .choices button{flex:0 0 auto;padding-inline:11px}.anchor article{align-content:start;overflow:auto;padding:10px 0 32px;scrollbar-width:thin;height:100%;min-height:0;gap:14px}.anchor h1{font-size:clamp(19px,3cqw,28px);line-height:1.35}.question section{text-align:center;justify-items:center}.question h1{font-size:22px;line-height:39.6px;letter-spacing:4px}.question .choice.active{text-align:left;justify-items:start}.question .choice.active h1{letter-spacing:1px}.question .choices{justify-content:center}
.timeline .bar{display:flex;align-items:center;justify-content:center;gap:14px}.timeline .bar button{font-size:13px}.timeline .bar .symbol{width:42px;padding:0;display:grid;place-items:center}.symbol svg{width:18px;height:18px;fill:currentColor}.timeline section{justify-items:center}.timeline .article-list{max-width:600px}.variant mark{background:none;color:#ffb99d}.variant .versions{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:14px}.variant .versions h1{font-size:clamp(25px,4.2cqw,46px)}.variant aside{justify-self:end;text-align:right}.variant .plate{height:44cqh}.contents .opening{min-height:77cqh;justify-items:center;text-align:center}.contents h1{font-size:clamp(36px,6cqw,64px);letter-spacing:.02em;line-height:1.17}.contents article{gap:14px;background:#ecf3fc07}.contents .sheet{width:100%;border:0;background:none;padding:10px 0;border-radius:0;display:grid;gap:15px;text-align:left}.contents .plate{height:36cqh}.contents .sheet:hover{background:#bdcee810}
.offset .choice h1[lang=en]{font-family:Georgia,serif;line-height:1.15;font-size:clamp(27px,6cqw,58px);letter-spacing:.05em}.offset .choice h1[lang=en] span{display:block}.offset h1 span:nth-child(2){padding-left:13cqw}.offset h1 span:nth-child(3){padding-left:5cqw}.offset .choice h1{font-size:clamp(23px,4.3cqw,46px)}.offset .choices{gap:5px}.offset .choices button{padding-inline:12px}.offset header .choices button{padding-inline:8px}.offset header .choices{gap:1px}.light{background:radial-gradient(ellipse at 83% 52%,#bcdcff23,transparent 37%),#0e1621}.light .crop{height:32cqh;touch-action:pan-y}.light .bar{width:100%;display:flex;justify-content:space-between}.light h2{min-height:46px}.light section{min-height:calc(100cqh - 95px)}
@container typ (max-height:420px){header{min-height:42px;padding:5px 0}.anchor{grid-template-rows:auto 32cqh auto minmax(70px,1fr);gap:2px}.plate{height:36cqh}.track .plate{height:34cqh}.veil .choice,.question .choice,.thread .choice,.offset .choice{min-height:calc(100cqh - 65px);gap:14px}.anchor article{padding-top:4px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bp=(a,label,on,cl='',alt='')=>'<button data-a="'+a+'" class="'+cl+'"'+(on===undefined?'':' aria-pressed="'+on+'"')+(alt?' aria-label="'+alt+'"':'')+'>'+label+'</button>';
const num=n=>String(n+1).padStart(2,'0');
const locations=['右上の交差','上端の横線','横線の下の縦画と斜画','左側の横画','左下の折り返し','右下の折り返し'];
const readings=['右上に、斜めの線が交差する箇所があります。','上端には、両端に小さな輪のある横線が引かれています。','横線のすぐ下には短い縦画と斜めの線が見えます。','左側には横画がいくつも並びます。','左下では線が左右に折り返しながら下へ続きます。','右下にも折り返しがあり、左下の線と並びます。'];
function image(w,k=-1){
 const u=w.units[k],W=u?u[3]*w.w:w.w,H=u?u[4]*w.h:w.h;
 return '<div class="'+(u?'crop':'plate')+'"><svg role="img" aria-label="'+escape(u?locations[k]:w.title)+'" viewBox="0 0 '+W+' '+H+'"><svg style="width:'+W+'px;height:'+H+'px;overflow:hidden"><image href="'+escape(w.src)+'" x="'+(u?-u[1]*w.w:0)+'" y="'+(u?-u[2]*w.h:0)+'" width="'+w.w+'" height="'+w.h+'" preserveAspectRatio="none"/></svg></svg></div>'
}
function type93(host,d){
 const m=meta[d.id],style=m.key.slice(3),root=document.createElement('div');root.className='type93';host.append(root);Object.assign(host.dataset,{tech:m.title,change:m.change,hint:m.hint});
 const dom=root.attachShadow({mode:'open'}),$=q=>dom.querySelector(q),$$=q=>[...dom.querySelectorAll(q)],reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 const zz=window.ZZ,edition=w=>w.date==='1708'?'1708年刊':'明刊本',name=w=>escape(w.title);
 const is=(...s)=>s.includes(style),choices=['家族の幸せ','仕事のこと','学びのこと'];
 const decks=is('editions')?[zz[0],zz[1]]:[zz[4],zz[3],zz[6],zz[8],zz[10]];
 let i=0,u=1,opened=false,answer=-1,sub=-1,lang=0,play=!reduced(),timer=0,frame=0,pointer,stop=false;
 const page=()=>is('gallery','editions')?decks[i]:zz[4+i];
 root.atlasTarget=()=>is('thread','question','offset')||is('floating')&&opened?{wish:true,lang:'ja'}:{lang:'ja',loc:page().id+'~'+Math.min(u,page().units.length-1)};
 const chooseEdit=()=>'<div class="choices">'+[0,1].map(k=>bp('i'+k,edition(zz[4+k]),k===i)).join('')+'</div>';
 const catalog=()=>'<div class="article-list">'+[0,1].map(k=>bp('i'+k,'<small>'+edition(zz[4+k])+'</small><span>'+name(zz[4+k])+'</span><small>刊本</small>',k===i)).join('')+'</div>';
 const head=(right='',left='Talisman Atlas')=>'<header><strong>'+left+'</strong>'+right+'</header>';
 const words=()=>'<div class="choices">'+choices.map((x,k)=>bp('a'+k,x,answer===k)).join('')+'</div>';
 const observe=()=>'<small>『鎮宅靈符』　'+edition(page())+'　'+page().id+'</small>';
 const reset=()=>bp('reset','選び直す',undefined,'quiet');
 function wish(){
   let title='どんな願いを<br>お持ちですか。',short=choices;
   if(is('offset')){
    title=['<span>WHAT</span><span>DO YOU</span><span>WISH FOR?</span>','どんな願いを<br>お持ちですか。','你想为谁<br>许个愿？'][lang];
    short=[['Family','Work','Study'],choices,['家人','朋友','自己']][lang];
   }
   const again=is('offset')?['Choose again','選び直す','重新选择'][lang]:'選び直す';
   const secondary=[['健やかに過ごしたい','仲よく暮らしたい'],['新たな一歩を踏み出したい','仕事を続けたい'],['試験に受かりたい','学びを深めたい']];
   let txt='<h1 lang="'+(is('offset')?['en','ja','zh-Hans'][lang]:'ja')+'">'+title+'</h1><div class="choices">'+short.map((x,k)=>bp('a'+k,x,answer===k)).join('')+'</div>';
   if(answer>=0){
     txt='<small>'+short[answer]+'</small>';
     if(is('offset'))txt+='<h1>'+[['For my family','For my work','For my studies'],['家族の幸せを願う','仕事のことを願う','学びのことを願う'],['为家人许愿','为朋友许愿','为自己许愿']][lang][answer]+'</h1>';
     else if(sub<0)txt+='<h1>いま、願うこと</h1><div class="choices">'+secondary[answer].map((x,k)=>bp('b'+k,x,false)).join('')+'</div>';
     else txt+='<h1>'+secondary[answer][sub]+'</h1><p>心に留めておきたい願い</p>';
     txt+=bp('reset',again,undefined,'quiet')
   }
   return '<section class="choice '+(answer>=0?'active':'')+'">'+txt+'</section>';
 }
 function legend(){
   const w=page();
   return '<div class="progress"><i style="width:'+100/decks.length+'%;transform:translateX('+100*i+'%)"></i></div><div class="row"><small>'+edition(w)+'</small><small>'+num(i)+' / '+num(decks.length-1)+'</small></div><h2>'+name(w)+'</h2><p>'+(is('editions')?i?'1708年刊の「釜鳴」。明刊本と見比べると、図の縦横比が異なります。':'明刊本の「釜鳴」。横線の両端に輪が見えます。':'『鎮宅靈符』　'+w.id)+'</p>'
 }
 function screen(){
   const w=page();
   switch(style){
   case 'veil':return head(bp('open',opened?'閉じる':'願い',opened,'capsule'))+(opened?wish():'<section>'+image(w)+'<h1>願いを、<br>ことばに。</h1><p>家族のこと、仕事のこと。いま心に浮かんだことを、一つ選んでください。</p>'+words()+'</section>');
   case 'thread':return head('<small>Make a Wish</small>')+wish();
   case 'bilingual':return head(bp('open',opened?'解説':'原題',opened))+'<section><small>Plate Notes</small>'+image(w)+'<h1>'+name(w)+'</h1>'+observe()+(opened?'<h2>「猪猫犬」・「猫犬」</h2><p>二つの刊本に記された題を、原字のまま並べています。</p>':'<p>明刊本の題は「猪猫犬」、1708年刊の題は「猫犬」です。図版ごとに原題を示しています。</p>')+chooseEdit()+'</section>';
   case 'leading':return head('<small>原典を読む</small>')+'<section class="opening"><h1>鎮宅靈符</h1><p>同じ図順にある符でも、<br>刊本によって題が異なります。</p>'+bp('down','刊本の一覧',undefined,'quiet')+'</section><section id="second">'+image(w)+observe()+catalog()+'</section>';
   case 'gallery':case 'editions':return head('<small>'+(is('gallery')?'図版一覧':'異版を読む')+'</small>')+'<section><div tabindex="0" aria-label="図版を選択" class="track">'+decks.map((p,k)=>bp('i'+k,image(p),i===k,'',name(p)+' '+edition(p))).join('')+'</div><div class="legend">'+legend()+'</div><nav class="choices">'+decks.map((p,k)=>bp('i'+k,is('gallery')?num(k):edition(p),k===i)).join('')+'</nav></section>';
   case 'origin':return head('<small>地域と刊本</small>')+'<section class="opening"><div class="piece"><h1>'+(i?'日本<br>1708年':'中国<br>明代')+'</h1>'+image(w)+'</div>'+bp('down','書誌情報')+'</section><section class="after" id="second"><small>刊本の地域</small><h1>'+(i?'日本':'中国')+'</h1>'+observe()+'<p>図版名　'+name(w)+'<br>出土地　記載なし<br>所蔵先　未確認</p>'+chooseEdit()+bp('up','図に戻る',undefined,'quiet')+'</section>';
   case 'exhibit':return head('<small>図録</small>')+'<section><figure>'+image(w,opened?1:-1)+'<figcaption><span>'+(opened?'部分図':'図版')+'</span><small>'+edition(w)+' ・ '+w.id+'</small></figcaption></figure><h2>『鎮宅靈符』の「猪猫犬」</h2>'+bp('open',opened?'全体図':'部分図',opened)+'<p>'+readings[1]+'</p></section>';
   case 'anchor':return head('<small>'+num(u)+' / 06</small>')+'<div class="piece">'+image(w)+image(w,u)+'</div><div class="choices">'+locations.map((x,k)=>bp('part'+k,x,u===k)).join('')+'</div><article tabindex="0"><h1>'+locations[u]+'</h1><p>'+readings[u]+'</p>'+observe()+'<div class="jumper"></div><small>図中の位置</small><p>選んだ箇所は「猪猫犬」の一部です。右側には、この箇所を切り出した画像を示しています。</p><p>各部の名称は、線の特徴や位置をもとに付けたものです。原典に記された名称とは限りません。</p><small>'+w.id+'~'+u+'</small></article>';
   case 'question':return head('<small>願い</small>')+wish();
   case 'timeline':return head('<small>刊本の年表</small>')+'<section>'+image(w)+observe()+'<div class="bar">'+bp('down','詳細')+bp('pause','<svg viewBox="0 0 20 20"><path d="'+(play?'M5 4h3v12H5zM12 4h3v12h-3z':'M5 3v14l11-7z')+'"/></svg>',undefined,'symbol',play?'一時停止':'再生')+'</div></section><section id="second"><small>刊本</small>'+catalog()+bp('up','表示中の図に戻る',undefined,'quiet')+'</section>';
   case 'variant':return head(bp('open',opened?'強調を解除':'異文を示す',opened))+'<section>'+image(w)+'<aside>'+observe()+'</aside><div class="versions"><div><small>明刊本</small><h1>'+(opened?'<mark>猪</mark>':'猪')+'猫犬</h1></div><div><small>1708年刊</small><h1>猫犬</h1></div></div>'+chooseEdit()+(opened?'<p>明刊本の題には「猪」があります。この違いだけでは、図の由来や両者の関係は判断できません。</p>':'')+'</section>';
   case 'contents':return head('<small>特集</small>')+'<section class="opening"><h1>ふたつの<br>刊本を<br>ひらく。</h1>'+bp('down','図版へ')+'</section><article id="second">'+[0,1].map(k=>bp('i'+k,image(zz[4+k])+'<small>'+edition(zz[4+k])+'</small><h2>'+name(zz[4+k])+'</h2>'+(k===i?'<p>'+zz[4+k].id+' ・ 『鎮宅靈符』</p>':''),i===k,'sheet')).join('')+bp('up','冒頭に戻る',undefined,'quiet')+'</article>';
   case 'offset':return head('<div class="choices">'+['EN','日本語','中文'].map((n,k)=>bp('lang'+k,n,k===lang,'quiet')).join('')+'</div>')+wish();
   case 'light':return head('<span class="number">'+num(u)+' / 06</span>','Detail')+'<section>'+image(w,u)+'<h2>'+locations[u]+'</h2><p>'+readings[u]+'</p><small>'+w.id+'~'+u+'</small><div class="bar">'+bp('back','前へ')+bp('next','次へ')+'</div></section>';
   }
 }
 dom.innerHTML='<style>'+css+'</style><main class="'+style+'" lang="ja" tabindex="0"></main>';
 const main=$('main');
 function move(y){main.scrollTo({top:y,behavior:reduced()?'instant':'smooth'})}
 function show(){
   const focus=dom.activeElement?.dataset.a,scroll=main.scrollTop;
   const rail=$('.anchor .choices')?.scrollLeft||0;
   main.innerHTML=screen();main.scrollTop=scroll;
   if(focus)$('button[data-a="'+focus+'"]')?.focus({preventScroll:true});
   if(is('anchor')){
     const bar=$('.choices'),current=$('.choices [aria-pressed=true]');bar.scrollLeft=rail;const r=bar.getBoundingClientRect(),q=current.getBoundingClientRect();
     if(q.left<r.left||q.right>r.right)bar.scrollLeft+=q.left-r.left-(r.width-q.width)*.5;
   }
   if(is('gallery','editions'))$('.track').addEventListener('scroll',track,{passive:true});
   if(!reduced())for(const el of $$('.piece .crop,article,section,main.light .crop'))el.animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'});
   scrollFx()
 }
 function track(){
   cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
     if(stop)return;
     const row=$('.track'),list=$$('.track button'),nearest=list.map((b,k)=>[Math.abs(b.offsetLeft-list[0].offsetLeft-row.scrollLeft),k]).sort((a,b)=>a[0]-b[0])[0][1];
     i=nearest;
     for(const b of $$('.track button,nav.choices button'))b.setAttribute('aria-pressed',String(b.dataset.a==='i'+i));
     $('.legend').innerHTML=legend()
   })
 }
 function scrollFx(){
   if(is('origin'))$('header').classList.toggle('light',$('#second').getBoundingClientRect().top<main.getBoundingClientRect().top+35);
   if(is('veil')&&!opened){$('header').classList.toggle('active',main.scrollTop>15);$('.plate').style.opacity=String(Math.max(.2,1-main.scrollTop/Math.max(main.clientHeight*.55,120)))}
 }
 main.addEventListener('scroll',scrollFx,{passive:true});
 function act(c){
   const n=Number(c.at(-1));
   if(c==='up'||c==='down'){
      if(is('timeline')&&c==='down'){play=false;show()}
      move(c==='up'?0:$('#second').offsetTop-$('header').offsetHeight);return
   }
   if(c==='open')opened=!opened;
   else if(c==='reset'){answer=-1;sub=-1}
   else if(/^a\d/.test(c)){answer=n;opened=true;sub=-1}
   else if(/^b\d/.test(c))sub=n;
   else if(/^lang/.test(c)){lang=n;answer=-1}
   else if(c==='pause')play=!play;
   else if(c.startsWith('part'))u=n;
   else if(/^i\d/.test(c)){
     if(is('gallery','editions')){
       const b=$$('.track button');
       $('.track').scrollTo({left:b[n].offsetLeft-b[0].offsetLeft,behavior:reduced()?'instant':'smooth'});return
     }
     i=n;if(is('timeline'))play=false
   }else if(['next','back'].includes(c))u=(u+(c==='next'?1:5))%6;
   show();if(is('veil','question','thread','offset'))main.scrollTop=0;if(is('anchor'))$('article').scrollTop=0
 }
 main.addEventListener('click',e=>{const c=e.target.closest('button')?.dataset.a;if(c)act(c)});
 main.addEventListener('keydown',e=>{
  if(is('gallery','editions','light')&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.stopPropagation();e.preventDefault();const k=e.key==='ArrowLeft'?-1:1;
   if(is('light'))act(k>0?'next':'back');else act('i'+((i+k+decks.length)%decks.length))
  }
 });
 if(is('timeline'))timer=setInterval(()=>{if(play&&!document.hidden&&!stop&&main.scrollTop<60){i=1-i;show()}},4000);
 if(is('light')){
   main.addEventListener('pointerdown',e=>{if(e.target.closest('.crop')){pointer=e.clientX;main.setPointerCapture?.(e.pointerId)}});
   main.addEventListener('pointerup',e=>{if(pointer!==undefined&&Math.abs(pointer-e.clientX)>25)act(e.clientX<pointer?'next':'back');pointer=undefined});
   main.addEventListener('pointercancel',()=>pointer=undefined)
 }
 show();return ()=>{stop=true;clearInterval(timer);cancelAnimationFrame(frame);root.remove()}
}
type93.ids=Object.keys(meta);type93.meta=meta;window.type93=type93;
})();
