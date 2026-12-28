// "Consider blood transfusion": asked every time shock has not settled after fluid, before the next fluid step (owner's decision, 28 Dec 2026).
// The ticks are the CPG's own signs of significant bleeding. They choose no pathway step and change no dose. The volume is the packed cells calculator's own sum.
// The blood clock only counts. The CPG gives no time limit. Nothing is stored; New patient clears it.
const bloodNow=(()=>{
 Object.assign(evidence,{
  vBlood:['§9.3.2, p. 53 · §9.4.2(c), p. 55 · §9.4.2(e), p. 56 · Recommendation 9, p. 57','Shock not stabilised and HCT drops after fluid: suspect significant, often occult, bleeding. Prompt blood, with or without blood products, is necessary. Suspect it too with severe acidosis and organ dysfunction despite adequate fluid, or HCT not as high as expected for the shock. Do not delay transfusion waiting for a marked fall in HCT. Packed red cells 5–10 mL/kg, then observe the response.'],
  vGxm:['Algorithms 2–3, pp. xv–xvi','Bloods before fluid resuscitation include GXM, the emergency crossmatch.'],
  vClock:['App suggestion','The blood clock only counts the minutes. The CPG gives no time limit for starting blood.','ICU']})
 const signs=[
  ['fall','HCT falling, and no better after fluid'],
  ['low','HCT lower than expected for this shock'],
  ['acid','Severe acidosis and organ dysfunction despite fluid'],
  ['seen','Visible significant bleeding']]
 // Pages reached only after fluid has failed or shock has come back.
 const asks=new Set(['cHct','dHct','cRepeat','mechanism','@cPending','@dPending','@cContinue','@dContinue','@cColloid','@noBase','@mixed']),first=new Set(['@cInitial','@dInitial']),bleed=new Set(['@occult','@major'])
 const on=new Set();let none='',at=0,start=0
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
 const go=()=>'<div class="usGo">'+ui.act('tool(7)','Packed cells calculator')+ui.act("journey.open('icu')",'Need ICU?')+'</div>'
 const answer=()=>{const w=volume();return '<div class="bnYes" role="status"><b>Suspect significant bleeding</b><p>'+words+'</p><p>'+(w?'<strong>'+w+'</strong> packed cells (5–10 mL/kg, '+fmt(v.dose,2)+' kg'+(estimated44()?', estimated':'')+'). ':'Packed cells 5–10 mL/kg. ')+'Then recheck perfusion and HCT.</p>'+clock()+go()+'</div>'}
 function panel(){
  const no=none===stage()&&!on.size
  return '<section class="bnBox'+(on.size?' yes':'')+'" aria-labelledby="bnTitle"><h2 id="bnTitle">Consider blood transfusion</h2>'+(no?'<p class="bnNo">No sign of bleeding now. Check again after each fluid step and each HCT. '+ui.act('bloodNow.again()','Change')+'</p>'
   :'<p>Still in shock after fluid? It could be hidden bleeding. Tick any:</p>'+signs.map(([k,t])=>'<label class="icuTick"><input type="checkbox" data-bn="'+k+'" '+(on.has(k)?'checked':'')+' onchange="bloodNow.tick(\''+k+'\',this.checked)"><span>'+t+'</span></label>').join('')+(on.size?answer():ui.act('bloodNow.no()','None of these','bnNone')))+(at&&!on.size?clock():'')+badge('vBlood')+(at||on.size?badge('vClock'):'')+'</section>'}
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
  if(w==='journey'&&journey.page()==='shock')return gxm+(at?'<section class="bnBox">'+clock()+'</section>':'')
  return at&&!start&&['question','result','journey','home'].includes(w)?'<section class="bnBox">'+clock()+'</section>':''}
 let busy=false
 function paint(){
  if(busy)return;const r=root(),h=r?.querySelector('h1');if(!h)return
  if(none&&none!==stage())none='' // Leaving the step ends the answer, even if the same step comes back.
  const old=r.querySelector('.bnHost'),now=html(),place=first.has(current)&&!at&&r.querySelector('.nextTwo')||r.querySelector('.hasPath')||r.querySelector('.uiStrip')||h
  if(old&&old.dataset.was===now)return
  busy=true;try{old?.remove();if(now){const e=document.createElement('div');e.className='bnHost';e.dataset.was=now;e.innerHTML=now;place.after(e)}}finally{busy=false}}
 new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>!n.classList?.contains('bnHost'))))paint()}).observe($('companion'),{childList:true,subtree:true})
 // Redraw without losing the place or the focus.
 function redraw(sel){paint();if(journey.page()==='icu'&&shell33.view()==='journey')needIcu.draw();if(sel)root().querySelector(sel)?.focus({preventScroll:true})}
 setInterval(()=>{if(at&&!start&&!document.hidden){const b=root().querySelectorAll('.bnClock.run b');b.forEach(e=>{e.textContent='Blood asked for '+span(Date.now()-at)+' ago'})}},15000)
 function clear(){on.clear();none='';at=start=0;paint()}
 const fresh=gate.fresh;gate.fresh=(...a)=>{clear();return fresh(...a)}
 return {signs,words,line,clock,slot:()=>at&&!start?'':clock(),volume,any:()=>on.size>0,clear,
  tick(k,x){x?on.add(k):on.delete(k);none='';redraw('[data-bn="'+k+'"]')},
  no(){on.clear();none=stage();redraw('.bnNo button')},again(){none='';redraw('.bnNone')},
  asked(){at=Date.now();start=0;redraw('.bnClock.run button')},started(){start=Date.now();redraw('.bnClock button')},
  earlier(){at-=9e5;redraw('.bnClock .main')},undo(){if(start)start=0;else at=0;redraw('.bnClock button')}}
})()
