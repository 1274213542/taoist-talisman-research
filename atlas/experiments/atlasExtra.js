/* Codex · 2026-12-29 · Additional sky studies; experimental geometry represents
   book, plate count, title and catalogue order. No shape equivalence is asserted. */
(()=>{
'use strict'
const atlas={
566:['全域与单区档案','切到「分区」，在星图点符查看档案。','切到单书，目录只列该书。点图在旁边更新出处，手机保留短题。'],
568:['星空、轨迹、窗口表','切换实时图、轨迹和时段表，点行定位。','同一批图版可以从运动、路径或出现次序进入。时刻为巡览用时。'],
574:['放大展开分区边界','向上滚动或拖动缩放，切换区域边界。','远景看书群密度，进入局部后才展开题名。'],
575:['局部筛选与低干扰模式','切换淡化和隐藏，留意框外成员。','筛选只在选中区域起效。简洁模式减少文字与网格。'],
576:['两级目的地','点团名或单个目的地，镜头到达后读图。','远景标出大书群，按书或单幅选择不同的到达距离。'],
578:['轨迹与名称分离','关闭名称，再独立开关轨道和尾迹。','取消题签时运动继续，选中书目的位置没有变化。'],
579:['分级显隐','点分组开关，再单独点一个图号。','将书、图和整体显隐分开设置，图号可独立恢复。'],
581:['预设观测位置','点选预设，再复位到圆形全景。','以镇宅、六甲和五岳为起点，镜头转向对应的真实图群。'],
584:['保留局部折线','点「只留三组」，再逐组查看。','保留三条不同的图序路径，次要轨迹消退。形态不表示宗教关系。'],
616:['象限地名录','转动星图，点象限，再从书名录移至单幅。','每个象限都有可查的书目入口，清单能跳回该书原符。'],
617:['关闭衬星保留主星','开关背景星，切换前视和侧视。','撤去背景星，保留所选书的题签和卷内图序线。'],
618:['两套着色与平投影','切换书系色和图量色，再压成平面。','身份色标出不同书系，图量色只编码收图规模。'],
619:['银河热区分层','分别启用热度、边界、分区和位置。','旋涡底层按各书图量配置星点，图层互不替换。'],
620:['题录双重筛选','分别指定书名和题字，两项条件共同生效。','按题名含字与书目筛选，连线只表示题名中含所选文字。'],
621:['全空、地平与穹顶','在三种观察方式间切换，再点图定位。','选中图号随投影变化移动，切换时保留当前对象。'],
622:['每书独立轨道中心','点局部星系核心，再展开其中一段图序。','将每本书设为独立参照中心，大型书群先用计数概括。'],
624:['编号路径与分区入口','点分区短名，选一处有标号的停靠点。','以目录号标记可停靠图版，其他符仍留作背景。'],
625:['底片、轮廓与边界','开关底片与轮廓，经过或点选书群。','仅当前区域显示边界。书内连线遵循图序。'],
626:['地面和天外视角','翻转视点，点亮图序中的分支。','从内部仰视过渡到外部俯看，所选图号保持不变。'],
627:['触点详情与独立显示层','在圆盘点一枚符，逐层开关网格、名称与图序。','触摸先显示图号。淡去题签不影响卷内次序和位置。'],
628:['可检索的天球','搜「六甲」或「鎮宅」，开关长题。','筛选能直接转到对应书群，短题和原题可切换。'],
629:['向上拉开地图档案','点轨迹上的图或从列表选择，再上拉下方短栏。','地图和列表共享焦点。上拉才展开原图详情，下滑收回。'],
630:['题名层级与单体名称','轮换短名、原题、编号与关闭，再开单幅题名。','书系长名和单幅文字分别控制，缩小后仍可调出原题。'],
632:['从空间压成平面','切换投影，再调整图数区间。','按实际图量区间改变标记，保留深度投影与平面位置的差异。'],
638:['沿丝带穿行','切换环视和飞行，左右拖动改变视向。','让成群的符分布在几条有间隔的弯曲带上，留下连续暗区。'],
639:['方位与图号配对','开方位目录并点选一行，切换连线。','以《五嶽神符》题名中的方位及原题选图，避免将星宿意义套入符图。'],
700:['从总量进入群内计数','点一个密集星团，核对收图量，返回后再选。','全景显示书群总量，进入单书后只留下该书名与全部成员。'],
703:['选中金环与收起释文','点亮某组，收起右侧短题。','金环提示目前选择，收起文字时位置和亮度不重置。'],
704:['星旁短题与选中列','点亮点位或切换右侧选中行。','选中项保留单幅原题及编号，星旁标签随视点移动。'],
707:['恢复进入前的视野','拖动或缩放，点图进入，再点返回。','退出时恢复进入前的书、角度和视野读数。仅本次试演有效。']
};
const world=new Image(),sheet=new Image(),sky=new Image(),D=Math.PI/180,PI=Math.PI,T=2*PI, {sin,cos,sqrt,abs,min,max,hypot,atan2,floor,round,exp}=Math;

const clamp=(n,l=0,r=1)=>min(r,max(l,n)),mix=(a,b,f)=>a+(b-a)*f,mod=(i,n)=>((i%n)+n)%n;
const coords={始兴:[114.06,24.95],仁化:[113.75,25.09],吐鲁番:[89.19,42.95],咸阳:[108.71,34.33],敦煌:[94.66,40.14],成都:[104.06,30.66],巴中:[106.75,31.87],平武:[104.53,32.41],南城:[116.64,27.55]};
const short=['鎮宅','素靈','混元','六甲','五嶽','石景','靈寶','五籍'];
const F=(host,d)=>{
 const id=+d.id.slice(1),B=window.trials.books,L=d.list,meta=atlas[id],white=false,ids=(...ns)=>ns.includes(id);
 const fallback=d.kind==='link',obs=d.note||'',inferred=obs.includes('项目说明')||obs.includes('实页观察')||d.level==='说明页或图示'||d.level==='片段有局限'||id===21;
 host.dataset.tech=meta[0];host.dataset.hint=meta[1];host.dataset.change=(fallback?'缺少原站画面。':inferred?'依据原页资料试作。':'')+meta[2];
 if(!sheet.src){sheet.src=d.sprite;sky.src=d.sky}
 const root=document.createElement('div');root.style.cssText='position:absolute;inset:0;display:block';host.append(root);
 const sh=root.attachShadow({mode:'open'});sh.innerHTML='<style>:host{font:13px/1.45 -apple-system,system-ui,sans-serif;color:'+(white?'#132634':'#f2f4f6')+';--ink:'+(white?'#122632':'#f3f7ff')+';--glass:'+(white?'#ffffffda':'#1019239c')+'}*{box-sizing:border-box}canvas{display:block;width:100%;height:100%;background:#050917;touch-action:none;cursor:grab;outline-offset:-4px}canvas:active{cursor:grabbing}header,footer{position:absolute;left:0;right:0;display:flex;gap:5px;padding:9px 10px;align-items:center;pointer-events:none}header{top:0;justify-content:space-between;background:linear-gradient(var(--glass),transparent)}footer{bottom:0;justify-content:center;flex-wrap:wrap;align-content:end;background:linear-gradient(transparent,var(--glass));pointer-events:none}button,input{color:inherit;font:inherit;font-size:12px;height:36px;min-width:34px;border:1px solid #7796ac5f;border-radius:6px;padding:0 10px;cursor:pointer;pointer-events:auto;background:var(--glass);backdrop-filter:blur(12px)}button:hover,button[aria-pressed=true]{background:#c5e7e8;color:#13232c}input[type=range]{accent-color:#8ad9d1;flex:1 1 84px;min-width:45px;max-width:50%;padding:0}input[type=search]{width:128px;min-width:70px}button:focus-visible{outline:2px solid #94e9ee}output{font-size:12px;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;letter-spacing:.03em}input.vert{position:absolute;right:6px;top:20%;writing-mode:vertical-lr;direction:rtl;width:30px;height:58%;min-width:20px;accent-color:#ddd} @media(max-width:390px){button{padding:0 8px}}</style><canvas aria-label="试演视图，用方向键切换或调节视角" tabindex="0"></canvas><header><output></output></header><footer></footer>';
 const $=s=>sh.querySelector(s),c=$('canvas'),g=c.getContext('2d'),bar=$('footer'),head=$('header'),status=$('output'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let W,H,X,Y,U,S,dpr,clock=0,time=0,stamp=performance.now(),raf=0,events=[],drag=null,cursor=null,paused=reduce,src=0,k=0,z=1,tz=1,r=.5,yaw=0,pitch=0,tx=0,ty=0,mx=0,my=0,mode=0,f=0,alt=0,bits=0,check=0,sel=0,save=null,jump=0,focus=0,idx=0,seq=0,input=null,slider=null,temp='',action=0,aux=0,hover=false;
 let seed=id*7919+555;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pts=Array.from({length:1480},(_,i)=>[rnd(),rnd(),rnd(),rnd(),rnd(),rnd()]);
 let black='#050913',aqua='#a1e6dd',gold='#f5cc8e',snow=white?'#172a37':'#f0f5fc',soft=white?'#375368':'#afc6dc',skyblue='#73ade7';
 const imgs=d.img.map(p=>{let m=new Image();m.src=p;return m}),thumbs=L.map(v=>{let m=new Image();m.src=v.img;return m});
 const box=(x,y,w,h,fill,alpha=1)=>{g.globalAlpha=clamp(alpha);g.fillStyle=fill;g.fillRect(x,y,w,h)};
 function label(txt,x,y,size=12,col=snow,align='center',maxW=W-16,opacity=1){
  if(maxW<8)return;g.globalAlpha=clamp(opacity);g.fillStyle=col;g.textAlign=align;g.textBaseline='middle';g.font=size+'px -apple-system,system-ui,sans-serif';txt=String(txt);if(g.measureText(txt).width>maxW){while(txt&&g.measureText(txt+'…').width>maxW)txt=txt.slice(0,-1);txt+='…'}g.fillText(txt,x,y)
 }
 const line=(x,y,u,v,col=soft,opacity=.6,w=1)=>{g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=col;g.globalAlpha=clamp(opacity);g.lineWidth=w;g.stroke()};
 const dot=(x,y,size,col=snow,opacity=1)=>{g.beginPath();g.arc(x,y,max(size,0),0,T);g.fillStyle=col;g.globalAlpha=clamp(opacity);g.fill()};
 const ring=(x,y,rw,rh=rw,col=soft,opacity=.42,tilt=0,from=0,to=T,w=.7)=>{g.beginPath();g.ellipse(x,y,max(rw,.001),max(rh,.001),tilt,from,to);g.strokeStyle=col;g.lineWidth=w;g.globalAlpha=clamp(opacity);g.stroke()};
 const glow=(x,y,size,col,alpha=.5)=>{if(size<1)return;let m=g.createRadialGradient(x,y,0,x,y,size);m.addColorStop(0,col);m.addColorStop(1,col+'00');box(x-size,y-size,2*size,2*size,m,alpha)};
 const draw=(img,x,y,w,h,ang=0,alpha=1)=>{if(!img?.naturalWidth)return;const s=min(w/img.naturalWidth,h/img.naturalHeight);g.save();g.translate(x,y);g.rotate(ang);g.globalAlpha=clamp(alpha);g.drawImage(img,-img.naturalWidth*s/2,-img.naturalHeight*s/2,img.naturalWidth*s,img.naturalHeight*s);g.restore()};
 const plate=(j=0,i=0)=>B[mod(j,8)].plates[mod(i,B[mod(j,8)].count)];
 const spr=(j,i,x,y,h,alpha=1,rot=0)=>{if(!sheet.naturalWidth||h<1)return;let n=plate(j,i)[0];g.save();g.translate(x,y);g.rotate(rot);if(white)g.filter='invert(1)';g.globalAlpha=clamp(alpha);g.drawImage(sheet,n%48*64,floor(n/48)*64,64,64,-h/2,-h/2,h,h);g.restore()};
 const title=(j,i)=>plate(j,i)[1],code=(j,i)=>plate(j,i)[2],tid=(j,i)=>code(j,i)+'   '+title(j,i);
 const hit=(x,y,w,h,fn)=>events.push([x,y,w,h,fn]),point=(x,y,fn,s=19)=>hit(x-s,y-s,2*s,2*s,fn);
 const fire=(x,y)=>{for(let i=events.length-1;i>=0;i--){const [l,t,w,h,fn]=events[i];if(x>=l&&y>=t&&x<=l+w&&y<=t+h){fn();return true}}return false};
 const caption=(text,info='',x=X,y=H-bar.offsetHeight-15)=>{if(info)label(info,x,y-21,11,soft);label(text,x,y,13,snow)};
 const cover=(x,y,w,h)=>{box(x,y,w,h,white?'#fff':'#0a1521',.95);line(x,y,x+w,y,snow,.2)};
 const crop=(x,y,w,h)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip()};
 const set=n=>{mode=n;action=clock},choose=(j,i=0)=>{sel=j;idx=i;action=clock},flip=i=>{bits^=1<<i},on=i=>!!(bits&(1<<i));
 const button=(text,fn,active=null,place=bar)=>{
  const el=document.createElement('button');el.textContent=text;el.type='button';el.onclick=()=>{fn();action=clock;sync()};place.append(el);if(active)states.push([el,active]);return el
 };
 const states=[];const sync=()=>{for(let [el,fn] of states){const v=fn();if(typeof v==='string')el.textContent=v;else el.setAttribute('aria-pressed',String(!!v))}if(slider)slider.value=round(r*1000)};
 const range=(name,start=.5,vertical=false,fn=null)=>{r=start;slider=document.createElement('input');slider.type='range';slider.setAttribute('aria-label',name);slider.min=0;slider.max=1000;slider.value=round(1000*r);slider.oninput=()=>{r=slider.value/1000;if(fn)fn(r)};if(vertical)slider.className='vert';(vertical?sh:bar).append(slider)};
 const search=(placeholder='题名或图号')=>{input=document.createElement('input');input.type='search';input.placeholder=placeholder;input.setAttribute('aria-label',placeholder);input.oninput=()=>{temp=input.value.toLowerCase().trim();runSearch()};input.onkeydown=e=>{if(e.key==='Enter'){runSearch();input.blur();c.focus()}};head.append(input)};
 const entries=B.flatMap((b,j)=>b.plates.map((p,i)=>({j,i,v:(b.title+' '+short[j]+' '+p[2]+' '+p[1]).toLowerCase()})));
 let results=entries;function runSearch(){results=entries.filter(e=>e.v.includes(temp)&&(id!==38||(!alt||e.j===alt-1)&&(!bits||e.i<6)));if(results.length){sel=results[0].j;idx=results[0].i;action=clock;if(id===56)tz=1.6;if(id===19)tz=2.3}}
 const move=(dir=1)=>{idx=mod(idx+dir,B[sel].count);action=clock};
 const book=(j=1)=>{sel=mod(sel+j,8);idx=0;action=clock};
 const active=(n,l,fn=null,place)=>button(l,()=>{flip(n);if(fn)fn()},()=>on(n),place);
 const play=()=>button('暂停',()=>paused=!paused,()=>paused?'播放':'暂停');
 const cycle=(names,fn=null)=>button(names[0],()=>{set((mode+1)%names.length);fn?.()},()=>names[mode]);
 const toggle=(a,b)=>cycle([a,b]);
 const home=()=>{tx=ty=mx=my=yaw=pitch=0;tz=z=1;set(0)};
 const panMem=()=>button('记住',()=>{save={sel,idx,yaw,pitch,tx,ty,tz,temp}},()=>!!save);
 const recall=()=>button('恢复',()=>{if(save){({sel,idx,yaw,pitch,tx,ty,tz,temp}=save);if(input)input.value=temp}});


 const zoom=(factor,x=X,y=Y)=>{const next=clamp(tz*factor,.58,ids(4,45)?8:3.9);let k=next/tz;tx=(x-X)*(1-k)+tx*k;ty=(y-Y)*(1-k)+ty*k;tz=next};
 const zoomBar=()=>{button('−',()=>zoom(.79));button('＋',()=>zoom(1.27))};
 const nextSite=()=>button('换地点',()=>{seq=mod(seq+1,L.length);tx=ty=0;action=clock});
 const update=()=>{const v=root.getBoundingClientRect();W=max(v.width,2);H=max(v.height,2);X=W/2;Y=H/2-4;U=min(W,H-60);S=clamp(U,160,650);dpr=min(devicePixelRatio||1,2);c.width=round(W*dpr);c.height=round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0)};

function init(){
 const switchTo=(labels,fn=i=>set(i))=>labels.forEach((t,i)=>button(t,()=>fn(i),()=>mode===i));
 const nextB=()=>button('换书',()=>book());
 switch(id){
 case 566:toggle('分区','全域');nextB();button('下幅',()=>move());break;
 case 568:switchTo(['实时图','轨迹','时段表']);play();break;
 case 574:active(0,'边界');bits=1;range('放大层次',.26);nextB();break;
 case 575:cycle(['淡化 → 隐藏','隐藏 → 还原','还原 → 淡化']);active(0,'简洁');nextB();break;
 case 576:button('书群',()=>set(1));button('单幅',()=>set(2));nextB();button('复位',()=>set(0));break;
 case 578:bits=7;['题名','轨道','尾迹'].forEach((t,i)=>active(i,t));play();break;
 case 579:button('全部',()=>{bits=alt=0});button('整组',()=>{alt^=1},()=>alt);nextB();break;
 case 581:switchTo(['复位','鎮宅','六甲','五嶽']);break;
 case 584:toggle('只留三组','全部路径');button('下一组',()=>{sel=mod(sel+1,3)});break;
 case 616:toggle('分区书目','收起书目');button('下个象限',()=>sel=(sel+2)%8);break;
 case 617:bits=1;active(0,'背景星');toggle('侧视','正视');nextB();break;
 case 618:toggle('按图量','按书系');active(0,'平面');break;
 case 619:bits=13;['热度','边界','分区','位置'].forEach((n,j)=>active(j,n));break;
 case 620:button('全部书',()=>{alt=alt===0?2:alt===8?1:alt===1?0:alt+1},()=>alt?short[alt-1]:'全部书');cycle(['含「符」','含「火」','含「天」','含「帝」','含「甲」']);break;
 case 621:switchTo(['全空','地平','穹顶']);button('下幅',()=>{idx=(idx+1)%30});break;
 case 622:toggle('展开区段','概括');nextB();button('下段',()=>{idx=mod(idx+8,B[sel].count);set(1)});break;
 case 624:toggle('短题','全景');nextB();break;
 case 625:bits=3;active(0,'底片');active(1,'轮廓');nextB();break;
 case 626:toggle('外部','仰视');button('下幅',()=>move());break;
 case 627:bits=7;['名称','网格','连线'].forEach((t,i)=>active(i,t));break;
 case 628:search('检索书名');toggle('显示原题','显示短题');nextB();break;
 case 629:active(0,'目录');toggle('展开','收起');nextB();break;
 case 630:cycle(['改为原题','改为编号','隐藏书名','显示短名']);active(0,'单幅题名');active(1,'轮廓');break;
 case 632:toggle('平面投影','空间投影');button('全部图量',()=>{alt=(alt+1)%4},()=>['全部图量','小于 20','20 至 100','超过 100'][alt]);break;
 case 638:toggle('转为飞行','转为环视');play();break;
 case 639:sel=4;bits=3;active(0,'方位目录');active(1,'连线');break;
 case 700:toggle('进入本书','退回总览');nextB();break;
 case 703:toggle('收起短题','展开短题');nextB();break;
 case 704:button('下幅',()=>{idx=mod(idx+1,8)});active(0,'短名');bits=1;break;
 case 707:toggle('单幅','返回');zoomBar();nextB();break;
 }
 sync()
}
const swatch=['#4e9bc6','#ffc570','#84c9b2','#be8ce8','#d58594','#a4d6f4','#98ebd8','#e4cbac'];
 function back(bg=black,N=270,photo=.21){
  box(0,0,W,H,bg);if(photo>0&&sky.naturalWidth){let bw=max(W*1.2,H*1.6);g.globalAlpha=photo;g.drawImage(sky,X-bw/2+cos(yaw)*.04*W,Y-bw*.375+sin(pitch)*H*.04,bw,bw*.75)}
  for(let i=0;i<N;i++){let [a,b,v,t,p]=pts[i];box(mod(a*W+yaw*v*40+time*v,W),mod(b*H+pitch*v*24,H),v*1.7+.2,v*1.7+.2,p>.6?'#cde9ff':snow,.07+t*.63)}
 }
 const project=(a,r1,sl=.48,x=X,y=Y,rot=0)=>{let u=r1*cos(a),v=r1*sin(a)*sl;return[x+u*cos(rot)-v*sin(rot),y+u*sin(rot)+v*cos(rot)]};
 const data=()=>B[sel].title+'　'+B[sel].count+' 幅';
 const info=j=>short[j]+'   '+B[j].count;
 const pos=(i,j)=>[X+S*(pts[i][0]-.5)*1.1,Y+S*(pts[i][1]-.5)*.83];
 const toggleRow=(i,x,y,txt,checked,fn,w=92)=>{if(checked)box(x,y,w,30,'#98f0ef',.16);dot(x+8,y+15,3,checked?aqua:'#425262');label(txt,x+16,y+15,12,checked?snow:soft,'left',w-19);hit(x,y,w,30,fn)};
 function galaxy(X1=X,Y1=Y,w=S*.57,h=.47,spin=0,rot=0,n=1060,tint='#6688d8',star=1){
  g.save();g.translate(X1,Y1);g.rotate(rot);g.scale(1,h);glow(0,0,w,tint,.4);glow(0,0,w*.36,'#f8cfac',.69);
  for(let i=0;i<n;i++){const [m,n1,k,v,s]=pts[i],q=m**1.75,r=w*q,A=i%3*T/3+q*5.26+n1*1.25+spin;const x=cos(A)*r+w*.09*(k-.5),y=sin(A)*r+w*.15*(v-.5);dot(x,y,(.42+s*star)*min(2,w/125),q<.26?gold:n1>.65?tint:snow,.22+v*.65)}
  g.restore()
 }
 function readCard(j,i,x,y,w,h){cover(x,y,w,h);spr(j,i,x+w*.19,y+h/2,min(w*.29,h*.83));label(title(j,i),x+w*.36,y+h*.37,13,snow,'left',w*.61);label(code(j,i),x+w*.36,y+h*.68,11,soft,'left',w*.61)}

 function frameDraw(){
  let s=S,t=time,phase=yaw+t*.114,ctr=[X,Y],subtext=data(),wide=W>490;
  const path=(ls,col=soft,a=.48)=>{for(let i=1;i<ls.length;i++)line(...ls[i-1],...ls[i],col,a,.94)};
  function node(j,p,h=s*.08,fn=()=>choose(j),txt=short[j],i=0,alpha=1,col=null){
   let [x,y]=p;if(col)glow(x,y,h*1.48,col,alpha*.53);spr(j,i,x,y,h,alpha);
   if(txt)label(txt,x,y+h*.57+7,11,j===sel?aqua:snow,'center',min(wide?134:81,s*.32),alpha);
   if(alpha>.2)point(x,y,fn,max(14,h*.57))
  }
  const stars=(j,cx,cy,n=50,r=70,rotation=0,op=1,col=soft)=>{
   for(let i=0;i<n;i++){let [u,v,l,w]=pts[i+j*54],a=rotation+u*6.28+v*2.4;dot(cx+cos(a)*v*r,cy+sin(a)*v*r*.69,.52+w*1.11,i%3?col:snow,op*(.24+l*.72))}
  };
  const cx=(i,amp=.32)=>[X+cos(i*.785+.31)*s*amp,Y+sin(i*.785+.31)*s*amp];
  const count=B[sel].count;
  const buttons=(j,ax,ay,w,n,onSelect)=>{cover(ax,ay,w,n*30+8);for(let k=0;k<n;k++){let e=j+k;toggleRow(k,ax+4,ay+3+k*30,info(e),e===sel,()=>onSelect(e),w-9)}};
  const col=id===620?'#26221b':ids(627,621,581)?'#081c3b':id===639?'#142a28':id===619?'#030d2d':'#060a14';
  back(col,id===617&&!on(0)?0:130,ids(617,618,619,620,621,624,625,638,700,574)?0:.16);
  switch(id){
   case 566:{
    let open=mode,cy=Y-f*(wide?0:H*.105),wx=X+f*(wide?-W*.026:W*.118);
    galaxy(wx,cy,s*(.43+f*.16),.84,phase,.35,1170,'#b68756');
    for(let i=0;i<8;i++)if(i===sel||!open){
     let p=project(i*.78+phase,s*.296,.81,wx,cy);if(open)p=[wx,cy];
     node(i,p,s*(open?.181:.075),()=>{choose(i);set(1)},short[i],open?idx:0);ring(...p,s*(open?.116:.061),undefined,gold,.73)
    }
    if(open){const n=min(7,floor((H-161)/29));cover(6,48,89,n*29+8);for(let i=0;i<n;i++)toggleRow(i,9,53+i*29,title(sel,i),i===idx,()=>choose(sel,i),84);
     if(wide)readCard(sel,idx,W-173,49,166,86);else caption(title(sel,idx),code(sel,idx))}
    else subtext='全域   8 书';break
   }
   case 568:{
    if(mode===2){let n=min(7,floor((H-116)/32));cover(16,48,W-32,n*32+14);
     for(let j=0;j<n;j++){let y=72+32*j;label((j*6)+' – '+(j*6+6)+' s',29,y,11,aqua,'left');spr(0,j,W*.38,y,25);label(title(0,j),W*.474,y,12,j===idx?gold:snow,'left',W*.42);hit(16,y-15,W-32,30,()=>{idx=j;time=j*6;set(1)})}
    }else{let tick=mod(t,42);idx=floor(tick/6);let rr=s*.36;
     ring(X,Y,rr,rr,aqua,.7);for(let j=0;j<5;j++)ring(X,Y,rr*(j+1)/5,rr*(j+1)/5,soft,.27);
     for(let j=0;j<7;j++){
      let u=(tick/6-j)/7*T;const tr=v=>[X+cos(v)*rr*.91,Y+sin(v)*rr*(.33+j*.08)];if(mode===1)path(Array.from({length:30},(_,k)=>tr(u-k*.065)),aqua,j===idx?.9:.2);node(0,tr(u),j===idx?36:18,()=>time=j*6,'',j,j===idx?1:.62)}
     subtext='巡览 '+tick.toFixed(1)+' s   '+title(0,idx)
    }break
   }
   case 574:{
    const q=.65+r*2.47,c=cx(sel,.33);
    for(let i=0;i<8;i++){
     let [u,v]=cx(i,.33),x=X+(u-X)*q-(c[0]-X)*r*2.98,y=Y+(v-Y)*q-(c[1]-Y)*r*2.98,n=B[i].count;
     glow(x,y,s*.227*q,n>100?'#f59755':'#396fac',.37+n/2000);
     stars(i,x,y,min(n,390),s*.145*q,phase,.8);
     if(on(0)){const shell=Array.from({length:7},(_,j)=>project(j*T/6,s*.129*q,.82,x,y,i*.214));path(shell,aqua,.64)}
     node(i,[x,y],S*.064,()=>choose(i),r>.25?short[i]:'',0);
     if(r>.66&&i===sel)for(let j=0;j<5;j++){let p=project(j*T/5,s*.243,.85,x,y,phase);node(i,p,28,()=>choose(i,j+1),title(i,j+1),j+1)}
    }subtext='缩放 '+q.toFixed(1)+'×   '+(r>.6?tid(sel,idx):short[sel]);break
   }
   case 575:{
    let a=-.48+sin(phase)*.13;
    if(!on(0))for(let j=-7;j<=7;j++){line(0,Y+j*25,W,Y+j*25,soft,.1);line(X+j*25,35,X+j*25,H-55,soft,.1)}
    galaxy(X,Y,s*.59,.81,phase,a,730,'#804fc1');dot(X,Y,s*.246,'#15182f',.85);ring(X,Y,s*.246,undefined,aqua,.89);
    for(let j=0;j<78;j++){
     let v=pts[j],x=X+W*(v[0]-.5)*.92,y=Y+H*(v[1]-.5)*.69,inside=hypot(x-X,y-Y)<s*.245,pass=j%8===sel;
     let opacity=inside&&!pass?[.18,0,1][mode]:.99;
     if(!opacity)continue;spr(j%8,j,x,y,pass?28:17,opacity);
     if(pass&&(!on(0)||inside))label(short[sel],x,y+19,10,aqua);point(x,y,()=>choose(j%8),10)
    }subtext='圈内筛选   '+short[sel];break
   }
   case 576:{
    let a=clamp(f),b=clamp(f-1),e=sel;
    let projectNode=(j)=>{
      let t=j*T/8+phase-.23,q=1+sin(t)*.34;
      return [W*.57+cos(t)*s*.304*q,H*.47+s*(.224*sin(t)-.067*cos(t*2)),q]
    };
    let target=projectNode(e);
    for(let j=0;j<8;j++){
     let [x,y,depth]=projectNode(j),r=1+a*1.84+b*2.4;
     x=X+(x-X)*r-(target[0]-X)*a*r;
     y=Y+(y-Y)*r-(target[1]-Y)*a*r;
     let R=s*.115*r*depth,op=(j===e?1:1-a*.78);
     for(let k=0;k<3;k++)ring(x,y,R*(.81+k*.1),R*.36,swatch[j],.72*op,j*.55+phase+k*.42);
     stars(j,x,y,min(137,B[j].count),R,phase*3,op,swatch[j]);
     if(j===e){glow(x,y,R*.78,'#627ef9',.39);for(let m=0;m<6;m++){
       let p=project(phase+m*T/6,s*.24,.81,x,y,-.46);
       if(a>.64&&b<.75)node(e,p,s*.083,()=>{choose(e,m);set(2)},code(e,m),m,1-b)
     }}
     node(j,[x,y],s*(.053*depth+.045*a+.251*b),()=>{choose(j);set(1)},j===e?short[j]:'',j===e?idx:0,op);
    }
    if(!mode){
      let h=min(6,floor((H-116)/30));cover(8,46,94,h*30+12);for(let j=0;j<h;j++)toggleRow(j,12,52+j*30,short[j],j===e,()=>{choose(j);set(1)},86);
      subtext='飞行目的地   /   书群'
    }else if(mode===1)subtext='书群   /   '+B[e].title;else{caption(tid(e,idx));subtext='书群  /  '+short[e]+'  /  单幅'}
    break
   }
   case 700:{
    let base=(i)=>{let q=pts[171+i];return[W*(.17+.22*(i%4)+.045*q[3]),H*(.296+floor(i/4)*.33+.094*q[0])]};
    let [x0,y0]=base(sel),v=clamp(f),close=clamp(f-1),full=id===700;
    for(let i=0;i<8;i++){
     let op=i===sel?1:1-v;if(!op)continue;let [a,b]=base(i),x=a+(X-x0)*v+(a-x0)*v*1.9,y=b+(Y-y0)*v+(b-y0)*v*1.9;
     let n=B[i].count,R=s*(.079+.047*sqrt(n/739)+.277*v)*(1+close*2.76);
     if(full)glow(x,y,R*1.43,swatch[i],.29*op);else ring(x,y,R,R,soft,.4*op);
     for(let j=0;j<n;j++){let w=pts[j],p=project(w[0]*T+phase*(i%2?1:-1)+w[1]*1.6,R*w[1]**.77,.84,x,y,i*.47);
      if(v>.61&&(n<100||j%9===0)){spr(i,j,...p,21,.85*op);point(...p,()=>{choose(i,j);set(full?1:2)},10)}
      else dot(...p,.77+w[3],swatch[i],op*(.41+w[4]*.58))
     }
     if(!mode){label(short[i],x,y+R+11,11,soft);point(x,y,()=>{choose(i);set(1)},max(29,R))}
    }
    if(mode){spr(sel,idx,X,Y,s*(.09+.39*close));caption(title(sel,idx),code(sel,idx))}
    if(!mode)subtext=(full?'全部 ':'书群 ')+entries.length+' 幅';break
   }
   case 578:{
    glow(X,Y,s*.122,'#ebaa45',.71);dot(X,Y,4,gold);
    for(let j=0;j<7;j++){
     let rr=S*(.104+j*.053),a=phase*5.8/(1+j*.25)+j*2.374,rad=.76+.13*cos(pitch);
     if(on(1))ring(X,Y,rr,rr*rad,'#6e94bb',.52,-.21);
     if(on(2))for(let e=0;e<26;e++)dot(...project(a-e*.028,rr,rad,X,Y,-.21),1.8-e*.043,swatch[j],1-e/26);
     node(j,project(a,rr,rad,X,Y,-.21),27,()=>choose(j),on(0)?short[j]:'',0,1,swatch[j])
    }break
   }
   case 579:{
    const w=min(W*.4,151);cover(4,46,w,H-113);for(let i=0;i<6;i++){
     let a=phase+i*T/6,p=project(a,s*.235,.86,W*.71,Y),vis=!alt&&!on(i);
     if(vis){line(W*.71,Y,...p,gold,.43);node(sel,p,27,()=>flip(i),String(i+1),i)}
     toggleRow(i,7,48+i*(H-124)/6,title(sel,i),vis,()=>{if(alt){bits=63;alt=0}flip(i)},w-4)
    }glow(W*.71,Y,54,'#feae49',.68);label(short[sel],W*.71,Y);break
   }
   case 581:{
    const rr=s*.388;ring(X,Y,rr,rr,skyblue,.89);for(let j=0;j<8;j++)ring(X,Y,rr,rr*.28,soft,.28,j*PI/8);
    for(let j=0;j<7;j++)ring(X,Y,rr*j/7,undefined,soft,.28);
    const anchor=[0,0,3,4][mode];jump=mix(jump,anchor,.082);
    for(let j=0;j<8;j++){let p=project(j*T/8-jump*PI/4+yaw,rr*(1-.8*clamp(f*(anchor===j?1:0))),.85,X,Y,-PI/2);
     node(j,p,mode&&anchor===j?53:21,()=>{choose(j);let k=[0,3,4].indexOf(j);if(k>=0)set(k+1);else yAim(j)},anchor===j?short[j]:'',0,anchor===j||mode===0?1:.29)}
    function yAim(n){set(0);yaw=-n*PI/4}
    if(mode)subtext=B[anchor].title;break
   }
   case 584:case 617:case 625:case 627:{
    let disc=id===627,solo=id===617,clip=id===584,N=solo?1:clip?7:6;
    if(id===625&&on(0))draw(sky,X,Y,max(W,H*1.57)*1.25,H*1.42,0,.51);
    if(disc){ring(X,Y,s*.399,undefined,aqua,.88);if(on(1))for(let m=1;m<6;m++){
     ring(X,Y,s*.399,s*.399*m/6,soft,.27);ring(X,Y,s*.399*m/6,s*.399,soft,.27)}}
    for(let i=0;i<N;i++){
     let j=solo?sel:i,p=solo?[X,Y]:project(i*T/N+phase*.28,s*.269,.91),radius=solo?S*.319:S*.11,l=clip&&i>=3?1-f:1;
     if(l<.012)continue;
     let nn=solo?9:4+i%4,ar=Array.from({length:nn},(_,m)=>{let v=pts[m+11*i];return[p[0]+radius*(v[0]-.5)*2*(1-f*(solo?.67:0)),p[1]+radius*(v[1]-.5)*1.9]});
     if((!disc||on(2))&&(id!==625||on(1)))path(ar,swatch[j],l*.91);
     if(id===625&&j===sel)path(Array.from({length:9},(_,a)=>project(a*PI/4,radius*1.43,.87,...p,i)),gold,.9);
     ar.forEach((u,a)=>{spr(j,a,...u,solo?31:17,l);point(...u,()=>choose(j,a),13);if(solo&&a%2===0)label(title(j,a),u[0],u[1]+17,10,soft,'center',84)});
     if(!disc||on(0))label(short[j],p[0],p[1]+radius+7,11,aqua,'center',65,l)
    }
    if(disc)caption(tid(sel,idx));if(clip)subtext=mode?'图序对读　鎮宅 · 素靈 · 混元':'各书图序';break
   }


   case 616:{
    galaxy(X,Y,s*.55,.52+sin(pitch)*.25,phase,.28,1300,'#9aabd9');
    for(let i=0;i<4;i++){
     let a=i*PI*.5+phase*.23;line(X,Y,X+cos(a)*s*.49,Y+sin(a)*s*.42,soft,.65);
     let p=project(a+.75,S*.31,.84);label('ⅠⅡⅢⅣ'[i],...p,16,i===floor(sel/2)?gold:soft);
     point(...p,()=>{choose(i*2);set(1)},38)
    }
    if(mode){let j=floor(sel/2)*2;buttons(j,9,45,110,2,k=>choose(k));readCard(sel,idx,X-S*.4,H-123,S*.8,62);hit(X-S*.4,H-123,S*.8,62,()=>move())}
    else subtext='Ⅰ — Ⅳ　象限书目';break
   }
   case 618:case 632:{
    const face=id===618,v=face?check:f;
    for(let j=0;j<7;j++){
     let x=(j-3)*s*.123;
     line(X+x-S*.148*(1-v),Y-S*.18-v*s*.177,X+x+S*.148*(1-v),Y+S*.18+v*s*.177,soft,.25);
     line(X-S*.369+x*(1-v)*.39,Y+x*(.46+v*.54),X+S*.369+x*(1-v)*.39,Y+x*(.46+v*.54),soft,.25)
    }
    for(let j=0;j<8;j++){
     let u=pts[226+j],n=B[j].count,m=alt===0||alt===1&&n<20||alt===2&&n>=20&&n<=100||alt===3&&n>100;
     if(!face&&!m)continue;let x=X+s*(u[0]-.5)*.73,y=Y+s*(u[1]-.5)*.73,depth=(u[2]-.5)*s*.5;
     x+=depth*cos(phase)*(1-v);y+=(depth*sin(phase)-(y-Y)*.35)*(1-v);
     let co=face?(mode?(n>=100?gold:n<20?skyblue:aqua):swatch[j]):n>100?gold:skyblue;
     if(!face){ring(x,y,3+sqrt(n)*.78,undefined,co,.78);line(x,y,x,y+depth*(1-v),soft,.42)}
     dot(x,y,5,co);glow(x,y,21,co,.67);point(x,y,()=>choose(j));if(sel===j){spr(j,0,x+13,y-19,32);label(info(j),x,y+18,12)}
    }
    if(face){for(let j=0;j<(mode?3:8);j++){let p=mode?j:j,c=mode?[skyblue,aqua,gold][j]:swatch[p];dot(14,51+j*22,4,c);label(mode?['<20','20–99','≥100'][j]:short[j],25,51+j*22,10,soft,'left')}}break
   }
   case 619:{
    for(let j=0;j<8;j++){
     let a=j*PI/4+phase,p=project(a,s*.289,.94);
     let v=B[j].count;if(on(0))glow(...p,s*(.075+.19*sqrt(v/736)),v>100?'#17caff':'#0f5bfb',.69);
     if(on(1))line(X,Y,...project(a+.3927,s*.44,.94),soft,.55);
     if(on(2))ring(X,Y,s*.39,s*.366,swatch[j],.86,0,a-.38,a+.38,3);
     for(let k=0;k<v;k++){
      let l=pts[k],angle=a+l[0]*.6-l[2]*.64,R=s*(.18+.236*l[1]);dot(...project(angle,R,.93),1.16,'#85e2ff',on(0)?.69:.23)
     }if(on(3))node(j,p,28,()=>choose(j),short[j])
    }break
   }
   case 620:{
    const key=['符','火','天','帝','甲'][mode],results=entries.filter(e=>(!alt||e.j===alt-1)&&title(e.j,e.i).includes(key));
    const visible=results.slice(0,28);
    visible.forEach((u,i)=>{let p=project(phase+T*i/visible.length,S*(i%2?.258:.394),.79);line(X,Y,...p,gold,.38);node(u.j,p,25,()=>choose(u.j,u.i),'',u.i,1)});
    dot(X,Y,21,'#b28f5f');label(key,X,Y,17,'#20160d');subtext=(alt?short[alt-1]:'全部书')+'   '+results.length+' 幅   示 '+visible.length;
    if(results.length){const now=results.find(e=>e.j===sel&&e.i===idx)||results[0];caption(tid(now.j,now.i))}else caption('当前范围无对应题名');break
   }
   case 621:{
    const proj=(v,u,i)=>{
     let ang=v*T+yaw,r=.384*s*u,a=[X+cos(ang)*r,Y+sin(ang)*r];
     let b=[W*(.05+.9*v),H*.68-S*u*.42],c=[X+cos(ang)*r,Y+sin(ang)*r*.38-sqrt(1-u*u)*s*.287];
     return[0,1].map(n=>f<1?mix(a[n],b[n],f):mix(b[n],c[n],f-1))
    };
    for(let j=1;j<6;j++)path(Array.from({length:40},(_,i)=>proj(i/39,j*.2)),soft,.37);
    for(let i=0;i<9;i++)path(Array.from({length:18},(_,j)=>proj(i/8,j/17)),skyblue,.34);
    for(let j=0;j<30;j++){let p=proj(pts[j][0],pts[j][1]);node(0,p,j===idx?42:17,()=>choose(0,j),'',j,1,j===idx?aqua:null)}
    caption(tid(0,idx));break
   }
   case 622:{
    for(let i=0;i<8;i++){let [x,y]=cx(i,.35),p=[mix(x,X,f*(i===sel)),mix(y,Y,f*(i===sel))],opacity=i===sel?1:1-f*.85;
     ring(...p,s*.104,s*.07,swatch[i],opacity*.68,-.2);
     if(i===sel&&mode){for(let j=0;j<8;j++){let q=project(phase+j*.785,S*.24,.85,...p);line(...p,...q,soft,.31);node(i,q,30,()=>{idx=mod(idx+j,count)},String(mod(idx+j,count)+1),idx+j)}}
     else stars(i,...p,min(70,B[i].count),s*.078,phase,opacity);
     node(i,p,29,()=>{choose(i);set(1)},info(i),0,opacity)
    }break
   }
   case 624:{
    let route=[];for(let j=0;j<8;j++){
     let x=W*(.15+.232*(j%4)),y=H*(.31+floor(j/4)*.33+.055*(j%2));
     let rr=S*.126,v=[x,y];route.push(v);
     path(Array.from({length:7},(_,i)=>project(i*T/6,rr,.93,x,y)),skyblue,.52);
     stars(j,x,y,20,rr*.69,0,.69,soft);if(mode&&sel===j)glow(x,y,rr,aqua,.63);
     label('0'+(j+1),x,y-12,10,soft);label(short[j],x,y+6,12);point(x,y,()=>{choose(j);set(1)},rr)
    }path(route,gold,.58);if(mode){readCard(sel,idx,X-S*.42,H-118,S*.84,60);hit(X-S*.42,H-118,S*.84,60,()=>move())}break
   }
   case 626:{
    let horizon=Y+s*.24*(1-f);
    for(let i=0;i<5;i++)ring(X,horizon,S*.42,S*(.038+.053*i),soft,.39,0,PI,PI*(2+f));
    let pp=[];for(let i=0;i<12;i++){let u=pts[i],x=W*(.11+i*.069),y=horizon-s*(.12+.32*u[0]);pp.push([mix(x,W-x,f),mix(y,2*Y-y,f)+f*(1-f)*s*(u[1]-.5)])}
    path(pp,skyblue,.65);pp.forEach((p,i)=>node(sel,p,i===idx%12?49:23,()=>choose(sel,i),i===idx%12?title(sel,i):'',i,1,i===idx%12?gold:null));label(mode?'天外俯看':'地面仰视',X,H-70,12);break
   }
   case 628:{
    if(!results.length){label('没有匹配项',X,Y);subtext='未匹配';break}
    const rr=S*.378;for(let j=0;j<13;j++)ring(X,Y,rr,rr*abs(sin(j*.25+phase)),skyblue,.24,.29);
    for(let j=-3;j<=3;j++)ring(X,Y+rr*j*.233,rr*sqrt(1-(j*.233)**2),rr*.155,soft,.31,.015);
    jump=mix(jump,sel,.092);
    for(let j=0;j<8;j++){let a=(j-jump)*PI/4,p=[X+rr*.95*sin(a),Y+sin(phase+j*.67)*S*.13];node(j,p,j===sel?49:23,()=>choose(j),short[j],0,j===sel?1:cos(a)>.2?.82:.28)}
    subtext=short[sel];caption(mode?B[sel].title:short[sel]);break
   }
   case 629:{
    let height=mix(54,H*.47,f),top=H-51-height,center=Y-f*S*.153;
    for(let j=0;j<6;j++){
     let R=S*(.125+j*.055),p=project(j*1.46+phase,R,.61,X,center,.41);ring(X,center,R,R*.61,soft,.39,.41);
     node(sel,p,j===idx?35:21,()=>choose(sel,j),String(j+1),j)
    }
    if(on(0)){cover(6,46,112,min(H*.57,192));for(let j=0;j<min(6,floor(H*.57/29));j++)toggleRow(j,10,49+j*29,title(sel,j),idx===j,()=>{choose(sel,j);flip(0)},105)}
    cover(9,top,W-18,height);line(X-22,top+8,X+22,top+8,snow,.69,2);
    label(title(sel,idx),X,top+29,14);if(mode){spr(sel,idx,X,top+height*.54,height*.54);label(code(sel,idx),X,top+height-15,12,soft)}
    hit(10,top,W-20,height,()=>set(1-mode));break
   }
   case 630:{
    for(let j=0;j<4;j++){let p=[W*(.27+j%2*.46),H*(.32+floor(j/2)*.333)],ls=[];
     for(let i=0;i<5;i++){let q=project(i*T/5+phase,S*(.07+pts[i+j][2]*.071),.74,...p);ls.push(q);spr(j,i,...q,22);point(...q,()=>choose(j,i),15)}
     if(on(1))path(ls,soft,.63);let n=[short[j],B[j].title,code(j,0),''][mode];label(n,p[0],p[1]+s*.132,11,snow,'center',W*.46-3)
    }
    if(on(0))subtext=tid(sel,idx);break
   }
   case 638:{
    for(let j=0;j<7;j++)for(let i=0;i<136;i++){
     let [u,v,k,h]=pts[j*136+i],off=mod(v+t*.053,1),m=.17+off*off*2.4,a=(j*T/7)+off*.82+phase;
     let b=(j-3)*S*.112,R=(.26+.078*sin(v*7+j))*S;
     let x=X+mix((u-.5)*W*1.45,R*cos(a)*m,f),y=Y+mix(b+cos(u*7+phase)*S*.178+S*(k-.5)*.086,R*sin(a)*m,f);
     if(i%22===0)spr(j,i,x,y,12*(1+f*m),.86);else dot(x,y,.44+h*1.07,swatch[j],.64)
    }
    subtext=mode?'纵向穿行':'弧带环视';break
   }
   case 639:{
    const n=5,x0=X+(on(0)?.151*W:0),pathway=[0,1,2,3,4].map(j=>project(j*T/5-PI/2,S*.241,.94,x0,Y));
    if(on(1))path([...pathway,pathway[0]],aqua,.71);
    for(let j=0;j<n;j++)node(4,pathway[j],idx===j?46:24,()=>choose(4,j),title(4,j).split(' · ')[0],j,1,idx===j?gold:null);
    if(on(0)){let w=min(177,W*.41);cover(5,46,w,164);for(let j=0;j<n;j++)toggleRow(j,8,52+j*30,title(4,j),idx===j,()=>choose(4,j),w-8)}
    caption(tid(4,idx));break
   }
   case 703:{
    const p0=sel;for(let j=0;j<6;j++){
     let p=project(j*T/6+phase,s*.302,.79,X-f*.005,H*.441),m=j===p0?1:.27,pp=Array.from({length:6},(_,i)=>project(i*1.27,s*(.054+pts[i+j][3]*.072),.89,...p,j));
     path(pp,j===p0?gold:soft,m);pp.forEach((u,i)=>spr(j,i,...u,18,m));
     if(j===p0)ring(...p,s*.126,s*.126,gold,.97);label(short[j],p[0],p[1]+s*.115,11,gold,'center',70,m);point(...p,()=>choose(j),s*.116)
    }
    if(!mode)readCard(sel,0,W*.14,H-119,W*.72,61);break
   }
   case 704:{
    let w=wide?169:106,dx=W-w;
    for(let j=0;j<8;j++){let p=project(j*.762+phase,min(dx*.346,s*.375),.76,dx*.53,Y,j*.03);
     node(0,p,j===idx?37:22,()=>choose(0,j),on(0)?code(0,j).slice(3,5):'',j,.97,j===idx?gold:null)
    }
    let n=min(8,floor((H-98)/27)),start=clamp(idx-floor(n/2),0,8-n);cover(dx,38,w-5,n*27+5);
    for(let j=0;j<n;j++)toggleRow(j,dx+3,40+j*27,title(0,j+start),idx===j+start,()=>choose(0,j+start),w-10);
    subtext=tid(0,idx);break
   }
   case 707:{
    let v=1+f*1.5;for(let j=0;j<8;j++){
     const p=project(phase+j*.8,S*.348*z*v,.79,X,Y,pitch);
     glow(...p,S*.188,swatch[j],.27*(1-f));stars(j,...p,67,s*.14*z,yaw,.83);node(j,p,25,()=>{choose(j);set(1)},short[j])
    }
    if(mode){spr(sel,0,X,Y,s*.416,f);caption(tid(sel,0))}subtext='视域 '+round(60/z)+'°    '+short[sel];break
   }
  }
  if(status.textContent!==subtext)status.textContent=subtext
 }
 let off=false;
 const local=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=[...local(e),yaw,pitch,r]};
 c.onpointermove=e=>{
  let [x,y]=local(e);
  if(!drag){if(id===625){let a=mod(atan2((y-Y)/.91,x-X)-phase0(),T);sel=mod(round(a/T*6),6)}return}
  let dx=x-drag[0],dy=y-drag[1];yaw=drag[2]+dx*4/W;pitch=drag[3]+dy*3/H;
  if(slider)r=clamp(drag[4]-dy/H+dx/W*.4);
  if(id===629&&drag[1]>H*.46&&abs(dy)>30){set(dy<0?1:0);yaw=drag[2];pitch=drag[3]}
  sync()
 };
 function phase0(){return (yaw+time*.114)*.28}
 c.onpointerup=e=>{let [x,y]=local(e);if(drag&&hypot(x-drag[0],y-drag[1])<9){if(!fire(x,y)){
   if(ids(629,700,703,707,638,624,617,616,584,566,626))set(1-mode);else if(id===621)idx=(idx+1)%30;else if(id===704)idx=(idx+1)%8;else if(ids(628,578,622))move()
  }}drag=null;sync()};
 c.onpointercancel=()=>drag=null;
 c.onwheel=e=>{if(slider)r=clamp(r-e.deltaY*.0017);else if(id===707)zoom(exp(-e.deltaY*.002));else return;e.preventDefault();sync()};
 c.onkeydown=e=>{if(e.key==='Escape'){set(0);alt=0}else if(e.key==='Enter'||e.key===' ')bar.querySelector('button')?.click();else if(e.key==='ArrowLeft'||e.key==='ArrowRight')yaw+=e.key==='ArrowLeft'?-.29:.29;else return;sync();e.preventDefault();e.stopPropagation()};
 init();update();
 const ro=new ResizeObserver(update);ro.observe(root);
 let rafTime=0;
 function frame(now){
  if(off)return;raf=requestAnimationFrame(frame);if(!root.isConnected||root.clientWidth<8||now-rafTime<28)return;rafTime=now;
  let dt=clamp((now-stamp)/1000,0,.055);clock+=dt;stamp=now;
  if(!paused&&!(id===707&&mode))time+=dt;
  const k=reduce?1:1-exp(-dt*7);
  f=mix(f,mode,k);check=mix(check,on(0)?1:0,k);z=mix(z,tz,k);events.length=0;frameDraw()
 }
 frame(stamp);return()=>{off=true;cancelAnimationFrame(raf);ro.disconnect();root.remove()}
};
F.ids=Object.keys(atlas).map(j=>'u'+j.padStart(4,'0'));window.atlasExtra60=F;
})();
