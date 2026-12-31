/* Codex 2026-12-29 · Top-level atlas links preserve the selected wish on return. */
;(()=>{
 const $=s=>document.querySelector(s),head=$('body>header'),logo=head.querySelector('a'),lang=$('#lang');
 if(!logo||!lang||$('#menu72'))return;
 const options={
 dao:['符书','符書','符书星图','符書の星図'],
 asia:['亚洲','アジア','亚洲星图','アジアの星図'],
 years:['年表','年表'],index:['图录','図録'],map:['地图','地図','世界地图','世界地図'],
 lab:['部件研究','構成要素の研究'],lookup:['搜索','検索'],guide:['部件图例','構成要素の図例'],parts:['部件检索','構成要素の検索'],regions:['亚洲对读','アジアの護符を比べる'],rights:['图源与授权','画像の出典と利用条件'],idle:['星图待机','星図の自動再生']
 };
 const jp=()=>document.documentElement.lang==='ja',t=(a,b)=>jp()?b:a;
 const elem=(tag,id,container)=>{const e=document.createElement(tag);if(id)e.id=id;container.append(e);return e};
 const icon=d=>'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';

 const center=elem('div','primary72',head);center.setAttribute('role','navigation');
 const toolbar=elem('div','toolbar72',head);toolbar.append(lang);
 const dialog=elem('dialog','menu72',document.body),cap=elem('div','cap72',dialog),close=elem('button','',cap);
 const choices=elem('div','choices72',dialog),more=elem('button','more72',dialog),extra=elem('div','extra72',dialog);
 close.innerHTML=icon('M6 6L18 18M18 6L6 18');more.innerHTML='<span></span>'+icon('M5 12H19M12 5V19');
 more.setAttribute('aria-controls',extra.id);extra.hidden=true;more.setAttribute('aria-expanded','false');
 const links=[];
 function item(loc,id,mark=''){
   let a=elem('a','',loc);a.dataset.dest72=id;links.push(a);if(mark)a.innerHTML=mark;return a
 }
 for(let k of ['dao','asia','years','index','map'])item(center,k);
 const search=item(toolbar,'lookup','<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7.25"/><path d="M15.5 15.5 21 21"/></svg>');
 const menu=elem('button','open72',toolbar);menu.innerHTML=icon('M2 8H22M2 16H22');
 menu.setAttribute('aria-controls',dialog.id);menu.setAttribute('aria-haspopup','dialog');menu.setAttribute('aria-expanded','false');
 for(let k of ['dao','asia','years','index','map','lab'])item(choices,k);
 for(let k of ['guide','parts','regions','rights','idle'])item(extra,k);
 const sync=()=>{
  let n=+jp();
  for(let a of links){
   let id=a.dataset.dest72,v=options[id],name=a.parentNode===choices&&v[2+n]||v[n];
   let url=new URL('../universe.html',location.href);url.searchParams.set('sky',document.documentElement.dataset.draft55);url.searchParams.set('v','134');url.searchParams.set('wishRoute72',id);url.searchParams.set('lang72',n?'ja':'zh');a.href=url.href;
   if(a===search)a.setAttribute('aria-label',name);else a.textContent=name
  }
  menu.setAttribute('aria-label',t('打开目录','メニューを開く'));close.setAttribute('aria-label',t('关闭目录','メニューを閉じる'));
  center.setAttribute('aria-label',t('浏览','閲覧'));dialog.setAttribute('aria-label',t('目录','メニュー'));
  more.firstChild.textContent=t('专题与文献','特集と資料')
 };
 function align(){
  const b=$('#words [data-cmd=back]');
  if(b){b.setAttribute('aria-label',t('返回','戻る'));b.className='back';head.querySelector('.back')?.remove();logo.after(b);b.innerHTML=icon('M14.5 5 7.5 12 14.5 19')+'<span>'+t('返回','戻る')+'</span>'}
  else if(document.body.dataset.mode==='start')head.querySelector('.back')?.remove()
 }
 const shut=()=>{if(dialog.open)dialog.close();menu.setAttribute('aria-expanded','false')};
 menu.onclick=()=>{
  if(dialog.open)return;
  extra.hidden=true;more.setAttribute('aria-expanded','false');menu.setAttribute('aria-expanded','true');
  dialog.showModal();dialog.scrollTop=0;close.focus({preventScroll:true})
 };
 close.onclick=shut;
 dialog.onclose=()=>menu.setAttribute('aria-expanded','false');
 dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)shut()}};
 more.onclick=()=>{extra.hidden=!extra.hidden;more.setAttribute('aria-expanded',String(!extra.hidden));if(!extra.hidden)extra.scrollIntoView({block:'nearest'})};
 window.addEventListener('keydown',e=>{if(!dialog.open)return;if(e.key==='Escape'){e.preventDefault();shut()}e.stopImmediatePropagation()},true);
 function remember(){
   try{
    history.replaceState({...history.state,jp72:jp(),picked72:$('#caption')?.dataset.item},'');
   }catch{}
 }
 // Prime only the intended atlas route. Its query string controls navigation.
 let intent100;
 for(const a of links){
   const next=()=>{clearTimeout(intent100);intent100=setTimeout(()=>idle100.pre(a.href),140)};
   for(const evt of ['pointerenter','focus'])a.addEventListener(evt,next);
   for(const evt of ['pointerleave','blur','click'])a.addEventListener(evt,()=>clearTimeout(intent100))
 }
 for(let a of links)a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
   remember();if(dialog.open)shut()
 });
 window.addEventListener('pageshow',()=>{if(dialog.open)shut()});
 window.addEventListener('popstate',()=>{if(dialog.open)shut()},true);
 window.addEventListener('resize',()=>{if(dialog.open&&document.activeElement?.closest('#menu72'))document.activeElement.scrollIntoView({block:'nearest'})});
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-draft55']});
 new MutationObserver(align).observe($('#words'),{childList:true});
 head.id='site72';sync();align();
})();