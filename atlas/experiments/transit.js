/* Codex · 2026-12-29 · 航行、入场、菜单与粒子试演 */
(()=>{
 const specs={
 x0074:['空间叠影','点一张侧图，把它带到当前星空前。移动指针或拖动改变视点。','图版细读。用投影条带显露原件，透过影像仍可见周围的星群。','上张,投影,下张'],
 x0075:['宽幅视窗与滑动标线','切换顶栏书目，点右上角的播放键。','首页书目。先迁移题下的短线，再横移图群，播放控制独立。','鎮宅,混元,五嶽'],
 x0085:['连续起伏的等高线','来回点视图，看中间地形和原符在变形中保持对应。','轮转与星图之间的过渡。沿用相同图号，等高线保持不断。','星核,环形,长轴'],
 x0089:['漂移航迹回放','拖转航向，松开看余速。点「回放」重走最近的路径。','星群漫游。松手后速度逐渐消退，另可查看本次手势留下的路线。','重置,回放'],
 x0090:['共用转向的穿行视点','拖动或按方向键绕开近处的符。放开后视线慢慢回正。','星图探索。方向键和手势改变同一视线，左右近符相对背景反向移动。','左偏,回正,右偏'],
 x0094:['悬停式双栏目录','悬停、轻点或聚焦上方书系，向图版移动，再返回。','书系导航。标题栏不动，下方半透明面板展开双栏书名，移向另一项收起。','书系,图版,地域'],
 x0095:['并排竖图换位','点第三个页点或横向拖动，留意三幅竖图的位置。','同册翻页。原图宽高比不变，三张图一起移位，当前页点跟随。','上一幅,下一幅'],
 x0096:['俯视与贴近的连动标签','点「贴近」或「俯视」，图形、亮边和说明同步改变。','视角切换。俯视看一组，贴近查看其中的第一幅，保留其他图版。','俯视,贴近'],
 x0098:['图版时间轴','拖动时尺，点下方缩略图，或点播放。','图版对读。时间位置联动原图、局部、图注。时长只表示演示进度。','播放,复位'],
 x0099:['沿六边轮廓接近','点「接近」或中央目标，重复点击可中断进场。','进入书系。视线对准首幅，外圈几何与粒子向外飞离，图形始终居中。','接近,退回'],
 x0103:['可跳过的立体图版导览','点「继续」翻转展架，也可直接进入整幅。','第一次进入图录。每一面只呈现一处图证，说明在下方更替。展架非实物模型。','继续,跳过'],
 u0305:['月面侧帘','点右上菜单再选一栏。点面板外或按 Esc 退出。','手机菜单。带月面纹理的侧帘从按钮所在一侧平移，标题按层次错落。','目录'],
 u0001:['静标题与橙色粒子簇','切换图版和图注，移动指针拨动右侧的粒子。','题头和阅读区。粒子集中在标题旁，正文位置固定，窄屏保留两个切换入口。','图版,图注'],
 p005:['双轨弦线的花瓣周期','选择速度比后观察连线，点「完整周期」叠出全部轮廓。','白色轮转。相对位置连线只表示展示轨迹，不指涉两符的来源。','2 ∶ 5,3 ∶ 7,完整周期'],
 p006:['空心颗粒光环','沿环带移动指针，或点「聚形」查看从环带进入符图。','进入单幅。少数亮粒带字符，多数小粒控制环带的厚薄，停留时中心留空。','聚形,散回']
 };
 const pi=Math.PI,T=pi*2,{cos,sin,hypot,floor,round,exp,min,max,abs}=Math,limit=(x,a=0,b=1)=>max(a,min(x,b)),lerp=(a,b,f)=>a*(1-f)+b*f,mod=(a,b)=>(a%b+b)%b,hash=i=>mod(sin(i*377.174+1927.19)*17429.318,1),cache=new Map();
 const load=url=>{if(!cache.has(url)){let im=new Image();im.src=url;cache.set(url,im)}return cache.get(url)};
 const ice='#bfdfed',ink='#e7eff3',sub='#97acb8',gold='#f5ab76',mint='#87dfd5',grey='#233340';
 function transit60(host,d){
 let N=parseInt(d.id.slice(1));const [tech,hint,change,bts]=specs[d.id],book=trials.books,sky=load(d.sky),paper=load(d.sprite);
 let light=N===1||N===5,rich=[74,94,95,98,103,305,1].includes(N),set=rich?d.img.map(load):[],labels=['拓片','取景一','取景二','实物'],isTop=[75,94,96,305].includes(N);
 host.dataset.tech=tech;host.dataset.hint=hint;host.dataset.change=change;
 host.dataset.basis=d.kind==='link'?'只有链接 · 构想':d.kind==='image'?'依据静帧拟作':[74,75,89,90].includes(N)?'依据介绍拟作':N===96?'局部片段':'参考画面';
 const root=document.createElement('div');host.append(root);
 const sh=root.attachShadow({mode:'open'}),textFont='system-ui,-apple-system,"PingFang SC",sans-serif',bg=light?'#f6f6f4':'#070c12';
 sh.innerHTML='<style>:host{display:flex;position:absolute;inset:0;flex-direction:'+(isTop?'column-reverse':'column')+';overflow:hidden;color:'+(light?grey:ink)+';background:'+bg+';font:13px/1.44 '+textFont+'}canvas{display:block;width:100%;height:100%;touch-action:none;outline-offset:-2px;cursor:grab}canvas:active{cursor:grabbing}section{flex:1;min-height:0;position:relative}nav{display:flex;gap:8px;align-items:center;justify-content:'+(isTop?'flex-start':'center')+';min-height:48px;padding:0 12px;position:relative;z-index:4}button{position:relative;background:transparent;font:inherit;line-height:1.2;color:inherit;min-height:40px;min-width:42px;cursor:pointer;border:0;border-radius:24px;white-space:nowrap;padding:0 12px}button:hover,button:focus-visible{color:'+(light?'#005377':mint)+'}button:focus-visible{outline:1px solid currentColor;outline-offset:-1px}button[aria-pressed=true]{color:'+(light?'#183b4c':mint)+'}nav.low button{border:1px solid '+(light?'#42576a42':'#e2f5ff47')+'}nav.low button[aria-pressed=true]{background:'+(light?'#e0eaee':'#283a49')+'}nav button.aside{margin-left:auto;font-size:16px}#underline{height:1px;position:absolute;bottom:5px;left:12px;background:#f8ffff;width:28px;transition:transform .39s cubic-bezier(.16,.9,.3,1);pointer-events:none}aside{position:absolute;z-index:2;display:flex;flex-direction:column;max-height:100%;overflow:auto;box-sizing:border-box;-webkit-backdrop-filter:blur(17px) saturate(1.2);backdrop-filter:blur(17px) saturate(1.2);background:#0a142066;top:0;right:0;transition:transform .45s cubic-bezier(.16,.9,.3,1),opacity .38s ease}aside[aria-hidden=true]{visibility:hidden;opacity:0;pointer-events:none}aside button{display:block;line-height:1.5;padding:8px 10px;white-space:normal;border-radius:0;text-align:left}aside button span{opacity:.72;display:block;font-size:11px}aside.wide{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;left:0;padding:12px 15px 18px;background:#0b1826ab}aside.wide[aria-hidden=true]{transform:translateY(-14px)}aside.sleeve{width:74%;bottom:0;padding:12% 10%;background:linear-gradient(95deg,#091118a6,#111a2c4d)}aside.sleeve[aria-hidden=true]{transform:translateX(102%)}aside.sleeve button{font-size:19px;min-height:52px}aside.sleeve span{font-size:11px;letter-spacing:.13em}aside[aria-hidden=false]{visibility:visible} @media(prefers-reduced-motion:reduce){aside,#underline{transition:none}}</style><section><canvas tabindex="0"></canvas><aside aria-hidden="true" inert></aside></section><nav></nav>';
 const can=sh.querySelector('canvas'),ctx=can.getContext('2d'),vis=sh.querySelector('section'),menu=sh.querySelector('aside'),nav=sh.querySelector('nav'),buttons=[],quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
 can.setAttribute('aria-label',hint);if(!isTop)nav.className='low';
 const P=ctx;
 let w,h,x,y,s,rate=0,rot=0,t=0,a=0,b=0,z=0,g=0,slide=0,step=0,k=0,ix=0,mode=0,show=false,play=false,mx=.5,my=.5,vx=0,vy=0,dx=0,dy=0,down=null,trail=[],saved=null,anim=0,clock=0,pulse=0,selected=false,ring=0,held=false,id=0,last=performance.now(),end=false,bar;
 function paintTabs(){
 buttons.forEach((q,i)=>{q.setAttribute('aria-pressed',String(i===mode))});
 if(bar&&buttons[mode])bar.style.transform='translateX('+(buttons[mode].offsetLeft+buttons[mode].offsetWidth/2-26)+'px)';
 }
 function closeMenu(restore){
 show=false;menu.setAttribute('aria-hidden','true');menu.inert=true;buttons[0].setAttribute('aria-expanded','false');
 if(N===305){buttons[0].textContent='☰';buttons[0].setAttribute('aria-label','打开目录')}
 if(restore){held=true;buttons[0].focus({preventScroll:true});held=false}
 }
 function openMenu(){
 show=true;menu.setAttribute('aria-hidden','false');menu.inert=false;buttons[0].setAttribute('aria-expanded','true');
 if(N===305){buttons[0].textContent='×';buttons[0].setAttribute('aria-label','关闭目录')}
 }
 if([94,305].includes(N)){
 menu.className=N===94?'wide':'sleeve';
 let list=N===94?book.slice(0,6).map(q=>q.title):['符书','图版','地域'];
 list.forEach((name,i)=>{const q=document.createElement('button'),hint=document.createElement('span');q.append(name);
 hint.textContent=N===94?book[i].count+' 幅': ['BOOKS','PLATES','PLACES'][i];q.append(hint);
 q.onclick=()=>{k=i;ix=0;mode=N===94?0:i;closeMenu(true);paintTabs()};menu.append(q)});
 sh.addEventListener('keydown',e=>{if(show&&e.key==='Escape'){e.preventDefault();e.stopPropagation();closeMenu(true)}});
 }
 bts.split(',').forEach((name,i)=>{
 const q=document.createElement('button');q.textContent=name;q.onclick=e=>act(i,e);
 if(N===94){q.onpointerenter=e=>{if(e.pointerType==='mouse'){if(!i)openMenu();else closeMenu(false)}};q.onfocus=()=>{if(!held){if(!i)openMenu();else closeMenu(false)}};if(i===0){q.setAttribute('aria-expanded','false');q.onkeydown=e=>{if(e.key==='ArrowDown'){openMenu();menu.firstElementChild.focus();e.preventDefault();e.stopPropagation()}}}}
 if(N===305){q.textContent='☰';q.setAttribute('aria-label','打开目录');q.className='aside';q.setAttribute('aria-expanded','false');const title=document.createElement('span');title.textContent='符图志';nav.append(title)}
 buttons.push(q);nav.append(q)
 });
 if(N===75||N===94){bar=document.createElement('span');bar.id='underline';nav.append(bar)}
 if(N===75){const p=document.createElement('button');p.textContent='▷';p.className='aside';p.setAttribute('aria-label','播放或暂停');p.onclick=()=>{play=!play;p.textContent=play?'Ⅱ':'▷'};nav.append(p)}
 if([75,94,96,1,5].includes(N))paintTabs();if(N===94){root.onpointerleave=e=>{if(e.pointerType==='mouse')closeMenu(false)}}
 function size(){const r=vis.getBoundingClientRect();w=max(1,r.width);h=max(1,r.height);s=min(w,h);x=w*.5;y=h*.5;
 const d=min(2,devicePixelRatio||1);can.width=round(w*d);can.height=round(h*d);P.setTransform(d,0,0,d,0,0);if(bar)paintTabs()}
 let ro=new ResizeObserver(size);ro.observe(host);size();
 function act(i,e){
 pulse=clock;switch(N){
 case 74:if(i===1)show=!show;else{k=mod(k+(i===0?-1:1),4);show=true}break;
 case 75:case 85:case 96:case 1:mode=i;paintTabs();break;
 case 89:if(i===1){if(trail.length<8)trail=Array.from({length:120},(_,j)=>[sin(j*.048)*.49,j*.028]);saved=trail.slice();play=true;anim=0}else{play=false;trail=[];rot=0;rate=0;slide=0}break;
 case 90:dx=[-.57,0,.57][i];dy=0;break;
 case 94:mode=i;paintTabs();if(i===0)openMenu();else closeMenu(false);break;
 case 95:step+=i?1:-1;break;
 case 98:if(i===0){play=!play;if(anim>=1)anim=0}else{anim=0;play=false}buttons[0].textContent=play?'暂停':'播放';break;
 case 99:case 6:show=!i;break;
 case 103:if(i)step=3;else step=mod(step+1,4);buttons[0].textContent=step===3?'重看':'继续';break;
 case 305:if(show)closeMenu(false);else openMenu();break;
 case 5:if(i===2)show=!show;else {mode=i;anim=0;show=false}paintTabs();break
 }}
 const xy=e=>{const q=can.getBoundingClientRect();return [(e.clientX-q.left)/w,(e.clientY-q.top)/h]};
 can.onpointerdown=e=>{let [x,y]=xy(e);can.setPointerCapture(e.pointerId);down={x,y,rot,step};if(N===89){trail=[];saved=null;play=false;rate=0}}
 can.onpointermove=e=>{
 [mx,my]=xy(e);
 if(!down)return;
 let ax=mx-down.x,ay=my-down.y;
 if(N===89){let v=down.rot+ax*3.6;rate=limit((v-rot)*1.65,-.091,.091);rot=v;slide=ay;trail.push([slide,rot]);trail=trail.slice(-370)}
 if(N===90){dx=limit(ax*2.3,-.95,.95);dy=limit(ay*2,-.8,.8)}
 if(N===95)step=down.step-ax*2.23;
 if(N===98){anim=limit((mx-.08)/.84);play=false;buttons[0].textContent='播放'}
 if(N===103)rot=ax*.45;
 };
 can.onpointerleave=()=>{mx=.5;my=.5};
 can.onpointerup=e=>{if(!down)return;let [u,v]=xy(e),m=hypot(u-down.x,v-down.y);pulse=clock;
 if(N===95){if(m<.033){if(v>.75){let pick=limit(round((u-.5)*w/35+1),0,2);step=down.step+(pick-mod(down.step,3)+4)%3-1}else step+=u>.5?1:-1}
 else step=down.step+(u>down.x?-1:1);step=round(step)}
 else if(N===98){if(v>.66&&v<.9)anim=(floor(u*4)+.13)/4;else anim=limit((u-.08)/.84);play=false;buttons[0].textContent='播放'}
 else if(m<.05){if([305,94].includes(N))closeMenu(true);
 else if(N===74)act(u<.34?0:u>.66?2:1);
 else if(N===99||N===6)act(show?1:0);
 else if(N===1||N===96)act(1-mode);
 else if(N===103)act(0);
 else if(N===85||N===75)act((mode+1)%3);
 else if(N===90){dx=(u-.5)*1.6;dy=(v-.5)*1.38}
 else if(N===5)act(2)}
 down=null
 };
 can.onpointercancel=()=>down=null;
 can.onkeydown=e=>{if(N===90&&e.key.startsWith('Arrow')){dx=({'ArrowLeft':-.66,'ArrowRight':.66})[e.key]||0;dy=({'ArrowUp':-.54,'ArrowDown':.54})[e.key]||0;pulse=clock}
 else if(e.key==='Enter')act(0);else return;e.stopPropagation();e.preventDefault()};
 function txt(text,u,v,fs=12,color=ink,where='center',len=w*.9,weight=410){
 P.font=weight+' '+fs+'px '+textFont;P.fillStyle=color;P.textAlign=where;P.textBaseline='middle';let s=String(text);
 if(P.measureText(s).width>len){while(s&&P.measureText(s+'…').width>len)s=s.slice(0,-1);s+='…'}P.fillText(s,u,v)
 }
 function circle(u,v,r,col){P.fillStyle=col;P.beginPath();P.arc(u,v,max(.1,r),0,T);P.fill()}
 function ray(u,v,q,r,col=ice,width=.65){P.beginPath();P.strokeStyle=col;P.lineWidth=width;P.moveTo(u,v);P.lineTo(q,r);P.stroke()}
 function glow(u,v,r,col,op=.38){let g=P.createRadialGradient(u,v,0,u,v,max(1,r));g.addColorStop(0,col);g.addColorStop(1,col+'00');P.fillStyle=g;let f=P.globalAlpha;P.globalAlpha*=op;P.fillRect(u-r,v-r,r*2,r*2);P.globalAlpha=f}
 function image(im,u,v,w0,h0,al=1){if(im?.naturalWidth){let f=min(w0/im.width,h0/im.height);P.save();P.globalAlpha*=limit(al);P.drawImage(im,u-im.width*f/2,v-im.height*f/2,im.width*f,im.height*f);P.restore()}}
 function glyph(u,v,r,num=0,g=0,al=1){
 if(!paper.naturalWidth)return;let idx=book[g].plates[mod(num,book[g].count)][0];
 P.save();P.globalAlpha*=limit(al);P.drawImage(paper,idx%48*64,floor(idx/48)*64,64,64,u-r*.5,v-r*.5,r,r);P.restore()
 }
 function space(al=.45){if(sky.naturalWidth&&al>.01){let W=max(w,h*4/3)*1.21,H=W*.75;P.globalAlpha=al;P.drawImage(sky,(w-W)*.5+W*.05*sin(t*.06),(h-H)*.5,W,H);P.globalAlpha=1}
 for(let j=0;j<160;j++){let x=hash(j),y=hash(j*7+1);circle(x*w,y*h,hash(j*11)*.8+.23,'#d8f2ff71')}}


 function draw(dt){
 const f=quiet?1:1-exp(-dt*7.4),gap=clock-pulse;
 z=lerp(z,+show,f);a=lerp(a,mode,f);b=lerp(b,step,f);g=lerp(g,mx,f);
 P.fillStyle=bg;P.fillRect(0,0,w,h);
 if(!light)space([89,90,99,6,85].includes(N)?.12:.46);
 switch(N){
 case 74:{
 let xx=x+w*.06*(g-.5)*z,yy=y+(my-.5)*s*.1;let wid=s*.57;
 for(let j of [-1,1]){
 let u=xx+j*w*(.275+.076*z);image(set[mod(k+j,4)],u,yy,s*.28,s*.42,.61-z*.33);glyph(u,yy+s*.32,s*.071,mod(k+j,4),0,.5)}
 let im=set[k];if(im?.naturalWidth){let r=min(wid/im.width,s*.7/im.height),W=im.width*r,H=im.height*r;
 P.save();P.globalCompositeOperation='screen';
 for(let j=0;j<64;j++){let q=j/64,m=sin(t*1.4+q*21),u=xx-W/2+m*7*(1-z)+s*.133*(g-.5)*(q-.5);
 P.globalAlpha=(.37+.53*z)*(.73+.24*m);
 P.drawImage(im,0,q*im.height,im.width,im.height/64,u,yy+(q-.5)*H,W,H/64*(.79+z*.21))}
 P.restore()}
 let f0=mod(t*.38,1);ray(xx-s*.226,yy+s*.68*(f0-.5),xx+s*.226,yy+s*.68*(f0-.5),mint+'79');txt('王玺墓石诰命符　'+labels[k],x,h-16,13);break}
 case 75:{
 if(play&&!quiet){anim+=dt;if(anim>3.6){mode=(mode+1)%3;anim=0;paintTabs()}}
 const ids=[0,2,4];for(let j=0;j<3;j++){
 let u=x+w*(j-a);if(abs(u-x)>w)continue;P.save();P.beginPath();P.rect(u-w*.5,0,w,h);P.clip();
 let r=w*.78;glow(u,y+r*.88,r*1.22,[ice,violet(),gold][j],.64);circle(u,y+r*.88,r,'#070c11');
 for(let q=0;q<17;q++){
 let A=(q-8)*.062+sin(t*.17)*.04,v=y+r*.88-r*cos(A);glyph(u+r*sin(A),v+s*.15,s*.09,q,ids[j])}
 txt(book[ids[j]].title,u,h*.208,min(27,w*.048),ink);glyph(u,h*.65,s*.36,0,ids[j]);P.restore()
 }break}
 case 85:{
 for(let i=0;i<32;i++){let lat=i/31-.5;P.beginPath();
 for(let j=0;j<=148;j++){let f=j*T/148,r=s*(.25+.086*cos(lat*pi)),p=sin(f*3+t*.46+lat*3)*s*.03;
 let r1=r*sqrtNow(1-4*lat*lat),ring=1-abs(1-a),ball=max(0,1-a),tube=max(0,a-1);
 let u=x+cos(f)*(ball*r1+ring*(s*.267+lat*s*.14)+tube*r*1.13+p),v=y+sin(f)*(ball*r1*.25+ring*s*.237+tube*s*.079)+lat*s*(ball*.62+ring*.17+tube*.22)+p;
 P[j?'lineTo':'moveTo'](u,v)}
 P.strokeStyle='hsla('+(192+a*49)+',65%,76%,.50)';P.lineWidth=.65;P.stroke()}
 for(let i=0;i<8;i++){let v=i*T/8+t*.105;glyph(x+s*.325*cos(v+a*.4),y+s*(.328-.089*a)*sin(v+a*.4),s*.113,i,2)}
 glyph(x,y,s*.148,0,2);txt('混元三部符',x,h-14,12);break}
 case 89:{
 if(play&&saved){anim+=dt*33;let p=saved[min(saved.length-1,floor(anim))];slide=p[0];rot=p[1];if(anim>=saved.length){play=false;rate=0}}
 else if(!down){rate*=powNow(.94,dt*60);rot+=rate;slide*=.98;if(abs(rate)>.001){trail.push([slide,rot]);trail=trail.slice(-370)}}
 for(let i=0;i<86;i++){let theta=i*2.399+rot,r=s*(.1+mod(hash(i)+t*.09,1)*.87);let u=x+cos(theta)*r,v=y+sin(theta)*r*.57+s*slide*.47;
 if(i%7===0)glyph(u,v,9+r*.18,i,0,.86);else ray(u,v,u+sin(theta)*rate*r*2,v-cos(theta)*rate*r*2,ice+'85',1.1)}
 let prev;for(let item of trail.slice(0,play?floor(anim):trail.length)){let u=x+sin(item[1])*s*.22,v=h*.8+item[0]*s*.13;if(prev)ray(prev[0],prev[1],u,v,gold,.8);prev=[u,v]}
 if(prev)circle(...prev,3,gold);txt(play?'轨迹回放':'拖动航向',x,h-16,12);break}
 case 90:{
 if(!down&&gap>.56){dx*=.957;dy*=.957}
 vx=lerp(vx,dx,f);vy=lerp(vy,dy,f);let U=x-vx*s*.28,V=y-vy*s*.28;
 for(let j=0;j<32;j++){let depth=mod(hash(j*21)+t*.12,1),r=s*(.125+depth*.48),p=j*2.39;let u=U+r*cos(p)-vx*r*.61,v=V+r*sin(p)-vy*r*.61;
 glyph(u,v,s*(.052+.162*depth**2),j,3,.4+depth*.6)}
 ray(x-28,y+13,x,y,ice,1.2);ray(x,y,x+28,y+13,ice,1.2);circle(U,V,2,gold);txt('六甲左右上符',x,h-17,12);break}
 case 94:{
 const bk=mode===1?0:k;
 if(mode===2){for(let j=0;j<4;j++){
 let item=d.list[j];image(load(item.img),w*(j+.5)/4,y,s*.196,s*.317);txt(item.city,w*(j+.5)/4,y+s*.22,13)}}
 else{for(let j=0;j<8;j++){let ang=T*j/8+t*.056;glyph(x+s*.339*cos(ang),y+s*.253*sin(ang),s*.122,j,bk,.84)}
 glyph(x,y,s*.232,1,bk);txt(book[bk].title,x,h-18,13)}
 break}
 case 95:{
 P.fillStyle='#1018267a';P.fillRect(0,0,w,h);
 for(let j=floor(b)-2;j<=floor(b)+3;j++){
 let dist=j-b,r=limit(1-abs(dist)),u=x+w*.314*dist,idx=mod(j,3),v=y-s*.033+(1-r)*s*.053;
 let im=load(d.list[idx].img);image(im,u,v,w*(.218+r*.075),s*(.47+r*.18),.5+.5*r);txt(d.list[idx].city,u,v+s*.353,12,r>.6?white():sub)}
 for(let j=0;j<3;j++)circle(x+(j-1)*35,h-17,4,j===mod(round(step),3)?ice:'#697986');break}
 case 96:{
 const v=h*.454;for(let i=0;i<12;i++){
 let q=i*T/12+sin(t*.24)*.12,r=s*.307,F=cos(q)-1,m=sin(q)*r;
 let xx=x+lerp(cos(q)*r,m*1.21,a),yy=v+lerp(m*.85,.144*s+F*s*.114,a);
 glyph(xx,yy,s*(.093+(i===0?.252:0)*a),i,1,i!==0?1-.39*a:1)}
 txt(mode?'贴近首幅，邻图退入背景':'俯视图群，保留排列次序',x,h-19,13);break}
 case 98:{
 if(play){anim+=dt/16;if(anim>=1){anim=1;play=false;buttons[0].textContent='播放'}}
 let idx=limit(floor(anim*4),0,3);
 const tick=Math.floor(anim*16);txt('00:'+String(tick).padStart(2,'0'),w*.06,23,16,mint,'left');txt('M3:30 · '+labels[idx],w*.94,23,12,ink,'right');
 image(set[idx],x,h*.39,w*.65,h*.47);
 for(let i=0;i<4;i++){let u=w*(i+.5)/4;image(set[i],u,h*.76,w*.178,h*.178,i===idx?1:.42);if(i===idx)ray(u-18,h*.865,u+18,h*.865,mint,2)}
 ray(w*.08,h*.936,w*.92,h*.936,sub);circle(w*(.08+.84*anim),h*.936,4,mint);break}
 case 99:{
 ring=lerp(ring,show?1:0,quiet?1:1-exp(-dt*1.36));
 let passes=ring*2.55;
 for(let i=0;i<180;i++){let v=hash(i)*T,r=s*(.12+mod(hash(i+19)+passes*.5,1)**2*.7);
 let m=r*(1+.96*ring*(1-ring));ray(x+r*cos(v),y+r*sin(v),x+m*cos(v),y+m*sin(v),ice+'74',.77)}
 for(let j=0;j<5;j++){let r=s*(.103+mod(j/5+passes*.32,1)**2*.75);P.beginPath();for(let l=0;l<=6;l++){let u=l*T/6+pi/6;P.lineTo(x+cos(u)*r,y+sin(u)*r)}P.strokeStyle=mint+'84';P.lineWidth=.77;P.stroke()}
 glow(x,y,s*.236,mint,.36);glyph(x,y,s*(.137+.262*ring),0,2);txt(book[2].title,x,h-14,13);break}
 case 103:{
 let side=s*.264;let pos=b*pi*.5+rot+.39*sin(t*.45);for(let i=0;i<4;i++){
 let A=pos-i*pi*.5,c=cos(A);if(c<=0)continue;let u=x+side*sin(A);
 P.save();P.translate(u,y-.053*s);P.transform(c,.153*sin(A),0,1,0,0);
 P.fillStyle='#193246';P.fillRect(-side,-side,side*2,side*2);P.strokeStyle=ice;P.strokeRect(-side,-side,side*2,side*2);image(set[i],0,0,side*1.83,side*1.83);P.restore()}
 txt('0'+(step+1)+'　王玺墓石诰命符　'+labels[step],x,h-22,13);break}
 case 305:{
 let R=s*.445,xx=x+z*w*.329,yy=y*1.16;
 circle(xx,yy,R,'#617180');P.save();P.beginPath();P.arc(xx,yy,R,0,T);P.clip();
 for(let i=0;i<4700;i++){let v=hash(i)*T,q=hash(i*3+39)*R,u=xx+q*cos(v),l=yy+q*sin(v);circle(u,l,.6+hash(i+6)*1.7,i%2?'#9aabba34':'#394a5f43')}
 for(let i=0;i<115;i++){let v=hash(i+46)*T,q=hash(i*8+432)*R,u=xx+q*cos(v),l=yy+q*sin(v),r=2+hash(i*8+7)**3*12;circle(u,l,r,'#9cadb964');circle(u+r*.12,l-r*.15,r,'#273e54ab')}
 glow(xx+R*.35,yy,R*1.29,'#071324',.89);P.restore();
 txt(['符书星图','石刻图版','著录地区'][k],20,h*.173,23,ink,'left');
 if(k===0)glyph(x,y,s*.355,0,2);else image(k===1?set[0]:load(d.list[3].img),x,y,s*.31,s*.42);break}
 case 1:{
 let U=w*.742,V=h*.37;
 for(let i=0;i<1250;i++){let p=hash(i)*T+t*.25,r=s*hash(246*i+12)*.229;
 let xx=U+r*cos(p),yy=V+r*sin(p),f=exp(-((w*mx-xx)**2+(h*my-yy)**2)/2100);circle(xx+cos(p)*18*f,yy+sin(p)*18*f,hash(i*3+21)*1.58+.44,'#e77225aa')}
 txt('王玺墓',w*.073,h*.316,w<470?24:32,grey,'left');txt('石诰命符',w*.073,h*.48,15,'#976145','left');
 ray(w*.072,h*.66,w*.928,h*.66,'#2c354042');if(mode===0)for(let j=0;j<4;j++)image(set[j],w*(.18+j*.217),h*.831,w*.155,h*.241);
 else {txt('四川平武　·　M3:30',w*.075,h*.778,14,grey,'left');txt('王玺墓出土石诰命符　1464 年',w*.075,h*.879,12,grey,'left')}
 break}
 case 5:{
 const m=mode?3:2,n=mode?7:5,R=s*.385;
 if(!quiet)anim=mod(anim+dt*.045,1);
 for(let j=0;j<242;j++){let q=j/242;if(!show&&mod(anim-q,1)>.189&&anim<.938)continue;
 const a=q*m*T,b=q*n*T;ray(x+R*cos(a),y+R*sin(a),x+R*.7*cos(b),y+R*.7*sin(b),'#28445d78',.57)}
 for(let j=0;j<2;j++){let A=anim*T*(j?n:m),r=j?R*.7:R,u=x+r*cos(A),v=y+r*sin(A);circle(u,v,16,j?'#a15227':grey);glyph(u,v,29,j)}
 break}
 case 6:{
 const p=t*.071,r=s*.315;
 for(let i=0;i<1580;i++){
 let q=T*hash(i)+p,dist=r+s*.099*sin(q*2+p*6)*hash(i*7+6)+s*.098*(hash(i+85)-.5),u=x+dist*cos(q),v=y+dist*sin(q);
 let dif=exp(-((u-w*mx)**2+(v-h*my)**2)/2200);
 let xx=u+cos(q)*18*dif,yy=v+sin(q)*18*dif;xx=lerp(xx,x,z*.53);yy=lerp(yy,y,z*.53);
 if(i%87===0)txt(i%2?'1':'0',xx,yy,9,gold);
 else circle(xx,yy,.38+hash(i*71)*.89,i%4===0?'#f7c479c2':'#cc85526b')
 }
 if(z>.001)glyph(x,y,s*.357,1,1,z);break}
 }}
 function violet(){return '#a896d2'}function white(){return '#fff'}function sqrtNow(v){return Math.sqrt(max(0,v))}function powNow(a,b){return Math.pow(a,b)}
 function tick(now){if(end)return;
 const dt=limit((now-last)*.001,0,.055);last=now;clock+=dt;if(!quiet)t+=dt;
 if(w>4&&!document.hidden)draw(dt);id=requestAnimationFrame(tick)}
 tick(last);return ()=>{end=true;cancelAnimationFrame(id);ro.disconnect();root.remove()}
 }
 transit60.ids=Object.keys(specs);window.transit60=transit60;
})();

