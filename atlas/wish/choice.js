/* Codex · 2026-12-29. Offline recommendation by intent and work. No wish text stored. */
(()=>{
 const {rows,match}=window.wishIntent;
 const rules=[
 [0,/考试|考試|考上|考过|上岸|入试|第一志望|志愿|志望校|大学.{0,8}受か|入学|录取|入試|合格|受験|笔试|考研|過線|不挂科|中榜|一战成硕|过线/,80,'入学与考试','入試合格'],
 [1,/答辩|論文|论文|課題|学业|学業|研究発表|毕业|修論|卒論|开题|奖学金|勉強|学習|成绩|读书/,80,'学业进步','学力向上'],
 [2,/面接|面试|就职|求职|找.{0,4}工作|入职|内定|offer|录用|採用|転職|转职|秋招|春招|实习|就活|拿到.{0,4}工作|找到.{0,3}班上/,24,'求职与录用','就職・内定'],
 [3,/升职|升迁|晋升|提拔|升官|昇進|升職|出世|加薪|涨薪/,24,'职务晋升','昇進'],
 [3,/项目|合作|签约|合约|创业|工作顺|事業|商談|事业|仕事.{0,3}順調|合同|企画/,35,'事业进展','仕事の成功'],
 [4,/小人(?!书|書|儿|国|國|物)|搬弄|背后|背地|排挤|造谣|亂說|传谣|嚼.{0,2}舌|编排|是非|口舌|阴我|悪口|使绊|捅刀|甩锅|被针对|噂|いじめ|坏话|中伤|欺负|穿小鞋|骚扰|刁难|抢功|パワハラ|诋毁/,4,'远离口舌是非','陰口や中傷を避ける'],
 [5,/和睦|和好|家和|仲直り|和解|冷战|重归|交往|恋爱|相处|言い争い|良缘|良縁/,62,'和睦相处','円満な関係'],
 [5,/夫妇|夫婦|夫妻|两口子|伴侣|老公|老婆|妻子|丈夫/,56,'夫妻和睦','夫婦円満'],
 [6,/官司|纠纷|訴訟|诉讼|诉状|开庭|打官司|裁判/,55,'平息纠纷','争いを収める'],
 [6,/刑狱|牢狱|入狱|刑事|刑獄/,44,'刑狱','刑事事件'],
 [7,/平安|平平安安|家宅|安康|爸妈|父母|家人|搬家|新家|新居|家里|入宅|宅舍|引っ?越|家族|家内/,39,'家宅平安','家内安全'],
 [7,/雷电|雷電|落雷|打雷/,49,'远离雷电','雷よけ'],
 [7,/火災|火灾|失火|火事|防火/,11,'防火','火難よけ'],
 [7,/辟邪|驱鬼|邪气|邪祟|厄除|驱邪/,57,'护家','家を守る'],
 [8,/失窃|盗贼|小偷|被偷|防盗|窃贼|盗難|泥棒|丢东西|被盗|进贼/,30,'免于失窃','盗難防止'],
 [9,/发财|赚钱|收入|偏财|财运|攒大钱|暴富|有钱|横财|金運|稼ぎ|儲か|給料|お金持/,37,'招财','金運'],
 [9,/生意|开店|开张|客源|小店|订单|营收|门店|店里|商売|売上|财源|繁盛/,10,'生意与收入','商売と収入'],
 [10,/失财|亏损|亏钱|破财|损财|存款|存钱|攒钱|守财|储蓄|貯金|不.{0,3}漏财|负债|还债/,17,'守住积蓄','蓄えを守る'],
 [11,/安眠|安睡|睡|失眠|眠り|眠れ|寝た|ぐっすり|寝つき|休息|入眠|惊醒/,61,'安稳入睡','安らかな眠り'],
 [11,/噩梦|恶梦|恶夢|惡夢|梦魇|悪夢|怖い夢|吓醒/,23,'远离噩梦','悪夢を遠ざける'],
 [12,/提心吊胆|心静|不安|焦虑|安心|平静|緊張|心慌|惊吓|害怕|惊恐|落ち着|怖い|心神不宁|心安|心配事/,67,'缓解惊惧','心の安らぎ']
 ];
 const normal=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'')
  .replace(/[^,，。!？、]*(?:ではなく|じゃなくて|でなくて|わけじゃない|わけではな|つもりはない|(?<!減ら)したくない)/g,'')
  .replace(/(?:不是|不求|并非|无需|不想要|不想(?:去|再)?(?=求职|工作|升职|发财|求财|考试|找工作|读书|结婚|恋爱|转职|攒钱))[^,，。；、!？]*?(?=只想|只求|而是|但是|希望|[，,。；、!？]|$)/g,'')
  .replace(/小人书|小人書|小人物|小人国|小人國|小人儿/g,'')
  .replace(/(?:已经|もう)[^。；，,]{0,9}(?:卒業しました|毕业了|考完了|面试完了|上岸了)/g,'');
 function analyze(s){
  let q=normal(s);if(!q)return [];
  const hits=rules.filter(([,re])=>re.test(q)),scores=new Map(match(q).filter(r=>r.hit||r.score>=.93).map(r=>[r.id,r.score]));
  for(let [id,re] of hits)scores.set(id,(scores.get(id)||.7)+1.46);
  const boost=(id,n)=>{if(scores.has(id))scores.set(id,scores.get(id)+n)};
  if(/大学|考研|入学|志望|受験|入試|第一志愿|学校/.test(q)&&/复试|面试|面接|合格|考上|入学|第一志望|受か|上岸/.test(q)){boost(0,5);boost(2,-1.8)}
  if(/職場|会社|公司|入职|求职|仕事|秋招|就职/.test(q)&&/面试|offer|面接|内定/.test(q))boost(2,2.2);
  if(/小人|坏话|噂|背后|捅刀|使绊|穿小鞋|口舌|背地/.test(q))boost(4,2.5);
  if(/落雷|打雷|失火|防火|火事|被偷|小偷|盗難|入室|进贼|泥棒|噩梦|悪夢|升职|昇進|晋升/.test(q))for(let id of [3,7,8,11])if(hits.some(h=>h[0]===id&&[24,49,11,30,23].includes(h[2])))boost(id,2.3);
  if(/生意|商売|财源|店铺|开张|客源/.test(q))boost(9,2.1);
  if(/和睦|家庭和|家和|吵架|冷战|仲直り/.test(q))boost(5,2.5);
  if(/签约|晋升|升职|加薪|工作顺利/.test(q))boost(3,1.85);
  if(/平安|安康|家族の無事/.test(q)&&!/睡|眠|吵架|和好/.test(q))boost(7,1);
  let ranked=Array.from(scores,([id,score])=>({...rows[id],score})).filter(r=>r.score>=.92).sort((a,b)=>b.score-a.score);
  // Separate independently stated requests; a mere mention of a setting such as "at work" is not a second wish.
  let parts=q.split(/也希望|同时希望|还想|并且|另外还|也想|并(?=顺利|希望|想)|[，,。](?=想|希望|愿)|また、|そして|したいし|(?:，|,|。|、)(?:也|还|又|并且|跟着)/).filter(Boolean);
  let topics=[...new Set(parts.map(s=>rules.find(([,re])=>re.test(s))?.[0]).filter(n=>n!=null))];
  if(topics.length>1){ranked=ranked.filter(r=>topics.includes(r.id));ranked.dual=true}
  else if(hits.length)ranked.sure=true;
  return ranked
 }
 function suggest(id,s){
  const q=normal(s),row=rows[id],direct=rules.filter(([k,re,n])=>id===k&&re.test(q)&&row.ids.includes(n)).at(-1);
  let list=row.ids.slice();if(direct)list=[direct[2],...list.filter(n=>n!==direct[2])];
  return {...row,ids:list,reason:direct?direct.slice(3):row.label}
 }
 window.wishIntent.analyze=analyze;window.wishIntent.suggest=suggest;
})();
