// Finder checks: emergencies, ward phrases, no doses, quotes unchanged. node ux/ask-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
const list=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean)
const shock=list(`
bp 70 cold hands
BP 80/60
bp 90/70
90/75
bp 100/85
sbp 88
systolic 85
BP dropping
bp low
low bp
bp crashing
bp unrecordable
cant get bp
hypotension
hypotensive
hypotention
shock
patient in shok
compensated shock
decompensated shock what to do
persistent shock
why bp dropping
collapsed in toilet
cold peripheries
cold clammy
hands cold
sejuk tangan
kaki sejuk
crt 4s
crt >3
capillary refill 5 sec
crt prolonged
delayed cap refill
weak pulse
pulse weak
thready pulse
no radial pulse
narrow pulse pressure
narrowed pp
pp 18
pulse pressure 15
poor perfusion
poorly perfused
mottled skin
map 55
bp rendah
bp turun
bp is 78
BP: 76/50 HR 130
post bolus bp still low
90/70 hr 120 plt 20
what to do if bp 80
bp 85 systolic
her bp keeps going down
bp not picking up
sys 70 dia 40
BP80/50
bp=75/40
bp 7o
pt looks shocked
tachy and cold
patient cold
peripheries cool
crt more than 3
hr 140 bp 95/80
pressure low
pressure dropping
blood pressure 82
unable to get bp
cannot record bp
Bp low
Bp unstable
patient unstable
haemodynamically unstable
bp labile
bp ok but cold
bp normal but still cold
nadi lemah
pucat
pale and sweaty
berpeluh
CRT4s`)
const rapid=list(`
vomiting blood
massive pr bleed
haematemesis
malaena
heavy bleeding
muntah darah
bleeding a lot
spo2 88
sats 90
cant breathe
SOB
short of breath
breathless
sesak nafas
desaturating
drowsy
confused
fitting
seizure
GCS 13
restless
unresponsive
patient unconscious
sawan
rr 34
gasping
post op bleeding heavily
coffee ground vomit
black stool
passing blood in stool
spo2 dropping
sats low
delirious
not responding
not arousable
sleepy
gcs drop
faint
Desat
Restless
Gcs drop
fits
not himself
deteriorating
patient getting worse
worsening
unwell
patient sick
makin teruk
syncope
RR40`)
const calm=list(`
plt drop
hct falling
no urine
bp 120/80
bp 110/70
130/80
hct 48/40
hct 40
plt 90
platelet 45
sbp 120
pp 40
crt 2
crt 3
map 70
spo2 98
gcs 15
rr 18
cold drink allowed?
what is shock
what is compensated shock
can give NSAID?
when to stop drip
24/12 admitted
day 5
temp 38.5
weight 60
bleeding gums
gum bleeding
abdominal pressure 15
airway pressure
cold sponge ok?
plt 8
hb 9
not improving fever
day 6 no fever
bp ok
bp normal
Bp high
bp high 180/100
Lact high
Demam
Dexa
Liver deranged
plt improving
70 kg quota
fever 40`)
const want=`
plt drop|5.2
plt 20 need transfuse?|11.2
platelets low
|5.2
can transfuse platelet|11.2
hct falling|5.1
hct drop|5.1
hct rising|5.0
hematocrit up|5.0
pcv naik|5.0
no urine|16.0
tak kencing|16.0
poor uo|16.0
oliguria|16.0
can give NSAID?|7.1
ibuprofen ok?|7.1
ponstan|7.1
aspirin?|f.aspirin
steroid?|7.1
dexa for dengue|7.1
pcm|7.0
panadol for fever|7.0
when to stop drip|1.2
stop ivf when|1.2
fever settled|1.1
fever gone day 5|1.1
demam kebah|1.1
defervescence|1.1
critical phase|1.1
febrile phase|1.0
drink or drip|6.0
fluid quota|6.1
quota|6.1
ns1 negative|2.1
when to do igm|2.1
which test|2.0
second dengue|0.0
why leak|0.1
warning signs|3.0
abdominal pain|3.0
vomiting|3.0
who to admit|4.0
can send home?|4.0
how often monitor|4.1
discharge criteria|18.0
when can discharge|18.0
pregnant with dengue|17.0
pregnancy|17.0
obese patient|17.2
elderly|17.2
ckd patient|17.1
heart failure|17.1
liver enzymes high|14.0
ALT 1000|14.0
myocarditis|14.1
hlh|15.0
fever came back|15.0
ferritin high|15.0
norad|12.0
pleural effusion|13.0
fluid overload|13.0
lactate|16.1
rhabdo|14.2
hb drop|11.0
epistaxis|11.0
k 6.2|16.2
low sodium|16.2
pregnant 32 weeks plt 60|17.0
can go home|18.0
gallbladder thick|0.1
pleural tap|13.0
dizzy when stand|3.0
Lact high|16.1
Acidosis|16.1
Bp high|17.2
Hematocrit naik|5.0
Liver deranged|14.0
Hlh score|15.1
Dexa|7.1
Secondary infection|0.0
Demam|1.0
bp ok|8.0
bp normal|8.0
bp stable|8.0
tachycardia|8.0
hr 140|8.0
nadi laju|8.0
bradycardia|8.1
ph 7.1|16.1
bicarb 12|16.1
on high flow|13.2
demam balik|15.0
sakit kepala|1.0
cirit|1.0
wbc low|1.0
wbc high|9.1
septic|9.1
inr high|11.2
dic|11.2
trop raised|14.1
bilirubin|14.0
dxt low|14.0
lung creps|13.0
haematuria|11.0
tak makan|6.0
when will platelets recover|5.2
bleeding gums|11.0
menses|11.0
packed cells|11.1
plr|10.1
platlets dropping|5.2
haemtocrit falling|5.1
need dialysis|16.2
what is shock|0.2
what is compensated shock|8.0`.replace('platelets low\n|','platelets low|').trim().split('\n').map(x=>x.split('|'))
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),p=await b.newPage({viewport:{width:390,height:844}}),err=[];let bad=0;p.on('pageerror',e=>err.push(e.message));p.on('dialog',d=>d.accept())
 const url='file://'+path.join(__dirname,'../dist/index.html');await p.goto(url)
 const step=async(n,fn)=>{try{const r=await fn();console.log('PASS',n,r?'· '+r:'')}catch(e){bad++;console.log('FAIL',n,'·',e.message.split('\n').slice(0,3).join(' ').slice(0,1500))}}
 const kinds=a=>p.evaluate(a=>a.map(q=>[q,cik.urgent(q)]),a)
 await step('every shock phrase stops the jokes',async()=>{const m=(await kinds(shock)).filter(x=>x[1]!=='shock');assert.equal(m.length,0,'missed: '+JSON.stringify(m));return shock.length+' phrases'})
 await step('every other emergency phrase opens rapid assessment',async()=>{const m=(await kinds(rapid)).filter(x=>x[1]!=='rapid');assert.equal(m.length,0,'missed: '+JSON.stringify(m));return rapid.length+' phrases'})
 await step('cardiac arrest and children',async()=>{assert.deepEqual((await kinds(['cardiac arrest','no pulse','asystole','not breathing'])).map(x=>x[1]),Array(4).fill('arrest'));assert.deepEqual((await kinds(['5 year old bp 70','child with dengue','10yo plt 20','baby fever','dose for 8 y/o'])).map(x=>x[1]),Array(5).fill('child'));assert.equal((await kinds(['18 year old male plt 40']))[0][1],'')})
 await step('ordinary questions raise no alarm',async()=>{const m=(await kinds(calm)).filter(x=>x[1]);assert.equal(m.length,0,JSON.stringify(m));return calm.length+' phrases'})
 await step('ward phrases reach the right passage',async()=>{const got=await p.evaluate(a=>a.map(([q,w])=>{const r=cik.find(q).topic;return [q,w,r?r[0].join('.'):'none']}),want),m=got.filter(x=>x[1]!==x[2]);assert.equal(m.length,0,JSON.stringify(m));return want.length+' phrases'})
 await step('answers are lesson text word for word, with no dose, and every button works',async()=>{
  const r=await p.evaluate(()=>{const out=[];for(const t of cik.topics){const q=t[1][0],x=cik.reply(q);out.push([q,x.kind||'',x.text||'',x.fact?cik.facts[x.fact][1]===x.text:x.lesson!=null?dengueLessons[x.lesson].sections.some(s=>s[1]===x.text):null,cik.find(q).topic===t])}
   return out})
  for(const [q,k,t,same,self] of r){if(k)continue;assert(same!==false,q);assert.doesNotMatch(t,/\d\s*(mL\/kg|mg(?!\/dL)|micrograms|units|g\/kg)/i,q)}
  const all=await p.evaluate(()=>cik.topics.map(t=>cik.quote(t[0]).text));for(const t of all)assert.doesNotMatch(t,/\d\s*(mL|mg|micrograms|units)\b(?!\/dL)/,t)
  for(const m of await p.evaluate("meds.rows.map(r=>r.name)")){const t=await p.evaluate(m=>cik.reply(m+' dose').text||'',m);assert.doesNotMatch(t,/\d\s*(mL|mg|micrograms|units|g)\b(?!\/d?L)/i,m+': '+t)}
  // Click every button reachable from the topics.
  const qs=await p.evaluate("cik.topics.map(t=>t[1][0])"),seen=new Set()
  for(const q of [...qs,'how much bolus','durian','norad dose']){
   await p.goto(url);await p.evaluate(q=>{cik.open();cik.put(q)},q);const n=await p.locator('.found>button,.alarm>button').count()
   for(let i=0;i<n;i++){await p.goto(url);await p.evaluate(q=>{cik.open();cik.put(q)},q);const l=p.locator('.found>button,.alarm>button').nth(i),t=await l.innerText();if(seen.has(t))continue;seen.add(t);const before=await p.evaluate("document.querySelectorAll('dialog[open]').length");await l.click();await p.waitForTimeout(20);assert(await p.evaluate("!$('ask').open||document.querySelectorAll('dialog[open]').length>1"),q+' → '+t+' did nothing')}
  }
  return seen.size+' different buttons'
 })
 await step('her lines never contradict the answer or joke on grave topics; she goes quiet after three',async()=>{
  const lines=await p.evaluate("[...cik.topics.map(t=>[t[1][0],t[3]||'']),...cik.chat.map(c=>['chat',c[1]])]")
  for(const [q,l] of lines){assert.doesNotMatch(l,/\b(yes please|sure|go ahead|safe|die|dead|death|kill|blood)\b/i,q+': '+l);if(/bleed|^transfuse$|aspirin|cryo|ffp|teg|shock|refractory|pregnant|hlh|heart|brain|liver|kidney|urine|warningsign|overload/.test(q))assert.equal(l,'',q)}
  assert.match(lines.find(x=>x[0]==='nsaid')[1],/^No\./);assert.match(lines.find(x=>x[0]==='steroid')[1],/^Not/)
  await p.goto(url);await p.evaluate("cik.open();['plt drop','quota','nsaid','hct rising','test'].forEach(q=>cik.put(q))");assert.equal(await p.locator('.she').count(),3);assert.equal(await p.locator('.found').count(),5)
 })
 await step('his seven questions get a direct answer; aspirin is never answered with a flat no',async()=>{
  const want={'Plt low':'Platelets','Blood transfusion':'Red cells and haemorrhage','Cryo':'Cryoprecipitate','Teg':'TEG and ROTEM','Ffp':'Fresh frozen plasma','Aspirin':'Aspirin and other antiplatelets','When to send dengue serology':'When to send dengue tests','cardiprin':'Aspirin and other antiplatelets','can stop aspirin?':'Aspirin and other antiplatelets','rotem':'TEG and ROTEM','brufen':'Avoid routine NSAIDs and steroids'}
  for(const [q,h] of Object.entries(want)){const r=await p.evaluate(q=>{const r=cik.reply(q);return [r.head,r.line,!!r.kind]},q);assert.equal(r[0],h,q);if(/aspirin|cardi/i.test(q))assert(!r[1],'no joke or No on aspirin')}
 })
 await step('suggested questions: every one has an answer, none is an emergency, none repeats, none after an alarm',async()=>{
  const bad=await p.evaluate(()=>cik.bank.filter(q=>{const r=cik.reply(q);return cik.urgent(q)||r.none||!r.text||r.plain&&!/^(HFNC)$/.test(q)}));assert.deepEqual(bad,[])
  const thin=await p.evaluate(()=>{const out=[];for(const t of cik.topics){cik.log.length=0;const x=cik.quote(t[0]);cik.log.push({q:t[1][0],...x});const l=cik.suggest();if(l.length!==3||l.some(q=>cik.quote(cik.find(q).topic[0]).head===x.head))out.push(t[1][0]+': '+l)}cik.log.length=0;return out});assert.deepEqual(thin,[])
  await p.goto(url);await p.evaluate("cik.open()");assert.deepEqual(await p.locator('.caught .hints button').allInnerTexts(),['plt low','blood transfusion','cryo','TEG','FFP','aspirin','when to send dengue serology']);assert(await p.isHidden('#askTips'))
  await p.click('.hints >> text=cryo');const one=await p.locator('#askTips button').allInnerTexts();assert.equal(one.length,3);await p.click('#askTips button >> nth=0');const two=await p.locator('#askTips button').allInnerTexts();assert(!two.includes(one[0])&&!two.includes('cryo'),two+'')
  await p.fill('#askQ','ur');const t=await p.locator('#askTips button').allInnerTexts();assert(t.length&&t.every(x=>/urine/.test(x)),t+'');await p.fill('#askQ','trombosit');assert.match((await p.locator('#askTips button').allInnerTexts()).join(),/plt low/);await p.fill('#askQ','<b>x');assert.equal(await p.locator('#askTips button').count(),0)
  await p.fill('#askQ','bp 70');assert(await p.isHidden('#askTips'),'nothing beside an emergency');await p.keyboard.press('Enter');assert(await p.isHidden('#askTips'));await p.fill('#askQ','');assert(await p.isHidden('#askTips'))
  for(const [at,first] of [['critical','HCT rising'],['febrile','when to send dengue serology'],['recovery','when to stop drip']]){await p.goto(url);await p.evaluate(at=>{journey.set(at);cik.open()},at);assert.equal(await p.locator('.caught .hints button').first().innerText(),first)}
  await p.setViewportSize({width:320,height:568});await p.goto(url);await p.evaluate("cik.open();cik.put('aspirin')");assert(await p.evaluate("$('ask').scrollWidth<=innerWidth&&document.querySelector('.askBar').getBoundingClientRect().bottom<=innerHeight+1&&document.querySelector('.askLog').clientHeight>150"));await p.setViewportSize({width:390,height:844})
 })
 await step('more of her: finished lesson group, empty search, offline and About; plain on shock and complications',async()=>{
  await p.goto(url);const n=await p.evaluate("dengueLessons.map((t,i)=>t.group==='Tests and risk'?i:-1).filter(i=>i>=0)");for(const i of n){await p.evaluate(i=>{learnV3.open();learnV3.topic(i);learnV3.answer(dengueLessons[i].correct)},i);assert.equal(await p.locator('.groupDone').count(),i===n.at(-1)?1:0)}assert.match(await p.innerText('.groupDone'),/Tests and risk complete/);assert.equal(await p.locator('.groupDone .bug').count(),0,'plain beside a perfusion case');await p.evaluate(i=>{learnV3.topic(i);learnV3.answer(dengueLessons[i].correct)},n.at(-1));assert.equal(await p.locator('.groupDone').count(),0,'once only');await p.evaluate('learnV3.index()');assert.match(await p.innerText('.learnOverview .groupDone'),/All 9 done\. Rude\./);assert(await p.isVisible('.groupDone .bug'));await p.evaluate("learnV3.show('guides');learnV3.show('lessons')");assert.equal(await p.locator('.groupDone').count(),0,'shown once')
  const w=await p.evaluate("dengueLessons.map((t,i)=>t.group==='Ward care'?i:-1).filter(i=>i>=0).sort((a,b)=>cik.grave(dengueLessons[b])-cik.grave(dengueLessons[a]))");for(const i of w)await p.evaluate(i=>{learnV3.topic(i);learnV3.answer(dengueLessons[i].correct)},i);assert(await p.isVisible('.learnFeedback .groupDone .bug'),'in the lesson when the case is not grave')
  const g=await p.evaluate("dengueLessons.map((t,i)=>/Shock/.test(t.group)?i:-1).filter(i=>i>=0)");for(const i of g)await p.evaluate(i=>{learnV3.topic(i);learnV3.answer(dengueLessons[i].correct)},i);assert.equal(await p.locator('.groupDone').count(),1);assert.equal(await p.locator('.groupDone .bug').count(),0)
  await p.evaluate("learnV3.index()");await p.fill('#learnSearch','durian');assert(await p.isVisible('.learnEmpty .bug'));await p.click('.learnEmpty >> text=Ask Cik Aedes');assert.match(await p.innerText('.found'),/No match/)
  await p.goto(url);await p.evaluate('shell33.more()');assert.equal(await p.locator('#offCard .bug').count(),0);await p.evaluate("$('sheet33').close();Object.defineProperty(navigator,'onLine',{configurable:true,get:()=>false});shell33.more()");assert.match(await p.innerText('#offCard'),/offline\. I still work/);await p.evaluate("$('sheet33').close();showInfo('aboutApp')");assert(await p.isVisible('#aboutBug .bug'))
  for(const js of ["journey.set('febrile')","journey.set('recovery')","journey.open('other')","shell33.start(4);answer(0)","shell33.start(0);answer(0);answer(0);answer(1);Object.assign(v,{shock:'1'});bedsideHome()","meds.open();meds.card(3)","tool(1)","tool(7)"]){await p.goto(url);await p.evaluate(js);assert.equal(await p.evaluate("[...(document.querySelector('dialog[open]')||document).querySelectorAll('.bug')].filter(e=>e.checkVisibility()&&!e.closest('.aeHead,.perch')).length"),0,js)}
 })
 await step('emergency: mosquito gone, one tap to shock, and she stays quiet afterwards',async()=>{
  await p.goto(url);await p.evaluate("cik.open();cik.put('plt drop')");await p.fill('#askQ','bp 70 cold hands');await p.keyboard.press('Enter');assert.equal(await p.locator('#ask .bug:visible').count(),0);assert(await p.isVisible('.siren'));const x=await p.locator('.siren').boundingBox();assert(x.y+x.height<740)
  await p.click('text=Show the answer');assert.equal(await p.locator('.she').count(),1);await p.fill('#askQ','bp 70');await p.keyboard.press('Enter');await p.click('.siren >> nth=-1');assert.match(await p.innerText('h1'),/Which shock/);assert(!await p.evaluate("$('ask').open"))
 })
 await step('no match is honest; typed text is escaped; nothing is stored',async()=>{
  await p.goto(url);await p.evaluate("cik.open()");await p.fill('#askQ','durian season');await p.keyboard.press('Enter');assert.match(await p.innerText('.found'),/Does the patient have any of these now\?[\s\S]*Start rapid assessment[\s\S]*No match in this app/)
  await p.fill('#askQ','<img src=x onerror=alert(1)> & "q"');await p.keyboard.press('Enter');assert.equal(await p.locator('.askLog img').count(),0);assert.deepEqual(await p.evaluate("[...Object.keys(localStorage).filter(k=>k!=='dengue-learn'),...Object.keys(sessionStorage)]"),[]);assert(!/onerror|img|durian/.test(await p.evaluate("localStorage.getItem('dengue-learn')||''")));await p.reload();assert.equal(await p.evaluate('cik.log.length'),0)
 })
 await step('quiz: furious when right, smug when wrong, straight-faced on shock and complications',async()=>{
  await p.goto(url);await p.evaluate("learnV3.open();learnV3.topic(6);learnV3.answer(dengueLessons[6].correct)");assert(await p.isVisible('.learnFeedback .cross'));await p.evaluate("learnV3.topic(6);learnV3.answer(1)");assert(await p.isVisible('.learnFeedback .smug'))
  await p.evaluate("learnV3.topic(8);learnV3.answer(0)");assert.equal(await p.locator('.learnFeedback .bug').count(),0);await p.evaluate("learnV3.topic(5);learnV3.answer(0)");assert.equal(await p.locator('.learnFeedback .bug').count(),0,'bleeding case');await p.evaluate("learnV3.topic(15);learnV3.answer(0)");assert.equal(await p.locator('.learnFeedback .bug').count(),0)
 })
 await step('Tools keeps its full list, and she is on Home once, and outside her header button never on journey, shock, dose or a medicine without a calculator',async()=>{
  await p.goto(url);await p.evaluate('libraryOpen()');assert.equal(await p.locator('#matches .choice:visible').count(),25)   // 2 Jan 2027: PPV/SVV, Flow change and IAP moved to More;assert(!await p.isVisible('#look'));assert.equal(await p.locator('#library .askEntry').count(),0);await p.evaluate('closeLibrary();cik.open()');assert(await p.isVisible('.caught'));await p.click('.askHead >> text=All tools');assert(await p.isVisible('#matches'))
  await p.goto(url);assert.equal(await p.locator('#welcome .bug:visible').count(),1);await p.click('.askHome');await p.waitForTimeout(400);assert(await p.isVisible('.caught'));await p.click('.stepBy');assert.equal(await p.evaluate("answers.start[0]+current"),'8rapid')
  for(const js of ["journey.set('critical')","journey.open('shock')","shell33.start(2);answer(0)",'meds.open()']){await p.goto(url);await p.evaluate(js);await p.waitForTimeout(600);assert.equal(await p.locator(js==='meds.open()'?'#medPanel .bug:not(.aeHead .bug)':'.bug:not(.aeHead .bug):visible').count(),0,js)}
  // Owner's decision, 24 Dec 2026: one Ask strip on the Meds list, and beside the medicine calculators only.
  await p.goto(url);assert.equal(await p.evaluate("(async()=>{let n=0;for(let i=0;i<46;i++){meds.open();meds.card(i);await new Promise(r=>setTimeout(r,20));mate.sync();if(!$('mdOutput'))n+=document.querySelectorAll('#medPanel .bug:not(.aeHead .bug)').length}return n})()"),0)
 })
 await step('no script errors',async()=>assert.deepEqual(err,[]))
 await b.close();console.log(bad?bad+' check(s) failed':'All finder checks passed');process.exitCode=bad?1:0
})()
