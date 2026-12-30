'use strict';
const {books,rows,cat,prior,local,queue=[],pdf=[],medical=[]}=window.PlateSources, $=s=>document.querySelector(s),root=$('#app');
let ja=new URLSearchParams(location.search).get('lang')==='ja', t=(z,j)=>ja?j:z;
const esc=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const table=new Map(rows.map(r=>[r.id,r])),alias='灵靈宝寶图圖书書门門开開闭閉户戶阴陰阳陽气氣气炁医醫总總隐隱净淨观觀历歷东東传傳张張龙龍号號凤鳳护護镇鎮应應摄攝诀訣录錄录籙箓籙里裏国國纬緯发發将將转轉画畫钟鐘狱獄断斷灭滅补補体體火火点點书書飞飛经經无無会會祸禍双雙形形单單线線横橫为為辟闢页頁冲衝显顯岁歲真眞宝寳云雲华華秘祕药藥处處帝帝驱驅杀殺缚縛压壓师師猫貓净淨灾災坏壞钩鉤车車枢樞链鏈锁鎖节節长長寿壽恶惡黑黑咒呪将將总緫鉴鑑炼鍊猪豬遗遺缠纏简簡请請山山应応礼禮礼礼广廣龟龜络絡炼煉变變气気阴陰阳陽上上灯燈救救东東领領济濟顺順节節地地丰豐种種众衆福福分分乐樂';
const m={"並":"并","來":"来","俱":"具","個":"个","倫":"伦","側":"侧","備":"备","傳":"传","傷":"伤","傾":"倾","儀":"仪","億":"亿","兇":"凶","兌":"兑","兒":"儿","內":"内","兩":"两","則":"则","剛":"刚","劉":"刘","劍":"剑","動":"动","勝":"胜","勞":"劳","勢":"势","勳":"勋","匱":"匮","參":"参","問":"问","啓":"启","喫":"吃","單":"单","嘔":"呕","噓":"嘘","嚴":"严","國":"国","圍":"围","圓":"圆","圖":"图","執":"执","報":"报","塊":"块","塗":"涂","塵":"尘","墮":"堕","壘":"垒","壯":"壮","壽":"寿","夢":"梦","奧":"奥","奪":"夺","婁":"娄","嬰":"婴","宮":"宫","實":"实","寧":"宁","寶":"宝","將":"将","尋":"寻","對":"对","導":"导","屍":"尸","屢":"屡","層":"层","帥":"帅","師":"师","帶":"带","廟":"庙","廣":"广","廻":"回","張":"张","強":"强","彎":"弯","後":"后","復":"复","徹":"彻","惡":"恶","愛":"爱","慶":"庆","應":"应","懸":"悬","懼":"惧","戰":"战","戶":"户","捲":"卷","掛":"挂","採":"采","撚":"捻","擁":"拥","擔":"担","據":"据","擲":"掷","攝":"摄","攢":"攒","斬":"斩","斷":"断","昇":"升","時":"时","暘":"旸","暢":"畅","暫":"暂","曆":"历","曇":"昙","書":"书","會":"会","東":"东","條":"条","梟":"枭","業":"业","極":"极","榮":"荣","樂":"乐","標":"标","樞":"枢","樣":"样","橋":"桥","機":"机","橢":"椭","橫":"横","欄":"栏","歲":"岁","歷":"历","歸":"归","殘":"残","殺":"杀","氣":"气","決":"决","沒":"没","沖":"冲","涼":"凉","淨":"净","淪":"沦","淵":"渊","渦":"涡","滄":"沧","滅":"灭","滌":"涤","滯":"滞","滿":"满","漢":"汉","漿":"浆","潛":"潜","潤":"润","潰":"溃","澤":"泽","濁":"浊","濟":"济","瀆":"渎","瀝":"沥","灑":"洒","灝":"灏","為":"为","烏":"乌","無":"无","煉":"炼","煙":"烟","煥":"焕","熒":"荧","熱":"热","燈":"灯","燒":"烧","營":"营","燦":"灿","爛":"烂","爲":"为","狀":"状","獄":"狱","獨":"独","獸":"兽","現":"现","瑋":"玮","璣":"玑","環":"环","瓊":"琼","產":"产","畢":"毕","畫":"画","疊":"叠","瘧":"疟","癘":"疠","癩":"癞","癲":"癫","發":"发","盡":"尽","監":"监","盤":"盘","盧":"卢","眞":"真","眾":"众","祿":"禄","禍":"祸","禦":"御","禪":"禅","禮":"礼","稟":"禀","種":"种","稱":"称","穀":"谷","積":"积","穢":"秽","窮":"穷","竅":"窍","竇":"窦","竈":"灶","竪":"竖","筆":"笔","箇":"个","節":"节","範":"范","簡":"简","籙":"箓","紀":"纪","紅":"红","紋":"纹","納":"纳","純":"纯","細":"细","終":"终","組":"组","結":"结","絕":"绝","絡":"络","統":"统","絳":"绛","絶":"绝","經":"经","綠":"绿","綱":"纲","網":"网","緑":"绿","線":"线","緣":"缘","編":"编","縊":"缢","縛":"缚","縫":"缝","縱":"纵","總":"总","繞":"绕","續":"续","纏":"缠","羅":"罗","羣":"群","習":"习","聖":"圣","聲":"声","聽":"听","脈":"脉","脫":"脱","腎":"肾","腦":"脑","腳":"脚","腸":"肠","膽":"胆","臟":"脏","臨":"临","臺":"台","與":"与","興":"兴","舉":"举","華":"华","萬":"万","蒼":"苍","蓋":"盖","蔣":"蒋","蕩":"荡","薩":"萨","蘇":"苏","處":"处","虛":"虚","號":"号","蟄":"蛰","蟲":"虫","蠱":"蛊","蠻":"蛮","衆":"众","術":"术","衛":"卫","衝":"冲","補":"补","複":"复","見":"见","視":"视","親":"亲","覺":"觉","觀":"观","計":"计","訖":"讫","記":"记","訣":"诀","詔":"诏","誅":"诛","誥":"诰","誦":"诵","說":"说","請":"请","諸":"诸","謁":"谒","謠":"谣","謹":"谨","證":"证","識":"识","護":"护","讀":"读","變":"变","豎":"竖","貞":"贞","負":"负","貪":"贪","貫":"贯","貴":"贵","賊":"贼","賜":"赐","質":"质","趙":"赵","跡":"迹","蹤":"踪","車":"车","軍":"军","軒":"轩","軸":"轴","輔":"辅","輕":"轻","輝":"辉","輦":"辇","輪":"轮","輿":"舆","轄":"辖","轅":"辕","轉":"转","辭":"辞","辯":"辩","迴":"回","連":"连","遊":"游","運":"运","過":"过","達":"达","遙":"遥","遠":"远","遷":"迁","遺":"遗","還":"还","鄉":"乡","鄧":"邓","鄰":"邻","醜":"丑","醫":"医","釋":"释","鈎":"钩","鈴":"铃","鉞":"钺","鉤":"钩","銀":"银","錄":"录","錫":"锡","鍊":"炼","鎔":"镕","鎖":"锁","鎮":"镇","鐘":"钟","鐵":"铁","鑄":"铸","鑑":"鉴","钁":"䦆","長":"长","門":"门","閉":"闭","開":"开","間":"间","闔":"阖","闕":"阙","關":"关","陣":"阵","陰":"阴","陳":"陈","陽":"阳","際":"际","隨":"随","隱":"隐","雙":"双","離":"离","難":"难","雲":"云","電":"电","霧":"雾","靂":"雳","靈":"灵","靜":"静","韋":"韦","韓":"韩","響":"响","頁":"页","頂":"顶","順":"顺","須":"须","領":"领","頭":"头","題":"题","顔":"颜","願":"愿","顛":"颠","類":"类","顱":"颅","風":"风","飛":"飞","飲":"饮","養":"养","餘":"余","馬":"马","馳":"驰","駕":"驾","騁":"骋","騰":"腾","騶":"驺","驅":"驱","驍":"骁","驕":"骄","驚":"惊","驛":"驿","體":"体","鬱":"郁","鮮":"鲜","鳳":"凤","鷹":"鹰","麗":"丽","黃":"黄","點":"点","齊":"齐","齋":"斋","齒":"齿","齡":"龄","龍":"龙","龐":"庞"};for(let i=0;i<alias.length;i+=2)m[alias[i+1]]=alias[i];Object.assign(m,{戸:'户',霊:'灵',図:'图',関:'关',辟:'辟',闢:'闢',属:'属',弥:'弥',発:'发',辺:'边',嶽:'岳',壱:'一',圓:'圆',圏:'圈',國:'国',産:'产',誅:'诛',腎:'肾',膽:'胆',腸:'肠',歸:'归',湯:'汤',畢:'毕',紅:'红',驚:'惊',緑:'绿',靈:'灵',陰:'阴',竪:'竖',師:'师',飛:'飞',捉:'捉',變:'变',書:'书',匱:'匮',罡:'罡',劍:'剑',東:'东',鷄:'鸡',兩:'两',竅:'窍',鏈:'链',勅:'敕',敕:'敕',勑:'敕',凶:'凶',霊:'灵',巻:'卷',帥:'帅',帯:'带',護:'护',武:'武',総:'总',浄:'净',覚:'觉',伝:'传',薬:'药',陽:'阳',呪:'咒',図:'图',体:'体',発:'发',経:'经',鎮:'镇',気:'气',読:'读',顕:'显',焼:'烧',帰:'归',仏:'佛',竜:'龙',黒:'黑',東:'东',関:'关',絶:'绝',昇:'升',隠:'隐'});
Object.assign(m,{'迴':'回','廻':'回','變':'变','釋':'释','獄':'狱','靈':'灵','鈴':'铃','闕':'阙','煉':'炼'});
const norm=s=>Array.from(String(s||'').normalize('NFKC').toLowerCase(),x=>m[x]||x).join('').replace(/[　\s·《》「」]/g,'');
const match=(hay,q)=>q.trim().split(/\s+/).every(w=>hay.includes(norm(w))),shelf=r=>books[r.b][0],sv=r=>shelf(r)+'　'+r.j,src=(v,p)=>'https://homeinmists.ilotus.org/docs/S'+String(v).padStart(2,'0')+'.pdf#page='+p;
const where=(v,p)=>t('《道藏》第 '+v+' 册　'+p+' 页','『道蔵』第'+v+'冊　'+p+'頁'),path=()=>new URLSearchParams(location.hash.slice(1)),href=o=>'#'+new URLSearchParams(o);
const partKey=(r,i)=>r.partIds?.[i]||i+1,target=(r,i=0)=>href({plate:r.id,part:partKey(r,i)}), full=(v,p)=>'<a class="source" target="_blank" rel="noopener noreferrer" href="'+src(v,p)+'">'+where(v,p)+' ↗</a>';
const phrase=(r,u)=>r.joint?.[u?.[9]]||u?.[2]||'';
const sameIndex=(r,u,w)=>r.u.findIndex(y=>phrase(r,y)===w&&(y[8]||y[0])!==(u[8]||u[0]));
const rowKey=r=>norm([shelf(r),r.j,r.id,r.t,r.alias,r.bundle,...Object.values(r.reclassified||{}).flatMap(x=>x.slice(2)),...(r.cite||[]).slice(0,2),r.p,...(r.side||[]).flatMap(x=>[x[0],x[2]]),...(r.fr||[]).map(x=>x[1]),...(r.pgs||[]),...r.u.flatMap((u,i)=>[u[1],u[2],u[3],phrase(r,u),r.id+"@"+partKey(r,i)])].join('|'));
for(let r of rows)r.key=rowKey(r);
// One entry per physical diagram. A shared diagram may occur under more than one heading.
const platesByCut=new Map();
for (const r of rows) r.u.forEach((u,i)=>{
 const key=u[8]||u[0],bucket=platesByCut.get(key)||[];
 bucket.push({u,r,i,key:norm([shelf(r),r.j,r.t,r.alias,r.p,r.id,u[1],u[2],u[3],phrase(r,u),r.id+'@'+partKey(r,i)].join('|'))});
 platesByCut.set(key,bucket)
});
const cutIndex=Array.from(platesByCut.values());
const groupKey=medical.map(x=>norm(x[0]+'|'+x[1]+'|'+x[2]+'|'+x[3]));
const basecat=cat.map(x=>norm(x[0]+'|'+books[x[1]][0]+'|'+x[2]));
const linksByPrior=new Map(rows.filter(r=>r.old).map(r=>[r.old,r]));
const crossLabel=k=>({homonym:t('同题异图','同題の別図'),order:t('按序对读','配列順の対照'),shared:t('共用分图','共通の分図'),pair:t('原典对读','原典の対照'),series:t('同组图式','同じ系列の図'),opposite:t('阴阳对读','陰陽の対照'),title:t('同题异书','同題の別書')})[k]||t('对读','対照');
const measureLabel=k=>({'题名与次序':'題名と配列順','按卷及次序对读':'巻と順序による対照','异题线索':'異なる題名による参照','同卷同题线索':'同巻・同題による参照'})[k]||k;
const names=[...new Set(books.map(x=>x[0]))];
const typ=r=>[t('整图','全体図'),t('整图与分图','全体図と分図'),t('分图与列式','分図・書式'),t('跨栏续刻','続き図')][r.kind];
function nav(){document.documentElement.lang=ja?'ja':'zh';$('#lang').textContent=t('日本語','中文');$('#home').textContent=t('图录','図録');$('#home').href=local?'../index.html':'../universe.html?sky='+document.documentElement.dataset.draft55+'&lang='+t('zh','ja');$('#prev span').textContent=t('返回','戻る')}
const here=()=>({depth:history.state?.depth||0,y:scrollY,url:location.hash});
function keep(){const pane=$('.panpaper');history.replaceState({...history.state,pan:pane&&[pane.classList.contains('zoom'),pane.scrollLeft,pane.scrollTop,$('.marked')!==null],...here(),focus:document.activeElement?.getAttribute('href')||'',left:$('.tray')?.scrollLeft||0},'')}
function go(h,replace=false){if(location.hash===h)return;keep();history[replace?'replaceState':'pushState']({depth:here().depth+Number(!replace)},'',h);render()}
history.scrollRestoration='manual';window.onpopstate=()=>render(true);
function back(){if(history.state?.depth)history.back();else if(path().has('plate')||path().has('leaf')){go('#',true)}else if(new URLSearchParams(location.search).has('via')&&history.length>1)history.back();else location.href=$('#home').href}
$('#prev').onclick=back;document.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();back()}});
$('#lang').onclick=()=>{keep();ja=!ja;let url=new URL(location.href);url.searchParams.set('lang',ja?'ja':'zh');history.replaceState(history.state,'',url);render(true)};
document.addEventListener('click',e=>{let a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();let str=a.getAttribute('href');if(a.closest('.tray,.inline')){let l=$('.tray')?.scrollLeft||0;history.replaceState({...here(),left:l},'',str);render(true,true)}else go(str)});
function catalog(){
 let f=path(),q=f.get('q')??new URLSearchParams(location.search).get('q')??'',b=f.get('book')||'',tab=f.get('tab')||'plate';
 if(!local&&tab!=='cuts')tab='plate';
 root.innerHTML='<small>'+t('原典图录','原典図録')+'</small><h1>'+t('聚形与散形','聚形と散形')+'</h1><div id="find"><input type="search" aria-label="'+t('检索','検索')+'" placeholder="'+t('符名、分图、附文或页码','符名・分図・傍注・頁')+'" value="'+esc(q)+'"><select aria-label="'+t('符书','書名')+'"><option value="">'+t('全部符书','すべての書名')+'</option>'+names.map(n=>'<option '+(n===b?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></div><nav></nav><div id="listing"></div>';
 const draw=()=>{
 let n=Math.max(0,Math.floor(+path().get('p')||0)),w=24;
 let url=(tab,p)=>href({q,book:b,tab,p});
 const cuts=cutIndex.map(uses=>uses.find(h=>(!b||shelf(h.r)===b)&&match(h.key,q)&&q.trim().split(/\s+/).every(w=>!/^s[0-9]+-[0-9]+-[a-f0-9]+@[0-9]+$/i.test(w)||norm(h.r.id+"@"+partKey(h.r,h.i))===norm(w)))).filter(Boolean);
 let directory=medical.filter((x,i)=>(!b||x[1]===b)&&match(groupKey[i],q));let leaves=queue.filter(x=>(!b||books[x[0]][0]===b)&&match(norm(books[x[0]][0]+' '+x[1]),q));let groups=rows.filter(r=>(!b||shelf(r)===b)&&match(r.key,q)),refs=cat.filter((x,i)=>(!b||books[x[1]][0]===b)&&match(basecat[i],q)),old=prior.filter(x=>(!b||x[4]===b)&&match(norm(x.join('|')),q));
 $('nav').innerHTML=[['plate',t('图组','図版'),groups.length],['cuts',t('分图','分図'),cuts.length],...(local?[['prior',t('原库细读','既存の図版'),old.length],['leaf',t('原书逐页','原書の各頁'),leaves.length],['med',t('散形题组','散形の項目'),directory.length],['cat',t('外部目录','外部目録'),refs.length]]:[])].map(([k,v,len])=>'<a '+(tab===k?'aria-current="page"':'')+' href="'+url(k,0)+'">'+v+'　'+len+'</a>').join('');
 const list=tab==='cuts'?cuts:tab==='med'?directory:tab==='leaf'?leaves:tab==='cat'?refs:tab==='prior'?old:groups; n=Math.min(n,Math.max(0,Math.ceil(list.length/w)-1));
 let line=(h,a,b,c)=>'<a class="record" href="'+esc(h)+'"><span>'+esc(a)+'<small>'+esc(b)+'</small></span><small>'+esc(c)+'</small></a>';
 let tiles=list.slice(n*w,n*w+w).map(r=>{
 if(tab==='cuts'){
  let {r:source,u,i}=r;
  const label=t(u[1]||'分图 '+(i+1),u[2]||'分図 '+(i+1)),meta=source.t+' · '+t('分图 ','分図 ')+(i+1),ref=sv(source)+' · '+u[3];
  if(!local)return line(target(source,i),label,meta+(u[2]&&!ja?' · '+u[2]:''),ref);
  return '<a class="tile" href="'+target(source,i)+'"><picture><img loading="lazy" src="images/'+u[0]+'" alt=""></picture><b>'+esc(label)+'</b><small>'+esc(meta)+'</small><small>'+esc(ref)+'</small></a>'
 }
 if(tab==='leaf')return '<a class="tile" href="'+href({leaf:r[0]+'-'+r[1]})+'"><picture><img loading="lazy" src="scan/'+r[0]+'/'+r[1]+'.png" alt=""></picture><b>'+esc(books[r[0]][0])+'</b><small>'+where(books[r[0]][1],r[1])+'</small></a>';
 if(tab==='med'){const ref=table.get(r[5][0]),isDiff=ref&&ref.ext&&ref.ext[3]!==ref.ext[5];return line(ref?target(ref):r[6],r[3],r[1]+' · '+t('卷','巻')+r[2]+'　'+r[0],ref?.groups?t('分字式对照','字式ごとの対照'):ref?(isDiff?t('分条有异','項目数に差'):t('原书对读','原典と対照')):t('查目录 ↗','目録 ↗'))}
 if(tab==='cat')return line(r[3],r[2],books[r[1]][0]+'　'+r[0],t('目录 ↗','目録 ↗'));
 if(tab==='prior'){const paired=linksByPrior.get(r[0]);return line('../index.html#loc='+encodeURIComponent(r[0]+'~0'),r[1],r[2],t('细读','詳しく'))+(paired?'<div class="related"><a href="'+target(paired)+'">'+esc(paired.t)+' · '+t('分图与附文','分図と傍注')+'</a></div>':'')}
 let i=q?r.u.findIndex((u,i)=>match(norm([shelf(r),r.t,r.j,u[1],u[2],u[3],phrase(r,u),r.id+'@'+partKey(r,i)].join('|')),q)):-1;
 let a=target(r,Math.max(i,0)),file=r.img||r.fr?.[0][0]||r.u[0]?.[0];
 if(!local)return line(a,r.t,sv(r)+' · '+where(r.v,r.p),typ(r));
 return '<a class="tile" href="'+a+'"><picture>'+(file?'<img loading="lazy" src="images/'+file+'" alt="'+esc(r.t)+'">':'')+(!r.img?'<span class="flag">'+(r.fr?t('续刻','続き図'):t('分图','分図'))+'</span>':'')+'</picture><b>'+esc(r.t)+'</b><small>'+esc(sv(r))+' · '+r.p+'</small></a>'
 }).join('');
 $('#listing').innerHTML=(tab==='med'?'<p class="note">'+t('按原典、卷次和题名查找。目录的部件编号与原书分图的次序可能不同。','書名、巻次、題名から検索。目録の番号と原書の分図の順序は異なる場合があります。')+'</p>':'')+(tab==='cat'?'<p class="note">'+t('医疗主题目录。条目可指单独分图，未逐条与原页归并。','医療関係の目録。分図単位の記載を含む。原典との照合は継続中。')+'</p>':'')+(tiles?((tab==='plate'||tab==='leaf'||tab==='cuts')&&local?'<div id="grid">'+tiles+'</div>':tiles):'<p class="sub">'+t('未找到对应条目','該当する資料はありません')+'</p>')+(list.length>w?'<footer>'+(n?'<a href="'+url(tab,n-1)+'">'+t('上一页','前へ')+'</a>':'')+(n+1)+' / '+Math.ceil(list.length/w)+(n+1<Math.ceil(list.length/w)?'<a href="'+url(tab,n+1)+'">'+t('下一页','次へ')+'</a>':'')+'</footer>':'');
 }
 function query(){q=$('input').value;b=$('select').value;history.replaceState({depth:here().depth},'',href({q,book:b,tab,p:0}));draw()}
 $('input').oninput=query;$('select').onchange=query;draw()
}
function frame(b){return b?'<span class="frame" style="left:'+100*b[0]+'%;top:'+100*b[1]+'%;width:'+100*(b[2]-b[0])+'%;height:'+100*(b[3]-b[1])+'%"></span>':''}
const readings={
 'S10-215-ddd17c':['第131页目录与第215页题签对读，第四字释为「變」。','131頁の目録と215頁の題を照合し、四字目を「變」と読んだ。'],
 'S10-404-406d2c':['本卷分列六图。王契真本把前四图的左右两部分分列，合计十图。可据附文对读，连圈方向有别。','本巻では六図。王契真本では最初の四図が左右に分かれ、計十図となる。傍注によって対照できるが、輪の向きは異なる。'],
 'S31-150-69befc':['本卷分列十图。《靈寶玉鑑》卷三十八将前八处分为四图，另两图各自单列。','本巻では十図。『靈寶玉鑑』巻三十八では八か所を四図にまとめ、残りの二図を別々に示す。'],
 'S10-616-7df92e':['上栏末两图另有附文。中栏十三图中，首图框内一横中断，未见将框分成四格的中竖。','上段末の二図にはそれぞれ注がある。中段十三図の最初の枠内では横画が途切れ、四つに区切る縦画は見えない。'],
 'S30-037-eead7f':['第36页「尸狗伏矣」属正文。栏末半圆与第37页合图相接。两处另列，分图共六处。','36頁の「尸狗伏矣」は本文で、段末の半円は37頁の全体図に続く。この二か所を別に記録し、分図を六点とした。'],
 'S30-102-b86623':['跨页的「勅」合读。另书的「煉」下注「此字吞服」，分开记录后，聚形可比九组。','頁をまたぐ「勅」は一字として読む。「此字吞服」と注のある「煉」を別に記録すると、聚形符と対照できるのは九組となる。'],
 'S30-387-c11133':['上栏末的两片分别接中栏开头的两片。「昊天玉皇」与「上帝敕」分处两栏。','上段末の二片は中段冒頭の二片にそれぞれ続く。「昊天玉皇」と「上帝敕」は段をまたいでいる。'],
 'S29-571-77d40e':['四笔在分图中纵列，在合图中横列。第二与第四笔附文相同，暂不指定左右位置。','分図では縦に、全体図では横に四画が並ぶ。二番目と四番目の注が同じため、左右の対応は保留した。'],
 'S30-366-af7651':['分图有两枚带竖墨点，合图中只有一枚清晰可辨，未定其对应关系。','分図に縦画を伴う墨点が二つある。全体図では一つしか明瞭に見えず、どちらに当たるかは未詳。'],
 'S29-573-899cc9':['卷一百六十三也有此题。两卷分图各异，按题对读。','巻百六十三にもこの題がある。分図は異なるため、題を手掛かりに対照した。']
};

function plate(r,f){
 const requested=parseInt(f.get('part'))||partKey(r,0);
 const old=r.reclassified?.[requested];
 if(old){
  const [side,page,z,j]=old, x=r.side?.[side];
  let head='<small>'+esc(sv(r))+'</small><h1>'+esc(r.t)+'</h1><p class="caption">'+esc(t(z,j))+'</p>';
  if(local&&x)head+='<div class="related"><a class="marginal" href="'+href({plate:r.id,source:'side'+side})+'"><img alt="" src="images/'+x[3]+'">'+where(r.v,page)+'</a></div>';
  root.innerHTML=head+'<p class="note">'+t('此处另列，不计入聚形部件。','この箇所は別に記録し、聚形符の構成要素には数えない。')+'</p><div class="related"><a href="'+target(r)+'">'+t('原书分图','原書の分図')+'</a>'+full(r.v,page)+'</div>';return
 }
 const i=Math.min(r.u.length-1,Math.max(0,r.partIds?r.partIds.indexOf(requested):requested-1)),u=r.u[i],p=u?.[3]||r.p,other=r.rel.map(([id,basis])=>{let v=table.get(id);return '<a href="'+target(v)+'">'+esc(v.t)+' · '+esc(sv(v))+'</a>'}).join('');
 const w=phrase(r,u),same=w&&norm(w).length>=2?rows.filter(k=>k!==r&&sameIndex(k,u,w)>=0&&!(r.opposite?.[partKey(r,i)]||[]).some(([id,n])=>id===k.id&&n===partKey(k,sameIndex(k,u,w)))):[];
 let html='<small>'+esc(sv(r))+'</small><h1>'+esc(r.t)+'</h1>';
 let ref=u?.[11]&&table.get(u[10]),wholeRow=ref||r;
 if(f.has('source')&&local){
 let sh=f.get('source'),side=sh.startsWith('side')&&r.side?.[Number(sh.slice(4))],fr=sh.startsWith('fr')&&r.fr?.[Number(sh.slice(2))],whole=sh==='whole'||!u,pg=side?side[0]:fr?fr[1]:whole?wholeRow.p:p,b=side?side[1]:fr?fr[2]:whole?wholeRow.box||r.a:u[4];
 root.innerHTML='<div class="pagebar"><a href="'+target(r,i)+'">'+esc(r.t)+'</a>'+full(r.v,pg)+'</div><div class="camera"><span class="fig"><img alt="'+esc(shelf(r))+'" src="page/'+r.v+'-'+pg+'.png">'+frame(b)+'</span></div>';
 let im=$('.camera img'),cam=$('.camera');function center(){cam.scrollTop=(b[1]+b[3])*im.height/2-cam.clientHeight/2;cam.scrollLeft=(b[0]+b[2])*im.width/2-cam.clientWidth/2}
 if(im.complete)center();else im.onload=center;window.onresize=center;return
 }
 let at=k=>href({plate:r.id,part:partKey(r,i),source:k});
 if(local){
 const F=wholeRow.box,box=ref?u[11]:u?.[5],frac=F&&box?box.map((v,j)=>(v-F[j%2])/(F[j%2+2]-F[j%2])):null;
 if(r.fr)html+='<div class="pieces" dir="rtl">'+r.fr.map(([img,pg],j)=>'<a class="photo" href="'+at('fr'+j)+'"><img src="images/'+img+'" alt="'+esc(r.t)+' · '+pg+'"></a>').join('')+'</div>';
 if(!r.fr||u)html+='<div class="plate'+(!u?' solo':'')+'"><div><div class="caption">'+(ref?t('异卷整图','別巻の図'):r.img?t('整图','全体図'):t('原页','原典'))+' · '+wholeRow.p+'</div><a class="photo whole" href="'+at('whole')+'"><span class="fig"><img src="'+(wholeRow.img?'images/'+wholeRow.img:'page/'+r.v+'-'+r.p+'.png')+'" alt="'+esc(r.t)+'">'+frame(wholeRow.img?frac:r.a)+'</span></a></div>';
 if(u)html+='<div><div class="caption">'+t('原书分图','原書の分図')+'　'+(i+1)+' / '+r.u.length+'</div><a class="photo detail" href="'+at('diagram')+'"><img alt="'+esc(u[1])+'" src="images/'+u[0]+'"></a><div class="quote">'+(ja?t('','分図 '+(i+1)):esc(u[1]))+'</div><small>'+(ref?t('异卷推定','別巻での推定'):r.fr?t('跨栏续刻','続き図'):!r.img?t('整图未单列','独立した全体図なし'):frac?t('位置推定','位置の推定'):t('位置待考','位置未詳'))+'</small></div>';
 if(!r.fr||u)html+='</div>';
 }
 if(!local)html+='<p class="sub">'+typ(r)+'　'+where(r.v,r.p)+'</p>';
 if(u)html+='<div class="'+(local?'tray':'inline')+'">'+r.u.map((z,j)=>'<a href="'+target(r,j)+'" '+(j===i?'aria-current="true"':'')+' aria-label="'+esc(t(z[1]||'分图 '+(j+1),(r.joint?.[z[9]]||z[2]||'分図')+' · '+(j+1)))+'">'+(local?'<picture><img alt="" src="images/'+z[0]+'"></picture>'+(j+1):esc(t(z[1]||'分图 '+(j+1),(r.joint?.[z[9]]||z[2]||'分図')+' · '+(j+1))))+'</a>').join('')+'</div>';
 if(r.groups)html+='<div class="related">'+r.groups.map(([head,start,end])=>'<a '+(i+1>=start&&i+1<=end?'aria-current="true"':'')+' href="'+target(r,start-1)+'">'+esc(head)+'</a>').join('')+'</div>';
 if(u){if(!local)html+='<p class="caption">'+t('分图','分図')+'　'+(i+1)+' / '+r.u.length+'　'+esc(t(u[1],u[2]||u[1]))+'</p>';if(u[2])html+='<div class="quote"><small>'+t('附文摘读','傍注の抜粋')+'</small>　'+esc(u[2])+'</div>';html+='<div class="related">'+(local?'<a href="'+at('diagram')+'">'+t('分图所在页','分図の掲載頁')+' · '+p+'</a><a href="'+at('whole')+'">'+t('整页','原頁')+' · '+wholeRow.p+'</a>':full(r.v,p)+(p!==r.p?full(r.v,r.p):''))+'</div>'}
 else html+=full(r.v,r.p)
 if(local){if(u)html+='<p class="note">'+esc(t(u[6],u[7]))+'</p>';html+='<div class="section"><div class="caption">'+t('图版校记','図版注記')+'</div><p class="note">'+esc(t(r.note,r.ja))+'</p>'+full(r.v,r.p)+'</div>'}
 if(u?.[9]){
 if(r.joint?.[u[9]])html+='<div class="quote"><small>'+t('跨栏合读','段をまたぐ読解')+'</small>　'+esc(w)+'</div>';
 const siblings=r.u.map((x,k)=>[x,k]).filter(([x,k])=>x[9]===u[9]&&k!==i);
 if(siblings.length)html+='<div class="related">'+siblings.map(([x,k])=>'<a href="'+target(r,k)+'">'+t('断片对读','断片の対照')+' · '+x[3]+'　'+(k+1)+'</a>').join('')+'</div>'
 }
 if(local&&r.side?.length&&!r.reclassified)html+='<div class="section"><small>'+t('题签与旁笔','題と書き添え')+'</small><div class="related">'+r.side.map(([pg,bb,txt,key],k)=>'<a class="marginal" href="'+at('side'+k)+'"><img src="images/'+key+'" alt="">'+esc(txt||t('原题','原題'))+' · '+pg+'</a>').join('')+'</div></div>';
 if(r.reclassified)html+='<div class="section"><small>'+t('原页辨读','原頁の読解')+'</small><div class="related">'+Object.entries(r.reclassified).map(([n,[,pg,z,j]])=>'<a class="amend" href="'+href({plate:r.id,part:n})+'">'+esc(t(z,j))+' · '+pg+'</a>').join('')+'</div>';
 if(!local&&readings[r.id])html+='<p class="note">'+esc(t(...readings[r.id]))+'</p>';
 if(local&&r.old)html+='<div class="related"><a href="../index.html#loc='+r.old+'~0">'+t('原库细读','既存の図版を開く')+'</a></div>';
 if(!local&&r.pgs?.length)html+='<div class="related">'+r.pgs.filter(z=>z!==r.p&&z!==p).map(z=>full(r.v,z)).join('')+'</div>';
 if(local&&r.ext&&r.groups)html+='<div class="section"><small>'+t('目录对照','目録との対照')+'</small><p class="note">'+t('目录题作「天剛大聖符」，仅分列「剛」十三笔与「大」三笔。','目録の題は「天剛大聖符」。「剛」の十三画と「大」の三画のみを個別に収録している。')+'</p><a class="source" href="'+esc(r.ext[1])+'" target="_blank" rel="noreferrer">'+esc(r.ext[0])+' ↗</a></div>';
 else if(local&&r.ext)html+='<div class="section"><small>'+t('目录对照','目録との対照')+'</small><p class="note">'+esc(r.ext[2])+'　'+esc(ja?measureLabel(r.ext[4]):r.ext[4])+'<br>'+t('目录分列 '+r.ext[3]+' 条，原书合读 '+r.ext[5]+' 处。','目録は '+r.ext[3]+' 項目。分割された図を合わせると原本は '+r.ext[5]+' 箇所。')+'</p><a class="source" href="'+esc(r.ext[1])+'" target="_blank" rel="noreferrer">'+esc(r.ext[0])+' ↗</a></div>';
 if(local&&r.cite)html+='<div class="section"><small>'+t('目录对照','目録との対照')+'</small><p>'+esc(r.cite[1])+'</p><a class="source" href="'+esc(r.cite[2])+'" target="_blank" rel="noreferrer">'+esc(r.cite[0])+' · '+esc(ja?measureLabel(r.cite[3]):r.cite[3])+' ↗</a></div>';
 if(r.bundle)html+='<div class="related"><a href="'+href({q:r.bundle,book:shelf(r),tab:'plate'})+'">'+esc(r.bundle)+' · '+t('全组','一覧')+'</a></div>';
 if(r.t.startsWith('三十六天符·'))html+='<div class="related"><a href="'+href({q:'三十六天符',book:shelf(r),tab:'plate'})+'">'+t('三十六天符全组','三十六天符の一覧')+'</a></div>';
 const alts=r.rel.filter(([id])=>!['S10-404-406d2c','S31-150-69befc'].includes(r.id)||!r.opposite?.[partKey(r,i)]?.some(e=>e[0]===id));
 if(other)for(let basis of new Set(alts.map(v=>v[1])))html+='<div class="section"><small>'+crossLabel(basis)+'</small><div class="related">'+alts.filter(v=>v[1]===basis).map(([id])=>{const v=table.get(id);return '<a href="'+target(v)+'">'+esc(v.t)+' · '+esc(sv(v))+'</a>'}).join('')+'</div></div>';
 if(u){
  const uses=platesByCut.get(u[8]||u[0]).filter(a=>a.r!==r||a.i!==i);
  if(uses.length)html+='<div class="section"><small>'+t('此分图另见','分図の別掲箇所')+'</small><div class="related">'+uses.map(a=>'<a href="'+target(a.r,a.i)+'">'+esc(a.r.t)+' · '+(a.i+1)+'</a>').join('')+'</div></div>';
 }
 if(!local&&r.v===29&&r.p===146&&r.t==='天關七煞符')html+='<p class="note" data-tian>'+t('上栏右列六图，左列一图。中栏称「右七符」，另题「天關七煞聚形疊篆」。'+(i===6?'第七图与合图右下的横画难以逐笔对合，位置待核。':'前六图按笔画推定位置。原书未逐图指明。'),'上段右列の六図と左列の一図を、中段で「右七符」と呼ぶ。続く図の題は「天關七煞聚形疊篆」。'+(i===6?'第七図の横画は聚形符の右下と対応が取れず、位置は未詳。':'六図の位置は筆画からの推定で、原書に個別の指示はない。'))+'</p>';
 const checkedCaption=[["S32-068-887694@11", "S10-617-28012d@5", "第32册第67页的「二十八宿」层层叠横，左下拖出一笔。第10册第617页的图笔画交叉，向两侧回环。两处都提到二十八宿，不能互推在聚形中的位置。", "第32冊67頁の「二十八宿」は横画が重なり、左下に一画が伸びる。第10冊617頁では線が交差し、左右に輪を描く。どちらにも二十八宿とあるが、一方の位置を他方の聚形符に当てはめることはできない。"], ["S30-394-b186a6@9", "S26-887-4d9f2a@15", "第30册「遠捉符」以折线连七点。「貪巨祿文廉武破」列在「陽日」下，另列「陰日」。第26册「火鈴符」为回环曲笔，七字在左列。此处只对读两图共有的七字。", "第30冊の「遠捉符」では折れ線が七点を結ぶ。「貪巨祿文廉武破」は「陽日」の下にあり、「陰日」は別に記される。第26冊の「火鈴符」では線が輪を描き、七字は左の列にある。ここでは両図に共通する七字を対照する。"], ["S10-635-8147d0@4", "S32-068-e9f4ca@3", "第10册「氣字治病符」的横画中段有缺墨。「開天門」旁另有一字，待考。第32册「大火鈴符」在「開天門」上方画一竖，向右折出。两图的折角有别。", "第10冊の「氣字治病符」では横画の途中に墨のかすれがある。「開天門」のそばにもう一字あるが、判読できない。第32冊の「大火鈴符」では「開天門」の上に縦画があり、下端で右へ折れる。"]].find(x=>x.slice(0,2).includes(r.id+'@'+partKey(r,i)));
 if(checkedCaption){
   const id=r.id+'@'+partKey(r,i),[key,n]=checkedCaption[id===checkedCaption[0]?1:0].split('@'),otherRow=table.get(key);
   const otherPart=otherRow.partIds?otherRow.partIds.indexOf(+n):+n-1;
   const j=same.findIndex(q=>q===otherRow&&sameIndex(q,u,w)===otherPart);
   if(j>=0)same.splice(j,1);
   html+='<div class="section" data-collation><small>'+t('异书附文对读','別書の注記と対照')+'</small><p class="note">'+esc(t(checkedCaption[2],checkedCaption[3]))+'</p><div class="related"><a href="'+target(otherRow,otherPart)+'">'+esc(otherRow.t)+' · '+t('分图 ','分図 ')+n+'</a></div></div>';
 }
 const partners=r.opposite?.[partKey(r,i)]||[];
 if(partners.length&&((r.v===3&&r.p===622&&r.t.startsWith('七月誦經')&&partKey(r,i)==3)||(r.id==='S30-871-aa3239'&&partKey(r,i)==4)))html+='<p class="note">'+t('「五行回旋」在第 3 册第三图写作夹有小字的长折，在第 30 册第四图写作三层交叉。两处附文相同，图形有别。','「五行回旋」の図は、第3冊の第三図では小字を挟む長い折り返し、第30冊の第四図では三段の交差を示す。傍注は同じだが、形は異なる。')+'</p>';if(partners.length&&((r.v===3&&r.p===622&&r.t.startsWith('十月誦經'))||r.id==='S30-871-5529c2')&&[2,3].includes(+partKey(r,i)))html+='<p class="note">'+t('分叉的点列在第 3 册附「神變帝臺」，在第 30 册附「明炁九衢」。下方链接按附文对读，图形各异。','下で枝分かれする点列に、第3冊では「神變帝臺」、第30冊では「明炁九衢」とある。以下は形の異なる分図を傍注に沿って対照したもの。')+'</p>';if(partners.length)html+='<div class="section"><small>'+t('同题异书 · 分图对读','同題の別書 · 分図の対照')+'</small><div class="related">'+partners.map(([k,l])=>{const x=table.get(k),j=x.partIds?x.partIds.indexOf(l):l-1;return '<a class="partner" href="'+target(x,j)+'">'+esc(sv(x))+'<br>'+esc(x.u[j][2]||x.u[j][1])+'　'+t('分图 ','分図 ')+(j+1)+'</a>'}).join('')+'</div></div>';
 if(same.length)html+='<div class="section"><small>'+t('附文同文','同文の傍注')+' · '+esc(w)+'</small><div class="related">'+same.map(x=>'<a href="'+target(x,sameIndex(x,u,w))+'">'+esc(x.t)+' · '+x.p+'</a>').join('')+'</div></div>';
 root.innerHTML=html;
 if(local){
 let im=$('.whole img');if(!im)return;function size(){if(!im.naturalWidth||!im.isConnected)return;let a=im.closest('.whole'),k=Math.min(.87*a.clientWidth/im.naturalWidth,.89*a.clientHeight/im.naturalHeight);Object.assign(im.parentElement.style,{width:k*im.naturalWidth+'px',height:k*im.naturalHeight+'px'})}
 if(im.complete)size();else im.onload=size;window.onresize=size
 }
}
function original([idx,p,w,h,marks]){
 const [book,v,start,end]=books[idx],hits=rows.filter(r=>r.b===idx&&(r.p===p||r.side?.some(x=>x[0]===p)||r.fr?.some(x=>x[1]===p)||r.u.some(x=>x[3]===p)));
 const im='folio/'+v+'-'+p+'.png';
 const jump=(n,txt)=>n>=start&&n<=end?'<a href="'+href({leaf:idx+'-'+n})+'">'+txt+'</a>':'';
 root.innerHTML='<small>'+esc(book)+'</small><h1>'+where(v,p)+'</h1><div class="pagebar">'+jump(p-1,t('上一页','前頁'))+jump(p+1,t('下一页','次頁'))+'<a class="source" href="'+esc(pdf[idx])+'#page='+(p-start+1)+'" target="_blank" rel="noopener">'+t('本机原卷','原本 PDF')+' ↗</a>'+full(v,p)+'</div><div class="leaves"><div class="panpaper"><div class="facsimile"><img src="'+im+'" alt="'+p+'">'+marks.map(b=>'<i style="left:'+100*b[0]/w+'%;top:'+100*b[1]/h+'%;width:'+100*(b[2]-b[0])/w+'%;height:'+100*(b[3]-b[1])/h+'%"></i>').join('')+'</div></div><div><button id="inspect" aria-pressed="false">'+t('放大原页','原本を拡大')+'</button>'+(marks.length?'<label><input type="checkbox"> '+t('查看机器初筛区域','自動抽出した領域を表示')+'</label><p class="sub">'+t('可能包含文字、图表和残笔。','文字・図表・線の断片を含む場合があります。')+'</p>':'')+hits.map(r=>'<a class="record" href="'+target(r,Math.max(0,r.u.findIndex(u=>u[3]===p)))+'">'+esc(r.t)+'</a>').join('')+'</div></div>';
 $('#inspect').onclick=e=>{let on=$('.panpaper').classList.toggle('zoom');e.currentTarget.setAttribute('aria-pressed',String(on));e.currentTarget.textContent=on?t('适合页面','全体を表示'):t('放大原页','原本を拡大');if(on)$('.panpaper').scrollLeft=$('.panpaper').scrollWidth};
 if($('input'))$('input').onchange=e=>$('.facsimile').classList.toggle('marked',e.target.checked)
}
function render(restore=false,pick=false){
 window.onresize=null;nav();let f=path(),r=table.get(f.get('plate')),st=history.state;
 let leaf=f.get('leaf'),pg=leaf&&queue.find(x=>x[0]+'-'+x[1]===leaf);
 if(r)plate(r,f);else if(pg)original(pg);else catalog();
 const bar=$('.tray');if(bar){let a=bar.querySelector('[aria-current]');bar.scrollLeft=restore?st?.left||0:0;if(a){let a1=a.getBoundingClientRect(),b1=bar.getBoundingClientRect();if(a1.left<b1.left||a1.right>b1.right)bar.scrollLeft+=a1.left-b1.left-bar.clientWidth*.45;if(pick)a.focus({preventScroll:true})}}
 if(restore&&pg&&st?.pan){
  const [zoom,x,y,marked]=st.pan;const pan=$('.panpaper');if(zoom)$('#inspect').click();if(marked&&$('input'))$('input').click();
  const im=pan.querySelector('img'),reset=()=>{pan.scrollLeft=x;pan.scrollTop=y};
  if(im.complete)reset();else im.onload=reset
 }
 if(restore&&st?.focus&&!pick)Array.from(document.links).find(a=>a.getAttribute('href')===st.focus)?.focus({preventScroll:true});
 if(!restore&&history.state?.depth)$('#prev').focus({preventScroll:true});
 scrollTo(0,restore?st?.y||0:0)
}
render()
