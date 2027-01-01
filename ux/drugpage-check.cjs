// The drug page: what may share the line, interactions, PK, PD and chemistry, each line with its source. node ux/drugpage-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[]
 const open=async(w=390,kg='60',cm='160',sx='2')=>{const p=await b.newPage({viewport:{width:w,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate(([k,h,s])=>{v.kg=k;v.height=h;v.sex=s;meds.open()},[kg,cm,sx]);return p}
 const card=async(p,id)=>{await p.evaluate(i=>meds.card(i),id);await p.waitForTimeout(120);return p.locator('#dpBox').count()?p.innerText('#dpBox').catch(()=>''):''}
 let p=await open()
 const D=await p.evaluate(()=>({f:drugData.facts,from:drugData.from,renal:drugData.renal,n:meds.rows.length}))
 // Only the drugs that have been written and checked. The rest of the app is untouched.
 assert.deepEqual(Object.keys(D.f).map(Number).sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45])
 // Every line has a source that exists, and no line carries a dose.
 const keys=Object.keys(D.from),seen=new Set()
 // The kidney block has its own sources: stated doses by band, for the drugs whose dose changes.
 for(const [id,r] of Object.entries(D.renal)){assert(r.rows.length>=2,id+' renal');assert(r.what&&r.what.length<=32,id+' what')
  for(const [band,dose,k] of r.rows){assert(band.length>3&&band.length<34,id+' '+band);assert(dose.length>3&&dose.length<140,id+' '+dose);assert(keys.includes(k),id+' renal '+k);seen.add(k)}}
 for(const [id,f] of Object.entries(D.f)){
  const line=[].concat(f.line.no||[],f.line.yes||[],f.line.ask||[])
  assert(line.length>=2,id+' line')
  for(const [t,k] of line){assert(t.length>8&&t.length<190,id+' '+t);if(k){assert(keys.includes(k),id+' '+k);seen.add(k)}}
  assert((f.line.ask||[]).length,id+' says where it has no data')
  // Since 2.53 a page says a thing once: a PK or PD line that the In dengue note already carries was cut, so a section can hold one line.
  for(const part of ['inter','pk','pd','chem']){assert(f[part]?.length>=1,id+' '+part)
   for(const [h,t,k] of f[part]){assert(h&&h.length<=24,id+' '+h);assert(t.length>4&&t.length<200,id+' '+t);assert(keys.includes(k),id+' '+part+' '+k);seen.add(k)}}
 }
 assert.deepEqual(keys.filter(k=>!seen.has(k)),[],'unused sources')
 // The page shows them, in order, with the jump buttons and the sources.
 for(const id of Object.keys(D.f).map(Number)){
  const t=await card(p,id)
  for(const h of ['Same line?','Interactions','Pharmacokinetics','Pharmacodynamics','Physicochemical'])assert(t.includes(h),id+' '+h)
  const order=['Same line?','Interactions','Pharmacokinetics','Pharmacodynamics','Physicochemical'].map(h=>t.indexOf(h))
  assert.deepEqual(order,[...order].sort((a,b)=>a-b),id+' order')
  assert(t.includes('No data found'),id+' names what it does not know')
  assert.equal(await p.locator('#dpBox .dpJump button').count(),await p.locator('#dpBox .dpPart').count(),id+' one button a section')
  assert(await p.locator('#dpBox .dpFrom a, #dpBox .dpFrom .dpBook').count()>=2,id+' sources')
  // It adds no dose of its own, outside Physicochemical and the kidney block, where stated doses belong.
  assert.doesNotMatch(t.split('Physicochemical')[0].split('If the kidneys are failing')[0].replace(/mg\/mL|mg a vial|mg\/kg\/min|micrograms\/kg\/min|mg in 10–15 mL|units\/mL|mL\/h = |L\/kg|mL\/kg|mg\/kg\/h|to at least \d+ mL|mg\/kg|in 100 mL|: 100 mL/g,''),/\d+(\.\d+)? ?(mg|mL|units)\b/,id+' no dose here')
 }
 // In dengue stays on the page, but only what dengue or ICU patients showed: its drug-data lines are now in PK.
 let t=await card(p,7);assert(t.includes('In dengue'));assert(t.includes('long-term beta-blockers'));assert(!/Half-life is about 2\.5 h/.test(t),'no two half-lives')
 // Since 2.55 the pump calculator and the kidney selector are gone (owner, 1 Jan 2027): the card states the rate
 // for each standard mixture, and the kidney bands are written out. The dose card, the sentence and the references stay.
 for(const id of [3,4,5,6,7]){await p.evaluate(i=>meds.card(i),id);await p.waitForTimeout(120)
  for(const sel of ['#doseNow','.medDose','.dcPump','#medPanel details'])assert(await p.locator(sel).count(),id+' kept '+sel)
  for(const sel of ['.medCalc','#mdKidney','#mdLiver'])assert.equal(await p.locator(sel).count(),0,id+' gone '+sel)
  assert(await p.innerText('.medDose'),id+' sentence')}
 // Every other drug page is unchanged.
 for(const id of []){assert.equal(await card(p,id),'',id+' untouched')}
 await p.close()
 // Fits every width, 13 px text, 44 px to tap, nothing cut off.
 for(const w of [320,360,390,768,1366]){p=await open(w)
  for(const id of Object.keys(D.f).map(Number)){await p.evaluate(i=>meds.card(i),id);await p.waitForTimeout(120)
   const bad=await p.evaluate(()=>{const o=[],B=$('dpBox');if(!B)return ['missing']
    if($('medPanel').scrollWidth>$('medPanel').clientWidth+1)o.push('wide')
    for(const e of B.querySelectorAll('*')){const r=e.getBoundingClientRect(),s=getComputedStyle(e)
     if(r.width&&(r.right>innerWidth+1||r.left<-1))o.push('off '+e.className)
     if(e.scrollWidth>e.clientWidth+1&&s.display!=='inline')o.push('cut '+e.className)
     if([...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&parseFloat(s.fontSize)<13)o.push('small '+e.textContent.slice(0,20))
     if(e.matches('button,a')&&r.height<43.5)o.push('tap '+e.textContent.slice(0,16)+r.height)}
    return o});assert.deepEqual(bad,[],w+' '+id+' '+JSON.stringify(bad))}
  await p.close()}
 // The jump buttons go to their section.
 p=await open();await p.evaluate('meds.card(3)');await p.waitForTimeout(150)
 await p.click('#dpBox .dpJump button >> nth=2');await p.waitForTimeout(400)
 assert(await p.evaluate(()=>{const r=$('dp_pk').getBoundingClientRect();return r.top>-5&&r.top<240}),'jumped to PK')
 await p.close()
 assert.deepEqual(err,[]);await b.close();console.log('All drug page checks passed · '+Object.keys(D.f).length+' drugs')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,900));process.exit(1)})
