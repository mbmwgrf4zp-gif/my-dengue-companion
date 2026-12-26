// First-use guide: four cards, about a minute. Offered by a small button on the weight screen, and kept in More.
// It never opens by itself and it states no dose. The shock card has no mascot, and its red button is the real one.
// One note, "seen", is kept in this browser so the offer goes away. Owner's decision, 25 Dec 2026. Nothing about a patient.
const newHere=(()=>{
 const KEY='dengue-guide'
 let at=0,x0=null,done=false
 const seen=()=>{if(done)return true;try{return localStorage.getItem(KEY)==='1'}catch{return false}}
 const mark=()=>{done=true;try{localStorage.setItem(KEY,'1')}catch{};$('gate').querySelector('.newHere')?.remove()}
 const box=document.createElement('dialog');box.id='newHere';box.setAttribute('aria-label','1-minute guide');document.body.append(box)
 const says=(mood,line)=>'<div class="nhSay">'+cik.bug(mood)+'<p>'+line+'</p></div>'
 const icon=(d,t,s)=>'<li><svg aria-hidden="true" viewBox="0 0 24 24">'+d+'</svg><span><b>'+t+'</b>'+s+'</span></li>'
 const cards=[
  {h:'Start with a weight',pic:()=>'<div class="nhPic" aria-hidden="true"><svg class="nhBag" viewBox="0 0 240 240"><path d="M96 30V14Q96 6 104 6H136Q144 6 144 14V30" fill="none" stroke="#7f90b5" stroke-width="6"/><clipPath id="nhIn"><path d="M46 30H194Q210 30 210 48V176Q210 214 172 214H68Q30 214 30 176V48Q30 30 46 30Z"/></clipPath><g clip-path="url(#nhIn)"><path d="M0 0H240V240H0Z" fill="#0b101c"/><path d="M0 140Q30 128 60 140T120 140T180 140T240 140V240H0Z" fill="#2a6496"/></g><path d="M46 30H194Q210 30 210 48V176Q210 214 172 214H68Q30 214 30 176V48Q30 30 46 30Z" fill="none" stroke="#92cbff" stroke-width="5"/><path d="M120 214V238" stroke="#92cbff" stroke-width="5"/><text x="120" y="126">60 kg</text></svg>'+says('smug','Weight first. Then we talk.')+'</div>',
   p:['Weight and height turn mL/kg into millilitres.','Not sure? Tap your best estimate. The volume will say <b>Estimated</b>.','Only reading? Tap <b>No patient, just looking</b>.']},
  {h:'Shock? Use the red button',pic:()=>'<div class="nhPic"><button type="button" class="shockNow" onclick="newHere.shock()"><span>Poor perfusion or low BP?</span><b>Treat shock</b></button></div>',
   p:['Look for poor perfusion or low BP. The red button is on the first screen and on Home, and it works even before you enter a weight.','The one on this card works too. If your patient needs it now, tap it and leave the guide.']},
  {h:'Not in shock? Pick the phase',pic:()=>'<div class="nhPic nhPhases" aria-hidden="true"><b class="f">Febrile</b><i>Is leakage starting?</i><b class="c">Critical</b><i>Is leakage ending?</i><b class="r">Recovery</b></div>',
   p:['On Home, tap the phase that fits your patient.','Between two phases? Tap the blue question.','The app shows you the signs. <b>You decide the phase.</b>']},
  {h:'Can’t find it? Ask me',pic:()=>'<div class="nhPic nhAsk" aria-hidden="true">'+says('caught','Say it the way you’d say it on the ward: “plt low”, “when to send IgM”.')+'</div>',
   p:['<b>Cik Aedes</b> finds the page. She is not AI. Doses she shows are copied from Meds.'],
   more:'<ul class="nhBar">'+icon('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h1M12 12h1M16 12h0M8 16h1M12 16h1M16 16h0"/>','Tools','Calculators and scores')+icon('<path d="m10 20 10-10a5 5 0 0 0-7-7L3 13a5 5 0 0 0 7 7Z"/><path d="m8.500 8.500 7 7"/>','Meds','Drugs and infusions')+icon('<path d="M12 6v14M12 6C9 4 6 4 3 5v13c3-1 6-1 9 2 3-3 6-3 9-2V5c-3-1-6-1-9 1Z"/>','Learn','Lessons, cases and CPG pictures')+'</ul><p class="nhLast">Check results against the Malaysian CPG before use.</p>'}]
 function draw(){
  const c=cards[at],last=at===cards.length-1
  box.innerHTML='<div class="nhIn"><header>'+backButton('newHere.back()')+(last?'':'<button type="button" class="nhSkip" onclick="newHere.close()">Skip</button>')+'</header>'+c.pic()+'<h2 tabindex="-1">'+c.h+'</h2>'+c.p.map(x=>'<p>'+x+'</p>').join('')+(c.more||'')+'</div>'+
   '<div class="nhEnd"><p class="nhDots" role="img" aria-label="Card '+(at+1)+' of '+cards.length+'">'+cards.map((_,i)=>'<i'+(i===at?' class="on"':'')+'></i>').join('')+'</p><button type="button" class="primary nhNext" onclick="newHere.next()">'+(last?'Start':'Next')+'</button></div>'
  box.querySelector('h2').focus({preventScroll:true})
 }
 function open(){at=0;if(!box.open)box.showModal();draw()}
 const close=()=>{mark();box.close()}
 const next=()=>{if(at<cards.length-1){at++;draw()}else close()}
 const back=()=>{if(at){at--;draw()}else close()}
 // The real thing: out of the guide and onto the shock page, with the first screen's own rules.
 function shock(){close();const m=$('sheet33');if(m.open)m.close();if($('gate').open)gate.pass(1);else journey.open('shock')}
 box.addEventListener('close',()=>{box.innerHTML='';mark()})
 // A swipe presses the same buttons, so Back stays in step.
 box.addEventListener('touchstart',e=>{const t=e.touches[0];x0=e.touches.length===1&&t.clientX>28&&t.clientX<innerWidth-28?[t.clientX,t.clientY]:null},{passive:true})
 box.addEventListener('touchend',e=>{if(!x0)return;const t=e.changedTouches[0],dx=t.clientX-x0[0],dy=t.clientY-x0[1];x0=null;if(Math.abs(dx)<55||Math.abs(dy)>Math.abs(dx)*.6)return;if(dx>0){if(at)box.querySelector('[data-back]').click()}else if(at<cards.length-1)box.querySelector('.nhNext').click()},{passive:true})
 // The offer, on the first screen only. Never on Change weight.
 function offer(){
  const g=$('gate'),h=g.querySelector('.gateIn>header');if(!g.open||!h||g.classList.contains('edit')||seen()||h.querySelector('.newHere'))return
  h.insertAdjacentHTML('beforeend','<button type="button" class="newHere" onclick="newHere.open()"><b>New here?</b><span>1-minute guide</span></button>')
 }
 new MutationObserver(offer).observe($('gate'),{childList:true});offer()
 return {open,close,next,back,shock,get at(){return at}}
})()
