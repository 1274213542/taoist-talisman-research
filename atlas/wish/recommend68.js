/* Codex · 2026-12-29. All text processing stays in this tab. */
(()=>{
 const src=window.wishImages, ids=new Map(Object.keys(src).map(n=>[src[n].id,+n]));
 window.wishArt=async n=>src[n].publicImage[0];
 const {categories,rows,owner,vectors}=window.routes68,lex=window.wishIntent;
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'').replace(/(?:小人书|小人書|小人国|小人物|小人儿)/g,'')
   .replace(/[^,，。!？、]*(?:ではなく|じゃなくて|でなくて|わけじゃない|わけではな)/g,'')
   .replace(/(?:不是(?:想|要|求)?|不求|并非|无需|不想要|不想(?:去|再)?(?=求职|工作|升职|发财|求财|考试|找工作|读书|结婚|恋爱|转职|攒钱))[^,，。；、!？]*?(?=只想|只求|而是|但是|希望|[，,。；、!？]|$)/g,'')
   .replace(/(?:已经|もう)[^。；，,]{0,9}(?:卒業しました|毕业了|考完了|面试完了|上岸了)/g,'');
 const cues=[
 [0,/考上|考试|录取|受験|考研|考过|上岸|考入/],[1,/答辩|学业|背过|强记|忘词|记不住|忘光|全忘|忘了词|想不起|记牢|記憶/],[2,/简历|履历|投了.{0,4}家|工作机会|面试|面接|内定|录用|转正|求职|找.{0,4}工作|工作.{0,4}着落|就活|求職|offer/],
 [3,/老板.{0,5}赏识|上司.{0,5}赏识|升职|晋升|加薪|涨薪|昇進/],[4,/去小人|防小人|背地|穿小鞋|背后.{0,5}(?:说|编|搞|害|议论)|造谣|背刺|坏话|坏心|挑拨|排挤|使绊|抢功|甩锅|陰口|悪口/],
 [5,/和好|和睦|家和|吵架|冷战|闹矛盾|仲直り|争吵/],[6,/官司|诉讼|纠纷|讲理|公道/],[8,/盗贼|小偷|防盗|入室|偷走|失窃|进贼/],
 [9,/生意|商売|财源|店铺|开张|客源|订单|开店/],[10,/存钱|积蓄|存款|破财|攒下/],[11,/梦见|做梦|失眠|睡|好眠|入眠|噩梦|恶梦|驚醒|梦魇|眠れ|悪夢|嫌な夢|怖い夢|悪い夢|よく眠|ぐっすり/],
 [12,/惊恐|慌张|心慌|惊惧|焦虑/],[13,/离别|悲伤|心碎|失恋|流泪|思念/],[14,/迷茫|迷惘|拿不定|做决定|犹豫/],
 [15,/迁居|搬家|搬进|搬到|乔迁|入宅|引っ?越|引越|住进新/],[16,/出行|旅途|出差|远行|遠行|出远门|帰省|出门|在路上|一路|抵达|旅の|旅行|旅立ち/],[17,/护身|随身|護身|带在身上|锦囊/],
 [18,/邪祟|驱邪|辟邪|驱魔|祛邪|驱鬼|魔よけ/],[19,/火灾|失火|着火|防火|火事|火災/],[20,/雷电|打雷|雷雨|風雷|落雷/],
 [21,/长寿|健康|长命|安康|康宁|少生病|健康|長寿/],[22,/怀孕|怀上|想要.{0,2}(?:宝宝|孩子)|安胎|求子|妊娠|子宝/],[23,/分娩|顺产|安产|生产顺利|生产平安|安産/],[24,/宝宝|孩子|子供|子ども/],
 [25,/求雨|祈雨|旱|盼雨|下场雨|雨乞/],[26,/放晴|晴天|天晴|雨停|停雨|晴れ/],[27,/庄稼|收成|丰收|作物|豊作/],[28,/养蚕|蚕室|蚕茧|蠶/],
 [29,/牲畜|六畜|鸡鸭|牛羊|家畜/],[30,/蚊|老鼠|虫害|鼠患/],[31,/本命年|太岁|太歲/],[32,/天下太平|世界和平|停战|战乱|平和/],[33,/水井|井水|井沸|锅灶/],
 [34,/动土|开工建房|方位|地基/],[35,/解厄|霉运|倒霉|消灾|灾厄/],[36,/怪事|异象|怪声/],[37,/疫病|传染|瘟疫/],[38,/病痛|生病|腹痛|头痛|发热|腰痛|背痛|肚子疼|胃疼|胃痛|頭痛/],[39,/丧事|葬礼|丧礼|安葬/]
 ];
 const context=q=>{
  let out=cues.filter(([i,re])=>re.test(q)).map(e=>e[0]);
  if(/大学|考研|入学|受験|入試|第一志愿|学校|志望校/.test(q)&&/面试|面接|合格|复试|考上|入学|受か|上岸/.test(q))out=[0,...out.filter(i=>i!==2)];
  if(/(?:不|别|不要|別|免得|不再|别再|别又|やんで|止んで).{0,4}下雨|雨.{0,3}(?:停|止|やんで|止んで)|放晴/.test(q))out=[26,...out.filter(i=>i!==25)];
  if(/家人|家里|平安|安康|爸妈|父母|家族|家内/.test(q)&&!out.length)out=[7];
  return [...new Set(out)]
 };
 function rank(q,v){
  if(!q)return [];
  const sim=rows.map(()=>[]),prior=lex.analyze(q);
  if(v)vectors.forEach((sample,i)=>{let sum=0;for(let j=0;j<512;j++)sum+=sample[j]*v[j];sim[owner[i]].push(sum/32767)});
  const sharp=context(q);
  let z=rows.map(r=>{
   let hits=r.terms.filter(k=>q.includes(k)).length,rule=prior.find(i=>i.id===r.id);
   let [best=0,second=0]=sim[r.id].sort((a,b)=>b-a);
   let semantic=.82*best+.18*second, weight=sharp.includes(r.id)?1.1:0;
   if(r.id===25&&sharp.includes(26))weight-=2.4;
   if(r.id===7&&sharp.length&&!sharp.includes(7))weight-=.8;
   if(r.id===24&&sharp.some(i=>[0,1,11,21,22,23,37,38].includes(i)))weight-=1.4;
   if(r.id===3&&sharp.includes(2)&&!/升职|升迁|加薪/.test(q))weight-=1.2;
   if(r.id===2&&sharp.includes(0)&&!sharp.includes(2))weight-=1.5;
   if(r.id===38&&q.includes('少生病'))weight-=2;
   if(r.id===4&&/别人的错|别人犯|被冤枉|抢功|背黑锅|替罪羊|背锅/.test(q))weight+=1;
   if(r.id===4&&/小人|穿小鞋|背刺|坏话|抢功|造谣|排挤|扣在.{0,3}头上|背.{0,1}黑锅/.test(q))weight+=1.6;
   const active=hits>0||weight>0||!!rule&&rule.score>=1.45;
   const score=(semantic-.43)*7+weight+Math.min(.85,hits*.6)+(rule?Math.min(.74,.15*rule.score):0);
   return {...r,semantic,score:active?Math.max(score,1.46):score,active}
  }).sort((a,b)=>b.score-a.score);
  const parts=q.split(/也希望|同时希望|还想|并且|另外还|也想|也要|同时|还希望|また、|そして|したいし|[，,。](?=想|希望|愿|也|还)/).filter(Boolean);
  if(parts.length>1){
   let separate=parts.map(part=>context(part)[0]??lex.analyze(part)[0]?.id).filter(id=>id!=null);
   if(new Set(separate).size>1&&!separate.every(i=>i===7||i===15)){const x=z.filter(r=>separate.includes(r.id));x.dual=true;return x}
  }
  z=z.filter(r=>r.active||r.semantic>=.575);
  if(!z.length||!z[0].active&&z[0].semantic<.635)return [];
  z.sure=z[0].active||z.length===1||z[0].semantic>=.655&&z[0].semantic-z[1].semantic>=.029;
  if(!z.sure&&z.length>1){z=z.slice(0,2);z.dual=true}
  return z
 }
 let last='',stored=[],ticket=0,meaning=null;
 const ranked=new Map;
 function compareDescriptions(v){
  if(!v)return null;
  return window.glosses68.map(meaning=>{let sum=0;for(let i=0;i<512;i++)sum+=meaning[i]*v[i];return sum/32767})
 }
 // Reorder only in the approved subject. Vectors cannot introduce new uses.
 function byMeaning(row,q){
  if(last!==q||!meaning||/[ぁ-んァ-ン]/.test(q))return row.ids;
  if(ranked.has(row.id))return ranked.get(row.id);
  const score=(n,i)=>{
   const p=src[n],cos=meaning[p.meaning],authority={one:.082,group:.059,part:.025,section:0}[p.scope];
   return cos+authority+(.06/(1+i*.73))-(p.topics[0]===row.id?0:.016)
  };
  let items=row.ids.map((n,i)=>({n,score:score(n,i)})).sort((a,b)=>b.score-a.score);
  // Give distinct meanings the front positions, keeping every source variant accessible.
  const seen=new Set(),front=[],rest=[];
  for(const {n} of items){const m=src[n].meaning;(seen.has(m)?rest:front).push(n);seen.add(m)}
  const order=front.concat(rest);ranked.set(row.id,order);return order
 }
 window.matchWish68=async s=>{
  const q=norm(s),turn=++ticket;
  let v;
  if(q)try{[v]=await Promise.race([localSemantic68.embed([q]),new Promise((_,no)=>setTimeout(()=>no(Error('timeout')),7500))])}catch{}
  const result=rank(q,v);if(turn===ticket){last=q;stored=result;meaning=compareDescriptions(v);ranked.clear()}
  document.body.dataset.inference=v?'local':'lexical';return result
 };
 const analyze=s=>norm(s)===last?stored:rank(norm(s));
 const pins=[
  [0,/考|录取|入试|上岸/,'DZ10-06-p23-4'],[1,/记|忘|背|学|忆|复习|想不起/,'DZ10-06-p23-4'],
  [2,/工作|求职|履历|面试|投|聘|转正|简历|内定|面接|就活|offer/,'DZ16-06-p55-4'],
  [4,/小人|背|黑锅|坏话|是非|流言|甩锅|排挤|穿小鞋|パワハラ/,4],
  [7,/新居|安宅|门|家里|新家/,'DZ16-04-p12-3'],
  [15,/搬|乔迁|新居|迁居|移徙|新房|入住/,'DZ16-04-p21-2'],
  [23,/生孩子|分娩|临盆|顺产|安产/,'d178'],[24,/小孩|宝宝|孩子|子供/,'DZ16-05-p42-3'],
  [25,/雨|旱/,'d97rain'],
  [16,/山|徒步|登山/,'DZ10-03-p24-1'],[16,/出差|远行|出行|旅行|旅途|远门/,'DZ02-07-p15-1'],
  [28,/蚕室/,'DZ16-04-p36-2'],
  [3,/上司|老板|见领导/,'DZ16-06-p57-2'],[3,/协议|协作|合作|项目/,'DZ16-06-p57-3'],[3,/升职|晋升|升迁/,24],
  [5,/夫妻|两口子|妻子|夫妇|伴侣|夫婦/,56],[6,/官司|诉讼|裁判/,55],[11,/夜卧|失眠|翻来覆去|睡不着|眠れ|熬到|睁着|天亮|入眠|睡着|好好睡|半夜|凌晨|一觉|ぐっすり|安睡|好眠/,'DZ16-06-p25-2'],[11,/噩梦|恶梦|梦见|悪夢|嫌な夢|怖い夢|悪い夢/,'DZ16-06-p21-4'],
  [12,/惊吓|吓到/,'DZ16-06-p16-3'],[17,/袋|锦囊/,'DZ16-05-p51-3'],[18,/睡|床|牀/,'DZ16-06-p08-2'],[19,/门/,'DZ16-04-p24-2'],
  [28,/佩|随身/,'DZ16-04-p36-3'],[32,/和平|太平|战乱/,'DZ10-07-p21-1'],[33,/井/,'DZ16-05-p05-2']
 ];
 function suggest(id,s){
  const r=rows[id],q=norm(s);
  let front=pins.find(([i,re])=>id===i&&re.test(q))?.[2];
  if(typeof front==='string')front=ids.get(front);
  if(id===38){
   if(!front)front=ids.get('snake223');
   const fam=[[/头痛|头疼|頭痛/,'頭痛'],[/腹痛|肚子痛|肚子疼/,'腹痛'],[/胃痛|胃疼/,'胃痛'],[/发热|寒热/,'寒熱'],[/腰痛/,'腰痛'],[/背痛/,'背痛'],[/瘧|疟/,'瘧'],[/温病/,'溫病'],[/伤寒/,'傷寒'],[/下痢|腹泻/,'下痢']].find(([re])=>re.test(q));
   if(fam){const exact=r.ids.filter(n=>src[n].name.includes(fam[1]));if(exact.length)return {...r,ids:exact,reason:r.label}}
  }
  const order=byMeaning(r,q),list=order.includes(front)?[front,...order.filter(n=>n!==front)]:order;
  list.sort((a,b)=>Number(!!src[b].publicImage)-Number(!!src[a].publicImage));return {...r,ids:list,reason:r.label}
 }
 window.wishIntent={rows,categories,suggest,analyze};
})();

