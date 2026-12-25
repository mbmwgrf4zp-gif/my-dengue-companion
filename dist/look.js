// Fluid volume one question at a time, and result pictures that follow the numbers (owner's decision, 25 Dec 2026).
// Same controls and same calculation as before: this file only shows, hides and draws.
const panel=(()=>{
 let settled=false,open='' // settled: the calculation type was chosen. open: a finished question being changed.
 const text=k=>$(k)?.selectedOptions?.[0]?.text||''
 function stage(){
  const card=$('shortCard');if(!card)return
  if(!shortMode||tab!==1){card.removeAttribute('data-ask');return}
  const context=n('purpose'),hourly=context===1||context===4 // These two use hourly rates only; the calculator refuses a bolus.
  if(!(context>0)){settled=false;open=''}
  const known=hourly||settled||n('rate')>0||n('dur')>0||n('mode')===1
  const ask=!(context>0)||open==='purpose'?'purpose':!known||open==='mode'?'mode':'amount'
  card.dataset.ask=ask
  let bar=$('askBar');if(!bar){bar=document.createElement('div');bar.id='askBar';$('shortFields').before(bar)}
  const chip=(k,t)=>'<button type="button" onclick="panel.change(\''+k+'\')">'+t+'<small>Change</small></button>'
  const html=(context>0&&ask!=='purpose'?chip('purpose',text('purpose')):'')+(ask==='amount'?hourly?'':chip('mode',text('mode')):'')
  if(bar.dataset.html!==html){bar.dataset.html=html;bar.innerHTML=html}
  for(const [k,x] of [['purpose','purpose'],['mode','mode']])$(k)?.closest('.qtSelect')?.toggleAttribute('data-now',ask===x)
 }
 function change(k){open=k;stage();$(k)?.closest('.qtSelect')?.querySelector('[aria-pressed=true]')?.focus()}
 // A tap on the choice that is already selected counts as an answer too.
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('#shortCard[data-ask] .qtSelect button');if(!b)return
  const k=b.closest('.qtSelect').querySelector('select').id
  if(k==='purpose'){if(open!=='purpose'||b.dataset.value!=='0')open='';if(!(n('rate')>0))settled=false}
  if(k==='mode'){settled=true;open=''}
  stage()
 })
 const draw=shortDraw;shortDraw=function(...a){draw(...a);stage()}

 // ---- pictures ---- Shape only. No picture says normal or abnormal.
 const lv=(id,x,y,w,h,fill)=>'<rect class="lv" data-lv="'+id+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>'
 const clip=(id,d)=>'<clipPath id="'+id+'"><path d="'+d+'"/></clipPath>'
 const svg=x=>'<svg viewBox="0 0 80 96">'+x+'</svg>',line='stroke="#e4f1f8" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none"'
 const jug='M8 6H72L64 90H16Z',bag='M12 14Q12 6 20 6H60Q68 6 68 14V72Q68 82 58 82H22Q12 82 12 72Z',tube=x=>'M'+x+' 6V78Q'+x+' 88 '+(x+10)+' 88T'+(x+20)+' 78V6Z'
 const pics={
  urine:svg('<defs>'+clip('pj',jug)+'</defs><path d="'+jug+'" fill="#08161f"/><g clip-path="url(#pj)">'+lv('a',0,6,80,84,'#d9bd74')+'</g><path d="'+jug+'M14 28H26M15 48H24M17 68H27" '+line+'/>'),
  fluid:svg('<defs>'+clip('pb',bag)+'</defs><path d="'+bag+'" fill="#08161f"/><g clip-path="url(#pb)">'+lv('a',0,6,80,76,'#4f9ed8')+'</g><path d="'+bag+'M40 82V94" '+line+'/>'),
  hct:svg('<defs>'+clip('pt1',tube(12))+clip('pt2',tube(48))+'</defs><path d="'+tube(12)+tube(48)+'" fill="#e9dcae"/><g clip-path="url(#pt1)">'+lv('a',10,6,24,82,'#a5273a')+'</g><g clip-path="url(#pt2)">'+lv('b',46,6,24,82,'#a5273a')+'</g><path d="'+tube(12)+tube(48)+'" '+line+'/>'),
  accum:svg('<path d="M10 8V88H34V8M46 8V88H70V8" fill="#08161f"/>'+lv('a',10,8,24,80,'#4f9ed8')+lv('b',46,8,24,80,'#d9bd74')+'<path d="M10 8V88H34V8M46 8V88H70V8" '+line+'/>'),
  pp:svg('<rect x="28" y="6" width="24" height="84" rx="12" fill="#08161f"/><rect class="gap" x="28" y="6" width="24" height="84" fill="#93c8ff"/><rect x="28" y="6" width="24" height="84" rx="12" '+line+'/><path d="M58 27H66M58 48H66M58 69H66" '+line+'/>')}
 const typed=i=>{const e=[...document.querySelectorAll('#library .rg input')].filter(x=>x.type!=='checkbox')[i];return e&&e.value!==''?+e.value:NaN}
 function levels(key){
  const part=(x,max)=>Number.isFinite(x)&&x>0?Math.min(1,x/max):0
  if(key==='urine')return {a:part(n('ml'),1000)}
  if(key==='fluid'){const x=parseFloat($('shortResult').querySelector('.metric b')?.textContent.replace(/[, ]/g,''));return {a:part(x,1000)}}
  if(key==='hct'){const f=facts();return Number.isFinite(f.d)?{a:part(f.b,100),b:part(f.c,100)}:{a:0,b:0}}
  if(key==='accum'){const a=typed(0),b=typed(1),m=Math.max(a||0,b||0);return {a:part(a,m),b:part(b,m)}}
  return {}
 }
 const icons={ROX:'lungs',HACOR:'mask',KDIGO:'kidney',Abdominal:'belly',Overt:'clot',stop:'tap',icu:'screen',home:'home'}
 function picture(s,art){
  const old=document.querySelector('.resPic'),key=s&&(s.at.id==='shortResult'||s.at.id==='rgResult')&&(s.at.id==='rgResult'||s.at.querySelector('.metrics'))?s.key:''
  if(!key||!(pics[key]||icons[key])){old?.remove();return}
  let box=old
  if(!old||old.nextElementSibling!==s.at||old.dataset.key!==key){old?.remove();box=document.createElement('div');box.className='resPic';box.dataset.key=key;box.setAttribute('aria-hidden','true')
   box.innerHTML='<div'+(pics[key]?'':' class="flat"')+'>'+(pics[key]||'<svg viewBox="0 0 24 24"><g fill="none" stroke="#e4f1f8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+art[icons[key]]+'</g></svg>')+'</div>';s.at.before(box);box.offsetWidth}
  const l=levels(key);for(const r of box.querySelectorAll('.lv'))r.style.transform='scaleY('+(l[r.dataset.lv]||0).toFixed(3)+')'
  const g=box.querySelector('.gap');if(g){const f=facts(),ok=Number.isFinite(f.pp),lo=ok?n('dbp'):0,hi=ok?n('sbp'):0,at=x=>90-84*Math.min(200,x)/200;g.style.transform='translateY('+(at(hi)-6).toFixed(1)+'px) scaleY('+(Math.max(0,at(lo)-at(hi))/84).toFixed(3)+')'}
  if(!pics[key]&&box.dataset.say!==s.say){const first=box.dataset.say===undefined;box.dataset.say=s.say;if(!first&&s.say){box.classList.remove('beat');box.offsetWidth;box.classList.add('beat')}}
 }
 return {stage,change,picture}
})()
