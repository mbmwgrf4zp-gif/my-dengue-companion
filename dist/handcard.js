// Handover card. Opens from Copy handover on a result page (owner's decisions, 26 Dec 2026).
// Four quick choices, all optional: last treatment, time, response, recheck. The doctor picks the recheck time; nothing is chosen for them.
// It calculates no new dose. A volume is the one on the result page, and it is written as given only after a tap. Nothing is stored; New patient clears it.
const handCard=(()=>{
 const el=()=>$('handCard'),MIN=6e4,MYT=288e5
 let st={},was='',touched=0
 // Malaysian time, like the rest of the app.
 const iso=ms=>new Date(ms+MYT).toISOString(),clock=ms=>{const [h,m]=iso(ms).slice(11,16).split(':').map(Number);return (h%12||12)+'.'+String(m).padStart(2,'0')+(h<12?'\u00a0am':'\u00a0pm')}
 const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),date=ms=>{const d=iso(ms);return +d.slice(8,10)+' '+months[d.slice(5,7)-1]}
 const when=ms=>clock(ms)+(iso(ms).slice(0,10)===iso(Date.now()).slice(0,10)?'':', '+date(ms))
 const route=()=>current.startsWith('@')?current.slice(1):''
 const step=()=>JSON.stringify([path,current,reviewing])
 const recovering=()=>care.now()==='Recovery'&&!care.seen().shock
 const level=()=>care.seen().shock||/shock$|shock,/.test(care.now())?'shock':recovering()?'recovery':'critical'
 // What the doctor has already told the pathway. The latest answer wins.
 function known(){
  const at=[...path,current].map(k=>k.replace('@','')).filter(k=>/^[bcd](Stage|First|Second|Third|High|Repeat|Initial|Monitor)$/.test(k))
  const x=at.findLast(k=>/^[cd]/.test(k))?.[0]||'',r=k=>['better','same','worse','again'][choose(k)]
  let tx='',re,amt='',under=false
  for(const k of at){
   const c=k[0]==='c',i=choose(k)
   if(/^[cd]Stage$/.test(k)){const s=['none','first','first','second',...(c?['colloid']:[])][i]||'';if(s){tx=s;re='';amt='';under=i===1}}
   else if(/^[cd]First$/.test(k)&&answers[k]){tx='first';re=r(k);amt='';under=false}
   else if(/^[cd]Second$/.test(k)&&answers[k]){tx='second';re=r(k);amt='';under=false}
   else if(k==='cRepeat'&&answers[k]&&tx!=='colloid'){tx='second';re='';amt='';under=false}
   else if(k==='cThird'&&answers[k]){tx='colloid';re=r(k);amt='';under=false}
   else if(/^b(First|Second|High)$/.test(k)&&answers[k]){tx='iv';amt={bFirst:'3–5 mL/kg/h',bSecond:'2–3 mL/kg/h',bHigh:'5–7 mL/kg/h'}[k];re=i===0?'better':'';under=false}
  }
  if(v.blood45==='1'){tx='blood';re='';amt='';under=false}
  return {x,tx,re:re||'',amt,under}
 }
 const names=x=>({none:'Nothing yet',iv:'IV crystalloid',first:x==='d'?'First bolus':'First crystalloid',second:x==='d'?'Second bolus':'Second crystalloid',colloid:'Colloid',blood:'Blood',pressor:'Vasopressor',other:'Other'})
 const responses={better:'Improved',same:'Unchanged',worse:'Worse',again:'Shock came back',early:'Too early to say'}
 const fluid=k=>['iv','first','second','colloid','blood'].includes(k)
 const weightOK=()=>{const m=bodyMass(+v.kg,+v.height,+v.sex);return !(yn('preg')&&!v.pw)&&m.bmi>0&&v.fb===(m.bmi>27.5?'Adjusted':'Actual')&&v.dose>0&&v.dose===m[v.fb]}
 // The volume exactly as the result page shows it.
 function volume(plan){
  const [lo,hi,,bolus]=plan.dose,w=plan.page===19?Math.min(v.dose,70):v.dose
  return weightOK()?fmt(lo*w,1)+(lo===hi?'':'–'+fmt(hi*w,1))+(bolus?' mL':' mL/h'):''
 }
 // One tap to say the planned first volume was the one given. Only a single figure, and only when the page would show it.
 function asPlanned(){
  const {x}=known(),p=st.tx==='first'&&x&&plans[x+'Initial'];if(!p?.dose||hold45(x+'Initial')||hctConflict44(x+'Initial'))return ''
  const t=volume(p);return t&&p.dose[0]===p.dose[1]?t+(p.dose[3]?'':' for '+p.dose[2]):''
 }
 const changed=()=>{const k=known();return st.tx!==k.tx&&!(st.tx==='none'&&!k.tx)||st.re!==k.re}
 function planned(){
  const k=route(),plan=plans[k];if(!plan?.dose)return []
  const out=[],held=hold45(k)
  if(bridge45(k))out.push('MAJOR BLEEDING: packed red cells 5–10 mL/kg'+(Number.isFinite(quotaWeight44())?' ('+prbcVolume42(v.dose)+')':'')+(v.blood45==='1'?', started.':' first. Crystalloid only while blood is coming.'))
  if(hctConflict44(k))return [...out,'HCT values conflict. Recheck before more fluid.']
  if(held)return [...out,'Planned fluid '+holdWords45[held]+'.']
  // Once a treatment or response is entered here, the page behind may be one step old. Its dose must not read as the next one.
  if(changed())return [...out,'Reassess the response before more fluid.']
  const [lo,hi,time,bolus]=plan.dose,per=lo+(lo===hi?'':'–'+hi)+(bolus?' mL/kg':' mL/kg/h'),vol=volume(plan)
  if(!vol&&plan.page===19)return [...out,'Planned fluid: weight and height needed before a rate is given.']
  return [...out,'Planned, not given: '+plan.fluid+' '+(vol?vol+' ('+per+')':per)+', '+time+'.'+(st.tx&&st.tx!=='none'?' Check what was already given.':'')]
 }
 function readings(){
  const {pp,u,b,c,d}=facts(),out=[]
  if(Number.isFinite(pp))out.push('BP '+fmt(n('sbp'))+'/'+fmt(n('dbp'))+', pulse pressure '+fmt(pp))
  if(n('hr')>0)out.push('HR '+fmt(n('hr')))
  if(n('crt')>=0&&v.crt!=='')out.push('refill '+fmt(n('crt'))+' s')
  if(Number.isFinite(d))out.push('HCT '+fmt(b)+' to '+fmt(c)+'% ('+(d>0?'+':'')+fmt(d/b*100)+'% change)');else if(c>0&&c<=100&&!hctIssue())out.push('HCT '+fmt(c)+'%')
  if(n('plt')>0)out.push('platelets '+fmt(n('plt')))
  if(Number.isFinite(u))out.push('urine '+fmt(u,2)+' mL/kg/h')
  return out
 }
 function missing(){
  const {pp,u,c,d,day}=facts(),given=st.tx&&st.tx!=='none'
  return [!st.tx&&'last treatment',given&&!st.at&&!st.under&&'time given',given&&!st.re&&!st.under&&'response',!Number.isFinite(pp)&&'BP',!(n('hr')>0)&&'heart rate',!(c>0)?'HCT':!Number.isFinite(d)&&'second HCT to compare',!Number.isFinite(u)&&'urine output',!(day>0)&&'illness day',!weightOK()?'fluid weight':estimated44()&&'measured weight',!st.next&&'recheck time'].filter(Boolean)
 }
 function message(){
  const f=facts(),x=known().x,given=st.tx&&st.tx!=='none',name=st.tx==='other'?(st.note.trim()?'Other, see note':'Other, not stated'):names(x)[st.tx],l=level()
  const weight=weightOK()?fmt(v.dose,2)+' kg, '+weightName44(v.fb).toLowerCase()+' weight'+(estimated44()?' (estimated)':'')+(pregLabel44()?'. '+pregLabel44():''):''
  const flags=signs45().all.map(a=>a[1]),r=readings(),m=missing(),led=ledger()
  const treat=st.tx==='none'?'None yet':given?name+(st.under?' (underway)':'')+(st.amt&&fluid(st.tx)?', '+st.amt:'')+(st.at?', '+when(st.at):''):''
  return [
   ['Dengue handover, '+date(Date.now())+', '+clock(Date.now()),'Bed: ____'],
   ['Problem: '+[care.now()||plans[route()]?.title||'Dengue review',f.day>0?'illness day '+fmt(f.day,0):''].filter(Boolean).join(', '),care.line(),patientHas.names().length&&'Also has: '+patientHas.names().map(x=>x==='Beta-blocker'?'on a beta-blocker':x==='Older adult'?'age 60 or over':x).join(', ')+(patientHas.has(8)?'. HCT unreliable for leakage':''),patientHas.denied().length&&'Does not have: '+patientHas.denied().map(x=>x.toLowerCase()).join(', '),weight&&'Fluid weight: '+weight],
   [treat&&'Last treatment: '+treat,given&&st.re&&'Response: '+responses[st.re],bloodNow.line(),st.note.trim()&&'Note: '+st.note.trim()],
   [r.length&&'Readings: '+r.join('; '),flags.length&&'Concern: '+flags.join(', '),flowLine45(),events.length&&'Recorded intake '+fmt(led.a,0)+' mL, output '+fmt(led.o,0)+' mL (recorded only)'],
   planned(),
   [st.next&&'RECHECK AT '+when(st.next)+': '+{shock:'capillary refill, pulse pressure, mental state, BP, hourly urine, HCT',recovery:'vital signs, urine, FBC',critical:'perfusion, vital signs, urine, FBC with HCT'}[l]],
   [m.length&&'Not done or not entered: '+m.join(', ')],
   ['Notify dengue within 24 hours of diagnosis.','From MY Dengue Companion. Check against the chart.']
  ].map(a=>a.filter(Boolean).join('\n')).filter(Boolean).join('\n\n')
 }
 const usual={shock:['In shock: every 15–30 min until stable, then every 1–2\u00a0h.',120],critical:['Critical phase: every 2–4 h. Sooner with bleeding or any change.',240],recovery:['Recovery: every 4–6 h.',360]}
 const chip=(k,val,label,on)=>'<button type="button" data-k="'+k+'" data-v="'+val+'" aria-pressed="'+!!on+'">'+label+'</button>'
 const row=(id,title,body,after='')=>'<section role="group" aria-labelledby="hc-'+id+'"><h3 id="hc-'+id+'">'+title+'</h3><div class="hcRow">'+body+'</div>'+after+'</section>'
 const clockInput=(k,label)=>st[k+'Set']?'<label class="hcTime">'+label+' (24 h)<input type="time" data-time="'+k+'" value="'+(st[k]?iso(st[k]).slice(11,16):'')+'"></label>':''
 function draw(){
  const k=known(),N=names(k.x),given=st.tx&&st.tx!=='none',list=['none',...(k.x?['first','second']:['iv']),'colloid','blood','pressor','other'],p=asPlanned(),l=level(),late=st.next&&(st.next-Date.now())/MIN>usual[l][1]+1
  if(st.tx&&!list.includes(st.tx))list.splice(1,0,st.tx)
  $('hcBody').innerHTML='<p class="hcWho">'+[care.now()||plans[route()]?.title||'Dengue review',weightOK()?fmt(v.dose,2)+' kg'+(estimated44()?', estimated':''):'no weight'].join(' · ')+'</p>'+
   row('tx','Last treatment',list.map(t=>chip('tx',t,N[t],st.tx===t)).join(''),given&&fluid(st.tx)?'<div class="hcAmt">'+(p?chip('amt',p,p+', as planned',st.amt===p):'')+'<label>Amount given (mL)<input type="number" inputmode="decimal" min="1" max="10000" data-amt value="'+(st.typed||'')+'"></label></div><p class="hcBad" role="status"></p>':'')+
   (given?row('at','Given at',[[0,'Now'],[15,'15 min ago'],[30,'30 min ago'],[60,'1 h ago'],['set','Set time']].map(([m,s])=>chip('at',m,s,st.atPick===String(m))).join(''),clockInput('at','Given at')+(st.at?'<p class="hcIs">'+when(st.at)+'</p>':''))+
    row('re','Response',Object.entries(responses).filter(([r])=>r!=='again'||l==='shock').map(([r,s])=>chip('re',r,s,st.re===r)).join('')):'')+
   row('next','Recheck in',[[15,'15 min'],[30,'30 min'],[60,'1 h'],[120,'2 h'],[240,'4 h'],['set','Set time']].map(([m,s])=>chip('next',m,s,st.nextPick===String(m))).join(''),clockInput('next','Recheck at')+(st.next?'<p class="hcIs">At '+when(st.next)+'</p>':'')+'<p class="hcTip">'+usual[l][0]+'</p>'+(late?'<p class="hcLate">Later than the usual time.</p>':''))+
   '<label class="hcNote">Anything else<input type="text" maxlength="160" data-note autocomplete="off" placeholder="Such as noradrenaline running"><small>No name or IC number.</small></label>'
  el().querySelector('[data-note]').value=st.note;text()
 }
 function text(){$('hcText').textContent=message()}
 function pick(b){
  const {k,v:x}=b.dataset,off=b.getAttribute('aria-pressed')==='true';touched=Date.now()
  if(k==='tx'){st.tx=off?'':x;Object.assign(st,{amt:'',typed:'',under:false,re:'',at:0,atPick:'',atSet:false})}
  else if(k==='re')st.re=off?'':x
  else if(k==='amt'){st.amt=off?'':x;st.typed=''}
  else{st[k+'Pick']=off?'':x;st[k+'Set']=!off&&x==='set';st[k]=off||x==='set'?0:Date.now()+(k==='at'?-1:1)*x*MIN}
  $('hcSay').textContent='';draw()
  ;[...el().querySelectorAll('[data-k="'+k+'"]')].find(e=>e.dataset.v===x)?.focus({preventScroll:true})
  if(x==='set'&&!off)el().querySelector('[data-time="'+k+'"]').focus()
 }
 function input(e){
  const t=e.target;touched=Date.now()
  if('note' in t.dataset)st.note=t.value.replace(/\s+/g,' ')
  else if('amt' in t.dataset){const x=+t.value,ok=t.value!==''&&x>=1&&x<=10000;st.typed=t.value;st.amt=ok?fmt(x,0)+' mL':'';el().querySelector('.hcBad').textContent=t.value!==''&&!ok?'Check the amount. Use mL, 1 to 10,000.':'';el().querySelector('[data-k=amt]')?.setAttribute('aria-pressed','false')}
  else if(t.dataset.time){
   // The nearest past time for a treatment, the next coming one for a recheck.
   const k=t.dataset.time,m=/^(\d\d):(\d\d)$/.exec(t.value);let ms=0
   if(m){ms=Date.parse(iso(Date.now()).slice(0,10)+'T'+t.value+':00.000Z')-MYT;if(k==='at'&&ms>Date.now())ms-=864e5;if(k==='next'&&ms<=Date.now())ms+=864e5}
   st[k]=ms;const box=t.closest('section');box.querySelector('.hcIs')?.remove();if(ms)t.closest('label').insertAdjacentHTML('afterend','<p class="hcIs">'+(k==='next'?'At ':'')+when(ms)+'</p>')
   if(k==='next'){box.querySelector('.hcLate')?.remove();if(ms&&(ms-Date.now())/MIN>usual[level()][1]+1)box.insertAdjacentHTML('beforeend','<p class="hcLate">Later than the usual time.</p>')}
  }
  $('hcSay').textContent='';text()
 }
 function open(){
  if(n('age')<18){alert('Adult pathway unavailable.');return}
  const k=known(),now=step()+JSON.stringify(k)
  // A new step, or ten quiet minutes, starts a clean card. Old times and responses never carry over by themselves.
  if(now!==was||Date.now()-touched>6e5||st.next&&st.next<Date.now())st={tx:k.tx,re:k.re,amt:k.amt,under:k.under,typed:'',at:0,atPick:'',atSet:false,next:0,nextPick:'',nextSet:false,note:''}
  was=now;touched=Date.now()
  el().innerHTML='<div class="sheetTitle">'+backButton("$('handCard').close()")+'<h2 tabindex="-1" autofocus>Handover</h2><i></i></div><p class="hcLead">Skip anything you do not know.</p><div id="hcBody"></div><details class="hcSee"><summary>See the message</summary><pre id="hcText"></pre></details><div class="hcEnd"><p id="hcSay" role="status"></p><button type="button" class="primary" onclick="handCard.copy()">Copy</button>'+(navigator.share?'<button type="button" onclick="handCard.share()">Share</button>':'')+'</div>'
  draw();el().showModal();el().scrollTop=0
 }
 const bad=()=>{if(!st.typed||st.amt||!fluid(st.tx))return false;$('hcSay').textContent='Check the amount given.';el().querySelector('[data-amt]').focus();return true}
 async function copy(){
  if(bad())return;text()
  try{await navigator.clipboard.writeText(message());$('hcSay').textContent='Handover copied. Add the bed number after pasting.'}
  catch{el().querySelector('.hcSee').open=true;$('hcSay').textContent='Copy is blocked here. Select the message and copy it.';getSelection().selectAllChildren($('hcText'))}
 }
 async function share(){
  if(bad())return;text()
  try{await navigator.share({text:message()})}catch(e){if(e.name!=='AbortError')$('hcSay').textContent='Share did not open. Use Copy.'}
 }
 el().addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)pick(b);else if(e.target===el()){const r=el().getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)el().close()}})
 el().addEventListener('input',input)
 // Leaving this result page, by Reassess, Other problem or the next answer, ends the card, even if the same page comes back.
 new MutationObserver(()=>{if(was&&!was.startsWith(step()))was=''}).observe($('companion'),{childList:true})
 return {open,copy,share,message}
})()
