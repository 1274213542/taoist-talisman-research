/* Codex · 2026-12-30 · Editorial breaks for the two published languages.
   The visitor's text remains text. It is measured and reflowed here on the device. */
(()=>{
 const verses=[
 '試験で、|覚えたことを|すらすら|思い出せますように。',
 '日々の学びが|実を結びますように。',
 '希望する仕事に|就けますように。',
 'あなたの力が|認められますように。',
 '心ない言葉に|悩まされずに|すみますように。',
 '大切な人と|笑顔で|過ごせますように。',
 '争いが早く|収まりますように。',
 '帰るたびに、|温かな明かりが|迎えてくれますように。',
 '大切なものが、|いつもそばに|ありますように。',
 'これまでの苦労が|報われますように。',
 '大切な蓄えが、|明日の支えに|なりますように。',
 '朝までぐっすり|眠れますように。',
 '心が少しずつ|落ち着きますように。',
 'あの人を思う心が、|そっと|安らぎますように。',
 '心の迷いが|晴れますように。',
 '新しい住まいで|穏やかな朝を|迎えられますように。',
 '旅を終え、|無事に|帰れますように。',
 '行く先々で|無事に|過ごせますように。',
 '心身ともに|穏やかに|過ごせますように。',
 '温かな明かりのもと、|家族が無事に|過ごせますように。',
 '嵐が過ぎたあとも、|家が無事で|ありますように。',
 '大切な人と|健やかに|過ごせますように。',
 '待ち望んだ知らせが|届きますように。',
 '母子ともに健やかに、|喜びの日を|迎えられますように。',
 '健やかに|育ちますように。',
 '乾いた大地に|恵みの雨が|降りますように。',
 '長雨がやみ、|日が差しますように。',
 '豊かな実りに|恵まれますように。',
 '春の蚕が、|たくさんの繭を|作りますように。',
 '家畜が健やかに|育ちますように。',
 '家に静けさが|戻りますように。',
 '一年を無事に|過ごせますように。',
 'どの家にも|穏やかな日々が|続きますように。',
 '明日もいつもどおり|食卓を|囲めますように。',
 '工事が無事に終わり、|末永く安心して|暮らせますように。',
 '困難を無事に|乗り越えられますように。',
 '家に安らぎが|戻りますように。',
 'お互い元気で、|近いうちに|また会えますように。',
 '痛みが少しずつ和らぎ、|穏やかな日々が|戻りますように。',
 '故人が安らかに眠り、|残された人の心も|穏やかに|なりますように。',
 '願いが|届きますように。',
 '願いが少しずつ|叶いますように。'
 ];
 const editorial=new Map(verses.map(line=>[line.replaceAll('|',''),line.split('|')]));
 const closing=/^[、，。．！？：；％々,.;:!?\u300d』】）》〉）〕］…’”ぁぃぅぇぉっゅょゃァィゥェォッャュョー]/u;
 const opening=/[(（【「『〈《［“‘]$/u;
 const records=new WeakMap();
 const count=s=>(s.match(/[\p{L}\p{N}\p{Extended_Pictographic}]/gu)||[]).length;
 const segmenters=new Map();
 function split(el,text,lang){
  const available=el.clientWidth;
  if(!available||!text){el.textContent=text;return}
  const font=parseFloat(getComputedStyle(el).fontSize),space=available-.8;
  const probe=document.createElement('span');
  probe.style.cssText='white-space:pre;position:absolute;visibility:hidden;display:inline-block;max-width:none;letter-spacing:inherit;font:inherit;font-kerning:inherit;overflow:visible';
  probe.textContent=text;el.replaceChildren(probe);
  const range=document.createRange(),leaf=probe.firstChild;
  function width(i,j){
   while(i<j&&/\s/u.test(text[i]))i++;
   while(j>i&&/\s/u.test(text[j-1]))j--;
   range.setStart(leaf,i);range.setEnd(leaf,j);return range.getBoundingClientRect().width
  }
  // Budget for hanging punctuation before deciding whether a line fits.
  function fits(i,j,w){
   const end=text.slice(i,j).trimEnd();
   if(!/[，。、！？；：.,?!;:]$/u.test(end))return w<=space;
   const k=i+end.length;
   return w+width(k-1,k)+(parseFloat(getComputedStyle(el).letterSpacing)||0)<=space
  }
  const asian=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text);
  const japanese=lang==='ja'||/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text);
  const parts=editorial.get(text);
  const cn=!parts&&text.includes('，');
  const display=lines=>{
    const rows=lines.map(line=>{const row=document.createElement('span');row.textContent=line;
     row.style.cssText='display:block;overflow-wrap:anywhere;word-break:normal;line-break:strict;text-wrap:balance';return row});
    el.replaceChildren(...rows)
  };
  if(el.matches('#blessing h2')&&fits(0,text.length,width(0,text.length))){el.textContent=text;return}
  if(cn){
    const chunks=text.match(/[^，]+，?/gu)||[];
    let i=0;
    if(chunks.length>1&&chunks.join('')===text&&chunks.every(v=>count(v)>2&&fits(i,i+v.length,width(i,i+=v.length))))return display(chunks)
  }
  if(fits(0,text.length,width(0,text.length))){el.textContent=text;return}
  const costs=new Map([[0,0],[text.length,0]]);
  const mark=(k,c)=>{
   if(k<=0||k>=text.length||closing.test(text.slice(k).trimStart())||opening.test(text.slice(0,k).trimEnd()))return;
   costs.set(k,Math.min(costs.get(k)??Infinity,c))
  };
  if(parts){let k=0;for(const v of parts)mark(k+=v.length,.08)}
  const locale=!asian?'en':japanese?'ja':'zh';
  if(Intl.Segmenter){
   if(!segmenters.has(locale))segmenters.set(locale,new Intl.Segmenter(locale,{granularity:'word'}));
   for(const z of segmenters.get(locale).segment(text)){
    if(!asian||/^\s+$/.test(z.segment))continue;
    const right=text.slice(z.index);
    if(/^(?:の|は|を|が|に|も|へ|で|と|や|から|まで|ます|よう|れる|する|させ|て|いま|です|たら|的|了|着|过|们|得|地)/u.test(right))continue;
    mark(z.index,parts?14:1.8)
   }
  }
  for(const a of text.matchAll(/[，、。！？；,;.!?]\s*|\s+|[与和并也]/gu)){
   const k=a.index+a[0].length;
   if(/^[与和并也]/.test(a[0])){mark(a.index,parts?16:.78);continue}
   const strong=a[0].trim();
   const before=text.slice(0,k).trimEnd(),after=text.slice(k);
   if(!strong&&/\b(a|an|the|to|in|of|on|my|your|our|and|or|with|for|at|from)$/i.test(before))continue;
   mark(k,strong?0:/^(and|or|but|with|for|when|to|so|that|in)\b/i.test(after)?.24:1)
  }
  // Emergency boundaries are available only for CJK and still respect kinsoku.
  if(asian)for(const m of text.matchAll(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu))mark(m.index,parts?40:11);
  const ends=[...costs.keys()].sort((a,b)=>a-b);
  const best=[{score:0,lines:[]}];
  for(let j=1;j<ends.length;j++){
   const k=ends[j];
   for(let i=j-1;i>=0;i--){
    const a=ends[i],px=width(a,k);
    if(px>space)break;
    if(!best[i]||px<font*.4||!fits(a,k,px))continue;
    const line=text.slice(a,k),final=k===text.length;
    let fee=costs.get(k)+3.5+7*(1-px/space)**2;
    if(cn&&line.trimEnd().slice(0,-1).includes('，'))fee+=14;
    if(count(line)<3)fee+=final?150:28;
    if(!final&&/[，、]\s*$/.test(line))fee-=1.35;
    if(!final&&japanese&&/^[がはをも、のにへとてや]|^(?:ます|ように)/u.test(text.slice(k)))fee+=18;
    if(final&&best[i].last>px)fee+=2.5*(best[i].last-px)/space;
    const score=best[i].score+fee;
    if(!best[j]||best[j].score>score)best[j]={score,lines:[...best[i].lines,line],last:px}
   }
  }
  if(best[ends.length-1])return display(best[ends.length-1].lines);
  el.textContent=text;el.style.overflowWrap='anywhere';el.style.textWrap='balance'
 }
 function reflow(el,force){
   const r=records.get(el);if(!r||!el.isConnected)return;
   const key=[el.clientWidth,getComputedStyle(el).fontSize,getComputedStyle(el).letterSpacing].join(':');
   if(!force&&key===r.key)return;
   r.key=key;split(el,r.text,r.lang);window.alignAtlasText?.(el)
 }
 const changes=window.ResizeObserver?new ResizeObserver(entries=>entries.forEach(({target})=>reflow(target,false))):null;
 window.wishLines91=(el,text,lang)=>{
   records.set(el,{text:String(text??''),lang});el.style.overflowWrap='anywhere';
   if(el.isConnected)reflow(el,true);else el.textContent=text;
   changes?.observe(el)
 };
 const refresh=()=>document.querySelectorAll('#blessing p,#blessing h2').forEach(el=>reflow(el,true));
 document.fonts?.addEventListener('loadingdone',refresh);
 window.addEventListener('resize',refresh,{passive:true})
})();
