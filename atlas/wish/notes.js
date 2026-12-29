/* Codex · 2026-12-29 · Examples describe the cited works only. */
(()=>{
 const DZ='https://www.shidianguji.com/zh/book/DZ1220/chapter/';
 const notes=[
 [["《道法會元》记载，祈晴时焚烧符牒。", "『道法會元』には、晴れを祈る儀式で符牒を焼くとあります。"],
 '《道法會元》卷一百二十三','如祈晴，則於城隍社廟中焚符牒',DZ+'1k1uvvmrook6q'],
 [["《上清天心正法》记载，道士用朱色书符，写成后贴在门前。", "『上清天心正法』には、道士が朱で符を書き、戸口に貼る例があります。"],
 '《上清天心正法》卷五','神符六道朱書，貼於門首','https://www.shidianguji.com/zh/book/DZ0566/chapter/1jld5iothuvjn'],
 [["行旅之人随身佩图，祈求一路平安。", "道中の無事を願い、図を身につけた人もいました。"],
 '《岱史》卷一','人或佩之渡江海、入山谷','https://zh.wikisource.org/zh-hant/岱史/卷一'],
 [["将符贴在房门中央，取辟邪之意。", "魔よけのため、戸の中央に符を貼りました。"],
 '《太上元始天尊説北帝伏魔神咒妙經》卷二','貼房門之中','https://catalog.digitalarchives.tw/item/00/85/13/b4.html'],
 [["古人按方位悬符，如乾符悬于西北。", "符は決められた方角に掛けました。乾符なら北西です。"],
 '《洞神八帝元變經》乾符第一','乾上懸之，位在西北','https://zh.wikisource.org/zh-hant/洞神八帝元變經'],
 [["古人将写有符文的铁板投入水中祈雨。", "雨乞いのため、符を書いた鉄板を水に投じました。"],
 '《道法會元》卷一百七十七〈元素元輝府玉冊〉','投符水中','https://ctext.org/wiki.pl?chapter=246957&if=gb'],
 [["道士在发符之前，有时会在符上加盖天锁印。", "道士が符を送り出す前に、天鎖印を押した例があります。"],
 '《道法會元》卷一百六十六','以天鎖印印之，即可發去',DZ+'1k1uvxa8qla1n',['太上老君法印','https://tcmb.culture.tw/zh-tw/detail?id=11000019224&indexCode=MOCCOLLECTIONS']],
 [["古籍记载，将领把六甲阴符装入锦囊随身携带。", "武将が六甲陰符を錦の袋に入れ、持ち歩いた記録があります。"],
 '《太上六壬明鑑符陰經》卷四〈六甲陰符〉','以錦囊盛之，大將隨身','https://zh.wikisource.org/zh-hant/太上六壬明鑑符陰經#六甲陰符']
 ,
 [["古书曾记载将符灰调入水中饮服的做法。仅作历史演示，请勿饮用。","符を焼いた灰を混ぜた「符水（ふすい）」を飲んだ記録があります。実際には飲まないでください。"],
 '《道法會元》卷二百二十二','以符一道燒灰，調水與服',DZ+'1k1uvywrgey2x']
];
 const gesture=[
 [
  "火星沿着笔画上升，在空中迸开。",
  "火の粉が符の線に沿って舞い上がり、空ではじけます。"
 ],
 [
  "指尖顺着符纹向下，朱砂随之显现。",
  "符の線が一画ずつ朱に染まります。"
 ],
 [
  "星光织成系绳，符随之轻轻摆动。",
  "星の光がひもになり、符がそっと揺れます。"
 ],
 [
  "拖到门心，星光会从门缝透出。",
  "符を扉の中央に重ねると、隙間から光が差し込みます。"
 ],
 [
  "轻拨悬符，星尘会顺着摆动的弧线飞出。",
  "符を横に引いて離すと、揺れるたびに星がこぼれます。"
 ],
 [
  "沿水面画一圈，溅起的水珠会化作流星。",
  "水面に円を描くと、水しぶきが流れ星に変わります。"
 ],
 [
  "按住印面，星光沿印纹散开。",
  "朱色の印影が浮かび上がります。"
 ],
 [
  "放入符，拉紧系绳，光沿丝线流动。",
  "符を袋に入れてひもを引くと、糸に沿って光が走ります。"
 ]
,["星尘入水后，向上滑动，抬起杯盏。","星が水に溶けたら、杯を上に動かします。"]
];
 const reading71=[
  ['古人视朱砂的红色为纯阳之色，取其辟邪之意。','朱砂の赤は陽の気を表し、邪気を払うと考えられていました。'],
  ['在灵宝法中，法印是道士依其职分行法的凭证。','霊宝法では、法印は道士が儀礼を執り行う権限を示します。']
 ];
 window.passage70=(n,ja)=>reading71[n===6?1:0][+ja];
 window.text72=(n,ja)=>[notes[n][0][+ja],gesture[n][+ja],ja?notes[n][1].replace('《','『').replace('》','』').replace('卷','巻'):notes[n][1]];
 window.preview72=(n,ja)=>{
  window.riteNote(n,document.querySelector('#methods [data-cmd=m'+n+']').textContent,ja)
 };
 window.riteNote=(n,label,ja)=>{
  const bookTitle=v=>ja?v.replaceAll("《","『").replaceAll("》","』").replace("卷","巻"):v;
  const q=s=>document.querySelector(s),[intro,work,excerpt,url,extra]=notes[n];
  q('#how65 span').textContent=intro[+ja];
  q('#how65 small').textContent=gesture[n][+ja];
  const cite=q('#source .cite');
  const refLabel=q('#source summary span');if(refLabel){refLabel.textContent=(ja?'用例　':'用法举例　')+bookTitle(work);refLabel.closest('summary').setAttribute('aria-label',refLabel.textContent)}
  if(!cite)return;
  cite.querySelector('.methodRef')?.remove();
  const ref=document.createElement('p');ref.className='methodRef';
  ref.append((ja?'用い方の出典　':'动作出处　')+label,document.createElement('br'),'「'+excerpt+'」');
  for(const [title,link] of [[work,url],...(extra?[extra]:[])]){
    const a=document.createElement('a');a.href=link;a.rel='noreferrer noopener';a.target='_blank';a.textContent=bookTitle(title)+' ↗';ref.append(a)
  }
  const archive=document.createElement('div');archive.className='makingSources';
  const title=document.createElement('p');title.textContent=ja?'符の作り方の出典':'制符出处';archive.append(title);
  for(const i of [1,6]){
    const [,book,text,href]=notes[i],link=document.createElement('a');
    link.href=href;link.target='_blank';link.rel='noreferrer noopener';
    link.textContent=(ja?(i===1?'朱書き　':'押印　'):(i===1?'朱书　':'钤印　'))+bookTitle(book)+' ↗';
    const line=document.createElement('p');line.textContent='「'+text+'」';archive.append(link,line)
  }
  const docs=[
   [ja?'『神農本草経百種録』丹砂':'《神農本草經百種錄》丹砂','大赤為天地純陽之色，故足以辟陰邪。','https://zh.wikisource.org/zh-hant/神農本草經百種錄#丹砂'],
   [ja?'『上清霊宝大法』巻十':'《上清靈寶大法》卷十','實本職執法之信記也。','https://www.shidianguji.com/zh/book/DZ1223/chapter/1k1u9c82zxaur']
  ];
  for(const [name,ex,url] of docs){
   const link=document.createElement('a');link.textContent=name+' ↗';link.href=url;link.target='_blank';link.rel='noreferrer noopener';const line=document.createElement('p');line.textContent='「'+ex+'」';archive.append(link,line)
  }
  const note=document.createElement('p');note.style.marginTop='1em';
  const m=window.make70.describe();
  const page='https://upload.wikimedia.org/wikipedia/commons/c/c2/CADAL01046866_正統道藏_正乙部%28飛上%29.pdf#page=';
  const link=document.createElement('a');link.href=page+m.page;link.target='_blank';link.rel='noreferrer noopener';
  link.textContent=m.name+'　'+(ja?'影印本 '+m.page+'頁':'影像 '+m.page)+' '+m.location[+ja]+' ↗';
  note.textContent=ja?'印影は王契真編『上清霊宝大法』巻二十七の図に基づきます。筆順や符と印の組み合わせは画面上の演出です。':'印式取自王契真纂《上清靈寶大法》卷二十七。笔顺及印与符的搭配为动画演示。';
  const caution=document.createElement('p');
  caution.textContent=ja?'同巻の「論用諸印」では、混洞赤文印や八威龍文印などの使用に疑問が投げかけられています。':'同卷〈論用諸印〉对混洞赤文印、八威龙文印等的使用提出了异议。';
  const more=document.createElement('a');more.href=page+155;more.target='_blank';more.rel='noreferrer noopener';more.textContent=(ja?'「論用諸印」を読む':'〈論用諸印〉原文')+' ↗';
  archive.append(note,link,caution,more);cite.replaceChildren(ref,archive)
 }
})();