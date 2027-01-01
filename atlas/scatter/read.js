'use strict';
const {books,rows,cat,prior,local,queue=[],pdf=[],medical=[]}=window.PlateSources, $=s=>document.querySelector(s),root=$('#app');
let ja=new URLSearchParams(location.search).get('lang')==='ja', t=(z,j)=>ja?j:z;
const esc=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const table=new Map(rows.map(r=>[r.id,r])),alias='灵靈宝寶图圖书書门門开開闭閉户戶阴陰阳陽气氣气炁医醫总總隐隱净淨观觀历歷东東传傳张張龙龍号號凤鳳护護镇鎮应應摄攝诀訣录錄录籙箓籙里裏国國纬緯发發将將转轉画畫钟鐘狱獄断斷灭滅补補体體火火点點书書飞飛经經无無会會祸禍双雙形形单單线線横橫为為辟闢页頁冲衝显顯岁歲真眞宝寳云雲华華秘祕药藥处處帝帝驱驅杀殺缚縛压壓师師猫貓净淨灾災坏壞钩鉤车車枢樞链鏈锁鎖节節长長寿壽恶惡黑黑咒呪将將总緫鉴鑑炼鍊猪豬遗遺缠纏简簡请請山山应応礼禮礼礼广廣龟龜络絡炼煉变變气気阴陰阳陽上上灯燈救救东東领領济濟顺順节節地地丰豐种種众衆福福分分乐樂';
const m={"並":"并","來":"来","俱":"具","個":"个","倫":"伦","側":"侧","備":"备","傳":"传","傷":"伤","傾":"倾","儀":"仪","億":"亿","兇":"凶","兌":"兑","兒":"儿","內":"内","兩":"两","則":"则","剛":"刚","劉":"刘","劍":"剑","動":"动","勝":"胜","勞":"劳","勢":"势","勳":"勋","匱":"匮","參":"参","問":"问","啓":"启","喫":"吃","單":"单","嘔":"呕","噓":"嘘","嚴":"严","國":"国","圍":"围","圓":"圆","圖":"图","執":"执","報":"报","塊":"块","塗":"涂","塵":"尘","墮":"堕","壘":"垒","壯":"壮","壽":"寿","夢":"梦","奧":"奥","奪":"夺","婁":"娄","嬰":"婴","宮":"宫","實":"实","寧":"宁","寶":"宝","將":"将","尋":"寻","對":"对","導":"导","屍":"尸","屢":"屡","層":"层","帥":"帅","師":"师","帶":"带","廟":"庙","廣":"广","廻":"回","張":"张","強":"强","彎":"弯","後":"后","復":"复","徹":"彻","惡":"恶","愛":"爱","慶":"庆","應":"应","懸":"悬","懼":"惧","戰":"战","戶":"户","捲":"卷","掛":"挂","採":"采","撚":"捻","擁":"拥","擔":"担","據":"据","擲":"掷","攝":"摄","攢":"攒","斬":"斩","斷":"断","昇":"升","時":"时","暘":"旸","暢":"畅","暫":"暂","曆":"历","曇":"昙","書":"书","會":"会","東":"东","條":"条","梟":"枭","業":"业","極":"极","榮":"荣","樂":"乐","標":"标","樞":"枢","樣":"样","橋":"桥","機":"机","橢":"椭","橫":"横","欄":"栏","歲":"岁","歷":"历","歸":"归","殘":"残","殺":"杀","氣":"气","決":"决","沒":"没","沖":"冲","涼":"凉","淨":"净","淪":"沦","淵":"渊","渦":"涡","滄":"沧","滅":"灭","滌":"涤","滯":"滞","滿":"满","漢":"汉","漿":"浆","潛":"潜","潤":"润","潰":"溃","澤":"泽","濁":"浊","濟":"济","瀆":"渎","瀝":"沥","灑":"洒","灝":"灏","為":"为","烏":"乌","無":"无","煉":"炼","煙":"烟","煥":"焕","熒":"荧","熱":"热","燈":"灯","燒":"烧","營":"营","燦":"灿","爛":"烂","爲":"为","狀":"状","獄":"狱","獨":"独","獸":"兽","現":"现","瑋":"玮","璣":"玑","環":"环","瓊":"琼","產":"产","畢":"毕","畫":"画","疊":"叠","瘧":"疟","癘":"疠","癩":"癞","癲":"癫","發":"发","盡":"尽","監":"监","盤":"盘","盧":"卢","眞":"真","眾":"众","祿":"禄","禍":"祸","禦":"御","禪":"禅","禮":"礼","稟":"禀","種":"种","稱":"称","穀":"谷","積":"积","穢":"秽","窮":"穷","竅":"窍","竇":"窦","竈":"灶","竪":"竖","筆":"笔","箇":"个","節":"节","範":"范","簡":"简","籙":"箓","紀":"纪","紅":"红","紋":"纹","納":"纳","純":"纯","細":"细","終":"终","組":"组","結":"结","絕":"绝","絡":"络","統":"统","絳":"绛","絶":"绝","經":"经","綠":"绿","綱":"纲","網":"网","緑":"绿","線":"线","緣":"缘","編":"编","縊":"缢","縛":"缚","縫":"缝","縱":"纵","總":"总","繞":"绕","續":"续","纏":"缠","羅":"罗","羣":"群","習":"习","聖":"圣","聲":"声","聽":"听","脈":"脉","脫":"脱","腎":"肾","腦":"脑","腳":"脚","腸":"肠","膽":"胆","臟":"脏","臨":"临","臺":"台","與":"与","興":"兴","舉":"举","華":"华","萬":"万","蒼":"苍","蓋":"盖","蔣":"蒋","蕩":"荡","薩":"萨","蘇":"苏","處":"处","虛":"虚","號":"号","蟄":"蛰","蟲":"虫","蠱":"蛊","蠻":"蛮","衆":"众","術":"术","衛":"卫","衝":"冲","補":"补","複":"复","見":"见","視":"视","親":"亲","覺":"觉","觀":"观","計":"计","訖":"讫","記":"记","訣":"诀","詔":"诏","誅":"诛","誥":"诰","誦":"诵","說":"说","請":"请","諸":"诸","謁":"谒","謠":"谣","謹":"谨","證":"证","識":"识","護":"护","讀":"读","變":"变","豎":"竖","貞":"贞","負":"负","貪":"贪","貫":"贯","貴":"贵","賊":"贼","賜":"赐","質":"质","趙":"赵","跡":"迹","蹤":"踪","車":"车","軍":"军","軒":"轩","軸":"轴","輔":"辅","輕":"轻","輝":"辉","輦":"辇","輪":"轮","輿":"舆","轄":"辖","轅":"辕","轉":"转","辭":"辞","辯":"辩","迴":"回","連":"连","遊":"游","運":"运","過":"过","達":"达","遙":"遥","遠":"远","遷":"迁","遺":"遗","還":"还","鄉":"乡","鄧":"邓","鄰":"邻","醜":"丑","醫":"医","釋":"释","鈎":"钩","鈴":"铃","鉞":"钺","鉤":"钩","銀":"银","錄":"录","錫":"锡","鍊":"炼","鎔":"镕","鎖":"锁","鎮":"镇","鐘":"钟","鐵":"铁","鑄":"铸","鑑":"鉴","钁":"䦆","長":"长","門":"门","閉":"闭","開":"开","間":"间","闔":"阖","闕":"阙","關":"关","陣":"阵","陰":"阴","陳":"陈","陽":"阳","際":"际","隨":"随","隱":"隐","雙":"双","離":"离","難":"难","雲":"云","電":"电","霧":"雾","靂":"雳","靈":"灵","靜":"静","韋":"韦","韓":"韩","響":"响","頁":"页","頂":"顶","順":"顺","須":"须","領":"领","頭":"头","題":"题","顔":"颜","願":"愿","顛":"颠","類":"类","顱":"颅","風":"风","飛":"飞","飲":"饮","養":"养","餘":"余","馬":"马","馳":"驰","駕":"驾","騁":"骋","騰":"腾","騶":"驺","驅":"驱","驍":"骁","驕":"骄","驚":"惊","驛":"驿","體":"体","鬱":"郁","鮮":"鲜","鳳":"凤","鷹":"鹰","麗":"丽","黃":"黄","點":"点","齊":"齐","齋":"斋","齒":"齿","齡":"龄","龍":"龙","龐":"庞"};for(let i=0;i<alias.length;i+=2)m[alias[i+1]]=alias[i];Object.assign(m,{戸:'户',霊:'灵',図:'图',関:'关',辟:'辟',闢:'闢',属:'属',弥:'弥',発:'发',辺:'边',嶽:'岳',壱:'一',圓:'圆',圏:'圈',國:'国',産:'产',誅:'诛',腎:'肾',膽:'胆',腸:'肠',歸:'归',湯:'汤',畢:'毕',紅:'红',驚:'惊',緑:'绿',靈:'灵',陰:'阴',竪:'竖',師:'师',飛:'飞',捉:'捉',變:'变',書:'书',匱:'匮',罡:'罡',劍:'剑',東:'东',鷄:'鸡',兩:'两',竅:'窍',鏈:'链',勅:'敕',敕:'敕',勑:'敕',凶:'凶',霊:'灵',巻:'卷',帥:'帅',帯:'带',護:'护',武:'武',総:'总',浄:'净',覚:'觉',伝:'传',薬:'药',陽:'阳',呪:'咒',図:'图',体:'体',発:'发',経:'经',鎮:'镇',気:'气',読:'读',顕:'显',焼:'烧',帰:'归',仏:'佛',竜:'龙',黒:'黑',東:'东',関:'关',絶:'绝',昇:'升',隠:'隐'});
Object.assign(m,{'䰟':'魂','劉':'刘','嚴':'严','厳':'严','嶽':'岳','無':'无','靈':'灵','號':'号','體':'体','勾':'勾','処':'处','將':'将','燒':'烧','殺':'杀','殺':'杀','鈴':'铃','轉':'转','竪':'竖','塗':'涂','覚':'觉','迴':'回','廻':'回','變':'变','釋':'释','獄':'狱','靈':'灵','鈴':'铃','闕':'阙','煉':'炼'});
const norm=s=>Array.from(String(s||'').normalize('NFKC').toLowerCase(),x=>m[x]||x).join('').replace(/[　\s·《》「」]/g,'');
const match=(hay,q)=>q.trim().split(/\s+/).every(w=>hay.includes(norm(w))),shelf=r=>books[r.b][0],sv=r=>shelf(r)+'　'+r.j,src=(v,p)=>'https://homeinmists.ilotus.org/docs/S'+String(v).padStart(2,'0')+'.pdf#page='+p;
const where=(v,p)=>t('《道藏》第 '+v+' 册　'+p+' 页','『道蔵』第'+v+'冊　'+p+'頁'),path=()=>new URLSearchParams(location.hash.slice(1)),href=o=>'#'+new URLSearchParams(o);
const partKey=(r,i)=>r.partIds?.[i]||i+1,target=(r,i=0)=>href({plate:r.id,part:partKey(r,i)}), full=(v,p)=>'<a class="source" target="_blank" rel="noopener noreferrer" href="'+src(v,p)+'">'+where(v,p)+' ↗</a>';
const phrase=(r,u)=>r.caution?.includes(partKey(r,r.u.indexOf(u)))?'':r.joint?.[u?.[9]]||r.lineReading?.[partKey(r,r.u.indexOf(u))]||u?.[2]||'';
// Index exact transcriptions by their first printed segment, keeping stable IDs for links.
const exactPhrases112=new Map();
const leader=(row,i)=>{
 const mark=row.u[i]?.[9];
 return row.joint?.[mark]?row.u.findIndex(part=>part[9]===mark):i;
};
for(const row of rows)row.u.forEach((part,j)=>{
 if(leader(row,j)!==j)return;
 const word=phrase(row,part);
 if(!word||/[？□]/.test(word)||norm(word).length<2)return;
 if(!exactPhrases112.has(word))exactPhrases112.set(word,[]);
 exactPhrases112.get(word).push({row,j,cut:part[8]||part[0]});
});
function textMatches(r,i,w){
 const part=r.u[i];
 if(!part||leader(r,i)!==i)return [];
 const omit=r.opposite?.[partKey(r,i)]||[];
 return (exactPhrases112.get(w)||[]).filter(({row,j,cut})=>row!==r&&cut!==(part[8]||part[0])&&!omit.some(([id,n])=>id===row.id&&n===partKey(row,j)));
}
const searchReadings=(r,i)=>{
 const prior=r.readingAliases?.[partKey(r,i)];if(prior)return prior;
 if(r.id==='S30-783-47614f'&&partKey(r,i)===6)return '東斗注算';
 if(partKey(r,i)!==2)return '';
 if(['S32-067-840311','S32-067-ff1367'].includes(r.id))return '飛仙捉疾|飛仙捷疾';
 if(['S32-052-b3d7f0','S32-052-dc4bba'].includes(r.id))return '飛天捉疾|飛天捷疾|飛天提疾';
 if(['S31-714-8e7038','S31-714-2aad31'].includes(r.id))return '飛天捉疾|飛天捷疾';
 return '';
};
// Search former readings on the original note only. They are never component names.
const oldNoteText=(r,n)=>r.id==='S30-037-eead7f'&&String(n)==='7'?'正文「尸狗伏矣」|本文「尸狗伏矣」':'';
const rowKey=r=>norm([shelf(r),r.j,r.id,r.t,r.alias,r.bundle,...Object.entries(r.reclassified||{}).flatMap(([n,x])=>[r.id+"@"+n,...x.slice(2),oldNoteText(r,n)]),...(r.cite||[]).slice(0,2),r.p,...(r.side||[]).flatMap(x=>[x[0],x[2]]),...(r.fr||[]).map(x=>x[1]),...(r.pgs||[]),...r.u.flatMap((u,i)=>[u[1],u[2],u[3],phrase(r,u),searchReadings(r,i),r.catalogPhrase?.[partKey(r,i)],r.id+"@"+partKey(r,i)])].join('|'));
for(let r of rows)r.key=rowKey(r);
// One entry per physical diagram. A shared diagram may occur under more than one heading.
const platesByCut=new Map();
for (const r of rows) r.u.forEach((u,i)=>{
 const key=u[8]||u[0],bucket=platesByCut.get(key)||[];
 bucket.push({u,r,i,key:norm([shelf(r),r.j,r.t,r.alias,r.p,r.id,u[1],u[2],u[3],phrase(r,u),searchReadings(r,i),r.catalogPhrase?.[partKey(r,i)],r.id+'@'+partKey(r,i)].join('|'))});
 platesByCut.set(key,bucket)
});
const cutIndex=Array.from(platesByCut.values());
// A stable number and all accompanying terms must describe one part or one note.
const partToken=w=>/^s[0-9]+-[0-9]+-[a-f0-9]+@[0-9]+$/.test(w);
function numberedResult(r,key,terms){
 const id=r.id.toLowerCase();
 if(!key.startsWith(id+'@'))return false;
 const n=Number(key.split('@')[1]);
 if(id+'@'+n!==key)return false;
 const head=norm([id,shelf(r),r.j,r.t,r.alias,r.p].join('|'));
 const note=r.reclassified?.[n], i=r.u.findIndex((u,j)=>partKey(r,j)===n);
 if(!note&&i<0)return false;
 const u=r.u[i],value=norm((note?[...note.slice(1,4),oldNoteText(r,n)]:[u[1],u[2],u[3],phrase(r,u),searchReadings(r,i),r.catalogPhrase?.[n]]).join('|'));
 return terms.every(w=>w===key||(!partToken(w)&&(head.includes(w)||value.includes(w))));
}
const groupKey=medical.map(x=>norm(x[0]+'|'+x[1]+'|'+x[2]+'|'+x[3]));
const basecat=cat.map(x=>norm(x[0]+'|'+books[x[1]][0]+'|'+x[2]));
const linksByPrior=new Map(rows.filter(r=>r.old).map(r=>[r.old,r]));
const crossLabel=k=>({sequence:t('相邻时辰','前後の時刻'),contrast:t('分图参照','分図の対照'),homonym:t('同题异图','同題の別図'),order:t('按序对读','配列順の対照'),shared:t('共用分图','共通の分図'),pair:t('原典对读','原典の対照'),series:t('同组图式','同じ系列の図'),opposite:t('阴阳对读','陰陽の対照'),title:t('同题异书','同題の別書')})[k]||t('对读','対照');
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
function splitHits(r,q){
 const words=q.trim().split(/\s+/).map(norm).filter(Boolean);
 if(words.length<2||words.some(partToken))return [];
 const common=norm([shelf(r),r.j,r.id,r.t,r.alias,r.bundle,r.p,...(r.pgs||[]),...(r.side||[]).flatMap(x=>[x[0],x[2]]),...(r.fr||[]).map(x=>x[1])].join('|'));
 const rest=words.filter(w=>!common.includes(w));
 if(rest.length<2)return [];
 const slots=r.u.map((u,i)=>norm([u[1],u[2],u[3],phrase(r,u),searchReadings(r,i),r.catalogPhrase?.[partKey(r,i)]].join('|')));
 if(slots.some(t=>rest.every(w=>t.includes(w))))return [];
 const hits=[...new Set(rest.map(w=>slots.findIndex(t=>t.includes(w))))];
 return hits.includes(-1)?[]:hits;
}
function catalog(){
 let f=path(),q=f.get('q')??new URLSearchParams(location.search).get('q')??'',b=f.get('book')||'',tab=f.get('tab')||'plate';
 if(!local&&tab!=='cuts')tab='plate';
 root.innerHTML='<small>'+t('原典图录','原典図録')+'</small><h1>'+t('聚形与散形','聚形と散形')+'</h1><div id="find"><input type="search" aria-label="'+t('检索','検索')+'" placeholder="'+t('符名、分图、附文或页码','符名・分図・傍注・頁')+'" value="'+esc(q)+'"><select aria-label="'+t('符书','書名')+'"><option value="">'+t('全部符书','すべての書名')+'</option>'+names.map(n=>'<option '+(n===b?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></div><nav></nav><div id="listing"></div>';
 const draw=()=>{
 let n=Math.max(0,Math.floor(+path().get('p')||0)),w=24;
 let url=(tab,p)=>href({q,book:b,tab,p});
 const terms=q.trim().split(/\s+/).map(norm),stable=terms.find(partToken),conflict=stable&&terms.some(w=>w!==stable&&partToken(w));
 const cuts=conflict?[]:cutIndex.map(uses=>uses.find(h=>(!b||shelf(h.r)===b)&&(!stable||h.r.id.toLowerCase()+'@'+partKey(h.r,h.i)===stable)&&terms.every(w=>h.key.includes(w)))).filter(Boolean);
 let directory=medical.filter((x,i)=>(!b||x[1]===b)&&match(groupKey[i],q));let leaves=queue.filter(x=>(!b||books[x[0]][0]===b)&&match(norm(books[x[0]][0]+' '+x[1]),q));let groups=rows.filter(r=>(!b||shelf(r)===b)&&(stable?numberedResult(r,stable,terms):match(r.key,q))),refs=cat.filter((x,i)=>(!b||books[x[1]][0]===b)&&match(basecat[i],q)),old=prior.filter(x=>(!b||x[4]===b)&&match(norm(x.join('|')),q));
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
 // The order on the page can be 1,20,2. Stable identifiers require equality.
 const requestedKey=q.trim().split(/\s+/).map(norm).find(word=>/^s[0-9]+-[0-9]+-[a-f0-9]+@[0-9]+$/.test(word));
 let i=q?r.u.findIndex((u,i)=>(!requestedKey||norm(r.id+"@"+partKey(r,i))===requestedKey)&&match(norm([shelf(r),r.t,r.alias,r.j,u[1],u[2],u[3],phrase(r,u),searchReadings(r,i),r.catalogPhrase?.[partKey(r,i)],r.id+'@'+partKey(r,i)].join('|')),q)):-1;
 // Search the inscription on each fragment before using its combined reading.
 if(q&&!requestedKey&&r.joint){
   const head=norm([shelf(r),r.j,r.t,r.alias,r.id].join('|'));
   const terms=q.trim().split(/\s+/).map(norm).filter(w=>w.length>=2&&!head.includes(w));
   const literal=terms.join('');
   const exact=literal?r.u.findIndex(u=>norm(u[2])===literal):-1;
   const local=exact>=0?exact:terms.length?r.u.findIndex(u=>terms.every(w=>norm(u[2]).includes(w))):-1;
   if(local>=0)i=local;
 }
 // A unique full quotation may also appear in the title or run across a wide space.
 if(q&&!requestedKey){
   const word=norm(q);
   if(word.length>=2&&!/[?？□]/.test(word)){
     const at=r.u.findIndex(u=>norm(u[2])===word);
     if(at>=0&&!r.u.some((u,j)=>j!==at&&norm(u[2])===word))i=at;
   }
 }
 // Allow an exact single-character inscription to take precedence over a longer substring.
 if(q&&!requestedKey){
   const terms=q.trim().split(/\s+/).map(norm),letters=terms.filter(w=>/^\p{Script=Han}$/u.test(w));
   if(letters.length===1&&!(i>=0&&norm(r.u[i][2])===norm(q)&&norm(q).length>1)){
     const single=letters[0],head=norm([shelf(r),r.t,r.alias,r.j,r.id,r.p].join('|'));
     const at=r.u.findIndex(u=>norm(u[2])===single);
     if(at>=0&&terms.every(w=>w===single||head.includes(w))&&!r.u.some((u,j)=>j!==at&&norm(u[2])===single))i=at;
   }
 }
 const noteNumber=Object.keys(r.reclassified||{}).find(n=>requestedKey===norm(r.id+'@'+n) ||
   (!requestedKey && r.id==='S30-037-eead7f' && n==='7' && /尸狗伏[矣矢]|伏[矢矣]/u.test(norm(q)) &&
    numberedResult(r,norm(r.id+'@'+n),q.trim().split(/\s+/).map(norm))));
 if(requestedKey&&!noteNumber)i=r.u.findIndex((u,j)=>norm(r.id+'@'+partKey(r,j))===requestedKey);
 const split=i<0&&!noteNumber&&q?splitHits(r,q):[];
 if(split.length)i=split[0];
 let a=noteNumber?href({plate:r.id,part:noteNumber}):target(r,Math.max(i,0)),file=r.img||r.fr?.[0][0]||r.u[0]?.[0];
 if(!local){
   const nums=split.map(j=>j+1);
   const detail=nums.length?t('分见于分图 '+nums.join('、'),'分図'+nums.join('・')+'に分かれて記載'):typ(r);
   return line(a,r.t,sv(r)+' · '+where(r.v,r.p),detail)
 }
 return '<a class="tile" href="'+a+'"><picture>'+(file?'<img loading="lazy" src="images/'+file+'" alt="'+esc(r.t)+'">':'')+(!r.img?'<span class="flag">'+(r.fr?t('续刻','続き図'):t('分图','分図'))+'</span>':'')+'</picture><b>'+esc(r.t)+'</b><small>'+esc(sv(r))+' · '+r.p+'</small></a>'
 }).join('');
 $('#listing').innerHTML=(tab==='med'?'<p class="note">'+t('按原典、卷次和题名查找。目录的部件编号与原书分图的次序可能不同。','書名、巻次、題名から検索。目録の番号と原書の分図の順序は異なる場合があります。')+'</p>':'')+(tab==='cat'?'<p class="note">'+t('医疗主题目录。条目可指单独分图，未逐条与原页归并。','医療関係の目録。分図単位の記載を含む。原典との照合は継続中。')+'</p>':'')+(tiles?((tab==='plate'||tab==='leaf'||tab==='cuts')&&local?'<div id="grid">'+tiles+'</div>':tiles):'<p class="sub">'+t('未找到对应条目','該当する資料はありません')+'</p>')+(list.length>w?'<footer>'+(n?'<a href="'+url(tab,n-1)+'">'+t('上一页','前へ')+'</a>':'')+(n+1)+' / '+Math.ceil(list.length/w)+(n+1<Math.ceil(list.length/w)?'<a href="'+url(tab,n+1)+'">'+t('下一页','次へ')+'</a>':'')+'</footer>':'');
 }
 function query(){q=$('input').value;b=$('select').value;history.replaceState({depth:here().depth},'',href({q,book:b,tab,p:0}));draw()}
 $('input').oninput=query;$('select').onchange=query;draw()
}
function frame(b){return b?'<span class="frame" style="left:'+100*b[0]+'%;top:'+100*b[1]+'%;width:'+100*(b[2]-b[0])+'%;height:'+100*(b[3]-b[1])+'%"></span>':''}
const readings={
 'S30-032-d504c6':["第32页下栏，右弧下为「北極大帝敕」，左弧下为「威劍神王攝」。分列两弧后共五处。题名「風」前一字，目录作「𠾑」，另有「銜」的录文，原字待考。", "32頁下段。右の弧には「北極大帝敕」、左の弧には「威劍神王攝」とあり、二図に分けると計五図となる。題名の「風」の前の字は目録では「𠾑」、別の翻刻では「銜」。原字は未詳。"],
 'S29-441-9a9583':["第440页下栏的交叉四圈与十字五圈在次页「聚形」合成九圈。白令雷王的「王」字跨至第441页。聚形左邻的步罡图另题。", "440頁下段の四隅を結ぶ図と十字に五つの輪を配した図が、次頁の「聚形」では九つの輪になる。「白令雷王」の「王」は441頁に続く。左隣の歩罡図は別題。"],
 'S29-441-a50ade':["中栏「陰木郎符」后分列小图，下栏「四聖四直天罡」上有独立的目形。底部三个框未逐一指认。黑圆内的白隙原样保留。", "中段の「陰木郎符」から分図が続き、下段の「四聖四直天罡」の上には独立した目形がある。下部の三つの枠は一つずつに割り当てず、黒い円の白抜きもそのまま残した。"],
 'S29-576-463804':["上、中、下三层各见火形。上部附文作「宋元忌」，前页将班作「宋元帥無忌」，下栏咒文作「宋無忌」。六个圈形与聚形两侧的六圈数量相合，分属仍待考。第577页下栏另题「住頭痛三火符」，合图在第578页上栏。", "火形が上中下に並ぶ。上部の注は「宋元忌」、前頁の将班は「宋元帥無忌」、下段の呪文は「宋無忌」。分図の六つの輪と全体図両側の輪は数が合うが、個々の対応は未詳。577頁下段に別題「住頭痛三火符」があり、全体図は578頁上段に載る。"],
 'S29-776-88c42b':["「水」「火」分列上下，两字下共注「加」。按可见字形分录为九处，若按同用一注则为八组。目录条号与字形是否逐一对应，仍待考。", "「水」と「火」を縦に並べ、下に「加」と添える。字形別には九箇所、共通の注で括れば八組。目録の各番号との対応は未詳。"],
 'S30-461-32773a':["上栏末与中栏首，依次可对读「辛帥」「張帥」和其下的回环。最后一对在上圈与下曲笔处都有断口。十四片沿用原号，三对合读后计十一组。下端垂环与双圈相邻，未见接笔，暂分列。", "上段末と中段冒頭で「辛帥」「張帥」とその下の輪を順に照合できる。最後の組には上の輪と下の曲線に切れ目がある。十四片の番号を保ち、三対を合わせて十一組と数える。末尾の二図は線がつながらず、分けて掲げた。"],
 'S28-600-984aa2':["第599页下栏「召仙官總符」左侧另题，成列小图及附文续至600页上栏右缘。其左长图后见「右符」和「命魔前驅殺鬼符」。本次按版面分读十七处，原书未标总数。「太上勑」「六洞大魔君」两列上下各按并排分读。附文只摘相邻字句，不保证只管一笔。十一处位置为笔形和次序推定，余六处未定。", "599頁下段の「召仙官總符」の左に別の題が立ち、小図と脇書が600頁上段右端に続く。その左の全図に続いて「右符」「命魔前驅殺鬼符」とある。紙面に従って十七か所に分けたが、原書に総数の記載はない。「太上勑」「六洞大魔君」の二列では上下とも左右を分けた。注は近くの文言の抄出で、一画だけを指すとは限らない。十一か所は形と順序から位置を推定し、六か所は保留した。"],
 'S28-641-304af3':["第640页下栏题「通目符散形」，五列由右至左分读为四、四、三、三、三图。第641页上右明题「聚形」，后列咒及「伏念通目咒」。分图与整符成组有明文，十七处划分与其中七处定位为据图推读。相邻小字只录可辨片段。三组双环、形近分脚格等未能逐一辨明。", "640頁下段に「通目符散形」とあり、右から五列を四、四、三、三、三図に分けて読んだ。641頁上段右には「聚形」と明記され、呪文と「伏念通目咒」が続く。両図の関係は題で確認できる。十七か所の区分と七か所の位置は図からの推定。脇書は判読できる部分のみを抜き出した。対になった輪の三組や脚のある格の一部は個別に特定できない。"],
 'S29-140-cd7461':["下栏右。原文「右符書雷字畢添五圈」。雷字外上方一圈，两侧各两圈，底部两道大弧不另计为圈。原页未另刻五幅分图，也未逐圈命名。", "下段右。「右符書雷字畢添五圈」とある。雷字の上に一輪、両側に二輪ずつある。下端の大きな二つの弧は数に含めない。各輪の分図や名は示されていない。"],
 'S29-140-215254':["下栏左。井字外绕一线，近下缘可见线头。原文「右呪書井字畢就轉筆塗七次」，次页上栏续「一轉」以下。「七次」指动作次数，不数作七圈。", "下段左。井字を一線が囲み、下縁近くに線の端が見える。「右呪書井字畢就轉筆塗七次」とあり、次頁上段の「一轉」以下に続く。「七次」は動作の回数であり、輪を七つとは数えない。"],
 'S29-142-9ec2a2':["上栏题下依列读分图，合图右端留在上栏左末，主体接中栏最右。分栏处可对读肢体与龙尾，两片保持原位。中栏「此符乃大神真形」。与卷六十对读，眼下另有实点，成对小环左右并排。肩、眼、索等未能在合图中逐一分出。", "上段の題に続いて分図を列ごとに読む。合形の右端は上段左端に残り、主部は中段右端に続く。手足と龍の尾を段の境で対照し、両片を元の位置に保った。中段に「此符乃大神真形」とある。巻六十と比べると、眼の下に黒点があり、一対の輪が横に並ぶ。肩・眼・索などの位置は個別に決められない。"],
 'S29-163-ebd294':["上栏左起题，分图依列跨至中栏左末，下栏右题「合形」。下栏双环左右并列，鬼形在火車螺旋内，龙两侧另见小人。卷五十六同题的合图跨栏，不能把本页的图补入彼页。各框按形貌和附文推定，局部可重叠。左侧「青龍符」另起。", "上段左で題が始まり、分図は中段左端まで続く。下段右に「合形」とある。左右に二連の輪があり、火車の渦の中に鬼形、龍の両脇に小さな人物が見える。巻五十六の同題の合形は二段に分かれる。本図でその切れ目を補わない。各枠は形と傍文から推定した範囲で、一部重なる。左の「青龍符」は別の題。"],
 'S26-831-4346ea':["上栏四处图样，右列墨形及螺旋，左列勅及交笔。题下的「右符用黃紙朱書」指整符。前两处相接，不据此推断书写次序。", "上段の四図。右列には墨の塊と渦巻き、左列には勅と交差形が並ぶ。「右符用黃紙朱書」は符全体にかかる。図形の接続から筆順は決められない。"],
 'S26-831-dcf2b2':["中栏五道图样及七点折线，下栏续索与圆光。后符明记散形沿用，手上改字。两幅的腿部和索线曲度有别。", "中段の五図と七点を結ぶ折れ線に、下段の索と円光が続く。後符の注には分図を共用し、手元の字を改めるとある。脚と索の曲がり方には違いがある。"],
 'S26-831-8bf6aa':["下栏「此符散形與前同但符手上改勅字作火急二字」。其余图样共用前符原刻。手中「火急」只在后符整图出现。", "下段の注に「此符散形與前同但符手上改勅字作火急二字」とある。ほかの分図は前符と共通。「火急」は後符の全体図にのみ見える。"],
 'S26-832-b0c06b':["下栏题旁「散形與金將軍符同」。七处共用前页分图。本幅手里持轮，未把前符手上的勅字套入。下方另有龙形。日月的左右沿用附文，方向按图面另记。", "下段の題の脇に「散形與金將軍符同」とある。七箇所は前頁の分図を参照する。手に輪を持つため、前符の勅字をここには当てない。下には龍の姿がある。日月の左右は原注と紙面上の方向を区別した。"],
 'S26-952-8208ab':["卷四十第952页上栏，「大神開道符」题左有四处小图，后见一幅大图。顶端左右二形共用下方两列附文，按一组记。以顶端结构、回折、墨点为据推定三处，短曲笔暂未定位。原页未题聚形。左侧的「先天一炁火雷使者秘法」另起。", "巻四十、952頁上段。「大神開道符」の題の左に四か所の小図と一幅の大図が並ぶ。上端の左右二形には二列の注が続くため、一組とした。上端の形と折り返し、末尾の黒点は大図と照合できるが、短い曲線の位置は決められない。原頁には「聚形」の表記はない。次の「先天一炁火雷使者秘法」は別項。"],
 'S26-949-6b6dc6':["卷四十第949页中栏。按题左各列从右至左、列内自上而下记十二处小形。左右手、左右脚均见原注，姓名和部位各自保留。整幅人形中肢体叠墨，不能据文字左右次序指定图面左右。仅下部五连卷可推定。第950页「六丁使者符」另起六式，未拿来补画。", "巻四十、949頁中段。題の左にある小図を右列から左列へ、各列は上から下へと十二か所に分けた。左右の手足は注に明記され、人名と部位をそれぞれ記した。大図の手足には墨の重なりがあり、注の左右をそのまま画面の左右に割り当てることはできない。下の五つの輪だけ位置を推定した。950頁の「六丁使者符」六図は別項とした。"],
 'S03-986-96a92b':["「九天九陰符」标题下分列四图，合图在次页上栏最右。下部同散形有增减，取折线和竖笔相接处为参照。", "「九天九陰符」の題の下に四図があり、全体図は次頁上段の右端にある。下部には分図との違いがあり、折れ線と縦線の接点を照合した。"],
 'S03-986-749997':["上栏两横以下，两侧曲笔夹一直列。第二图两旁分别注「無名」「無形」，未将两条曲线重复计数。", "上段の二本の横線の下では、左右の曲線が縦の線を挟む。第二図の下には「無名」「無形」とある。左右を一図と数えた。"],
 'S03-986-c2e96d':["上栏「須延天陰符」有三幅分图，顶上门形与中间曲笔在合图中相接。", "上段の「須延天陰符」には分図が三つある。上の門形と中央の曲線は全体図で接する。"],
 'S03-986-5df692':["分图在上栏左端，整幅接在中栏右端。整图右边竖线外有残墨。", "分図は上段の左端にあり、全体図は中段の右端に続く。右の縦線の外には墨の痕が残る。"],
 'S03-986-cf3add':["两幅分图。合图上下两层曲线互入，能比对形态，不能判定完整笔界。", "分図は二つ。全体図では上下の曲線が入り組む。形は比較できるが、各画の境は未詳。"],
 'S03-986-6539b5':["上图下分列「三元育養」「九炁結形」。中图下为「九月神布」，下图旁为「炁滿能聲」。原书共列三幅分图。", "上図の下には「三元育養」と「九炁結形」が並ぶ。中図に「九月神布」、下図に「炁滿能聲」とあり、分図は三図。"],
 'S03-986-f4b5a7':["聚形跨中下栏。上方横画和下方横画在中栏左端断开，下栏最右侧有相应断口。保留两个图段，不把分图硬套到一侧。", "全体図は中段末から下段冒頭にまたがる。上下の横線は中段左端で途切れ、下段右端に対応する切れ目がある。二片を残し、分図を一方だけに当てない。"],
 'S03-986-daa4d9':["下栏两幅分图各附「男則」「女則」起句。整幅右列与两侧曲线有断墨。", "下段の分図にはそれぞれ「男則」「女則」で始まる注がある。全体図の右列と左右の曲線にかすれがある。"],
 'S03-986-2178a2':["左列三横下有多道竖线，右列上方为日形，下方曲线回转。下一题已是九阳。", "左列は三本の横線から縦線が伸び、右列では日形の下で線が曲がる。次の題から九陽に移る。"],
 'S08-582-71eadb':["上欄「散形」四圖，越欄接中欄右首「聚形」，旁記「四指根」「比飛」。題內二字筆畫不清。第3冊986頁同序題暫作「𤥭瑝」，第28冊569頁就此一式僅見合圖。此處不據他書補字。首圖下筆與注字略齊，左下角留一點鄰字。", "上段の「散形」四図は中段右端の「聚形」に続く。脇に「四指根」「比飛」とある。題の二字は不鮮明で、第3冊986頁の仮読「𤥭瑝」は補わなかった。第28冊569頁の同順の図には分図がない。最初の図は末筆と注の高さが重なり、左下に注の一部が入る。"],
 'S08-582-454de1':["中欄題左散形三圖，聚形旁的「中指根」與第一圖的小注分列。第3冊987頁同序首形有頂端交接，第二形卷曲處的留白不同。第二圖左端與「五」字頂部略有並行。", "中段の題の左に分図が三点あり、「中指根」は聚形符に添う。第3冊987頁の同順の図にも上端の結び目があるが、第二図の折り返しの余白が異なる。第二図の左端と「五」の上端は高さが重なる。"],
 'S08-582-609976':["中欄左側三圖後為聚形，說明「神霄三陽」換至下欄右首。「天輿」暫讀，第3冊987頁目錄作「天屢」，第28冊569頁作「天婁」。下欄右端細形旁題「巽炁」，不移作本題第四散形。第二圖下沿與小字緊貼。", "中段左端に三図と聚形符が並ぶ。「神霄三陽」の文は下段右へ続く。「天輿」は仮読。第3冊987頁の目録は「天屢」、第28冊569頁は「天婁」とする。下段右端の図には「巽炁」とあり、第四の分図には数えない。第二図は下端と注の間が狭い。"],
 'S08-582-cdc39c':["下欄三圖，聚形旁記「卯文」「寅炁」。和第3冊987頁、28冊570頁對讀，頂部均為三行三列，中段內旋與末端分腳各異。本頁第二圖附「赤帝」「丹靈」。", "下段の分図三点。聚形符には「卯文」「寅炁」が添う。第3冊987頁・第28冊570頁の図も上部が三行三列だが、中の巻き込みと下端の脚が異なる。この頁の第二図には「赤帝」「丹靈」とある。"],
 'S08-582-5534e4':["本頁按相鄰小字分成縱列四圖，第三形下附「公子執符」「太一含靈」。第3冊987頁分五圖，本頁不照搬。施用文續第583頁上欄右。", "この頁では脇書のまとまりに沿って縦一列の四図に分けた。第三図には「公子執符」「太一含靈」が付く。第3冊987頁の五図とは区分が異なる。説明は583頁上段右へ続く。"],
 'S08-583-2069d2':["上欄在「神霄五陽」後另題。散形第一圖的長橫反折在聚形中向下展開，第二圖的四環分居右側上下，與第28冊570頁同序形可比。未把前題的施用文錄成分圖說明。", "上段「神霄五陽」の文の後に別の題が立つ。第一図の横折れは聚形符で縦に伸び、第二図の四つの輪は右側の上下に分かれる。第28冊570頁の同順の図と比較できる。直前の用法は分図の注に含めない。"],
 'S08-583-1219a4':["上欄左列。題內「絳寶紫玄」依本頁暫讀。第3冊987頁、第28冊570頁舊錄作「絳實子光」，可比左側三豎、下方連環，不能據舊錄改題。「神霄七陽」的末行接中欄右端。", "上段左。題はこの頁に即して「絳寶紫玄」と仮に読んだ。第3冊987頁・第28冊570頁の既録は「絳實子光」。左の縦三本と下の輪を比較できるが、他書の表記には合わせない。「神霄七陽」の末行は中段右へ続く。"],
 'S08-583-08a7d0':["中欄三圖接一聚形。第3冊988頁同作「金真命仙」，第28冊570頁舊題「天真命仙」。三橫可比，第二圖下方曲筆不可按三橫單獨定名。", "中段の三図の左に聚形符がある。第3冊988頁も「金真命仙」、第28冊570頁の既録は「天真命仙」。三本の横画は共通するが、それだけでは下の曲線の名称は決まらない。"],
 'S08-583-9b3203':["中欄「太皇玄寂」與第3冊988頁、第28冊571頁舊題「太皇寂玄」語序相反。五幅小圖由上而下，第四、第五圖之間有「帝會」等小字。再左起鬱單天陰符。", "中段の題は「太皇玄寂」。第3冊988頁と第28冊571頁の既録「太皇寂玄」とは二字の順が逆になる。小図は上から五点、第四図と第五図の間に「帝會」などの注がある。左は鬱單天陰符の始まり。"],
 'S08-583-6cdf0d':["第583頁中欄「九陽太皇玄寂」後另立鬱單天陰符。四圖前有「散形」，下欄右首「聚形」承此題。第二圖的四橫在合圖中仍能逐條辨認。與第3冊985頁「九天九陰符」比較，分列方式有別。末圖左腳與下方小字高度略重合，保留腳端。", "583頁中段「九陽太皇玄寂」の後に鬱單天陰符の題が立つ。「散形」四図は下段右端の「聚形」へ続く。第二図の横四本は聚形符でも数えられる。第3冊985頁「九天九陰符」とは配列が異なる。末図では脚の先と注の高さが重なるため、脚の先を残した。"],
 'S08-583-dac785':["下欄「散形」「聚形」並列，右欄小注成對排列。和第3冊986頁禪善天陰符可對讀，但兩式下段疏密不同。末圖卷曲縱伸，不能按附文反推出每筆。第二圖左下出筆低於右注頂部。", "下段の「散形」「聚形」の間に小図と対句の注が並ぶ。第3冊986頁の禪善天陰符に比べ、下部の線の密度が異なる。末図の曲線は縦に伸びており、注だけから各画を割り振ることはできない。第二図の左下の線は右の注の上端より低い。"],
 'S08-583-83b7e9':["下欄先一幅小圖、兩行小注，再一幅小圖，圖下再列小字。「散形」下辨兩處，不依第3冊986頁的分段強拆。", "下段で最初の図に二行の注が続き、次の図にも注がある。この頁の「散形」は二図と読み、第3冊986頁の区切りを当てはめなかった。"],
 'S08-584-6bc142':["第583頁下欄末為題與散形，第584頁上欄右首為聚形。兩頁間以頂部交環和中部三波連讀。下一題「不驕樂天陰符」另起散形。", "583頁下段末の題と散形符に、584頁上段右端の聚形符が続く。上の交わる輪と中段の三本の波線も対応する。次の「不驕樂天陰符」は別の散形符から始まる。"],
 'S08-584-475c60':["上欄右側前一聚形屬兜術。此題散形為上下兩式，聚形在其左。兩式在合圖中有縱向伸縮，組界依左右位置推定。", "上段右端の聚形符は前の兜術天陰符に属する。この題は上下二つの分図と左側の聚形符からなる。縦に伸び縮みするため、左右の配置を手掛かりに区切った。"],
 'S08-584-bdc96b':["上欄中偏左的兩幅分圖。第一圖左右形近但下端有別，未拆成兩次命中。第3冊986頁同題也有雙列上段，可以比較下端是否封合。", "上段の中央左に分図が二点ある。第一図の左右は似るが下端は異なる。対応は一組として示した。第3冊986頁の同題にも上が二列の図があり、下端の開閉を比較できる。"],
 'S08-584-c69d05':["上欄末「梵輔天陰符」旁二式，下接中欄右端兩式後見「聚形」。題後四幅與第3冊986頁梵輔天陰符可對讀。中欄首圖無重題，取連讀，並非另立第五幅聚形。末圖上端與「命」字下緣齊。", "上段左端の「梵輔天陰符」に二図、中段右端に続きの二図があり、その左に「聚形」とある。第3冊986頁の梵輔天陰符とも対照できる。中段の冒頭に新しい題はなく、前段の続きと読んだ。末図の上端は「命」の下端とほぼ同じ高さにある。"],
 'S08-584-45aade':["中欄兩圖附文分「男」「女」。本頁題「清明」，第574頁九天旛符同序位置題「高虛」。僅示序位相當，不統一名稱。", "中段の二図の注に「男」「女」の区別がある。ここでは「清明」と題するが、574頁の九天旛符の同じ順には「高虛」が来る。配列の比較にとどめ、名称は統一しない。"],
 'S08-584-859be1':["中欄末。散形兩式，附文分男女。上圖右側日形與左側曲筆同置一注上，合為一式。下欄改題召魔旛，不連作第三式。", "中段末の分図二点には男女別の注がある。第一図では右の日形と左の曲線が一組の注の上に並び、一図とした。下段は召魔旛の題に変わるので、第三図には含めない。"],
 'S29-528-952ccc':["中栏题「子時黑龍將黃荊」，下注「地雷復卦」。分图从右至左，合图居左。子时星线内有向下的折角和独点。三个相近的上横下折形各有旁文，合图中间印迹浅，不按列序硬配。", "中段の題は「子時黑龍將黃荊」、その下に「地雷復卦」とある。分図は右から左へ続き、左に合形がある。星を結ぶ線の内側に下向きの折れと離れた点がある。上に横画を置く三つの近似形はそれぞれ傍文を伴うが、合形の中央が薄く、順番だけでは位置を決められない。"],
 'S29-528-899373':["题「丑時玉龍將劉根宗」。合图右缘在中栏最左，主体在下栏最右。冠横、点列、腹中折线与底脚在栏边截开。保留原来两片，图内推定范围只指下栏可见部分。", "題は「丑時玉龍將劉根宗」。合形の右端は中段左端に残り、主部が下段右端に続く。頂部の横線、点列、中央の折れと下端の脚が段をまたぐ。両片を分けて残し、推定位置は下段に見える部分に限った。"],
 'S29-528-16ecaa':["下栏题「寅時青龍將呼風亞」。合图顶端分两束，点线内留字。中部两列屈曲围四方框列，下方田格与卷脚相接。分图的合写、并列关系按原貌保留。", "下段に「寅時青龍將呼風亞」とある。合形の頂部は二束に分かれ、点を結ぶ線の中に字が残る。中段では二列の曲線が角枠の並びを囲み、下では田の字形と巻いた脚が接する。分図で重ねたものと並べたものを区別する。"],
 'S29-529-4ca601':["第528页下栏左题「卯時白龍將」，将名末字待复核。左下两弧与529页上栏最右的三横一竖对应断口，合读「天眞出震」。合图在529页上栏，右足为曲尾。", "528頁下段左の題は「卯時白龍將」。将名の末字は再確認を要する。左下の二つの弧と529頁上段右端の三横一縦は切れ目が対応し、「天眞出震」と続く。合形は529頁上段で右脚が曲がる。"],
 'S29-529-804f6f':["上栏题「辰時飛龍將」，将名另待复核。点线中间斜连成菱形，合图有两个田格，分别在星线之下和卷脚之下。两个分图旁题不同，依版序分列，上下配对仍待考。", "上段の題は「辰時飛龍將」。将名は再確認を要する。点を斜めに結んだ菱形があり、合形では星の線の下と巻き脚の下に田の字形が一つずつある。分図の傍文が異なるため別に記し、上下の対応は保留した。"],
 'S29-529-f9cfb0':["中栏右起「巳時火龍將」，将名最后一字笔画叠压，未录入题名。合图顶端横笔连贯，异于辰、午。下方「仙」和「飛」下面都接曲折的贯笔，保留两组原位。", "中段右の「巳時火龍將」は将名末字の線が重なるため、将名を題から外した。頂部の横画は辰時・午時と異なり連続する。「仙」と「飛」の下にそれぞれ曲がった線が貫く。二組を元の位置で示す。"],
 'S29-529-e88553':["中栏「午時赤龍將腰炎奈」后，合图分在中栏左缘和下栏右缘。分界切到星点连线和外侧长竖。只在主体标可见范围，冠部七元不画全框。", "中段の「午時赤龍將腰炎奈」に続く合形は中段左端と下段右端に分かれる。星をつなぐ線と外側の長い縦画が段をまたぐ。主部で確認できる範囲に限り、七元全体の枠は設けない。"],
 'S29-529-1242da':["题「未時巨龍將石阿惟」。星线下有两列曲笔，中间一竖。四方分置的小格在合图中央收窄。两种回笔的末端近似，未细分底部。", "題は「未時巨龍將石阿惟」。星の線の下に左右二列の曲線と中央の縦画がある。四方に配した枠が合形の中央では狭くなる。二種の折り返しは末端が似ており、底部での区分は保留した。"],
 'S29-530-ffe1a9':["第529页下栏左题「申時黃龍將旭執主」，续530页上栏右。四个日框各有附文。合图的左侧自上而下也有四格，右侧另有相近格，不能只凭数量分派。", "529頁下段左の「申時黃龍將旭執主」は530頁上段右に続く。四つの日形は傍文がそれぞれ異なる。合形は左にも上下四枠があるが、右にも似た枠があり、数だけでは配当できない。"],
 'S29-530-148b71':["题「酉時金烏將多伯言」。本组冠前只有两竖。天、地、水三官与天、地、雷三火分列，合图从右至左三组相似，不能将每组逐字配回。上栏末的几处小笔在中栏最右续刻。", "題は「酉時金烏將多伯言」。冒頭の縦画は二本だけである。天・地・水の三官と天・地・雷の三火が別々に並ぶ。合形に似た三列があっても、列ごとの配当は決められない。上段末の小図は中段右端に続く。"],
 'S29-530-dccaca':["题「戌時白羊將孫貞耳」。合图星线以下，日形格在左右叠排，中央另见小格和三竖。分图每处附字分录，重复日格不逐一对号。", "題は「戌時白羊將孫貞耳」。合形の星の下に日形の枠が左右に重なり、中央には小枠と三本の縦画がある。分図ごとに傍文を記し、繰り返す日形の枠は一つずつ割り当てない。"],
 'S29-530-2aa3cf':["下栏题「亥時登龍將吳猛」。三官、天、地、水之雷、人鬼诸道分列，一行近形各有异文。合图从星线往下有三组水样、三个人字形和三组王样。左邻题「催金剛十二時令符」，不并入本图。", "下段の題は「亥時登龍將吳猛」。三官や各種の雷、道に対応する図を列ごとに分ける。合形では星の下に水に似た形、人の字に似た二画、王形がそれぞれ三組ずつ並ぶ。左隣の「催金剛十二時令符」は別の題である。"],
 'S10-188-4ebc01':["上栏题下另标「散形」。题中「附」下一字版面漫漶，参中栏呪「附體通靈」暂录「體」。上栏六幅，续中栏右四幅，随后才是黑身、细环和长脚的整图。中栏未另题「聚形」。上栏右「右符是清冷大將…」承「驅魂符」，不移作本图说明。十幅按图位计，双折等仍以原来一组为单位。", "上段の題の傍らに「散形」とある。「附」の次の字は不鮮明で、中段の呪の「附體通靈」により「體」と仮に読む。上段の六図に中段右の四図が続き、その左に黒い身体と細い輪、長い脚を描く全体図がある。ここに「聚形」の明記はない。上段右の「右符是清冷大將…」は「驅魂符」に続く。左右一対の折れも版面のまとまりに従って一図と数えた。"],
 'S10-197-0d9b34':["上栏左末题「開天符散形」。中栏右起七处短图，过「塗咒」见斜线格及「四縱五橫」，左末明题「聚形」。聚形右半刻在中栏左缘，左半接下栏右缘。中间顶点和底部墨圈都分在两边，断面分别保留。推定位置只框下栏能见的半边。上栏「飛章大鈴符」、下栏「符檄式」另题。", "上段左端に「開天符散形」とある。中段右から七か所に小図があり、「塗咒」の後に斜格と「四縱五橫」があり、左端には「聚形」と明記される。聚形符の右半は中段左端、左半は下段右端にある。頂点と下端の黒い輪はいずれも段をまたぐ。両片を元の位置で残し、推定箇所は下段に見える半分だけを示した。上段「飛章大鈴符」、下段「符檄式」は別項。"],
 'S10-205-cbb90a':["卷九第205页下栏，题后两列分图按右列在先、列内自上而下编次。五组结构可在左侧大图比对，位置均为据图推定。大图底部悬一团密旋，未见本题另列其分图。右侧「呪曰」及残幅属前题。附文节录，疑字未补。", "巻九、205頁下段。題の左の二列を右から左、各列を上から下へと読んだ。小図五組の位置は左の大図との比較から推定した。末尾の密な渦に対応する小図はこの題の下には見当たらない。右の「呪曰」と図の断片は前項に属する。注は判読できた箇所を抜き出した。"],
 'S10-367-93c027':["卷三十三第367页中栏，原题明记「散形」。题后从右到左按列录，先收六处短笔，再收旋纹、两组回折、四格、两组竖笔及末列两处，共十四个图位。按印面分位，非原书记有十四件。左侧长图未题聚形。五处据结构比对标位，余处保留。", "巻三十三、367頁中段。原題に「散形」とある。右列から順に、短い線六か所、渦、折り返し二組、四区画の枠、縦画二組、末列二か所を記録した。十四は紙面上の位置の数で、原書が示す部品数ではない。左の大図に「聚形」の表記はない。構造を比較して五か所の位置を推定した。"],
 'S30-945-ac34d5':["卷三十二第945页中栏。右起题签「白虎鎮守符」后两列小图及注，左接长图，止于「朱雀陽精符」题前。按版面录七组，未将一对曲线拆作两件。六处据位置和笔形推定。前题青龍侍衛符有双菱，本题腰间为五圈折线。", "巻三十二、945頁中段。「白虎鎮守符」の題の左に小図と注が二列、続いて大図があり、次の題は「朱雀陽精符」。紙面上で対をなす曲線は一組として七組を記録し、うち六組の位置を筆形と配置から推定した。前の青龍侍衛符に見える二つの菱形に対し、この図の中ほどには五つの輪を結ぶ折れ線がある。"],
 'S30-945-cc4b3c':["卷三十二第945页。上栏左端「青龍侍衛符」题后两列小图及注，续至中栏右端，长图止于「白虎鎮守符」题前。三圈直列及双菱可互核。按原注分八组，六组推定位，其中第3、6、8组仅标可辨部分。第2组的两形夹着第3组，框有重叠。", "巻三十二、945頁。「青龍侍衛符」の題と小図二列は上段左端から中段右端に続き、大図の次に「白虎鎮守符」の題が来る。縦に並ぶ三輪と一対の菱形が照合の手がかりになる。注の配置に従って八組を記録し、六組を比定した。第3・6・8組は見分けられる部分だけを示した。第2組の二形が第3組を挟むため、範囲が重なる。"],
 'S08-416-d9827a':["卷二百七十五，第416页下栏「急急如律令」之后起首。依题下列次录十个图例，三列分别四、四、二图。附文每列由右读至左，有跨列句。未见单列总图。第329页「五帝全形符」青帝图左上五圈，与此处起首四圈排列有别，不能代配。", "巻二百七十五、416頁下段の「急急如律令」に続く。題の下の三列に右から四図、四図、二図を数える。傍記は右から左に読み、隣の列に続く句もある。合形は別に掲げられていない。329頁「五帝全形符」の青帝図は左上に五つの輪があり、ここで最初に並ぶ四つの輪とは異なるため対応づけない。"],
 'S08-416-83608d':["第416页下栏青帝末句左起，依附文分二、二、二、一图。首图两列开口相背，第三列另见框中八圈。两图各有八个圈，位置和题下注语都不同。末句「與道齊年」后另题白帝。", "416頁下段、青帝の末句の左から始まる。傍記に沿って右から二図、二図、二図、一図に分けた。最初の図は外向きの二組、第三列は枠内に八つの輪を配する。いずれも輪は八つだが、配列も傍記も異なる。「與道齊年」に続いて白帝の題がある。"],
 'S08-416-a9d534':["题在第416页下栏末，分图从第417页上栏右首起读，止于「我道興隆」附近。首图有六圈，第二列交叉图有八圈。「五方」「八景」按附文照录，不替圈点逐一定名。第329页白帝全形符另属一题。", "題は416頁下段の末尾。分図は417頁上段右端から「我道興隆」の付近まで続く。最初の図には六つ、第二列の交差図には八つの輪がある。「五方」「八景」は傍記の語であり、個々の輪に名称は当てない。329頁の白帝全形符とは別の題。"],
 'S08-417-941863':["第417页上栏黑帝题从两横四圈起。末列两图在上栏左端和中栏右端各存一片，题字依次为「飛昇」「金闕」与「遊宴」「玉京」。逐片保留，合读十六图。青帝起笔同样两横四圈，两个题组的附文不可换用。", "417頁上段。黒帝の題は輪を二つずつ結ぶ二本の横線から始まる。最後の二図は上段左端と中段右端に分かれ、傍記は「飛昇」と「金闕」、「遊宴」と「玉京」に続く。断片を別々に残し、合わせて十六図と数える。青帝の冒頭にも同様の四輪があるが、傍記は異なる。"],
 'S08-417-dd75c8':["第417页中栏，在黑帝「玉京」左侧另起，四列分图各三、四、二、二，末句「飛謁黃庭」后另题捲簾符勑咒。首图两圈悬在五圈横列上方。另一图七圈全列在一行，旁有「八溢」等字。图中数量与附文各按其本来位置记录。", "417頁中段、黒帝の「玉京」の左から始まる。右から三図、四図、二図、二図で、「飛謁黃庭」の次に捲簾符勑咒の題が立つ。最初の図は五つの輪の上に二つの輪を置く。別の図は七つの輪を一列に並べ、傍記に「八溢」などとある。輪の数と傍記はそれぞれの位置で記録した。"],


 'S10-215-ddd17c':['第131页目录与第215页题签对读，第四字释为「變」。','131頁の目録と215頁の題を照合し、四字目を「變」と読んだ。'],
 'S10-404-406d2c':['本卷分列六图。王契真本把前四图的左右两部分分列，合计十图。可据附文对读，连圈方向有别。','本巻では六図。王契真本では最初の四図が左右に分かれ、計十図となる。傍注によって対照できるが、輪の向きは異なる。'],
 'S31-150-69befc':['本卷分列十图。《靈寶玉鑑》卷三十八将前八处分为四图，另两图各自单列。','本巻では十図。『靈寶玉鑑』巻三十八では八か所を四図にまとめ、残りの二図を別々に示す。'],
 'S10-616-7df92e':['上栏末两图另有附文。中栏十三图中，首图框内一横中断，未见将框分成四格的中竖。','上段末の二図にはそれぞれ注がある。中段十三図の最初の枠内では横画が途切れ、四つに区切る縦画は見えない。'],
 'S30-037-eead7f':['第36页「尸狗伏矢」属正文。栏末半圆与第37页合图相接。两处另列，分图共六处。','36頁の「尸狗伏矢」は本文で、段末の半円は37頁の全体図に続く。この二か所を別に記録し、分図を六点とした。'],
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
 const w=phrase(r,u),same=w&&!/[？□]/.test(w)?textMatches(r,i,w):[];
 let html='<small>'+esc(sv(r))+'</small><h1>'+esc(r.t)+'</h1>';
 let ref=u?.[11]&&table.get(u[10]),wholeRow=ref||r;
 if(f.has('source')&&local){
 let sh=f.get('source'),side=sh.startsWith('side')&&r.side?.[Number(sh.slice(4))],fr=sh.startsWith('fr')&&r.fr?.[Number(sh.slice(2))],whole=sh==='whole'||!u,pg=side?side[0]:fr?fr[1]:whole?wholeRow.p:p,b=side?side[1]:fr?(r.pieceIndex?.[partKey(r,i)]===Number(sh.slice(2))?u[5]:fr[2]):whole?wholeRow.box||r.a:u[4];
 root.innerHTML='<div class="pagebar"><a href="'+target(r,i)+'">'+esc(r.t)+'</a>'+full(r.v,pg)+'</div><div class="camera"><span class="fig"><img alt="'+esc(shelf(r))+'" src="page/'+r.v+'-'+pg+'.png">'+frame(b)+'</span></div>';
 let im=$('.camera img'),cam=$('.camera');function center(){cam.scrollTop=(b[1]+b[3])*im.height/2-cam.clientHeight/2;cam.scrollLeft=(b[0]+b[2])*im.width/2-cam.clientWidth/2}
 if(im.complete)center();else im.onload=center;window.onresize=center;return
 }
 let at=k=>href({plate:r.id,part:partKey(r,i),source:k});
 const fi=r.pieceIndex?.[partKey(r,i)],piece=fi==null?null:r.fr?.[fi],figure=piece?.[0]||wholeRow.img;
 if(local){
 const F=piece?.[2]||wholeRow.box,box=ref?u[11]:u?.[5],frac=F&&box?box.map((v,j)=>(v-F[j%2])/(F[j%2+2]-F[j%2])):null;
 if(r.fr)html+='<div class="pieces" dir="rtl">'+r.fr.map(([img,pg],j)=>'<a class="photo" href="'+at('fr'+j)+'"><img src="images/'+img+'" alt="'+esc(r.t)+' · '+pg+'"></a>').join('')+'</div>';
 if(!r.fr||u)html+='<div class="plate'+(!u?' solo':'')+'"><div><div class="caption">'+(ref?t('异卷整图','別巻の図'):piece?t('原刻图段','原刻の断片'):r.img?t('整图','全体図'):t('原页','原典'))+' · '+wholeRow.p+'</div><a class="photo whole" href="'+at(piece?'fr'+fi:'whole')+'"><span class="fig"><img src="'+(figure?'images/'+figure:'page/'+r.v+'-'+r.p+'.png')+'" alt="'+esc(r.t)+'">'+frame(figure?frac:r.a)+'</span></a></div>';
 if(u)html+='<div><div class="caption">'+t('原书分图','原書の分図')+'　'+(i+1)+' / '+r.u.length+'</div><a class="photo detail" href="'+at('diagram')+'"><img alt="'+esc(u[1])+'" src="images/'+u[0]+'"></a><div class="quote">'+(ja?t('','分図 '+(i+1)):esc(u[1]))+'</div><small>'+(ref?t('异卷推定','別巻での推定'):piece?t('图段内推定','断片内での推定'):r.fr?t('跨栏续刻','続き図'):!r.img?t('整图未单列','独立した全体図なし'):frac?t('位置推定','位置の推定'):t('位置待考','位置未詳'))+'</small></div>';
 if(!r.fr||u)html+='</div>';
 }
 if(!local)html+='<p class="sub">'+typ(r)+'　'+where(r.v,r.p)+'</p>';
 if(u)html+='<div class="'+(local?'tray':'inline')+'">'+r.u.map((z,j)=>'<a href="'+target(r,j)+'" '+(j===i?'aria-current="true"':'')+' aria-label="'+esc(t(z[1]||'分图 '+(j+1),(r.joint?.[z[9]]||z[2]||'分図')+' · '+(j+1)))+'">'+(local?'<picture><img alt="" src="images/'+z[0]+'"></picture>'+(j+1):esc(t(z[1]||'分图 '+(j+1),(r.joint?.[z[9]]||z[2]||'分図')+' · '+(j+1))))+'</a>').join('')+'</div>';
 if(r.groups)html+='<div class="related">'+r.groups.map(([head,start,end])=>'<a '+(i+1>=start&&i+1<=end?'aria-current="true"':'')+' href="'+target(r,start-1)+'">'+esc(head)+'</a>').join('')+'</div>';
 if(u){if(!local)html+='<p class="caption">'+t('分图','分図')+'　'+(i+1)+' / '+r.u.length+'　'+esc(t(u[1],u[2]||(r.id==='S03-943-607182'&&partKey(r,i)===6&&u[1]==='并格下双折'?'並んだ二枠の下の折り返し':u[1])))+'</p>';if(u[2])html+='<div class="quote"><small>'+t('附文摘读','傍注の抜粋')+'</small>　'+esc(u[2])+'</div>';html+='<div class="related">'+(local?'<a href="'+at('diagram')+'">'+t('分图所在页','分図の掲載頁')+' · '+p+'</a><a href="'+at(piece?'fr'+fi:'whole')+'">'+t('整页','原頁')+' · '+wholeRow.p+'</a>':full(r.v,p)+(p!==r.p?full(r.v,r.p):''))+'</div>'}
 else html+=full(r.v,r.p)
 if(local){if(u)html+='<p class="note">'+esc(t(u[6],u[7]))+'</p>';html+='<div class="section"><div class="caption">'+t('图版校记','図版注記')+'</div><p class="note">'+esc(t(r.note,r.ja))+'</p>'+full(r.v,r.p)+'</div>'}
 const witness=r.witness,gloss=r.gloss?.[partKey(r,i)];
 if(!local&&gloss)html+='<p class="note" data-proof><small>'+ (gloss[0]==='transcription'?t('原页校记','原本の校記'):gloss[0]==='parallel'?t('参照异卷聚形','別巻の聚形符を参照'):gloss[0]==='estimate'?t('聚形位置推定','聚形符での位置の推定'):t('聚形位置待考','聚形符での位置は未詳'))+'</small><br>'+esc(t(gloss[1],gloss[2]))+'</p>';
 const phrase01=r.catalogPhrase?.[partKey(r,i)];
 if(phrase01){
  const other=r.u.findIndex((z,h)=>h!==i&&r.catalogPhrase[partKey(r,h)]===phrase01);
  html+='<div class="quote"><small>'+t('目录散形01合录附文','目録の散形01にまとめて記された注')+'</small>　'+esc(phrase01)+'</div>';
  if(other>=0)html+='<div class="related"><a href="'+target(r,other)+'">'+esc(t('对读','対照'))+' · '+esc(r.u[other][2])+'</a></div>';
 }
 if(witness){
   const reference=(url,txt)=>'<a class="source" rel="noopener noreferrer" target="_blank" href="'+esc(url)+'">'+esc(txt)+' ↗</a>';
   if(!local)html+='<p class="note" data-witness>'+esc(t(...witness.note))+'</p>';
   let links=[];
   if(witness.print){const [url,pgs]=witness.print;for(const pg of pgs)links.push(reference(url+'#page='+pg,t('明刊影像 ','明刊本 画像')+pg))}
   if(witness.entry)links.push(reference(witness.entry,t('目录首条','目録の冒頭項目')));
   if(witness.electronic)links.push(reference(witness.electronic,t('电子录文','電子翻刻')));
   if(witness.entries)for(const [n,url] of witness.entries)links.push(reference(url,t('目录 · 散形','目録・散形')+n));
   if(witness.transcript)links.push(reference(witness.transcript,t('Kanripo 转录','漢籍リポジトリ・翻刻')));
   if(witness.reading)links.push(reference(witness.reading,t('识典古籍','識典古籍')));
   if(links.length)html+='<div class="related" data-witness-refs>'+links.join('')+'</div>';
 }
 if(u?.[9]){
 if(r.joint?.[u[9]]&&leader(r,i)!==i){
   const head=leader(r,i);
   html+='<div class="related"><a href="'+target(r,head)+'">'+t('合读起于分图 ','合読の先頭へ · 分図 ')+(head+1)+'</a></div>';
 }
 if(r.joint?.[u[9]])html+='<div class="quote"><small>'+t('跨栏合读','段をまたぐ読解')+'</small>　'+esc(w)+'</div>';
 const siblings=r.u.map((x,k)=>[x,k]).filter(([x,k])=>x[9]===u[9]&&k!==i);
 if(siblings.length)html+='<div class="related">'+siblings.map(([x,k])=>'<a href="'+target(r,k)+'">'+t('断片对读','断片の対照')+' · '+x[3]+'　'+(k+1)+'</a>').join('')+'</div>'
 }
 if(local&&r.side?.length&&!r.reclassified)html+='<div class="section"><small>'+t('题签与旁笔','題と書き添え')+'</small><div class="related">'+r.side.map(([pg,bb,txt,key],k)=>'<a class="marginal" href="'+at('side'+k)+'"><img src="images/'+key+'" alt="">'+esc(txt||t('原题','原題'))+' · '+pg+'</a>').join('')+'</div></div>';
 if(r.reclassified)html+='<div class="section"><small>'+t('原页辨读','原頁の読解')+'</small><div class="related">'+Object.entries(r.reclassified).map(([n,[,pg,z,j]])=>'<a class="amend" href="'+href({plate:r.id,part:n})+'">'+esc(t(z,j))+' · '+pg+'</a>').join('')+'</div>';
 if(!local&&!witness&&readings[r.id])html+='<p class="note">'+esc(t(...readings[r.id]))+'</p>';
 if(local&&r.old)html+='<div class="related"><a href="../index.html#loc='+r.old+'~0">'+t('原库细读','既存の図版を開く')+'</a></div>';
 if(!local&&r.pgs?.length)html+='<div class="related">'+r.pgs.filter(z=>z!==r.p&&z!==p).map(z=>full(r.v,z)).join('')+'</div>';
 if(local&&r.ext&&r.groups)html+='<div class="section"><small>'+t('目录对照','目録との対照')+'</small><p class="note">'+t('目录题作「天剛大聖符」，仅分列「剛」十三笔与「大」三笔。','目録の題は「天剛大聖符」。「剛」の十三画と「大」の三画のみを個別に収録している。')+'</p><a class="source" href="'+esc(r.ext[1])+'" target="_blank" rel="noreferrer">'+esc(r.ext[0])+' ↗</a></div>';
 else if(local&&r.ext)html+='<div class="section"><small>'+t('目录对照','目録との対照')+'</small><p class="note">'+esc(r.ext[2])+'　'+esc(ja?measureLabel(r.ext[4]):r.ext[4])+'<br>'+t('目录分列 '+r.ext[3]+' 条，原书合读 '+r.ext[5]+' 处。','目録は '+r.ext[3]+' 項目。分割された図を合わせると原本は '+r.ext[5]+' 箇所。')+'</p><a class="source" href="'+esc(r.ext[1])+'" target="_blank" rel="noreferrer">'+esc(r.ext[0])+' ↗</a></div>';
 if(local&&r.cite)html+='<div class="section"><small>'+t('目录对照','目録との対照')+'</small><p>'+esc(r.cite[1])+'</p><a class="source" href="'+esc(r.cite[2])+'" target="_blank" rel="noreferrer">'+esc(r.cite[0])+' · '+esc(ja?measureLabel(r.cite[3]):r.cite[3])+' ↗</a></div>';
 if(r.bundle)html+='<div class="related"><a href="'+href({q:r.bundle,book:shelf(r),tab:'plate'})+'">'+esc(r.bundle)+' · '+t('全组','一覧')+'</a></div>';
 if(r.t.startsWith('三十六天符·'))html+='<div class="related"><a href="'+href({q:'三十六天符',book:shelf(r),tab:'plate'})+'">'+t('三十六天符全组','三十六天符の一覧')+'</a></div>';
 const alts=r.rel.filter(([id])=>!r.collations?.[partKey(r,i)]?.some(c=>c[0]===id)).filter(([id])=>!['S10-404-406d2c','S31-150-69befc'].includes(r.id)||!r.opposite?.[partKey(r,i)]?.some(e=>e[0]===id));
 if(other)for(let basis of new Set(alts.map(v=>v[1])))html+='<div class="section"><small>'+crossLabel(basis)+'</small><div class="related">'+alts.filter(v=>v[1]===basis).map(([id])=>{const v=table.get(id);return '<a href="'+target(v)+'">'+esc(v.t)+' · '+esc(sv(v))+'</a>'}).join('')+'</div></div>';
 if(u){
  const uses=platesByCut.get(u[8]||u[0]).filter(a=>a.r!==r||a.i!==i);
  if(uses.length)html+='<div class="section"><small>'+t('此分图另见','分図の別掲箇所')+'</small><div class="related">'+uses.map(a=>'<a href="'+target(a.r,a.i)+'">'+esc(a.r.t)+' · '+(a.i+1)+'</a>').join('')+'</div></div>';
 }
 if(!local&&r.v===29&&r.p===146&&r.t==='天關七煞符')html+='<p class="note" data-tian>'+t('上栏右列六图，左列一图。中栏称「右七符」，另题「天關七煞聚形疊篆」。'+(i===6?'第七图与合图右下的横画难以逐笔对合，位置待核。':'前六图按笔画推定位置。原书未逐图指明。'),'上段右列の六図と左列の一図を、中段で「右七符」と呼ぶ。続く図の題は「天關七煞聚形疊篆」。'+(i===6?'第七図の横画は聚形符の右下と対応が取れず、位置は未詳。':'六図の位置は筆画からの推定で、原書に個別の指示はない。'))+'</p>';
 const checkedCaption=[["S26-823-be0aea@7","S32-076-a0b1f6@5","《燈撚符》和《陽符》从「一轉六神藏」到「三轉動魁罡」同文。前者接「四轉霹靂發」，后者接「四轉河魁」。前者旋线末端向左，后者小旋纹有中竖向下伸出。","「燈撚符」と「陽符」は「一轉六神藏」から「三轉動魁罡」までが一致する。続きは前者が「四轉霹靂發」、後者が「四轉河魁」。前者では渦の端が左へ伸び、後者の小さな渦では中央の縦線が下へ突き出る。"], ["S32-068-887694@11", "S10-617-28012d@5", "第32册第67页的「二十八宿」层层叠横，左下拖出一笔。第10册第617页的图笔画交叉，向两侧回环。两处都提到二十八宿，不能互推在聚形中的位置。", "第32冊67頁の「二十八宿」は横画が重なり、左下に一画が伸びる。第10冊617頁では線が交差し、左右に輪を描く。どちらにも二十八宿とあるが、一方の位置を他方の聚形符に当てはめることはできない。"], ["S30-394-b186a6@9", "S26-887-4d9f2a@15", "第30册「遠捉符」以折线连七点。「貪巨祿文廉武破」列在「陽日」下，另列「陰日」。第26册「火鈴符」为回环曲笔，七字在左列。此处只对读两图共有的七字。", "第30冊の「遠捉符」では折れ線が七点を結ぶ。「貪巨祿文廉武破」は「陽日」の下にあり、「陰日」は別に記される。第26冊の「火鈴符」では線が輪を描き、七字は左の列にある。ここでは両図に共通する七字を対照する。"], ["S10-635-8147d0@4", "S32-068-e9f4ca@3", "第10册「氣字治病符」的横画中段有缺墨。「開天門」旁另有一字，待考。第32册「大火鈴符」在「開天門」上方画一竖，向右折出。两图的折角有别。", "第10冊の「氣字治病符」では横画の途中に墨のかすれがある。「開天門」のそばにもう一字あるが、判読できない。第32冊の「大火鈴符」では「開天門」の上に縦画があり、下端で右へ折れる。"]].find(x=>x.slice(0,2).includes(r.id+'@'+partKey(r,i)));
 if(checkedCaption){
   const id=r.id+'@'+partKey(r,i),[key,n]=checkedCaption[id===checkedCaption[0]?1:0].split('@'),otherRow=table.get(key);
   const otherPart=otherRow.partIds?otherRow.partIds.indexOf(+n):+n-1;
   const j=same.findIndex(hit=>hit.row===otherRow&&hit.j===otherPart);
   if(j>=0)same.splice(j,1);
   html+='<div class="section" data-collation><small>'+t('异书附文对读','別書の注記と対照')+'</small><p class="note">'+esc(t(checkedCaption[2],checkedCaption[3]))+'</p><div class="related"><a href="'+target(otherRow,otherPart)+'">'+esc(otherRow.t)+' · '+t('分图 ','分図 ')+n+'</a></div></div>';
 }

 const pairs=r.collations?.[partKey(r,i)]||[];
 if(pairs.length){
   html+='<section class="section" data-pairs><small>'+t('分图异同','分図の比較')+'</small>';
   for(const [k,n,z,j] of pairs){
    const x=table.get(k),q=x.partIds?x.partIds.indexOf(n):n-1;
    const dup=same.findIndex(hit=>hit.row===x&&hit.j===q);if(dup>=0)same.splice(dup,1);
    html+='<p class="note">'+esc(t(z,j))+'</p><div class="related"><a href="'+target(x,q)+'">'+esc(x.t)+' · '+esc(x.j)+' · '+t('分图 ','分図 ')+(q+1)+'</a></div>';
   }
   html+='</section>';
 }
 if((r.id==='S26-831-dcf2b2'&&partKey(r,i)===5)||r.id==='S26-831-8bf6aa'){
   const front=r.id==='S26-831-dcf2b2',to=front?'S26-831-8bf6aa':'S26-831-dcf2b2';
   html+='<section class="section" data-change><small>'+t('符手改字','手の文字の異同')+'</small><p class="note">'+t('后符原注「此符散形與前同但符手上改勅字作火急二字」。「火急」在手上，原页未另列分图。','後符には「此符散形與前同但符手上改勅字作火急二字」とある。手に記された「火急」の分図は別に掲げられていない。')+'</p><div class="related"><a href="'+target(table.get(to),front?0:4)+'">'+esc(table.get(to).t)+' · '+(front?'火急':'勅')+'</a>'+(local?'<a href="'+href({plate:'S26-831-8bf6aa',part:front?1:partKey(r,i),source:'side1'})+'">'+t('原页 · 火急','原頁・火急')+'</a>':'')+'</div></section>';
 }
 const partners=r.opposite?.[partKey(r,i)]||[];
 if(partners.length&&((r.v===3&&r.p===622&&r.t.startsWith('七月誦經')&&partKey(r,i)==3)||(r.id==='S30-871-aa3239'&&partKey(r,i)==4)))html+='<p class="note">'+t('「五行回旋」在第 3 册第三图写作夹有小字的长折，在第 30 册第四图写作三层交叉。两处附文相同，图形有别。','「五行回旋」の図は、第3冊の第三図では小字を挟む長い折り返し、第30冊の第四図では三段の交差を示す。傍注は同じだが、形は異なる。')+'</p>';if(partners.length&&((r.v===3&&r.p===622&&r.t.startsWith('十月誦經'))||r.id==='S30-871-5529c2')&&[2,3].includes(+partKey(r,i)))html+='<p class="note">'+t('分叉的点列在第 3 册附「神變帝臺」，在第 30 册附「明炁九衢」。下方链接按附文对读，图形各异。','下で枝分かれする点列に、第3冊では「神變帝臺」、第30冊では「明炁九衢」とある。以下は形の異なる分図を傍注に沿って対照したもの。')+'</p>';if(partners.length)html+='<div class="section"><small>'+t('同题异书 · 分图对读','同題の別書 · 分図の対照')+'</small><div class="related">'+partners.map(([k,l])=>{const x=table.get(k),j=x.partIds?x.partIds.indexOf(l):l-1;return '<a class="partner" href="'+target(x,j)+'">'+esc(sv(x))+'<br>'+esc(x.u[j][2]||x.u[j][1])+'　'+t('分图 ','分図 ')+(j+1)+'</a>'}).join('')+'</div></div>';
 if(same.length)html+='<div class="section"><small>'+t('附文同文','同文の傍注')+' · '+esc(w)+'</small><div class="related">'+same.map(({row:x,j})=>'<a href="'+target(x,j)+'">'+esc(x.t)+' · '+x.p+(same.some(h=>h.row===x&&h.j!==j)?t(' · 分图 ',' · 分図 ')+(j+1):'')+'</a>').join('')+'</div></div>';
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
