// What this patient has: conditions are tapped once on High-risk patients, and the pages they can mislead then say so (owner's decision, 27 Dec 2026).
// It changes no calculation. Kept only while the app is open; New patient clears it.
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
  pulse:[[9,'Beta-blocker: the pulse may not rise','It can hide a fast pulse, or make a slow one worse.'],[0,'Pregnancy: the pulse runs faster','Follow the trend, with refill and pulse pressure.']]}
 const src={hct:'vHasHct',urine:'vHasUrine',bp:'vHasBp',pulse:'vHasBp'},ask={hct:'Thalassaemia, kidney disease or pregnant?',urine:'Diabetes?',bp:'Hypertension or pregnant?',pulse:'On a beta-blocker, or pregnant?'}
 const has=k=>roundsGuide.has(k)||k===0&&yn('preg')===true
 const hits=k=>notes[k].filter(([i])=>has(i))
 const tell=(k,change=true)=>{const h=hits(k);return h.length?'<div class="hasWarn">'+h.map(([,a,b])=>'<p><b>'+a+'</b>'+b+'</p>').join('')+(change?'<button type="button" onclick="roundsGuide.show(3)">Change conditions</button>':'')+'</div>'+badge(src[k]):''}
 // Tools. The warning comes before the boxes; with nothing tapped, one quiet line below asks.
 const here=()=>!shortMode?'':tab===2?'hct':tab===3||tab===6&&shortIndex===7?'urine':tab===0&&shortIndex===0||tab===6&&shortIndex===6?'bp':tab===0&&shortIndex===2?'pulse':''
 function put(host,where,html,cls){
  let e=host.querySelector(':scope>.'+cls)
  if(!html){e?.remove();return}
  if(!e){e=document.createElement('div');e.className=cls;where(e)}
  if(e.dataset.was!==html){e.innerHTML=html;e.dataset.was=html}}
 function paint(){
  const card=$('shortCard');if(!card)return
  const k=here(),on=k?tell(k):''
  put(card,e=>$('shortFields').before(e),on,'hasTop')
  put(card,e=>card.append(e),k&&!on?'<button type="button" onclick="roundsGuide.show(3)">'+ask[k]+' Tap here</button>':'','hasAsk')}
 const draw=shortDraw;shortDraw=function(...a){draw(...a);paint()}
 // Pathway questions that depend on BP, pulse, HCT or urine.
 const about={bp:['bp','pulse'],need:['bp','pulse'],perfusionTrend:['bp','pulse'],cHct:['hct'],dHct:['hct'],hct:['hct'],cRepeat:['hct'],hidden:['hct'],counts:['hct'],bleeding:['hct'],diuresis:['urine']}
 function pathway(){
  const root=$('companion'),h=root?.querySelector('h1');root?.querySelectorAll('.hasPath').forEach(e=>e.remove())
  if(shell33.view()!=='question'||!h||!about[current])return
  const html=about[current].map(k=>tell(k,false)).join('');if(!html)return
  const e=document.createElement('div');e.className='hasPath';e.innerHTML=html;h.after(e)}
 new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>!n.classList?.contains('hasPath'))))pathway()}).observe($('companion'),{childList:true})
 const tap=roundsGuide.risk;roundsGuide.risk=k=>{tap(k);fold();if($('shortCard'))paint();if(shell33.view()==='tool')update();pathway()}
 // On the High-risk page: which numbers can mislead.
 const words={hct:'HCT',urine:'urine output',bp:'BP',pulse:'pulse rate'}
 function fold(){
  const at=$('rgSay');if(!at)return
  const list=Object.keys(notes).filter(k=>hits(k).length).map(k=>words[k]);let e=$('hasList')
  if(!list.length){e?.remove();return}
  if(!e){e=document.createElement('div');e.id='hasList';e.className='hasWarn';at.after(e)}
  e.innerHTML='<p><b>These can mislead you: '+list.join(', ').replace(/, ([^,]*)$/,' and $1')+'</b>The tools will warn you.</p>'}
 const show=roundsGuide.show;roundsGuide.show=(...a)=>{const r=show(...a);fold();return r}
 const newOne=gate.fresh;gate.fresh=(...a)=>{roundsGuide.clear();if($('shortCard'))paint();return newOne(...a)}
 return {has,hits,tell,names:()=>roundsGuide.names()}
})()
