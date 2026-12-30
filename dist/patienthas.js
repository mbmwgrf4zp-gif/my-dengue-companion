// What this patient has: conditions are tapped once on High-risk patients, and the pages they can mislead then say so (owner's decision, 27 Dec 2026).
// Each one is Yes, No or not known, and not known is never read as No. Asked once: the answer is shared by every page.
// It changes no calculation. Kept beside the weight for 24 hours (gate.js); New patient clears it.
const patientHas=(()=>{
 Object.assign(evidence,{
  vHasHct:['pp. 71, 75 and 79','Thalassaemia: HCT is unreliable as a marker of plasma leakage. Kidney disease: read HCT against the patient’s own baseline and trend. Pregnancy: dilution lowers HCT and can mask haemoconcentration.'],
  vHasBp:['pp. 71 and 76','Hypertension: a normal BP may be relative hypotension and early shock. Beta-blockers can mask a fast pulse or worsen a slow one. Pregnancy: lower BP, wider pulse pressure and a faster resting pulse can delay recognition of shock.'],
  vHasUrine:['p. 75','High glucose drives urine output and gives a false impression of good output.']})
 // Order as on the High-risk page: 0 Pregnancy, 2 CKD / ESKD, 4 Diabetes, 5 Hypertension, 8 Thalassaemia, 9 Beta-blocker.
 const notes={
  hct:[[8,'Thalassaemia: do not rely on HCT','It may not rise when plasma leaks. Use perfusion, pulse pressure and ultrasound.'],[2,'Kidney disease: use this patient’s own baseline','Long-term anaemia or extra fluid can lower HCT. Follow the trend.'],[0,'Pregnancy: HCT runs low','This can hide a rise from leakage. Follow the trend.']],
  urine:[[4,'Diabetes: urine can look good falsely','High sugar drives urine. Check glucose and perfusion.']],
  bp:[[5,'Hypertension: a normal BP may be low','Compare it with the usual BP. It may be early shock.'],[0,'Pregnancy: BP runs low, pulse pressure wide','Shock may be recognised late. Follow the trend.']],
  pulse:[[9,'Beta-blocker: the pulse may not rise','A normal pulse does not rule out shock. Trust pulse pressure, CRT and skin. It can also make a slow pulse worse.'],[0,'Pregnancy: the pulse runs faster','Follow the trend, with CRT and pulse pressure.']]}
 const src={hct:'vHasHct',urine:'vHasUrine',bp:'vHasBp',pulse:'vHasBp'},name={0:'Pregnancy',1:'Heart failure',2:'Kidney disease',3:'Cirrhosis',4:'Diabetes',5:'Hypertension',6:'Older adult',7:'Obesity',8:'Thalassaemia',9:'Beta-blocker'},no=new Set()
 let asking=-1
 const has=k=>roundsGuide.has(k)||k===0&&yn('preg')===true
 const hits=k=>notes[k].filter(([i])=>has(i))
 const state=k=>has(k)?'yes':no.has(k)?'no':''
 const change=k=>ui.act('patientHas.ask('+k+')','Change','uiChange',' aria-label="Change '+name[k]+'"')
 const tell=k=>{const h=hits(k);return h.length?ui.caution(h.map(([i,a,b])=>[a,b,change(i)]))+badge(src[k]):''}
 // Pills for what is not known yet, and quiet ones for No. A Yes is the caution itself, so it is not said twice.
 const row=ks=>{
  const list=[...new Map(ks.flatMap(k=>notes[k]).map(([i])=>[i,i])).values()]
  if(list.includes(asking)){const i=asking,weight=i===0&&yn('preg')===true
   return '<div class="uiAsk" role="group" aria-label="'+name[i]+'?"><b>'+name[i]+'?</b>'+(weight?'<span>Set with the patient weight.</span>'+ui.act('patientHas.ask(-1);editWeight()','Open weight'):[['Yes',1],['No',0],['Not known',-1]].map(([t,x])=>ui.act('patientHas.set('+i+','+x+')',t,'',' aria-pressed="'+(state(i)===({1:'yes',0:'no'}[x]??''))+'"')).join(''))+'</div>'}
  const open=list.filter(i=>!has(i));if(!open.length)return ''
  return '<div class="uiPills" role="group" aria-label="Does the patient have any of these?">'+open.map(i=>ui.act('patientHas.ask('+i+')',no.has(i)?'No '+name[i].toLowerCase():name[i]+'?','uiPill '+(no.has(i)?'no':'ask'))).join('')+'</div>'}
 // Tools. The warning comes before the boxes; what is not known is asked once, as amber pills.
 const here=()=>!shortMode?'':tab===2?'hct':tab===3||tab===6&&shortIndex===7?'urine':tab===0&&shortIndex===0||tab===6&&shortIndex===6?'bp':tab===0&&shortIndex===2?'pulse':''
 function put(host,where,html,cls){
  let e=host.querySelector(':scope>.'+cls)
  if(!html){e?.remove();return}
  if(!e){e=document.createElement('div');e.className=cls;where(e)}
  if(e.dataset.was!==html){e.innerHTML=html;e.dataset.was=html}}
 function paint(){
  const card=$('shortCard');if(!card)return
  const k=here()
  put(card,e=>(card.querySelector(':scope>.hasAsk')||$('shortFields')).before(e),k?tell(k):'','hasTop')
  put(card,e=>$('shortFields').before(e),k?row([k]):'','hasAsk')}
 const draw=shortDraw;shortDraw=function(...a){draw(...a);paint()}
 // Pathway questions that depend on BP, pulse, HCT or urine.
 const about={cStage:['pulse'],dStage:['pulse'],bp:['bp','pulse'],need:['bp','pulse'],perfusionTrend:['bp','pulse'],cHct:['hct'],dHct:['hct'],hct:['hct'],cRepeat:['hct'],hidden:['hct'],counts:['hct'],bleeding:['hct'],diuresis:['urine']}
 function pathway(){
  const root=$('companion'),h=root?.querySelector('h1');root?.querySelectorAll('.hasPath').forEach(e=>e.remove())
  if(shell33.view()!=='question'||!h||!about[current])return
  const ks=about[current],html=ks.map(tell).join('')+row(ks);if(!html)return
  const e=document.createElement('div');e.className='hasPath';e.innerHTML=html;h.after(e)}
 new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>!n.classList?.contains('hasPath'))))pathway()}).observe($('companion'),{childList:true})
 const again=()=>{fold();if($('shortCard'))paint();if(shell33.view()==='tool')update();pathway();strips();if($('bpPanel')?.open)bedPages.redraw();gate.keepHas()}
 const tap=roundsGuide.risk;roundsGuide.risk=k=>{no.delete(k);tap(k);again()}
 function ask(k){asking=k;again();document.querySelector('.uiAsk button')?.focus({preventScroll:true})}
 function set(k,x){asking=-1;no.delete(k);roundsGuide.put(k,x===1);if(x===0)no.add(k);again()}
 // Confirmed conditions follow the patient: one amber line on every assessment, ICU, tool and drug page that does not already show the caution itself.
 const hosts=()=>[[$('companion'),()=>['question','result'].includes(shell33.view())||shell33.view()==='journey'?$('companion').querySelector('h1'):null],[$('form'),()=>$('shortCard')?.checkVisibility()?$('shortCard').querySelector('.qtTabs')||$('shortCard').querySelector('.qtHead'):null],[$('library'),()=>$('rgCards')?null:$('library').querySelector('.rg>h2')],[$('walk'),()=>$('walk').querySelector('.walkBody>b')],[$('medPanel'),()=>$('drug33')?$('medPanel').querySelector('h2'):null]]
 function strips(){
  for(const [root,at] of hosts()){
   const h=root&&(root.tagName!=='DIALOG'||root.open)&&at(),old=root?.querySelector('.uiStrip'),said=new Set([...(root?.querySelectorAll('.uiCaution .uiChange')||[])].map(e=>e.getAttribute('aria-label').slice(7)))
   if([...(root?.querySelectorAll('[data-preg44]:checked')||[])].some(e=>e.checkVisibility()))said.add(name[0]) // Ticked on this very page.
   const list=h?Object.keys(name).map(Number).filter(has).map(i=>name[i]).filter(n=>!said.has(n)):[],text=list.join(', ')
   if(!text){old?.remove();continue}
   if(old&&old.dataset.was===text&&old.previousElementSibling===h)continue
   old?.remove();h.insertAdjacentHTML('afterend','<button type="button" class="uiStrip" data-was="'+text+'" onclick="roundsGuide.show(3)" aria-label="Caution, patient has: '+text+'. Open High-risk patients">'+ui.sign+'<span><b>Caution:</b> '+text+'</span></button>')}}
 let busy=false
 new MutationObserver(()=>{if(busy)return;busy=true;try{strips();marks()}finally{busy=false}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']})
 // The High-risk page shows all three answers in words.
 function marks(){const lead=$('rgRisk0')?.closest('.rg')?.querySelector('p');if(lead&&!/not known/.test(lead.textContent))lead.textContent+=' Blank means not known.'
  for(const k in name){const b=$('rgRisk'+k);if(!b)continue;if(!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',tiles.pic('r'+k));const t=state(+k);if(b.dataset.state!==t){b.dataset.state=t;b.querySelector('small')?.remove();if(t)b.insertAdjacentHTML('beforeend','<small>'+(t==='yes'?'Yes':'No')+'</small>')}}}
 // On the High-risk page: which numbers can mislead.
 const words={hct:'HCT',urine:'urine output',bp:'BP',pulse:'pulse rate'}
 function fold(){
  const at=$('rgSay');if(!at)return
  const list=Object.keys(notes).filter(k=>hits(k).length).map(k=>words[k]);let e=$('hasList')
  if(!list.length){e?.remove();return}
  if(!e){e=document.createElement('div');e.id='hasList';at.after(e)}
  const html=ui.caution([['These can mislead you: '+list.join(', ').replace(/, ([^,]*)$/,' and $1'),'The tools will warn you.']]);if(e.innerHTML!==html)e.innerHTML=html}
 const show=roundsGuide.show;roundsGuide.show=(...a)=>{const r=show(...a);fold();marks();return r}
 // As text for the 24-hour record: each condition with 1 for Yes or 0 for No, such as 41,80. Pregnancy set with the weight is kept there, not here.
 const save=()=>Object.keys(name).map(Number).filter(k=>state(k)&&!(k===0&&yn('preg')===true)).map(k=>k+(has(k)?'1':'0')).join(',')
 const parse=t=>String(t||'').split(',').filter(x=>/^\d[01]$/.test(x)&&name[x[0]]).map(x=>[+x[0],x[1]==='1'])
 const list=t=>parse(t).filter(x=>x[1]).map(x=>name[x[0]]).join(', ')
 function load(t){roundsGuide.clear();no.clear();asking=-1;for(const [k,on] of parse(t))on?roundsGuide.put(k,true):no.add(k);again()}
 const misleads=()=>Object.keys(notes).filter(k=>hits(k).length).map(k=>words[k])
 const newOne=gate.fresh;gate.fresh=(...a)=>{clear();return newOne(...a)}
 const clear=()=>{roundsGuide.clear();no.clear();asking=-1;again()}
 return {save,load,list,misleads,name:k=>name[k],flip:k=>set(k,has(k)?-1:1),pills:row,has,hits,tell,state,ask,set,clear,names:()=>Object.keys(name).map(Number).filter(has).map(i=>name[i]),denied:()=>[...no].map(i=>name[i])}
})()
gate.ready()
