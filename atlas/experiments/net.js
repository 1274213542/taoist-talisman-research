/* Codex · 2026-12-29 · Local atlas transformations. Browser-only, no dynamic imports. */
(()=>{
const specs={
x0109:['图群重新编排','切换编排方式，点任一幅看题名和书名。','同批原符在按书、原图深浅、题名长短、画面重心之间移动。深浅与重心按缩略图墨点测量。','按书 深浅 题名 重心'],
x0114:['两点之间的著录路径','选两幅查看最短路径。可试选上方 m1132 与 N11。','图版按同世纪或同城连接。分段年代仅为筛选区间，路径不证明同源。','重选'],
x0115:['阅读星座','依次点不同光点留下阅读轨迹，切换第一视角再沿原路回看。','每条线只记录本次访问先后。','总图 第一视角 回看'],
x0116:['固定星点换读','切换地点和年代，观察固定点位上名称及连法的差异。','图版位置固定，按城市或世纪重新分组。没有共同项的点独立保留。','城市 世纪'],
x0130:['检索与镜头记忆','拖转星云，输入「真符」或图号后查找。收起结果回到原角度。','检索叠加在可旋转星场上，打开图版后保留检索条件。','收起'],
x0146:['年代地形对照','拖动年代尺，点一座柱群靠近相应地区。','柱高为图录内各城累计样本数，年代约数按世纪末或所记约年处理。纯属分布示意。','全域'],
x0147:['时间筛选联动','横拖直方图选取时段。点图版检查地名与日期。','按记录中的世纪分段。仅按城市相同连线，未见共同城市的图版保持独立。','全部'],
x0150:['书名定点切换','点一个书名，再换另一个，观察选中状态和书群位置。','书名切换时保留远处的书群和局部阅读次序。','全域'],
x0108:['题名与出土地双检索','输入「成都」或「符」，切换两种命中范围，再点星点放大。','题名和出土地分别计数，可查看同时匹配的其他对象。仅按既有记录试演。','题名 出土地'],
x0113:['时间自由落体','用滚轮或底部滑尺沿时间前进，点前方的图版停留。','远处保留轮廓，近处显示对应实物。按著录年代排队，间距不表示年数。','向前 向后'],
x0112:['浮页归册','点一页展开，再左右翻看原编号，点「浮页」回到选中项。','按同卷影像顺序构成可翻页的阅读试排，翻页不表示原件物理装订。','上一页 浮页 下一页'],
x0211:['资料群落近读','按区域放大标记，再点一张实物更换对读对象。','原片停在引导层。本试演将资料点聚成地区组，并排对照本地实物。','总览'],
k006:['放射式原物索引','点外围短签，把相应图像带回中央对读。','用王玺墓同一件石诰命符的实物、拓片与局部试排。枝线只表明所属原件。','原件'],
k009:['树枝式分层阅读','点分支放大到书、卷内编号与原符，再逐层返回。','位置跟随树枝递进。分叉表示编目层级，不表示历史传承。','上层 根部']
};
const {sin,cos,PI,hypot,min,max,abs,sqrt,floor,atan2,ceil}=Math,T=PI*2,clip=(n,l=0,h=1)=>max(l,min(h,n)),lin=(x,y,t)=>x+(y-x)*t,idoc=[5,6,7,8,9,11,0,1,2,3,4,10];
const cols=['#dc8069','#97bdd5','#efc77a','#7fbc91','#8381c9','#db92aa','#86b8b7','#9eac65','#96a5ce'];
const short=['鎮宅','素靈','混元','六甲','五嶽','石景','靈寶','五籍'];
const alpha={"1608": [0.231, -0.028, -0.045], "1609": [0.22, -0.028, -0.081], "1610": [0.296, 0.013, -0.059], "1611": [0.263, -0.02, -0.05], "1612": [0.21, -0.008, -0.076], "1613": [0.216, -0.04, -0.049], "1614": [0.211, 0.005, -0.042], "1615": [0.201, -0.026, -0.035], "1616": [0.217, -0.007, -0.003], "180": [0.266, 0.004, -0.023], "181": [0.214, -0.026, -0.052], "182": [0.48, -0.052, -0.001], "183": [0.289, -0.019, 0.017], "184": [0.598, -0.052, 0.03], "185": [0.385, -0.041, 0.042], "186": [0.262, -0.012, 0.093], "187": [0.272, -0.022, 0.026], "188": [0.257, -0.021, 0.073], "872": [0.633, -0.012, 0.019], "873": [0.376, 0.0, -0.023], "874": [0.173, -0.012, 0.009], "875": [0.512, -0.015, -0.016], "876": [0.25, -0.014, -0.002], "877": [0.262, 0.018, -0.05], "878": [0.231, -0.01, 0.011], "879": [0.181, -0.039, -0.01], "880": [0.19, -0.03, 0.01], "0": [0.233, -0.034, -0.1], "1": [0.145, 0.019, -0.056], "2": [0.168, -0.006, -0.072], "3": [0.132, -0.029, -0.022], "4": [0.149, -0.014, -0.067], "5": [0.156, -0.004, -0.027], "6": [0.133, -0.007, -0.071], "7": [0.142, 0.002, -0.075], "8": [0.165, -0.033, -0.067], "787": [0.638, 0.065, -0.127], "788": [0.4, -0.029, -0.146], "789": [0.401, 0.044, -0.127], "790": [0.379, 0.026, -0.15], "791": [0.383, -0.006, -0.029], "792": [0.262, -0.01, -0.094], "793": [0.331, -0.001, -0.015], "794": [0.295, -0.013, -0.037], "795": [0.347, 0.005, -0.03], "817": [0.351, -0.001, -0.02], "818": [0.351, -0.001, -0.041], "819": [0.297, 0.004, -0.056], "820": [0.211, 0.013, -0.092], "821": [0.187, -0.003, -0.061], "822": [0.281, 0.008, 0.029], "823": [0.246, -0.028, -0.028], "824": [0.269, -0.0, -0.056], "825": [0.238, -0.026, -0.02], "859": [0.246, -0.03, -0.062], "860": [0.59, -0.021, -0.068], "861": [0.614, -0.006, -0.087], "862": [0.647, -0.015, -0.076], "863": [0.626, -0.032, -0.076], "864": [0.578, -0.039, -0.052], "865": [0.294, -0.014, -0.095], "866": [0.27, -0.009, -0.091], "867": [0.343, -0.008, -0.056], "836": [0.356, -0.011, -0.016], "837": [0.37, -0.008, -0.03], "838": [0.202, -0.015, -0.05], "839": [0.273, -0.005, -0.069], "840": [0.164, -0.003, -0.083], "841": [0.385, -0.029, -0.038], "842": [0.403, -0.004, -0.057], "843": [0.403, -0.012, -0.02], "844": [0.39, 0.009, 0.003]};
const sprite=new Image;
function install(host,d){
 const [tech,hint,change,opts]=specs[d.id],I=+d.id.slice(1),W=[6,9,113,116,150].includes(I),bs=trials.books;
 Object.assign(host.dataset,{tech,hint,change,scope:d.kind==='link'?'构想':/有局限|说明/.test(d.level)||[6,211].includes(I)?'资料转译':'动作试演'});
 if(!sprite.src)sprite.src=d.sprite;
 const holder=document.createElement('div');holder.style.cssText='position:absolute;inset:0;overflow:hidden';host.append(holder);
 const q=holder.attachShadow({mode:'open'}),el=s=>q.querySelector(s),bg=W?'#f7f4ec':I===147?'#232630':'#080d17',ink=W?'#171f25':'#e1e8ec';
 q.innerHTML='<style>*{box-sizing:border-box}main{font:12px/1.45 system-ui,sans-serif;color:'+ink+'}canvas{display:block;position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;outline-offset:-1px}header,nav{pointer-events:none;position:absolute;display:flex;align-items:center;gap:5px;left:9px;right:9px;justify-content:center}header{top:8px;justify-content:space-between}header b{font-weight:480;overflow-wrap:anywhere}header small{white-space:nowrap}nav{bottom:8px}button,input{font:inherit;background:'+bg+'e9;border:1px solid #86909a80;pointer-events:auto;color:inherit;min-height:36px;min-width:35px;border-radius:19px;padding:0 11px;cursor:pointer;white-space:nowrap}button:hover,button[aria-pressed=true]{background:'+ink+';color:'+bg+'}form{display:flex;gap:4px;min-width:0;width:clamp(88px,39%,228px)}form input{flex:1;min-width:36px!important}form button{padding:0 8px}nav:has(form) button{padding:0 7px}nav:has(form){gap:3px}input{width:100%;min-width:55px;cursor:text;font-size:16px}input[type=range]{max-width:235px;cursor:pointer;accent-color:#95c8c8;padding:0}aside{position:absolute;right:7px;top:36px;max-height:64%;overflow:auto;max-width:39%;background:'+bg+'ed}aside:empty{display:none}aside button{display:block;text-align:left;white-space:normal;width:100%;border:0;border-bottom:1px solid #81909b62;padding:3px 8px;border-radius:0}.books{display:grid;grid-template-columns:repeat(4,1fr);max-width:356px;margin:auto;gap:3px}.books button{padding:0 6px;min-height:32px}</style><main><canvas tabindex="0" aria-label="交互试演"></canvas><header><b></b><small></small></header><aside></aside><nav></nav></main>';
 const c=el('canvas'),g=c.getContext('2d'),nav=el('nav'),side=el('aside'),cap=el('b'),index=el('small');
 const picture=src=>{let img=new Image();img.src=src;return img};
 const L=d.list.map(a=>({...a,photo:picture(a.img),date:a.year.includes('世纪')?1000:parseInt(a.year.replace(/\D/g,''))}));
 const K=d.img.map(picture),places=[...new Set(L.map(d=>d.city))],seasons=L.map(d=>ceil(d.date/100)),cent=[...new Set(seasons)].sort((a,b)=>a-b);
 let raf=0,x=0,y=0,w=0,h=0,X,Y,S,R,m=0,focus=-1,book=0,pl=0,t=0,last=0,selected=[],drag,hover=false,angle=0,turn=0,z=0,ph=0,steps=0,marks=[],search='',lo=0,hi=cent.length-1,offset=0,bsZ=0,seed=18734,walk=[],roll=0,key=0,hitIndex=-1,cue=-1e3,saved=0,branch=0,node=0,prev=0,sideDir=1;
 let frozen=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function resize(){let a=holder.getBoundingClientRect();w=a.width;h=a.height;if(!w||!h)return;X=w/2;Y=h/2-(I===150?28:I===147?32:9);S=min(w,h*.92);R=S*.34;let dpi=min(devicePixelRatio,2);c.width=dpi*w;c.height=dpi*h;g.setTransform(dpi,0,0,dpi,0,0)}
 const ro=new ResizeObserver(resize);ro.observe(holder);resize();
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),stars=Array.from({length:1800},()=>[rand(),rand(),rand(),rand()]);
 const comps=[];bs.forEach((b,k)=>b.plates.forEach((p,j)=>comps.push({p,k,j})));
 const pt=(k,j)=>bs[k].plates[j%bs[k].count];
 const stats=(title,n)=>{if(cap.textContent!==title)cap.textContent=title;if(index.textContent!==n)index.textContent=n};
 const dot=(u,v,r,color,a=1)=>{g.beginPath();g.fillStyle=color;g.globalAlpha=clip(a);g.arc(u,v,max(.01,r),0,T);g.fill()};
 const box=(u,v,dx,dy,color,a=1)=>{g.globalAlpha=clip(a);g.fillStyle=color;g.fillRect(u,v,dx,dy)};
 const ring=(u,v,r,color,a=.58,b=1)=>{g.beginPath();g.arc(u,v,max(.01,r),0,T);g.lineWidth=b;g.globalAlpha=clip(a);g.strokeStyle=color;g.stroke()};
 const txt=(s,u,v,f=11,color=ink,a=1,limit=w,align='center')=>{g.font=f+'px system-ui,sans-serif';g.globalAlpha=clip(a);g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';g.fillText(s,u,v,max(1,limit))};
 const ln=(u,v,j,k,col,a=.45,l=.8)=>{g.beginPath();g.moveTo(u,v);g.lineTo(j,k);g.lineWidth=l;g.strokeStyle=col;g.globalAlpha=clip(a);g.stroke()};
 const light=(u,v,r,col,a)=>{if(r<1)return;let f=g.createRadialGradient(u,v,0,u,v,r);f.addColorStop(0,col);f.addColorStop(1,col+'00');box(u-r,v-r,r*2,r*2,f,a)};
 const sym=(p,u,v,size,a=1,invert=W)=>{if(!sprite.naturalWidth||!p||size<1)return;let n=p[0];g.save();if(invert)g.filter='brightness(.16)';g.globalAlpha=clip(a);g.drawImage(sprite,n%48*64,floor(n/48)*64,64,64,u-size*.5,v-size*.5,size,size);g.restore()};
 const photo=(p,u,v,dx,dy,a=1)=>{if(!p?.naturalWidth)return;let f=min(dx/p.naturalWidth,dy/p.naturalHeight),bw=f*p.naturalWidth,bh=f*p.naturalHeight;g.globalAlpha=clip(a);g.drawImage(p,u-bw/2,v-bh/2,bw,bh)};
 const mark=(u,v,i,r=20)=>marks.push([u,v,i,r]);
 const nearest=()=>{let n=-1,best=1e6;for(let [u,v,i,r] of marks){let d=hypot(u-x,v-y);if(d<r&&d<best){best=d;n=i}}return n};
 function dust(){for(let i=0;i<255;i++){let [a,b,q]=stars[i];box((w*a+t*q*1.3)%w,b*h,1+q,1+q,ink,.24*q)}}
 const mm=opts.split(' '),ctrl=mm.map((s,j)=>{let btn=document.createElement('button');btn.textContent=s;nav.append(btn);btn.onclick=()=>action(j);return btn});
 let field,range;
 if(I===108||I===130){let form=document.createElement('form');form.innerHTML='<input maxlength="34" type="search" aria-label="检索"/><button>查</button>';field=form.firstElementChild;field.placeholder=I===108?'例　成都':'例　真符';form.onsubmit=e=>{e.preventDefault();frozen=false;search=field.value.trim();focus=-1;if(I===130)locate();else m=L.some(v=>v.title.includes(search))?0:1};nav.prepend(form)}
 if(I===146||I===113){range=document.createElement('input');range.type='range';range.min=0;range.max=I===146?L.length-1:(L.length-1)*100;range.value=I===146?range.max:0;range.setAttribute('aria-label','按纪年移动');range.oninput=()=>{frozen=false;focus=-1};nav.prepend(range)}
 if(I===150){nav.className='books';ctrl[0].remove();short.forEach((v,j)=>{let btn=document.createElement('button');btn.textContent=v;nav.append(btn);btn.onclick=()=>{frozen=false;cue=t;focus=focus===j?-1:j;book=j;for(let [i,e] of [...nav.children].entries())e.setAttribute('aria-pressed',String(i===focus))}})}
 const direct=()=>pt(book,pl);
 function locate(){
  side.replaceChildren();let result=comps.filter(o=>search&&(o.p[1]+o.p[2]+bs[o.k].title).toLowerCase().includes(search.toLowerCase()));
  if(!result.length){side.textContent='未检出';return}saved=angle;
  for(let v of result.slice(0,9)){let b=document.createElement('button');b.textContent=v.p[1]+' · '+v.p[2];b.onclick=()=>{focus=v.k;book=v.k;pl=v.j;cue=t};side.append(b)}
  side.firstChild.click();steps=result.length
 }
 function action(i){
  frozen=false;cue=t;prev=m;m=i;
  if(I===6){focus=3}
  if(I===9){node=i?0:max(0,node-1)}
  if(I===112){if(i===1)focus=-1;else{if(focus<0)focus=0;prev=focus;sideDir=i===0?-1:1;focus=(focus+sideDir+62)%62}}
  if(I===113){range.value=String(clip(+range.value+(i?-100:100),0,1100));focus=-1}
  if(I===114)selected=[];
  if(I===115&&i===1&&focus===-1){focus=0;walk.push(0)}if(I===115&&i===2){if(walk.length>1)walk.pop();focus=walk.at(-1)??-1;m=prev}
  if(I===130){side.replaceChildren();focus=-1;angle=saved}if(I===108&&field&&field.value.trim()!==search)search=field.value.trim()
  if(I===146||I===211){focus=-1;book=0;selected=[]}
  if(I===147){lo=0;hi=cent.length-1;focus=-1}
  if(I===108){focus=-1}
  if([109,115,116,108].includes(I))ctrl.forEach((b,j)=>b.setAttribute('aria-pressed',String(m===j)))
 }
 function pick(i){
  cue=t;frozen=false;if(i<0){if(I===9)return;else if(I===115)m=0;else if([130,211].includes(I))action(0);else focus=-1;return}
  if(I===9){if(!node)book=i;if(node===1)branch=i;if(node===2)pl=i;node=min(3,node+1);return}
  if(I===114){if(selected.length===2||selected.includes(i))selected=[];selected.push(i)}
  if(I===115){if(focus!==i)walk.push(i);if(!walk.length)walk.push(i)}
  if(I===211){if(i<100){book=i;focus=i;return}if(selected.length===2)selected.shift();let k=i-100;if(selected.at(-1)!==k)selected.push(k);return}
  if(I===150){nav.children[i]?.click();return}
  if(I===113)range.value=i*100;
  if(I===112&&focus>=0){action(i===0?0:2);return}
  if(I===130){book=i;pl=0;if(focus<0){saved=angle;steps=0}}
  focus=i
 }
 function pointer(e){let b=c.getBoundingClientRect();x=e.clientX-b.left;y=e.clientY-b.top}
 const barSel=()=>clip(floor((x/w-.05)/.9*cent.length),0,cent.length-1);
 c.onpointerdown=e=>{pointer(e);c.setPointerCapture(e.pointerId);frozen=false;drag=[x,y,angle,+range?.value,turn];if(I===147&&y>h-120){drag[5]=barSel();lo=hi=drag[5];focus=-1}};
 c.onpointermove=e=>{pointer(e);hover=true;if(!drag)return;angle=drag[2]+(x-drag[0])*4/w;turn=drag[4]+(y-drag[1])*2/h;
 if(I===147&&drag[5]!=null){lo=min(drag[5],barSel());hi=max(drag[5],barSel())}
 if(I===113)range.value=drag[3]-(y-drag[1])*460/h};
 c.onpointerup=e=>{pointer(e);if(drag&&drag[5]==null){if(I===112&&focus>=0&&abs(x-drag[0])>26)action(x<drag[0]?2:0);else if(hypot(x-drag[0],y-drag[1])<8)pick(nearest())}drag=null;if(e.pointerType==='touch')hover=false};
 c.onpointercancel=()=>{drag=null;hover=false};c.onpointerleave=()=>hover=false;
 let wheel=0;
 c.onwheel=e=>{if(![9,113,115].includes(I))return;e.preventDefault();pointer(e);frozen=false;if(I===113){range.value=+range.value+e.deltaY*.57;return}
 if(performance.now()-wheel<290)return;wheel=performance.now();if(I===9){if(e.deltaY>0)action(0);else pick(max(0,nearest()))}if(I===115)action(e.deltaY<0?1:0)};
 c.onkeydown=e=>{frozen=false;if(e.key==='Escape')action(0);else if(e.key==='Enter')pick(max(0,nearest()));else if(e.key==='ArrowRight'||e.key==='ArrowLeft')action(I===112?e.key==='ArrowRight'?2:0:(m+1)%ctrl.length);else return;e.preventDefault();e.stopPropagation()};
 const plan=Array.from({length:80},(_,i)=>[stars[i][0]-.5,stars[i][1]-.5]);
 const links=[];L.forEach((a,i)=>{for(let j=0;j<i;j++){let b=L[j];if(a.city===b.city||seasons[i]===seasons[j])links.push([j,i,a.city===b.city?a.city:seasons[i]+' 世纪'])}});
 function shortest(A,B){if(A===undefined||B===undefined)return [];
 const q=[[A]],seen=new Set([A]);while(q.length){let a=q.shift(),h=a.at(-1);if(h===B)return a;
 for(let [u,v]of links){let k=u===h?v:v===h?u:-1;if(k>=0&&!seen.has(k)){seen.add(k);q.push([...a,k])}}}return []}
 function setPos(j){return [X+R*1.02*cos(T*j/12-PI/2),Y+R*.83*sin(T*j/12-PI/2)]}
 const nowName=()=>focus>=0?L[focus].title:'出土资料';
 const coords=[[113.9,24.84],[113.75,25.1],[89.2,42.95],[108.7,34.35],[94.66,40.14],[104,30.67],[106.7,31.86],[104.5,32.41],[116.65,26.85]];


 function frame(ms){
 if(!holder.isConnected)return;
 raf=requestAnimationFrame(frame);if(w<1||h<1||!holder.offsetWidth||document.hidden||ms-last<27)return;
 let dt=min(.084,(ms-last)/1000);last=ms;if(!frozen)t+=dt;
 marks=[];box(0,0,w,h,bg);z=lin(z,focus>=0?1:0,.118);let p=clip((t-cue)*1.7),mx=hover?nearest():-1;
 if(I===109){
 dust();
 for(let i=0;i<72;i++){
 let k=i%8,j=floor(i/8);if(j>=bs[k].count)continue;let o=pt(k,j),a=alpha[o[0]],A=k*T/8+.38,r=R*(.86+.17*cos(j*3)),xx=cos(A)*r+(j%3-1)*S*.079,yy=sin(A)*r+(floor(j/3)-1)*S*.081;
 if(m===1){xx=(a[0]-.44)*S*.8;yy=(i%11-5)*S*.053}
 if(m===2){xx=(min(11,o[1].length)-5)*S*.068;yy=(i%10-4.5)*S*.06}
 if(m===3){xx=clip(a[1]*S*3,-S*.4,S*.4);yy=clip(a[2]*S*3,-R,R)}
 plan[i][0]=lin(plan[i][0],xx/S,.096);plan[i][1]=lin(plan[i][1],yy/S,.096);
 let U=X+S*plan[i][0],V=Y+S*plan[i][1];
 dot(U,V,i===focus?16:3.8,cols[k],.43);sym(o,U,V,S*(i===focus?.155:.076),i===focus?1:.79);mark(U,V,i,18)
 }
 if(focus>=0){let k=focus%8,P=pt(k,floor(focus/8));stats(P[1],P[2]);txt(short[k],X,Y+S*.389,12)}else stats(mm[m],bs.reduce((sum,a)=>sum+min(9,a.count),0)+' 幅')
 }else if(I===114||I===116){
 let path=shortest(...selected),a=I===116;
 if(a)box(0,Y-.375*S,w,.75*S,'#071125');
 for(let [u,v,label]of links){
 if(a&&(m?seasons[u]!==seasons[v]:L[u].city!==L[v].city))continue;
 let H=setPos(idoc.indexOf(u)),J=setPos(idoc.indexOf(v)),lit=path.includes(u)&&path.includes(v)&&abs(path.indexOf(u)-path.indexOf(v))===1;
 ln(...H,...J,lit?'#ffd998':cols[seasons[u]%8],lit?1:a?.72:.28,lit?2:.92)
 }
 for(let j=0;j<12;j++){
 let i=idoc[j],v=L[i],[u,b]=setPos(j),col=cols[(a&&m?seasons[i]:places.indexOf(v.city))%8];
 mark(u,b,i,26);if(selected.includes(i)||focus===i||hover&&hypot(x-u,y-b)<20)ring(u,b,14,'#f9df8d',1);
 dot(u,b,4.1,col);light(u,b,13,col,.42);txt(a?m?seasons[i]+'c':v.city:v.id,u,b+(b>=Y?13:-13),10,'#e9f7ff')
 }
 if(a){stats(nowName(),m?'世纪':'城市');if(focus>=0)photo(L[focus].photo,X,Y,S*.22,S*.24)}
 else{stats('著录关系',selected.length+' / 2');
 if(selected.length>0)photo(L[selected[0]].photo,X-(selected.length===2?S*.097:0),Y-S*.02,S*.137,S*.16);
 if(selected.length===2){photo(L[selected[1]].photo,X+S*.097,Y-S*.02,S*.137,S*.16);
 let labels=path.slice(1).map((k,j)=>links.find(([a,b])=>a===k&&b===path[j]||a===path[j]&&b===k)?.[2]);txt(path.length?labels.join(' → '):'无相连记录',X,Y+S*.108,11,ink,1,S*.46)}
 }
 }else if(I===115){
 dust();ph=lin(ph,m?1:0,.115);
 const points=Array.from({length:18},(_,i)=>{let [a,b,d]=stars[i+32],A=(i*.414-.25)*T+angle,r=R*(.49+.69*d);
 return [X+cos(A)*r,Y+sin(A)*r*.82]});
 let [a,b]=points[max(0,focus)],proj=points.map(([u,v],j)=>[X+(u-X-(a-X)*ph)*(1+ph*.74),Y+(v-Y-(b-Y)*ph)*(1+ph*.74)]);
 for(let j=1;j<walk.length;j++)ln(...proj[walk[j-1]],...proj[walk[j]],'#fed9ac',.9,1.4);
 for(let j=0;j<proj.length;j++){let [U,V]=proj[j],lit=walk.includes(j);
 light(U,V,lit?22:9,lit?'#ffc576':'#5ec0ee',.49);mark(U,V,j,22);dot(U,V,3,ink,.8);if(lit||j===focus)sym(pt(3,j),U,V,j===focus?S*(.11+.28*ph):26);else txt(j+1,U,V+11,9)}
 stats(focus>=0?pt(3,focus)[1]:'六甲 · 浏览路径',walk.length+' 次')
 }else if(I===130){
 dust();let filtered=focus>=0;
 for(let i=0;i<comps.length;i++){let {k,j,p}=comps[i],[u,v,a,q]=stars[i],A=k*T/8+angle+t*.026,U=.282*cos(A)+.16*(u-.5),V=.282*sin(A)+.17*(v-.5),depth=sin(A+turn),D=(1+depth*.26);
 let Xp=(X+S*U*D)*(1-z*.33),Yp=Y+S*(V*cos(turn)+.18*depth*sin(turn)),lit=search&&(p[1]+p[2]+bs[k].title).toLowerCase().includes(search.toLowerCase());
 dot(Xp,Yp,lit?2.7:.63+a,lit?'#fcdf96':cols[k],lit?1:filtered?.21:.71);if(j%3===0)mark(Xp,Yp,k,11)}
 if(filtered){light(w*.31,Y,S*.16,'#5faeaa',.38);sym(direct(),w*.31,Y,S*.28);txt(direct()[2],w*.31,Y+S*.18,11)}
 stats(filtered?direct()[1]:'书内检索',filtered?(steps?steps+' 项':direct()[2]):comps.length+' 幅')
 }else if(I===146){
 let stop=+range.value,tot=0;for(let i=0;i<10;i++){let V=Y-S*.25+i*S*.061;ln(X-S*.39,V+S*.106,X+S*.39,V-S*.106,ink,.19)}
 for(let k=0;k<places.length;k++){
 let list=L.filter((u,j)=>j<=stop&&u.city===places[k]);tot+=list.length;
 let u=w*(.13+(k%3)*.286)+floor(k/3)*S*.036,v=Y+S*(floor(k/3)-.66)*.205-(k%3)*S*.034;
 let a=focus>=0?focus===k?1:.17:1,f=1+z*(focus===k?.47:0);
 let n=list.length,r=S*.031*f,H=n*S*.042*f;
 box(u-r,v-H,r*2,H,cols[k],.77*a);
 g.beginPath();g.moveTo(u-r,v-H);g.lineTo(u+r,v-H);g.lineTo(u+1.62*r,v-H-r*.51);g.lineTo(u-r*.38,v-H-r*.51);g.closePath();g.fillStyle='#d1d9e5';g.fill();
 if(n){photo(list[n-1].photo,u,v-H-r*1.79,r*1.97,r*2.28,a);mark(u,v-H*.61,k,H*.65+24)}
 txt(places[k]+' '+n,u,v+12,10,ink,a)}
 stats(focus>=0?places[focus]+' · 年代累计':'地区分布示意','至 '+L[stop].year+' · '+tot+' 件')
 }else if(I===147){
 let r=min(w,h-128)*.318,cnt=0,gap=w*.9/cent.length,N=cent.map(k=>seasons.filter(a=>a===k).length),Y1=h-68;
 for(let k=0;k<cent.length;k++){let U=w*.05+k*gap;box(U,Y1-N[k]*9,gap-3,N[k]*9,k>=lo&&k<=hi?'#ff95cc':'#646679');txt(cent[k],U+gap*.5,Y1+10,10)}
 let pts=L.map((v,i)=>[X+r*cos(i*2.4),Y-8+r*sin(i*2.4)*.78]);
 let on=i=>cent.indexOf(seasons[i])>=lo&&cent.indexOf(seasons[i])<=hi;
 for(let [j,k]of links)if(on(j)&&on(k)&&L[j].city===L[k].city)ln(...pts[j],...pts[k],'#fb9fd3',.65);
 L.forEach((a,i)=>{let[u,v]=pts[i];dot(u,v,4.3,cols[i%8],on(i)?1:.1);if(on(i)){mark(u,v,i);txt(a.city,u,v+13,10);cnt++}});
 if(focus>=0)photo(L[focus].photo,X,Y-14,r*.69,r*.88);
 stats(focus>=0?nowName()+' · '+L[focus].year:cent[lo]+' 至 '+cent[hi]+' 世纪',cnt+' 件')
 }else if(I===150){
 let A=book*T/8+angle*.5;
 for(let k=0;k<8;k++){let a=k*T/8+angle*.5,u=X+S*.275*(cos(a)-z*cos(A)),v=Y+S*.26*(sin(a)-z*sin(A)),f=1+z*(k===book?1.53:-.47);
 for(let i=0;i<110;i++){let [l,r,n]=stars[k*130+i];dot(u+f*S*.091*r*cos(l*T+t*.11),v+f*S*.066*r*sin(l*T+t*.11),1+n,cols[k],.39+.55*n)}
 mark(u,v,k,S*.108);if(k===focus)sym(pt(k,0),u,v,S*.185,.97);else txt(short[k],u,v,11)}
 stats(focus>=0?bs[book].title:'书名索引',focus>=0?bs[book].count+' 幅':'8 部')
 }else if(I===108){
 let results=L.map((a,i)=>[a,i]).filter(([v,i])=>(m?v.city:v.title).includes(search));
 for(let j=0;j<2;j++){let n=L.filter(i=>(j?i.city:i.title).includes(search)).length,s=(j?'出土地 ':'题名 ')+n;if(ctrl[j].textContent!==s)ctrl[j].textContent=s}
 if(!results.length)txt('可切换检索范围',X,Y,13);
 results.forEach(([v,k],j)=>{let A=j*T/results.length+t*.088,r=results.length===1?0:R*(.72+.18*(j%2));
 let U=X+cos(A)*r,V=Y+sin(A)*r*.88;
 light(U,V,26,cols[k%8],.4);dot(U,V,3,ink);mark(U,V,k,25);txt(v.city+' '+v.year,U,V+17,10,ink);
 if(focus===k){box(X-S*.16,Y-S*.182,S*.32,S*.364,bg,.93);photo(v.photo,X,Y,S*.28*z,S*.31*z)}})
 stats(focus>=0?nowName():'区域与题名',results.length+' 件')
 }else if(I===113){
 let v=+range.value/100;offset=lin(offset,v,.159);
 for(let j=L.length-1;j>=0;j--){let dist=j-offset;if(dist<-.68)continue;let d1=1/(1+max(-.55,dist)*.76),a=j*1.55+offset*.44;
 let U=X+sin(a)*S*.314*(1-d1),V=Y+cos(a)*S*.3*(1-d1),q=S*.336*d1;
 box(U-q*.43,V-q*.57,q*.86,q*1.14,'#dddbd5',.95);if(dist<5)photo(L[j].photo,U,V,q*.76,q);else box(U-q*.26,V-q*.35,q*.52,q*.7,'#988d74',.4);
 if(dist<1.2)txt(L[j].year,U,V+q*.68,12);mark(U,V,j,q*.44)}
 let a=L[Math.round(offset)];stats(a.title,a.year)
 }else if(I===112){
 const n=bs[3].count;
 for(let j=0;j<n;j++){let A=j*2.4+t*.026,r=R*sqrt((j+.5)/n),U=X+cos(A)*r*1.14,V=Y+sin(A)*r*.87;
 rectPage(U,V,S*.068,j,1-.93*z);if(focus<0)mark(U,V,j,19)}
 if(focus>=0){let A=S*.274*z,other=(focus+1)%n;for(let k=0;k<2;k++){
 let U=X+(k-.5)*A;rectPage(U,Y,A,k?other:focus,1);mark(U,Y,k,A*.68)}
 if(p<1){let left=sideDir<0?-1:1,q=cos(p*PI);g.save();g.translate(X,Y);g.scale(q*left,1);rectPage(A*.5,0,A,p<.5?prev:focus,1);g.restore()}
 ln(X,Y-A*.709,X,Y+A*.709,'#786b59',.9);txt(pt(3,focus)[1],X,Y+A*.88,12)}
 stats(bs[3].title,focus>=0?focus+1+' / '+n:n+' 图')
 }else if(I===211){
 dust();let groups=[['成都','巴中','平武'],['仁化','始兴','南城'],['敦煌','咸阳','吐鲁番']],labels=['川蜀','东南','西北'];
 if(focus<0){for(let i=0;i<3;i++){let U=w*(.18+.32*i),V=Y+S*(i===1?-.11:.09);for(let j=0;j<120;j++){let [a,b,f]=stars[i*210+j];rect3(U+(a-.5)*S*.207,V+(b-.5)*S*.128,f*S*.19,cols[i]);}txt(labels[i],U,V+S*.14,13);mark(U,V-S*.038,i,S*.133)}}
 else{let rows=L.map((v,j)=>[v,j]).filter(([v,j])=>groups[book].includes(v.city));
 rows.forEach(([v,j],k)=>{let U=X+(k-(rows.length-1)/2)*S*.126,V=Y-S*.22;photo(v.photo,U,V,S*.08,S*.097);mark(U,V,j+100,20);if(selected.includes(j))ring(U,V,20,cols[book])});
 selected.forEach((id,j)=>{let v=L[id],U=X+(j-.5)*S*.344,V=Y+S*.068;photo(v.photo,U,V,S*.28,S*.322);txt(v.city+' · '+v.year,U,V+S*.2,11);txt(v.title,U,V+S*.252,10,ink,1,S*.31)});
 if(!selected.length)txt('选择图版',X,Y,12)}
 stats(focus<0?'出土地区':labels[book],focus<0?'12 件':'对读 '+selected.length+' / 2')
 }else if(I===6){
 let a=['拓片','局部甲','局部乙','实物'];if(focus<0)focus=3;
 for(let i=0;i<4;i++){let A=(.168+i*.5)*PI+angle*.43,u=X+cos(A)*R*1.03,v=Y+sin(A)*R*.945;
  for(let j=0;j<22;j++){let f=(j/21-.5)*.87;g.beginPath();g.moveTo(X+cos(A+f)*R*.44,Y+sin(A+f)*R*.39);g.quadraticCurveTo(u+f*18,v-f*18,X+cos(A+f*.42)*R*1.18,Y+sin(A+f*.42)*R*1.1);g.strokeStyle=cols[i];g.globalAlpha=.48;g.lineWidth=.67;g.stroke()}
 dot(u,v,S*.07,bg,.91);txt(a[i],u,v,12,ink);if(focus===i)ring(u,v,S*.063,cols[i],.9);mark(u,v,i,32)}
 photo(K[focus],X,Y,S*.219,S*.27);stats(d.paper,a[focus])
 }else if(I===9){
 let n=node===0?8:node===1?ceil(bs[book].count/24):node===2?min(bs[book].count-branch*24,24):0;
 let depth=node,off=(1-p)*S*.14;
 if(node<3)for(let i=0;i<n;i++){
 let a=i*T/n+.38,r=R*((n>14&&i%2===0)?.694:1.01),u=X+cos(a)*(r-off),v=Y+sin(a)*(r-off)*.86,id=branch*24+i;
 g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+cos(a+.6)*r*.69,Y+sin(a+.6)*r*.61,u,v);g.strokeStyle='#79905a';g.lineWidth=1.36;g.globalAlpha=.57;g.stroke();
 dot(u,v,n>14?11:18,node===2?'#bec6a7':'#e2e9cb');if(node===2)sym(pt(book,id),u,v,n>14?19:26);else txt(node?i*24+1:short[i],u,v,11);
 mark(u,v,node===2?id:i,22)}
 if(node===3){sym(direct(),X,Y,S*.51);txt(direct()[1],X,Y+.31*S,12)}
 else{dot(X,Y,S*.089,'#516844');txt(node?short[book]:'符书',X,Y,13,'#fff')}
 stats(node>0?bs[book].title:'书目树',node===3?direct()[2]:node===2?'图版':node===1?'起始序号':'8 部')
 }
 }
 function rectPage(u,v,w,j,a){box(u-w*.49,v-w*.69,w*.98,w*1.38,'#efe3c7',a);sym(pt(3,j),u,v,w*1.17,a, true)}
 function rect3(u,v,q,col){box(u,v-q,2.4,q,col,.58);dot(u,v-q,1.33,'#fff',.73)}
 raf=requestAnimationFrame(frame);return()=>{cancelAnimationFrame(raf);ro.disconnect();holder.remove()}
}
install.ids=Object.keys(specs);window.net60=install;
})();

