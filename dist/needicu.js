// "Need ICU?" Tick what the patient has: refer now, call to discuss, or stay in ward (owner's decision, 25 Dec 2026).
// "Refer" is the CPG's own list (section 9.5, p. 64). "Call" is the owner's ICU practice. The verdict has no score, reads no number and stores nothing. The age shock index under the shock tick only prompts a look.
const needIcu=(()=>{
 Object.assign(evidence,{
  jIcu:['§9.5, p. 64 · §9.3.2, p. 47 · Table 6, p. 28 · §4.3.2, p. 12 · §9.4.3(a), p. 61','The CPG lists these presentations for ICU referral. Dengue shock must be managed in HDU or ICU, and fluid must not wait for the bed. Referral must not rest on one clinical parameter, but on the total assessment. The list does not define its words. The meanings shown come from the CPG’s severe bleeding (needs medical intervention, p. 12) and severe hepatic involvement (AST or ALT 1000 IU/L or more, p. 61).'],
  jIcuAir:['§9.5.1, pp. 64–65 · Recommendation 10, p. 68','HFNC and NIV may be used in selected dengue patients with respiratory failure, so needing either is read here as respiratory failure, which is on the ICU referral list. Failure of HFNC or NIV is an indication for ventilation. ROX and HACOR may help predict it.'],
  jIcuCall:['ICU practice','When to call for a discussion is the ICU team’s own advice. The CPG gives no such list.','ICU'],
  jIcuWatch:['Table 10, pp. 38–39 · Table 6, p. 28','Monitoring frequency by phase of illness.']})
 const steps={shock:['Treat shock',"journey.open('shock')"],bleed:['Suspected bleeding','shell33.start(4)'],organ:['Organ dysfunction','shell33.start(5)'],breath:['Respiratory support','roundsGuide.show(5)'],heart:['Myocarditis','roundsGuide.show(7)'],ill:['High-risk patients','roundsGuide.show(3)'],warn:['Warning signs without shock','shell33.start(0)'],rapid:['Start rapid assessment','shell33.start(8)']}
 // [id, what to tick, detail, how it reads in the reason line, steps to open]
 const refer=[
  ['shock','Shock, or shock again','Poor perfusion or low BP. Systolic BP can still be normal.','dengue shock',['shock']],
  ['bleed','Significant bleeding','Needs treatment, such as gut, brain or occult bleeding.','significant bleeding',['bleed']],
  ['breath','Breathing is failing','Acute respiratory failure, or needs HFNC or NIV.','acute respiratory failure',['breath']],
  ['brain','Drowsy, seizure or new weakness','Any altered mental status or new focal deficit.','altered mental status, seizure or new focal deficit',['organ']],
  ['heart','Heart problem','Arrhythmia, myocarditis or acute heart failure.','arrhythmia, myocarditis or acute heart failure',['heart','organ']],
  ['liver','Severe transaminitis','AST or ALT 1000 or more, with or without encephalopathy.','severe transaminitis',['organ']],
  ['kidney','Complicated kidney injury','Metabolic acidosis, high potassium or fluid overload.','kidney injury with acidosis, high potassium or fluid overload',['organ']],
  ['ill','Major illness needing close monitoring','Such as end-stage kidney disease or severe heart failure.','major illness that needs close monitoring',['ill']]]
 const call=[
  ['settled','Shock that has settled','After the first bolus.','dengue shock that settled after the first bolus',['shock']],
  ['frail','High risk with warning signs','Stable now. Pregnant, frail elderly, on dialysis or with heart failure.','warning signs in a high-risk patient, stable now',['warn','ill']],
  ['worse','Getting worse, nothing above fits','HCT and lactate rising, more oxygen needed, or less urine despite fluids.','getting worse',['rapid']]]
 // A bedside monitor, seen from the front. On Home the button itself is the monitor and asks "Need ICU?". Inside: a trace for refer, a phone for call, standby for stay.
 // A picture only, never a reading.
 const mid='transform="translate(43 31) scale(1.350) translate(-40.500 -14)"'
 const screens={run:'<path class="breath" pathLength="1" d="M10 34h12l3-3 3 3h5l4-17 6 26 4-9h7l4-4 4 4h14"/>',
  call:'<path class="dial" '+mid+' d="M35 8.500h3l1.600 3.900-2 1.400a9 9 0 0 0 4.300 4.300l1.400-2 3.900 1.600v3a1.500 1.500 0 0 1-1.500 1.500A12.200 12.200 0 0 1 33.500 10 1.500 1.500 0 0 1 35 8.500z"/>',
  rest:'<path class="rest" '+mid+' d="M40.500 9v5.500M37 10.600a5.400 5.400 0 1 0 7 0"/>'}
 let drawn=0
 const art=(k='run')=>{
  const id='v'+(++drawn),u=x=>'fill="url(#'+id+x+')"',fade=(x,a,b)=>'<linearGradient id="'+id+x+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'
  return '<svg class="ventArt '+k+'" viewBox="0 6 86 54" aria-hidden="true" focusable="false"><defs>'+fade('f','#ffffff','#d3dde9')+fade('g','#17384a','#07121c')+'</defs><rect y="11" width="86" height="49" rx="12" fill="#7d91ab"/><rect y="7" width="86" height="49" rx="12" '+u('f')+'/><rect x="5" y="12" width="76" height="39" rx="8" '+u('g')+'/>'+screens[k]+'</svg>'
 }
 const ticks=new Set();let none=false,at='',eye=null,last=''
 const clock=()=>new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})
 // A shock or bleeding pathway opened for this patient means "None of these" is never answered with "Stay in ward" (owner's decision, 26 Dec 2026).
 const used=()=>{const s=care.seen();return s.shock&&s.bleed?'dengue shock and bleeding':s.shock?'dengue shock':s.bleed?'suspected significant bleeding':''}
 const verdict=()=>refer.some(x=>ticks.has(x[0]))?'refer':call.some(x=>ticks.has(x[0]))?'call':none?(used()?'call':'stay'):''
 const heads={refer:'Keep calm. Refer to ICU now',call:'Call ICU to discuss',stay:'Stay in ward for now'}
 const row=([id,name,small])=>'<label class="icuTick"><input type="checkbox" '+(ticks.has(id)?'checked':'')+' onchange="needIcu.tick(\''+id+'\',this.checked)"><span>'+name+(small?'<small>'+small+'</small>':'')+'</span></label>'
 const go=ids=>'<div class="jTools">'+[...new Set(ids)].map(k=>'<button type="button" onclick="'+steps[k][1]+'">'+steps[k][0]+'</button>').join('')+'</div>'
 const air='<div class="icuAir"><p><b>On HFNC or NIV?</b> Do not wait for it to fail. Getting worse on it means <b>review for intubation now.</b></p><div class="jTools"><button type="button" onclick="roundsGuide.show(9)">ROX, for HFNC</button><button type="button" onclick="roundsGuide.show(10)">HACOR, for NIV</button></div></div>'
 const part=(h,b)=>'<h3>'+h+'</h3>'+b
 function answer(){
  const k=verdict();if(!k)return ''
  const on=[...refer,...call].filter(x=>ticks.has(x[0])),past=!on.length&&used(),why=past?past+' treated earlier, nothing on the list now':on.map(x=>x[3]).join('; ')
  const say=part('Say when you call','<ol><li><b>Why:</b> '+why+'.</li><li><b>Illness day.</b></li><li><b>Fluid given so far.</b></li><li><b>What has not improved.</b></li>'+(bloodNow.line()?'<li><b>'+bloodNow.line()+'.</b></li>':'')+'</ol>')
  const body={
   refer:()=>'<p><b>Start treatment now.</b> Do not wait for the bed.</p>'+(ticks.has('bleed')?'<div class="icuBlood"><p><b>Bleeding:</b> '+bloodNow.words+' Do not wait for the ICU bed.</p>'+bloodNow.slot()+'</div>':ticks.has('shock')?'<div class="icuBlood"><p><b>Still in shock after fluid?</b> Consider blood transfusion. It could be occult bleeding.</p>'+bloodNow.slot()+'</div>':'')+(ticks.has('breath')?air:'')+say+go(on.flatMap(x=>x[4]))+badge('jIcu')+(ticks.has('bleed')||ticks.has('shock')?badge('vBlood')+badge('vClock'):'')+(ticks.has('breath')?badge('jIcuAir'):''),
   call:()=>(past?'<p class="icuCare"><b>You ticked none, but a '+(care.seen().shock?'shock':'bleeding')+' pathway was opened for this patient.</b> Call ICU even if it has settled.'+(care.seen().shock?' The CPG says dengue shock is managed in HDU or ICU.':'')+'</p>':ticks.has('settled')?'<p class="icuCare"><b>Call now.</b> The CPG says dengue shock is managed in HDU or ICU. Leakage can last 24 to 48 hours, so shock can come back.</p>':'<p><b>Call early.</b> Recheck perfusion while you wait.</p>')+say+'<p><b>Any item under “Refer now” appears?</b> Refer. Do not wait for the discussion.</p>'+go(on.flatMap(x=>x[4]))+badge('jIcuCall')+(ticks.has('settled')||past&&care.seen().shock?badge('jIcu'):''),
   stay:()=>'<p>Nothing on this list now. Look at the whole patient, not one number. A low platelet count without bleeding is not a reason on its own.</p>'+
    part('Tick again at once if','<ul><li>Poor perfusion or low BP</li><li>Bleeding</li><li>Breathless or needs more oxygen</li><li>Drowsy, confused or seizure</li><li>Less urine despite fluids, or HCT rising</li></ul>')+
    part('Recheck','<table><tr><td></td><th scope="col">Critical, or not sure</th><th scope="col">Febrile or recovery</th></tr><tr><th scope="row">Vital signs</th><td>2–4 h</td><td>4–6 h</td></tr><tr><th scope="row">Urine output</th><td>2–4 h</td><td>6–8 h</td></tr><tr><th scope="row">FBC and HCT</th><td>4–12 h</td><td>Daily</td></tr></table>')+
    '<p><b>Still worried?</b> Call ICU. This page does not overrule you.</p>'+badge('jIcuWatch')}[k]()
  return '<div class="icuHead"><h2 tabindex="-1">'+heads[k].replace('calm. ','calm. <br>')+'</h2>'+art({refer:'run',call:'call',stay:'rest'}[k])+'</div>'+body+'<p class="icuAt">Ticked at '+at+'. If the patient changes, tick again.</p><button type="button" class="icuClear" onclick="needIcu.clear()">Clear all ticks</button>'
 }
 function draw(){
  const k=verdict(),box=$('icuAnswer'),bar=$('icuBar')
  box.hidden=!k;box.dataset.k=k;box.innerHTML=answer()
  box.classList.toggle('new',k!==last);last=k
  bar.hidden=!k;bar.dataset.k=k;bar.innerHTML=k?'<b>'+heads[k]+'</b><span>See why</span>':'';$('icuSay').textContent=k?heads[k]:''
  $('icuNone').setAttribute('aria-pressed',none)
  // The bar is a pointer to the answer, so it goes once the answer is on screen.
  eye?.disconnect();if(k&&typeof IntersectionObserver!=='undefined'){eye=new IntersectionObserver(e=>{bar.hidden=e.at(-1).isIntersecting},{rootMargin:'0px 0px -150px 0px'});eye.observe(box)}
 }
 // After the 1939 "Keep Calm" poster, which is out of copyright (owner's choice, 27 Dec 2026).
 const home=()=>'<button type="button" class="icuHome" aria-label="Need ICU? Keep calm and refer ICU" onclick="journey.open(\'icu\')"><span>Keep calm<small>and</small>refer ICU</span></button>'
 const body=()=>'<div class="icuTop"><p>Tick what the patient has now.</p>'+art()+'</div><fieldset class="icuSet refer"><legend>Refer now if any</legend>'+refer.map(r=>row(r)+(r[0]==='shock'&&typeof ward==='object'?ward.icu():'')).join('')+'</fieldset><fieldset class="icuSet"><legend>Call to discuss if any</legend>'+call.map(row).join('')+'</fieldset>'+
  '<button type="button" id="icuNone" class="icuNone" aria-pressed="false" onclick="needIcu.no()">I checked. None of these</button><p id="icuSay" class="icuSay" role="status"></p><section id="icuAnswer" class="jCard" hidden></section>'+
  '<div class="jTools"><button type="button" onclick="journey.open(\'other\')">Bleeding or other problems</button><button type="button" onclick="journey.open(\'shock\')">Treat shock</button></div><button type="button" id="icuBar" class="icuBar" onclick="needIcu.see()" hidden></button>'
 function tick(id,on){on?ticks.add(id):ticks.delete(id);none=false;at=clock();draw()}
 function no(){ticks.clear();none=true;at=clock();journey.show(true);see()}
 function clear(){ticks.clear();none=false;journey.show()}
 function see(){const h=$('icuAnswer').querySelector('h2');h.focus({preventScroll:true});h.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
 return {home,art,body,draw,tick,no,clear,see,verdict,refer,call}
})()
