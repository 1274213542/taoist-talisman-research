/* Codex · 2026-12-29 · 符图志立体球面与图版导航。地理形态据 Natural Earth 1:50m 陆地 v4.1.0，公共领域。 */
(()=>{
const cases={
 x0110:['天球仪的前后轨道','拖动改变轴向。滚轮或「推近」打开真实图数，点前侧符图读取题名。','书系总览。环带按书目分层，前侧的符图优先接收点击。交叉只表示投影关系。','参考画面'],
 u0577:['向地球飞行','点「飞向地球」，再选下方实物图。拖动改变斜轨方向，用滚轮推近。','世界地图入口。地球升到上方，地点旁保留短题，单件和著录信息在下方接续。','参考画面'],
 u0580:['底图加载中的地点索引','先在地点表选城市，再点「显示地表」。可撤去地表复核选择。','地图的候选加载方案。原片一直显示纹理载入提示，试演另加可先行使用的地点表。','片段有局限 · 构想'],
 u0572:['地图与语种各自切换','先点一处城市，再切换日文。左侧语种独立，图号和所选地点保持。','地区图录。原静帧仅见语种入口，地图中的图版联动属构想。','静帧 · 构想']
};
const C=Object.create(null),getPic=url=>{if(!C[url]){const im=new Image();im.src=url;C[url]=im}return C[url]};
const {PI,sin,cos,asin,atan2,hypot,sqrt,max,min,abs,floor,round,exp,pow}=Math,TA=PI*2,RAD=PI/180,mod=(a,n)=>(a%n+n)%n,cap=(a,l=0,h=1)=>min(h,max(l,a)),mix=(a,b,x)=>a+(b-a)*x,rng=i=>mod(sin(i*293.8481+8756.32)*28537.1,1);
const main='#eef1f6',hint='#aabac9',gold='#f7c698',mint='#8fded1',wh='#17212b',light='#ebece8';
const siteCoords=[[114.1,24.95],[113.75,25.1],[89.18,42.95],[108.7,34.3],[94.66,40.14],[104.06,30.66],[104.06,30.66],[104.06,30.66],[106.75,31.87],[104.53,32.4],[116.6,27.56],[104.06,30.66]];
const SH=['鎮宅','素靈','混元','六甲','五嶽','石景','靈寶','五籍'];
let land;
function texture(){
 if(land)return land;
 if(!shore.naturalWidth)return null;
 const t=document.createElement('canvas');t.width=1536;t.height=768;
 const g=t.getContext('2d',{willReadFrequently:true});g.drawImage(shore,0,0,1536,768);land=g.getImageData(0,0,1536,768).data;return land
}
function orbitPair60(host,d){
 const [tech,guide,change,basis]=cases[d.id];Object.assign(host.dataset,{tech,hint:guide,change,basis});
 const a=d.id==='x0110',fly=d.id==='u0577',list=d.id==='u0580',locale=d.id==='u0572';
 const corpus=trials.books,sprite=getPic(d.sprite),sky=getPic(d.sky),items=d.list,photos=items.map(q=>getPic(q.img)),total=corpus.reduce((sum,b)=>sum+b.count,0);
 const groups=Array.from(new Set(items.map(q=>q.city))).map(city=>items.map((q,i)=>q.city===city?i:-1).filter(i=>i>=0));
 const el=document.createElement('div'),sh=el.attachShadow({mode:'open'});host.append(el);
 sh.innerHTML='<style>:host{position:absolute;inset:0;display:flex;flex-direction:'+(locale?'column-reverse':'column')+';background:'+(locale?light:'#05090e')+';color:'+(locale?wh:main)+';overflow:hidden;font:13px/1.44 system-ui,-apple-system,"PingFang SC",sans-serif}main{position:relative;flex:1;min-height:0}canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;outline-offset:-2px;cursor:grab}canvas:active{cursor:grabbing}nav{display:flex;min-height:49px;align-items:center;justify-content:'+(locale?'flex-start':'center')+';padding:0 9px;gap:7px}button{color:inherit;font:inherit;min-height:39px;cursor:pointer;min-width:40px;padding:0 13px;border:1px solid #9cafc24a;background:transparent;border-radius:22px}button:hover{background:#b6cfef25}button:focus-visible,canvas:focus-visible{outline:1px solid currentColor}button.primary{background:'+(locale?'#24394c':'#edf2f6')+';color:'+(locale?'#ffffff':'#142437')+'}nav .aside{margin-left:auto}@media(prefers-reduced-motion:reduce){*{transition:none}}</style><main><canvas tabindex="0"></canvas></main><nav></nav>';
 const can=sh.querySelector('canvas'),box=sh.querySelector('main'),g=can.getContext('2d'),nav=sh.querySelector('nav'),buttons=[],quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
 can.setAttribute('aria-label',guide);
 const aim=[0,1.2,-.52,.87,2.48,-.91,1.62,2.26],lean=[.65,.89,.30,-.56,.31,1.13,-1.06,.93],palette=['#d9a782','#bbd9eb','#f5d8a1','#b2e7d8','#b28b66','#d6ebfb','#f0baae','#b7c9eb'];
 const globe=document.createElement('canvas'),q=globe.getContext('2d');
 let w,h,x,y,S,speed=0,turn=0,roll=0,tilt=.28,lat=.48,lon=1.8,target=0,depth=0,tiltX=0,drop=null,press=null,Z=0,focus=0,side=0,detail=false,ja=false,index=5,bk=0,sel=-1,free=0,drawms=0,paused=false,t=0,elapsed=0,last=performance.now(),raf,done=false,chain=[],earthMap=[],probe=null,stars=[],sphereRadius=-1,earthLast=null;
 function measure(){const r=box.getBoundingClientRect();w=max(1,r.width);h=max(1,r.height);x=w/2;y=h/2;S=min(w,h);
 let sc=min(devicePixelRatio||1,2);can.width=w*sc;can.height=h*sc;g.setTransform(sc,0,0,sc,0,0)}
 const watch=new ResizeObserver(measure);watch.observe(host);measure();
 function label(text,u,v,px=12,col=main,where='center',width=w*.9,wt=410){
 g.fillStyle=col;g.font=wt+' '+px+'px system-ui,-apple-system,"PingFang SC",sans-serif';g.textAlign=where;g.textBaseline='middle';let s=String(text);if(g.measureText(s).width>width){while(s&&g.measureText(s+'…').width>width)s=s.slice(0,-1);s+='…'}g.fillText(s,u,v)
 }
 function dot(u,v,r,col=main){g.fillStyle=col;g.beginPath();g.arc(u,v,max(.1,r),0,TA);g.fill()}
 function arc(u,v,r,col,th=.6){g.lineWidth=th;g.strokeStyle=col;g.beginPath();g.arc(u,v,max(.1,r),0,TA);g.stroke()}
 function line(u,v,j,k,col,th=.6){g.lineWidth=th;g.strokeStyle=col;g.beginPath();g.moveTo(u,v);g.lineTo(j,k);g.stroke()}
 function glow(u,v,r,col,op=1){
 const p=g.createRadialGradient(u,v,0,u,v,max(.1,r));p.addColorStop(0,col);p.addColorStop(.31,col+'7d');p.addColorStop(1,col+'00');
 g.save();g.globalAlpha*=op;g.fillStyle=p;g.fillRect(u-r,v-r,r*2,r*2);g.restore()
 }
 function image(img,u,v,r,h0){if(!img?.naturalWidth)return;let q=min(r/img.width,h0/img.height);g.drawImage(img,u-img.width*q/2,v-img.height*q/2,img.width*q,img.height*q)}
 function mark(u,v,r,type,i){chain.push({u,v,r:max(r,15),type,i})}
 function choose(i){index=i;detail=false;probe=null;free=0}
 function reset(){sel=-1;turn=0;roll=0;tilt=.28;speed=0;lat=.48;lon=1.8;target=0;Z=0;detail=false;index=5;free=0}
 function cycle(){const next=mod(groups.findIndex(a=>a.includes(index))+1,groups.length);choose(groups[next][0])}
 function controls(){
 if(a){buttons[0].textContent=target>.51?'退远':'推近';buttons[1].textContent=paused?'转动':'暂停'}
 if(fly){buttons[0].textContent=detail?'返回组图':target?'返回星空':'飞向地球';buttons[1].textContent=target?'下一地':paused?'播放':'暂停'}
 if(list)buttons[0].textContent=target?'隐去地表':'显示地表';
 if(locale){buttons[0].classList.toggle('primary',!ja);buttons[1].classList.toggle('primary',ja);buttons[2].textContent=ja?'次の地点':'下一地'}
 }
 function action(i){
 if(a){if(!i)target=target>.51?0:1;else if(i===1)paused=!paused;else reset()}
 if(fly){if(!i){if(detail)detail=false;else target=target?0:1;free=0}else if(i===1){if(target)cycle();else paused=!paused}else reset()}
 if(list){if(!i)target=target?0:1;else if(i===1)cycle();else detail=!detail}
 if(locale){if(i===2)cycle();else ja=i===1}
 controls()
 }
 (a?['推近','暂停','复位']:fly?['飞向地球','暂停','复位']:list?['显示地表','下一地','图版']:['中文','日本語','下一地']).forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;if(!i)b.classList.add('primary');if(locale&&i===2)b.classList.add('aside');b.onclick=()=>action(i);nav.append(b);buttons.push(b)});controls();
 function loopXY(e){const b=can.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
 function hit(x0,y0){let win=null,best=1;for(let j=chain.length-1;j>=0;j--){const q=chain[j],r=hypot(x0-q.u,y0-q.v)/q.r;if(r<1&&(!win||r<best)){win=q;best=r;if(a)break}}return win}
 can.onpointerdown=e=>{let [u,v]=loopXY(e);can.setPointerCapture(e.pointerId);press={u,v,turn,tilt,lon,lat,focus:hit(u,v)};speed=0};
 can.onpointermove=e=>{
 let [u,v]=loopXY(e);probe=hit(u,v);if(!press)return;let dx=(u-press.u)/w,dy=(v-press.v)/h;
 let prior=turn;turn=press.turn+dx*4.45;tilt=cap(press.tilt+dy*3.1,-1.36,1.36);speed=cap(turn-prior,-.032,.032);
 lon=press.lon-dx*4.62;lat=cap(press.lat+dy*2.63,-1.4,1.4);free=elapsed+2.3
 };
 can.onpointerup=e=>{if(!press)return;let [u,v]=loopXY(e),win=press.focus,tap=hypot(u-press.u,v-press.v)<7;press=null;
 if(!tap)return;
 if(win?.type==='p'){bk=win.i[0];sel=win.i[1];target=1;paused=true}
 else if(win?.type==='city'){choose(win.i);if(fly)target=1}
 else if(win?.type==='specimen'){index=win.i;detail=!detail}
 else if(a||fly)action(0);
 controls()};
 can.onpointerleave=()=>probe=null;can.onpointercancel=()=>press=null;
 can.onwheel=e=>{if(locale||list)return;e.preventDefault();if(a)target=cap(target-Math.sign(e.deltaY)*.18);else if(!target)Z=cap(Z-Math.sign(e.deltaY)*.12);controls()};
 can.onkeydown=e=>{if(e.key==='Enter')action(0);else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){if(a)turn+=e.key==='ArrowLeft'?-.28:.28;else cycle()}else return;e.preventDefault();e.stopPropagation()};
 function skyback(){
 if(locale)return;
 if(sky.naturalWidth){g.globalAlpha=a?.14:.27;let W=max(w,h*4/3)*1.2,H=W*.75;g.drawImage(sky,(w-W)/2+sin(t*.015)*.036*W,(h-H)/2,W,H);g.globalAlpha=1}
 for(let i=0;i<370;i++){let u=mod(rng(i)+turn*.012*rng(i+12),1)*w,v=mod(rng(i*8+7)+tilt*.02,1)*h;g.globalAlpha=.58+.23*sin(i+t*.85);dot(u,v,.25+.75*rng(92*i),i%2?hint:main)}g.globalAlpha=1
 }
 function sphere(ox,oy,R,yaw,tilt0,wire=false){
 const G=texture();glow(ox,oy,R*1.54,'#56a3f3',.58);
 dot(ox,oy,R,'#081425');
 if(!G||wire){
 for(let i=0;i<11;i++){g.strokeStyle='#a4c7e260';g.lineWidth=.75;g.beginPath();g.ellipse(ox,oy,abs(cos(yaw+i*TA/22))*R,R,.07,0,TA);g.stroke()}
 for(let i=-4;i<=4;i++){const c=R*i/5;line(ox-sqrt(R*R-c*c),oy+c,ox+sqrt(R*R-c*c),oy+c,'#a4c7e25e')}
 }else{
 const size=round(cap(R*1.72,126,296));
 if(abs(size-sphereRadius)>8||!earthMap.length){
 sphereRadius=size;globe.width=globe.height=size;earthMap=[];earthLast=null;
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){let u=(i+.5)*2/size-1,v=1-(j+.5)*2/size,w=1-u*u-v*v;if(w<0)continue;
 let z=sqrt(w),rim=pow(1-z,2.7),light=cap(-u*.72+v*.4+z*.59,.04,1),D=cap(.63+.35*sin(i*.175+j*.24)+.12*cos(j*.243-i*.41));
 earthMap.push([u,v,z,rim,light,D,4*(j*size+i)])}
 }
 if(!earthLast||abs(yaw-earthLast[0])>.004||abs(tilt0-earthLast[1])>.004){
 const s=sin(tilt0),c=cos(tilt0),dim=sphereRadius,out=q.createImageData(dim,dim),rgba=out.data;
 for(const [u,v,z,r,m,d,i] of earthMap){
 let lat=asin(cap(v*c+z*s,-1,1)),lng=atan2(u,z*c-v*s)+yaw,
 k=floor(mod(lng/TA+.5,1)*1536),l=floor((.5-lat/PI)*768),
 a=G[4*(cap(l,0,767)*1536+k)]/255,h=m*(1-r*.3),s0=.68+.23*d+.087*cos(lat*47+lng*14);
 rgba[i]=4+h*(19+114*a*s0)+r*(42+85*m);
 rgba[i+1]=14+h*(52+118*a*s0)+r*(88+122*m);
 rgba[i+2]=26+h*(91+65*a*s0)+r*(132+95*m);
 rgba[i+3]=255
 }
 earthLast=[yaw,tilt0];q.putImageData(out,0,0)
 }
 g.drawImage(globe,ox-R,oy-R,2*R,2*R);
 }
 arc(ox,oy,R+.1,'#9bc9eb',1.2);arc(ox,oy,R+2,'#74c5ff64',.8);
 for(let grp of groups){let ix=grp[0];const [L,M]=siteCoords[ix],m=M*RAD,n=L*RAD-yaw,dx=cos(m)*sin(n),dt=cos(m)*cos(n),dy=sin(m)*cos(tilt0)-dt*sin(tilt0),z=dt*cos(tilt0)+sin(m)*sin(tilt0);
 if(z<0)continue;
 const x=ox+R*dx,y=oy-R*dy,active=grp.includes(index);dot(x,y,active?3.5:1.75,active?gold:'#eee6be');
 if(active){arc(x,y,7.8+1.5*sin(1.65*t),gold,1.2);if(R>=65){let x1=x+17,y1=y-22;line(x+3,y-6,x1,y1,gold);label(items[index].city,x1+3,y1-4,12,main,'left')}}
 mark(x,y,13,'city',ix)
 }
 }


 function projection(radius,theta,spin,lean0,yaw=turn,pitch=tilt){
 const A=radius*cos(theta),B=radius*sin(theta),xx=A,yy=B*cos(lean0),zz=B*sin(lean0);
 const X=xx*cos(spin)-yy*sin(spin),Y=yy*cos(spin)+xx*sin(spin);
 const px=X*cos(yaw)+zz*sin(yaw),pz=zz*cos(yaw)-X*sin(yaw);
 return [px,Y*cos(pitch)+pz*sin(pitch),pz*cos(pitch)-Y*sin(pitch)]
 }
 function armillary(){
 const records=[],rings=[],a=turn+t*.065;const r=S*(.181+depth*.092),appear=quiet?1:cap(elapsed*1.1-.47);
 function world(v){let d=1/(1-v[2]/S*.46);return [x+v[0]*d,y+v[1]*d,v[2],d]}
 const axis=[-1,1].map(j=>world(projection(.45*S,j*PI/2,.34,-.38,a,tilt)));
 line(axis[0][0],axis[0][1],axis[1][0],axis[1][1],'#b1cae49c',.7);
 for(let i of axis)arc(i[0],i[1],3,gold);
 for(let m=0;m<8;m++){
 let rad=r*(1.26+m*.185),col=palette[m];const phase=t*(.061+.007*m)*(m%2?-1:1);
 const pt=angle=>world(projection(rad,angle,aim[m],lean[m],a,tilt));
 let prev=pt(0);
 for(let j=1;j<=108;j++){let item=pt(j*TA/108);
 rings.push([prev,item,col]);prev=item}
 let limit=min(corpus[m].count,9+round(m*.85));
 for(let j=0;j<limit;j++){
 const q=pt(j*TA/limit+phase+m*.28),idx=floor(j*corpus[m].count/limit);
 records.push({q,m,idx,col})
 }
 }
 function renderSide(front){
 for(let [p,n,col]of rings){if((n[2]>0)!==front)continue;line(p[0],p[1],n[0],n[1],col+(front?'7b':'44'),front?.83:.5)}
 if(appear<=0)return;
 const order=records.filter(({q})=>(q[2]>0)===front).sort((a,b)=>a.q[2]-b.q[2]);
 for(let {q:[u,v,Z,d],m,idx,col} of order){
 const selected=m===bk&&idx===sel,pre=probe?.type==='p'&&probe.i[0]===m&&probe.i[1]===idx;
 const sz=cap(S*(.045+.023*depth)*d*(selected||pre?1.69:1),10,64);
 if(u<0||u>w||v<32||v>h-30)continue;
 if(!front&&hypot(u-x,v-y)<r)continue;
 g.save();g.globalAlpha=appear*(front?cap(.65+Z/S):.41);
 if(front){glow(u,v,sz*.89,col,.49);dot(u,v,sz*.41,'#0e141b')}
 if(sprite.naturalWidth){let idx0=corpus[m].plates[idx][0];g.drawImage(sprite,idx0%48*64,floor(idx0/48)*64,64,64,u-sz*.5,v-sz*.5,sz,sz)}
 else dot(u,v,1.7,col);
 if(selected||pre)arc(u,v,sz*.55,col,1.4);g.restore();
 if(front)mark(u,v,sz*.58,'p',[m,idx])
 }
 }
 renderSide(false);g.save();g.globalAlpha=appear;
 glow(x,y,r*1.45,'#cc937c',.49);dot(x,y,r,'#111821');arc(x,y,r,'#c4ab93c2',1.2);
 for(let m=0;m<385;m++){let theta=m*2.39996+t*.1,rho=sqrt((m+.5)/386)*r;dot(x+rho*cos(theta),y+rho*sin(theta),rng(m)*1.2+.3,'#c49a7d88')}
 for(let m=1;m<6;m++){g.strokeStyle='#d6c2aa41';g.lineWidth=.55;g.beginPath();g.ellipse(x,y,r*abs(cos(m*PI/6+a)),r,tilt,0,TA);g.stroke()}
 g.restore();renderSide(true);
 g.fillStyle='rgba(4,8,15,.86)';g.fillRect(0,0,w,32);g.fillRect(0,h-32,w,32);
 if(sel<0){
 label('符书天球仪',15,16,13,main,'left');
 label(depth>.48?'8 书  ·  '+total+' 幅':'8 组轨道',w-15,16,12,hint,'right');
 label(depth>.48?'屏上抽取 '+records.length+' 幅　·　按图序等距取样':'点近侧符图查看原题',x,h-17,12,hint)
 }else{
 const selected=corpus[bk].plates[sel];
 label(corpus[bk].title,15,16,13,main,'left',w*.68);label(corpus[bk].count+' 幅',w-14,16,12,hint,'right');
 label(selected[1],15,h-17,13,gold,'left',w*.51);label(selected[2],w-14,h-17,11,hint,'right',w*.425)
 }
 }
 function syncGeo(dt){
 if(!press&&elapsed>free){
 let q=siteCoords[index],A=q[0]*RAD,B=q[1]*RAD;
 if(!target&&fly)A+=.44*sin(t*.27);
 lon+=(mod(A-lon+PI,TA)-PI)*(1-exp(-dt*3.4));
 lat=mix(lat,B,1-exp(-dt*3.4));
 }
 }
 function expedition(dt){
 syncGeo(dt);
 const e=depth*depth*(3-2*depth),R=S*mix(.197+Z*.126,.163,e),ox=x-w*.204*e,oy=y-h*.275*e,turn0=turn+t*.038,
 orbitA=(r,theta,g1)=>projection(r,theta,.32+g1*.032,1.325,turn0,tilt);
 function paint(front){
 g.globalAlpha=1-e;
 for(let i=0;i<5;i++){const r=(.325+.073*i)*S*(1+Z*.25+depth*.38);
 let prev=orbitA(r,0,i);for(let j=1;j<=110;j++){let q=orbitA(r,j*TA/110,i);if((q[2]>0)===front)line(x+prev[0],y+prev[1],x+q[0],y+q[1],front?'#f4cea9a1':'#af916b75',.62);prev=q}
 const sat=orbitA(r,t*.08+i*2.62+PI*.179,i);
 if((sat[2]>0)===front&&x+sat[0]>18&&x+sat[0]<w-18){
 let xx=x+sat[0],yy=y+sat[1];glow(xx,yy,11,palette[i],.9);dot(xx,yy,3,main);
 if(front&&e<.16&&yy>36&&yy<h-44)label(SH[i],xx,yy+16,10,main)
 }}
 for(let j=0;j<1700;j++){
 let theta=hashj(j)*TA+t*.04,r=S*(.304+.371*hashj(829+j)),q=orbitA(r,theta,2);
 if((q[2]>0)!==front)continue;
 let sx=x+q[0],sy=y+q[1]+S*.072*(hashj(719+j)-.5);
 if(hypot(sx-ox,sy-oy)<R*.86)continue;
 g.fillStyle=j%4?'#cfa97391':'#d8e5fda1';let f=.45+1.32*hashj(j*16);g.fillRect(sx,sy,f,f)
 }
 g.globalAlpha=1
 }
 const hashj=rng;
 glow(x,y,S*.514,'#c48648',.33*(1-e));paint(false);sphere(ox,oy,R,lon,lat);paint(true);
 if(!target&&depth<.18){label('地球',x,h-23,15);label('著录地区',14,19,12,hint,'left')}
 if(e>.06){
 g.save();g.globalAlpha=e;const list=groups.find(q=>q.includes(index)),item=items[index],top=h*.46+(1-e)*h*.21;
 label('地球',x+w*.069,oy-15,12,hint,'left');
 label(item.city,x+w*.066,oy+10,22,main,'left');
 label(list.length+' 件',x+w*.069,oy+36,11,gold,'left');
 g.fillStyle='#08101aec';g.fillRect(0,top,w,h-top);
 line(12,top,w-12,top,'#7891a555');
 if(detail){
 const u=w*.217,v=top+h*.265;
 image(photos[index],u,v,w*.328,h*.431);mark(u,v,w*.151,'specimen',index);
 label(item.title,w*.424,top+h*.127,15,main,'left',w*.558);
 label(item.city+'　·　'+item.year,w*.424,top+h*.232,13,hint,'left');
 label(item.id,w*.424,top+h*.328,12,gold,'left');
 label('著录地区为市级示意',w*.424,top+h*.429,11,hint,'left',w*.532)
 }else{
 const dx=min(w*.234,(w-20)/list.length);
 list.forEach((idx,i)=>{let xx=x+dx*(i-(list.length-1)*.5),yy=top+h*.215;
 image(photos[idx],xx,yy,dx*.84,h*.328);mark(xx,yy,dx*.48,'specimen',idx);
 label(items[idx].year,xx,top+h*.435,11,gold,'center',dx-4);
 label(items[idx].id,xx,top+h*.435+16,10,hint,'center',dx-4)})
 }
 g.restore()
 }
 }
 function outline(dt){
 syncGeo(dt);let R=S*.249,X=w*.286,Y=y-h*.025;sphere(X,Y,R,lon,lat,depth<.61);
 label(target?'地表纹理　开启':'轮廓浏览',14,22,13,main,'left');
 label('城市索引',w*.59,22,13,hint,'left');
 const cols=groups.length;groups.forEach((row,i)=>{let yy=39+(h-49)*(i+.44)/cols,w1=w*.59,w2=w*.91,active=row.includes(index);
 if(active)line(w1,yy+(h-48)/cols*.45,w2,yy+(h-48)/cols*.45,mint,1);
 label(items[row[0]].city,w1,yy,12,active?mint:main,'left');label(row.length,w2,yy,11,hint,'right');mark(w*.71,yy,15,'city',row[0]);mark(w*.61,yy,15,'city',row[0])});
 if(detail){g.fillStyle='#07121df3';g.fillRect(0,36,w*.54,h-36);image(photos[index],X,Y,w*.32,h*.49);label(items[index].title,X,h-44,12,main,'center',w*.52)}
 label(items[index].city+' · '+items[index].id,X,h-21,11,mint,'center',w*.52)
 }
 function regional(){
 const x0=13,y0=14,ww=w-26,hh=h*.50-3;
 if(shore.naturalWidth){g.save();g.globalAlpha=.26;
 g.drawImage(shore,shore.width*(248/360),shore.height*(32/180),shore.width*(80/360),shore.height*(44/180),x0,y0,ww,hh);g.restore()}
 for(let j=0;j<groups.length;j++){let item=groups[j][0],c=siteCoords[item],X=x0+(c[0]-68)/80*ww,Y=y0+(58-c[1])/44*hh,chosen=groups[j].includes(index);dot(X,Y,chosen?4.3:2.8,chosen?'#c34925':wh);mark(X,Y,16,'city',item);if(chosen){arc(X,Y,8,wh);label(items[index].city,X,Y-18,12,wh)}}
 const item=items[index],v=h*.765;
 image(photos[index],w*.168,v,w*.22,h*.316);
 label(ja?'記録地':'著录地区',w*.327,h*.614,11,'#647179','left');label(item.city+'   '+item.year,w*.573,h*.614,12,wh,'left');label(item.title,w*.327,h*.754,14,wh,'left',w*.648);label(ja?'資料番号':'图号',w*.327,h*.888,11,'#647179','left');label(item.id,w*.573,h*.888,12,wh,'left')
 }
 function draw(now){
 if(done)return;
 const dt=cap((now-last)/1000,.001,.063);last=now;elapsed+=dt;if(!paused&&!quiet&&!press)t+=dt;
 if(!press){turn+=speed;speed*=.91}
 depth=mix(depth,target,quiet?1:1-exp(-5.32*dt));
 if(!document.hidden&&w>12&&h>12){chain=[];g.fillStyle=locale?light:'#05090d';g.fillRect(0,0,w,h);skyback();if(a)armillary();else if(fly)expedition(dt);else if(list)outline(dt);else regional()}
 raf=requestAnimationFrame(draw)
 }
 draw(last);return ()=>{done=true;cancelAnimationFrame(raf);watch.disconnect();el.remove()}
}
orbitPair60.ids=Object.keys(cases);window.orbitPair60=orbitPair60;

const shore=getPic('../map-57742f16b81ed6.png');
})();
