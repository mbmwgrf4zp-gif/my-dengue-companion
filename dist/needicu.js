// "Need ICU?" Tick what the patient has: refer now, call to discuss, or stay in ward (owner's decision, 25 Dec 2026).
// "Refer" is the CPG's own list (section 9.5, p. 64). "Call" is the owner's ICU practice. It has no score, reads no number and stores nothing.
const needIcu=(()=>{
 Object.assign(evidence,{
  jIcu:['§9.5, p. 64 · §9.3.2, p. 47 · Table 6, p. 28','The CPG lists these presentations for ICU referral. Dengue shock must be managed in HDU or ICU, and fluid must not wait for the bed. Referral must not rest on one clinical parameter, but on the total assessment.'],
  jIcuCall:['ICU practice','When to call for a discussion is the ICU team’s own advice. The CPG gives no such list.','ICU'],
  jIcuWatch:['Table 10, pp. 38–39 · Table 6, p. 28','Monitoring frequency by phase of illness.']})
 const steps={shock:['Treat shock',"journey.open('shock')"],bleed:['Suspected bleeding','shell33.start(4)'],organ:['Organ dysfunction','shell33.start(5)'],breath:['Respiratory support','roundsGuide.show(5)'],heart:['Myocarditis','roundsGuide.show(7)'],ill:['Patient considerations','roundsGuide.show(3)'],warn:['Warning signs without shock','shell33.start(0)'],rapid:['Start rapid assessment','shell33.start(8)']}
 // [id, what to tick, detail, how it reads in the reason line, steps to open]
 const refer=[
  ['shock','Shock, or shock again','Poor perfusion or low BP. Systolic BP can still be normal.','dengue shock',['shock']],
  ['bleed','Significant bleeding','','significant bleeding',['bleed']],
  ['breath','Breathing is failing','Acute respiratory failure.','acute respiratory failure',['breath']],
  ['brain','Drowsy, seizure or new weakness','Any altered mental status or new focal deficit.','altered mental status, seizure or new focal deficit',['organ']],
  ['heart','Heart problem','Arrhythmia, myocarditis or acute heart failure.','arrhythmia, myocarditis or acute heart failure',['heart','organ']],
  ['liver','Severe transaminitis','With or without encephalopathy.','severe transaminitis',['organ']],
  ['kidney','Complicated kidney injury','Metabolic acidosis, high potassium or fluid overload.','kidney injury with acidosis, high potassium or fluid overload',['organ']],
  ['ill','Major illness needing close monitoring','Such as end-stage kidney disease or severe heart failure.','major illness that needs close monitoring',['ill']]]
 const call=[
  ['settled','Shock that has settled','After the first bolus.','dengue shock that settled after the first bolus',['shock']],
  ['frail','High risk with warning signs','Stable now. Pregnant, frail elderly, on dialysis or with heart failure.','warning signs in a high-risk patient, stable now',['warn','ill']],
  ['worse','Getting worse, nothing above fits','HCT and lactate rising, more oxygen needed, or less urine despite fluids.','getting worse',['rapid']]]
 // A bedside monitor in 3D. On Home its screen asks "ICU?". Inside: a trace for refer, a phone for call, standby for stay. A picture only, never a reading.
 const mid='transform="translate(43 31) scale(1.350) translate(-40.500 -14)"'
 const screens={ask:'<text class="asks" x="43" y="35" text-anchor="middle">ICU?</text><path class="line" d="M11 44h20l2-1.500 2 1.500h3l2-5 3 7 2-2.500h30"/>',
  run:'<path class="breath" pathLength="1" d="M10 34h12l3-3 3 3h5l4-17 6 26 4-9h7l4-4 4 4h14"/>',
  call:'<path class="dial" '+mid+' d="M35 8.500h3l1.600 3.900-2 1.400a9 9 0 0 0 4.300 4.300l1.400-2 3.900 1.600v3a1.500 1.500 0 0 1-1.500 1.500A12.200 12.200 0 0 1 33.500 10 1.500 1.500 0 0 1 35 8.500z"/>',
  rest:'<path class="rest" '+mid+' d="M40.500 9v5.500M37 10.600a5.400 5.400 0 1 0 7 0"/>'}
 let drawn=0
 const art=(k='run')=>{
  const id='v'+(++drawn),u=x=>'fill="url(#'+id+x+')"',fade=(x,a,b)=>'<linearGradient id="'+id+x+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'
  return '<svg class="ventArt '+k+'" viewBox="0 0 96 66" aria-hidden="true" focusable="false"><defs>'+fade('f','#ffffff','#c3d0e0')+fade('s','#93a6be','#5c708b')+fade('g','#17384a','#07121c')+'<radialGradient id="'+id+'d"><stop offset="0" stop-opacity=".8"/><stop offset="1" stop-opacity="0"/></radialGradient></defs>'+
   '<ellipse cx="46" cy="61" rx="38" ry="5" '+u('d')+'/><path d="M36 52h15v7H36z" '+u('s')+'/><path d="M27 60h34" stroke="#dbe5ef" stroke-width="4"/>'+
   '<path d="M8 9l8-6h72q3 0 3 3L83 13z" fill="#fff"/><path d="M83 13l8-7q1 1 1 3v35q0 2-1.500 3L83 53z" '+u('s')+'/><rect x="3" y="9" width="80" height="46" rx="6" '+u('f')+'/><rect x="7.500" y="13.500" width="71" height="37" rx="3" '+u('g')+'/>'+screens[k]+'</svg>'
 }
 const ticks=new Set();let none=false,at='',eye=null,last=''
 const clock=()=>new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})
 const verdict=()=>refer.some(x=>ticks.has(x[0]))?'refer':call.some(x=>ticks.has(x[0]))?'call':none?'stay':''
 const heads={refer:'Refer to ICU now',call:'Call ICU to discuss',stay:'Stay in ward for now'}
 const row=([id,name,small])=>'<label class="icuTick"><input type="checkbox" '+(ticks.has(id)?'checked':'')+' onchange="needIcu.tick(\''+id+'\',this.checked)"><span>'+name+(small?'<small>'+small+'</small>':'')+'</span></label>'
 const go=ids=>'<div class="jTools">'+[...new Set(ids)].map(k=>'<button type="button" onclick="'+steps[k][1]+'">'+steps[k][0]+'</button>').join('')+'</div>'
 const part=(h,b)=>'<h3>'+h+'</h3>'+b
 function answer(){
  const k=verdict();if(!k)return ''
  const on=[...refer,...call].filter(x=>ticks.has(x[0])),why=on.map(x=>x[3]).join('; ')
  const say=part('Say when you call','<ol><li><b>Why:</b> '+why+'.</li><li><b>Illness day.</b></li><li><b>Fluid given so far.</b></li><li><b>What has not improved.</b></li></ol>')
  const body={
   refer:()=>'<p><b>Start treatment now.</b> Do not wait for the bed.</p>'+say+go(on.flatMap(x=>x[4]))+badge('jIcu'),
   call:()=>(ticks.has('settled')?'<p class="icuCare"><b>Call now.</b> The CPG says dengue shock is managed in HDU or ICU. Leakage can last 24 to 48 hours, so shock can come back.</p>':'<p><b>Call early.</b> Recheck perfusion while you wait.</p>')+say+'<p><b>Any item under “Refer now” appears?</b> Refer. Do not wait for the discussion.</p>'+go(on.flatMap(x=>x[4]))+badge('jIcuCall')+(ticks.has('settled')?badge('jIcu'):''),
   stay:()=>'<p>Nothing on this list now. Look at the whole patient, not one number. A low platelet count without bleeding is not a reason on its own.</p>'+
    part('Tick again at once if','<ul><li>Poor perfusion or low BP</li><li>Bleeding</li><li>Breathless or needs more oxygen</li><li>Drowsy, confused or seizure</li><li>Less urine despite fluids, or HCT rising</li></ul>')+
    part('Recheck','<table><tr><td></td><th scope="col">Critical, or not sure</th><th scope="col">Febrile or recovery</th></tr><tr><th scope="row">Vital signs</th><td>2–4 h</td><td>4–6 h</td></tr><tr><th scope="row">Urine output</th><td>2–4 h</td><td>6–8 h</td></tr><tr><th scope="row">FBC and HCT</th><td>4–12 h</td><td>Daily</td></tr></table>')+
    '<p><b>Still worried?</b> Call ICU. This page does not overrule you.</p>'+badge('jIcuWatch')}[k]()
  return '<div class="icuHead"><h2 tabindex="-1">'+heads[k]+'</h2>'+art({refer:'run',call:'call',stay:'rest'}[k])+'</div>'+body+'<p class="icuAt">Ticked at '+at+'. If the patient changes, tick again.</p><button type="button" class="icuClear" onclick="needIcu.clear()">Clear all ticks</button>'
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
 const home=()=>'<button type="button" class="icuHome" aria-label="Need ICU?" onclick="journey.open(\'icu\')">'+art('ask')+'</button>'
 const body=()=>'<div class="icuTop"><p>Tick what the patient has now.</p>'+art()+'</div><fieldset class="icuSet refer"><legend>Refer now if any</legend>'+refer.map(row).join('')+'</fieldset><fieldset class="icuSet"><legend>Call to discuss if any</legend>'+call.map(row).join('')+'</fieldset>'+
  '<button type="button" id="icuNone" class="icuNone" aria-pressed="false" onclick="needIcu.no()">I checked. None of these</button><p id="icuSay" class="icuSay" role="status"></p><section id="icuAnswer" class="jCard" hidden></section>'+
  '<div class="jTools"><button type="button" onclick="journey.open(\'other\')">Bleeding or other problems</button><button type="button" onclick="journey.open(\'shock\')">Treat shock</button></div><button type="button" id="icuBar" class="icuBar" onclick="needIcu.see()" hidden></button>'
 function tick(id,on){on?ticks.add(id):ticks.delete(id);none=false;at=clock();draw()}
 function no(){ticks.clear();none=true;at=clock();journey.show(true);see()}
 function clear(){ticks.clear();none=false;journey.show()}
 function see(){const h=$('icuAnswer').querySelector('h2');h.focus({preventScroll:true});h.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
 return {home,art,body,draw,tick,no,clear,see,verdict,refer,call}
})()
