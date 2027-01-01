// "Consider blood transfusion": asked every time shock has not settled after fluid, before the next fluid step (owner's decision, 28 Dec 2026).
// The ticks are the CPG's own signs of significant bleeding. They choose no pathway step and change no dose. The volume is the packed cells calculator's own sum.
// The blood clock only counts. The CPG gives no time limit. Nothing is stored; New patient clears it.
const bloodNow=(()=>{
 Object.assign(evidence,{
  vBlood:['§9.3.2, p. 53 · §9.4.2(c), p. 55 · §9.4.2(e), p. 56 · Recommendation 9, p. 57','Shock not stabilised and HCT drops after fluid: suspect significant, often occult, bleeding. Prompt blood, with or without blood products, is necessary. Suspect it too with severe acidosis and organ dysfunction despite adequate fluid, or HCT not as high as expected for the shock. Do not delay transfusion waiting for a marked fall in HCT. Packed red cells 5–10 mL/kg, then observe the response. No routine platelets or plasma without active bleeding.'],
  vGxm:['Algorithms 2–3, pp. xv–xvi','Bloods before fluid resuscitation include GXM, the emergency crossmatch.'],
  vFib:['Fibrinogen 100–199: NICE NG24 (2015), European trauma guideline (2023), ESA (2013)','Not in the dengue CPG, which gives cryoprecipitate below 100 mg/dL with significant bleeding (p. 56) and does not correct a number alone. NICE: consider below 150 with significant bleeding, and not in patients who are not bleeding. European trauma guideline: replace at 150 or below in major bleeding. ESA: consider below 150–200 in perioperative bleeding, higher in obstetrics. None was tested in dengue. Owner’s decision, 28 Dec 2026.','ICU'],
  vClock:['App suggestion','The blood clock only counts the minutes. The CPG gives no time limit for starting blood.','ICU']})
 const signs=[
  ['fall','HCT falling, and no better after fluid'],
  ['low','HCT lower than expected for this shock'],
  ['acid','Severe acidosis and organ dysfunction despite fluid'],
  ['seen','Visible significant bleeding']]
 // Pages reached only after fluid has failed or shock has come back.
 const asks=new Set(['cHct','dHct','cRepeat','mechanism','@cPending','@dPending','@cContinue','@dContinue','@cColloid','@noBase','@mixed']),first=new Set(['@cInitial','@dInitial']),bleed=new Set(['@occult','@major'])
 const on=new Set();let none='',at=0,start=0,high='' // high: is HCT high or rising? Asked when severe acidosis is the only sign.
 const acidOnly=()=>on.size===1&&on.has('acid')
 const root=()=>$('companion'),stage=()=>JSON.stringify([path,current])
 const time=ms=>{const [h,m]=new Date(ms+288e5).toISOString().slice(11,16).split(':').map(Number);return (h%12||12)+'.'+String(m).padStart(2,'0')+(h<12?' am':' pm')}
 const span=ms=>{const m=Math.max(0,Math.floor(ms/6e4));return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')}
 const volume=()=>v.dose>0&&Number.isFinite(quotaWeight44())?prbcVolume42(v.dose):''
 const words='Crossmatch and start packed cells promptly. Do not wait for HCT to fall further.'
 // One plain line for the handover and the ICU call.
 const line=()=>start?'Blood asked for at '+time(at)+', started at '+time(start)+' ('+span(start-at)+' later)':at?'Blood asked for at '+time(at)+', not started, '+span(Date.now()-at)+' ago':''
 const clock=()=>'<div class="bnClock'+(at&&!start?' run':'')+'">'+(start?'<p><b>Blood started '+time(start)+'</b><span>'+span(start-at)+' after it was asked for. Now recheck perfusion and HCT.</span></p>'+ui.act('bloodNow.undo()','Undo')
  :at?'<p><b>Blood asked for '+span(Date.now()-at)+' ago</b><span>At '+time(at)+'. Not started yet.</span></p>'+ui.act('bloodNow.started()','Blood started','main')+ui.act('bloodNow.earlier()','15 min earlier')+ui.act('bloodNow.undo()','Undo')
  :ui.act('bloodNow.asked()','Blood asked for: start the clock'))+'</div>'
 const go=()=>'<div class="usGo">'+(volume()?'':ui.act('editWeight()','Enter weight'))+ui.act('tool(7)','Packed cells calculator')+ui.act("journey.open('icu')",'Need ICU?')+'</div>'
 // Fibrinogen, once bleeding is suspected. The same boxes as Blood products (typed in mg/dL, kept in g/L). The words only.
 const fibSay=()=>{
  const t=num43(v.fibTyped),f=num43(v.fib),p=(h,s,c='')=>'<b>'+h+'</b> '+s+(c?' <i>'+c+'</i>':''),own='Not in the dengue CPG.'
  if(!Number.isFinite(f)&&fibUnit(t))return p(fibAsk(t),'')
  if(!(f>=0)||f>15)return v.fibTyped?p('Check the number.','Use mg/dL.'):p('Not back yet?','Send it now with PT and aPTT. Do not hold packed cells for it.')
  return f<1?p('Give cryoprecipitate.','Below 100.','CPG p. 56.'):f<1.5?p('Still bleeding? Give cryoprecipitate.','100–149.',own):f<2?p('Still bleeding? Consider cryoprecipitate.','150–199. Sooner if pregnant or just delivered.',own):p('Fibrinogen is not the problem.','200 or more. Check PT, aPTT and platelets.')}
 const fib=()=>'<div class="bnFib"><label>Fibrinogen (mg/dL)<input type="text" inputmode="decimal" autocomplete="off" value="'+textSafe(sharedInput44('fib'))+'" oninput="bloodNow.fib(this.value)"></label><p role="status">'+fibSay()+'</p>'+ui.act("tool(7);bloodPick('btPage',1);bloodPick('btProduct',2)",'Cryoprecipitate dose')+'</div>'
 const askHct=()=>'<div class="bnFib" role="group" aria-label="Is HCT high or rising?"><p><b>Is HCT high or rising?</b></p><div class="bnTwo">'+[['yes','Yes'],['no','No, or not known']].map(([k,t])=>'<button type="button" data-hct="'+k+'" aria-pressed="'+(high===k)+'" onclick="bloodNow.hct(\''+k+'\')">'+t+'</button>').join('')+'</div></div>'
 // A high HCT does not take the suspicion away: the CPG lists severe acidosis with organ dysfunction despite
 // adequate fluid as a reason of its own to suspect occult bleeding (p. 63). It points to leakage as well, so both are treated.
 const leak=()=>'<div class="bnLeak" role="status"><b>Leakage as well</b><p>A high or rising HCT points to plasma leakage too. Treat both: give fluid for the shock and look for the bleeding. A high HCT does not rule it out.</p><div class="usGo">'+ui.act("journey.open('shock')",'Treat shock')+ui.act('tool(2)','HCT change')+'</div></div>'
 const reply=()=>acidOnly()?askHct()+(high?answer()+(high==='yes'?leak():''):''):answer()
 const answer=()=>{const w=volume();return '<div class="bnYes" role="status"><b>Suspect significant bleeding</b><p>'+words+'</p><p>'+(w?'<strong>'+w+'</strong> packed cells (5–10 mL/kg, '+fmt(v.dose,2)+' kg'+(estimated44()?', estimated':'')+'). ':'Packed cells 5–10 mL/kg. ')+'Then recheck perfusion and HCT.</p>'+clock()+go()+'</div>'+fib()}
 const page=()=>shell33.view()==='journey'&&journey.page()==='blood'
 function panel(){
  const no=none===stage()&&!on.size
  return '<section class="bnBox'+(on.size?' yes':'')+'" '+(page()?'aria-label="Signs of bleeding">':'aria-labelledby="bnTitle"><h2 id="bnTitle">Consider blood transfusion</h2>')+(no?'<p class="bnNo">No sign of bleeding now. Check again after each fluid step and each HCT. '+ui.act('bloodNow.again()','Change')+'</p><p><b>Low fibrinogen, not bleeding:</b> do not give cryoprecipitate for the number alone. Look again for occult bleeding, repeat it with PT, aPTT and platelets, and think of DIC, liver failure or HLH. Below 100 with a procedure planned: discuss with haematology.</p>'
   :'<p>Still in shock after fluid? It could be occult bleeding. Tick any:</p>'+signs.map(([k,t])=>'<label class="icuTick"><input type="checkbox" data-bn="'+k+'" '+(on.has(k)?'checked':'')+' onchange="bloodNow.tick(\''+k+'\',this.checked)"><span>'+t+'</span></label>').join('')+(on.size?reply():ui.act('bloodNow.no()','None of these','bnNone')))+(at&&(!on.size||acidOnly()&&high!=='no')?clock():'')+badge('vBlood')+(no||on.size?badge('vFib'):'')+(at||on.size?badge('vClock'):'')+'</section>'}
 const gxm='<div class="bnGxm" role="note"><b>Crossmatch (GXM) before the first bolus</b><p>Take it with FBC, blood gas and lactate. Do not delay fluid for it.</p>'+badge('vGxm')+'</div>'
 function html(){
  if(root().querySelector('.weightStep'))return '' // The weight comes first. No fluid dose shows until it is answered.
  const w=shell33.view()
  if(w==='question'||w==='result'){
   if(reference||reviewing)return at?'<section class="bnBox">'+clock()+'</section>':''
   if(asks.has(current)||current==='@fluidReview'&&[1,2,3].includes(choose('previous')))return panel()
   if(first.has(current))return gxm+(at?'<section class="bnBox">'+clock()+'</section>':'')
   if(bleed.has(current))return '<section class="bnBox">'+clock()+badge('vClock')+'</section>'
  }
  if(page())return panel()
  if(w==='journey'&&journey.page()==='shock')return gxm
  return at&&!start&&['question','result','journey'].includes(w)?'<section class="bnBox">'+clock()+'</section>':''}
 // One button on Home, joined to Treat shock, and one on the shock page. Once blood is asked for, the button is the clock.
 const bag='<svg class="bnBag" viewBox="0 0 48 60" aria-hidden="true" focusable="false"><path d="M20 2h8v6h-8z" fill="#8fa3bd"/><rect x="5" y="7" width="38" height="42" rx="9" fill="#dfe8f3"/><path d="M9 21q8-5 15 0t15 0v17a7 7 0 0 1-7 7H16a7 7 0 0 1-7-7z" fill="#c4122f"/><path d="M24 49v9" stroke="#c4122f" stroke-width="4" stroke-linecap="round"/></svg>'
 const say=()=>start?['Started '+time(start),'Blood started. Recheck now']:at?['Not started yet','Blood asked for '+span(Date.now()-at)+' ago']:['Still in shock after fluid?','Consider blood transfusion']
 const button=()=>{const [a,b]=say();return bag+'<span><small>'+a+'</small><b>'+b+'</b></span>'}
 function buttons(){
  const r=root(),pair=r.querySelector('.shockPair')||(shell33.view()==='journey'&&journey.page()==='shock'?r.querySelector('.jKeys'):null);if(!pair)return
  let b=r.querySelector('.bnOpen');if(!b){b=document.createElement('button');b.type='button';b.className='bnOpen';b.onclick=()=>journey.open('blood');pair.classList.contains('shockPair')?pair.append(b):pair.after(b)}
  const t=button();if(b.dataset.was!==t){b.dataset.was=t;b.innerHTML=t}}
 let busy=false
 function paint(){
  if(busy)return;const r=root(),h=r?.querySelector('h1');if(!h)return
  busy=true;try{buttons()}finally{busy=false}
  if(none&&none!==stage())none='' // Leaving the step ends the answer, even if the same step comes back.
  const old=r.querySelector('.bnHost'),now=html(),place=first.has(current)&&!at&&r.querySelector('.nextTwo')||r.querySelector('.hasPath')||r.querySelector('.uiStrip')||h
  if(old&&old.dataset.was===now)return
  busy=true;try{old?.remove();if(now){const e=document.createElement('div');e.className='bnHost';e.dataset.was=now;e.innerHTML=now;place.after(e)}}finally{busy=false}}
 new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>!n.classList?.contains('bnHost'))))paint()}).observe($('companion'),{childList:true,subtree:true})
 // Redraw without losing the place or the focus.
 function redraw(sel){paint();if(journey.page()==='icu'&&shell33.view()==='journey')needIcu.draw();if(sel)root().querySelector(sel)?.focus({preventScroll:true})}
 setInterval(()=>{if(at&&!start&&!document.hidden){buttons();const b=root().querySelectorAll('.bnClock.run b');b.forEach(e=>{e.textContent='Blood asked for '+span(Date.now()-at)+' ago'})}},15000)
 function clear(){on.clear();none=high='';at=start=0;paint()}
 const fresh=gate.fresh;gate.fresh=(...a)=>{clear();return fresh(...a)}
 queueMicrotask(paint) // Home was drawn before this file loaded.
 return {page:()=>'<p class="bnPlt"><b>Low platelets without bleeding</b> is not a reason to transfuse.</p>',signs,words,line,clock,slot:()=>at&&!start?'':clock(),volume,any:()=>on.size>0,clear,
  tick(k,x){x?on.add(k):on.delete(k);none='';if(!on.has('acid'))high='';redraw('[data-bn="'+k+'"]')},
  hct(k){high=k;redraw('[data-hct="'+k+'"]')},
  fib(x){clinicalInput43('fib',x);root().querySelector('.bnFib p').innerHTML=fibSay();root().querySelector('.bnHost').dataset.was=html()}, // Only the answer is redrawn, so typing keeps the box.
  no(){on.clear();high='';none=stage();redraw('.bnNo button')},again(){none='';redraw('.bnNone')},
  asked(){at=Date.now();start=0;redraw('.bnClock.run button')},started(){start=Date.now();redraw('.bnClock button')},
  earlier(){at-=9e5;redraw('.bnClock .main')},undo(){if(start)start=0;else at=0;redraw('.bnClock button')}}
})()
