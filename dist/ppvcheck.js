// PPV / SVV: check the patient first, then the number (owner's decision, 27 Dec 2026).
// The eight problems are the CPG's (p. 50). Each one is the same value the ICU assessment and the echo page use, so all pages agree. Nothing is stored; New patient clears it.
const ppvCheck=(()=>{
 Object.assign(evidence,{vPPV:['pp. 50–52, Figure 13','PPV and SVV are unreliable with spontaneous breathing, arrhythmia, low tidal volume, stiff lungs, a high breathing rate against the heart rate, right heart dysfunction, high abdominal pressure or an open chest. Otherwise 12% or more suggests fluid responsiveness. Leg raise: flow up 10% or more. End-expiratory hold: cardiac output up 5% or more. Tidal volume challenge: PPV up 1 to 3.5 points. The leg raise may be less reliable with high abdominal pressure. Figure 13 gives no separate path for stiff lungs, right heart, breathing rate, abdomen or open chest: the advice for those is the app’s own.']})
 // [key, button, value for the problem, value for no problem]
 const P=[['vent','Breathing or triggering','2','1'],['rhythm','Irregular rhythm','2','1'],['small','Tidal volume 8 mL/kg or less','1','2'],['stiff','Stiff lungs (ARDS)','1','2'],['rv','Right heart failing','1','2'],['abd','Tense abdomen','1','2'],['ratio','Fast breaths, slow pulse','1','2'],['open','Open chest','1','2']]
 const here=()=>shortMode&&tab===6&&shortIndex===3&&!!$('shortCard'),low=()=>icuCalc().vt<=8
 const on=k=>k==='vent'?n('vent')>1:k==='rhythm'?n('rhythm')===2:k==='small'?yn('small')===true||low():yn(k)===true
 const found=()=>P.filter(p=>on(p[0])).map(p=>p[0]),clear=()=>!found().length&&P.every(([k,,,no])=>v[k]===no)
 let again=false
 // '' = not checked yet, 'no' = a problem, 'yes' = none of the eight.
 const state=()=>found().length?'no':clear()&&!again?'yes':''
 function put(a){for(const [k,x] of a){v[k]=x;const e=$(k);if(e)e.value=x}update()}
 function tap(k){const p=P.find(x=>x[0]===k);again=false;put([[k,!on(k)?p[2]:'0']]);$('pvStep')?.querySelector('[data-k='+k+']')?.focus({preventScroll:true})}
 function none(){again=false;put(P.map(p=>[p[0],p[3]]));$('pvStep')?.querySelector('.pvDone button')?.focus({preventScroll:true})}
 function change(){again=true;update();$('pvStep')?.querySelector('[data-k]')?.focus({preventScroll:true})}
 // What to do instead, from Figure 13 and p. 50.
 function instead(){
  const f=found(),h=k=>f.includes(k),belly=h('abd'),breathing=h('vent')
  const leg='<li><b>Leg raise with a flow measure.</b> Flow up 10% or more: responds.</li>',hold='<li><b>End-expiratory hold</b> with a flow measure. Cardiac output up 5% or more: responds.</li>'
  const tests=belly?(breathing?'':hold)+'<li><b>Echo with a senior.</b></li>':leg+((h('rhythm')||h('small'))&&!breathing?hold:'')+(f.length===1&&h('small')?'<li><b>Tidal volume challenge.</b> PPV up 1 to 3.5 points: responds.</li>':'')
  return {why:f.length===1?{vent:'It needs a fully ventilated patient.',rhythm:'It needs sinus rhythm.',small:'Small breaths make it read low.',stiff:'Stiff lungs spoil the reading.',rv:'A failing right heart spoils the reading.',abd:'A tense abdomen spoils the reading.',ratio:'It needs enough heartbeats in each breath.',open:'An open chest spoils the reading.'}[f[0]]:f.length+' problems found.',
   next:'<p><b>Do instead:</b></p><ul>'+tests+'</ul>'+(belly?'<p>With a tense abdomen, the leg raise is less reliable too.</p>':''),
   ways:belly?(breathing?['scan']:['flow','scan']):['flow','how']}
 }
 function paint(){
  const card=$('shortCard');if(!card)return
  card.classList.toggle('pv',here());if(!here())return
  let box=$('pvStep')
  if(!box){
   box=document.createElement('section');box.id='pvStep';$('shortFields').prepend(box)
   const by=document.createElement('details');by.id='pvHand';by.innerHTML='<summary>No PPV on the monitor? Work it out</summary>'
   by.open=v.pmax>0||v.pmin>0;for(const k of ['pmax','pmin'])by.append($(k).closest('label'));$('shortFields').append(by)
   box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k)tap(b.dataset.k);else if(b.dataset.do==='none')none();else if(b.dataset.do==='change')change()})
  }
  const s=state(),vt=icuCalc().vt;card.dataset.pv=s||'ask'
  const html=s==='yes'?'<div class="pvDone"><b>None of the 8 problems</b><button type="button" data-do="change">Change</button></div><h2>2. The number</h2><p>Read it from a good arterial trace.</p>':
   '<h2>1. Any of these?</h2><p>Any one makes PPV and SVV unreliable.</p><div class="pvGrid" role="group" aria-label="Problems">'+P.map(([k,t])=>'<button type="button" data-k="'+k+'" aria-pressed="'+on(k)+'">'+t+(k==='small'&&low()?'<small>'+fmt(vt)+' mL/kg entered</small>':'')+'</button>').join('')+'</div>'+
   (s?'':'<button type="button" class="pvNone" data-do="none">None of these. Fully ventilated</button><h2 class="pvLater">2. The number</h2><p>Opens after step 1.</p>'+badge('vPPV'))
  if(box.dataset.was!==html){box.innerHTML=html;box.dataset.was=html}
  // The warning is now the page itself, so the small print is not repeated.
  for(const e of $('flags').children)if(/^PPV \/ SVV/.test(e.textContent.trim()))e.hidden=true
 }
 const draw=shortDraw;shortDraw=function(...a){draw(...a);paint()}
 const start=shortStart;shortStart=function(...a){again=false;start(...a)}
 return {state,found,instead,tap,none,change,low}
})()
