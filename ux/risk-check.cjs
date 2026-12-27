// High-risk patients and Pregnancy & anaesthesia: same words as before the new layout, the right cards, Back, and small screens. OLD=<earlier dist> node ux/risk-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),fs=require('fs'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[]
 const open=async(w=390,h=844,d=path.join(__dirname,'../dist'))=>{const p=await(await b.newContext({viewport:{width:w,height:h}})).newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+d+'/index.html');return p}
 const names=['Pregnancy','Heart failure','CKD / ESKD','Cirrhosis','Diabetes','Hypertension','Older adult','Obesity','Thalassaemia','Beta-blocker']
 let p=await open();await p.evaluate("roundsGuide.show(3)")
 const cards=()=>p.locator('.rgCard h3').allInnerTexts(),tile=n=>p.locator('.rgPicks button',{hasText:n})
 assert.deepEqual(await p.locator('.rgPicks button').allInnerTexts(),names);assert.deepEqual(await cards(),[])
 for(const n of names){await tile(n).click();assert.deepEqual(await cards(),[n]);assert.equal(await tile(n).getAttribute('aria-pressed'),'true');assert.ok(await p.locator('.rgCard li').count()>=2,n);await tile(n).click();assert.deepEqual(await cards(),[])}
 await tile('Diabetes').click();await tile('CKD').click();assert.deepEqual(await cards(),['CKD / ESKD','Diabetes'],'newest first')
 assert.equal(await p.locator('.rg button',{hasText:'Medication review'}).count(),1,'one Medication review button')
 await p.click('.rgCard >> text=KDIGO');assert.match(await p.locator('.rg h2').innerText(),/KDIGO/);await p.click('.rgNav button');assert.deepEqual(await cards(),['CKD / ESKD','Diabetes'],'Back keeps the choice')
 assert.ok(!await p.evaluate(()=>JSON.stringify({...localStorage,...sessionStorage}).match(/ESKD|risk/i)),'nothing stored')
 await p.reload();await p.evaluate("roundsGuide.show(3)");assert.deepEqual(await cards(),[],'a new patient starts clean')
 // Every word of both pages, against an earlier build.
 if(process.env.OLD){const words=async(q,i)=>q.evaluate(i=>{roundsGuide.show(i);if(i===3&&roundsGuide.risk)for(let k=9;k>=0;k--)roundsGuide.risk(k);const r=document.querySelector('.rg').cloneNode(true);r.querySelectorAll('.rgNav,.rgPicks,button,h2,[role=status]').forEach(e=>e.remove());return [...r.querySelectorAll('summary,h3,h4,b,p,li,.origin span,.rgFold')].length&&r.textContent.replace(/Tap all that apply\./,'').replace(/\s+/g,'')},i)
  const q=await open(390,844,process.env.OLD);for(const i of [2,3]){const sort=s=>i===3?s.replace(/CPGMalaysia.*comorbidity\./,''):s;const [n,o]=[sort(await words(p,i)),sort(await words(q,i))];assert.ok(o.length>800);assert.equal(n,o,'wording of page '+i)}}
 else console.log('(wording not compared: set OLD)')
 for(const [w,h] of [[320,568],[375,667],[390,844],[768,1024],[1280,800]]){const q=await open(w,h);for(const i of [2,3]){await q.evaluate(i=>{roundsGuide.show(i);if(i===3)for(let k=9;k>=0;k--)roundsGuide.risk(k)},i)
  const r=await q.evaluate(()=>{const d=document.querySelector('dialog[open]'),B=[...d.querySelectorAll('button')].filter(e=>e.checkVisibility());return {wide:d.scrollWidth>d.clientWidth,low:B.filter(e=>e.getBoundingClientRect().height<44).map(e=>e.innerText),wrap:[...d.querySelectorAll('.rgPicks button')].filter(e=>e.getBoundingClientRect().height>56).map(e=>e.innerText),inline:B.filter(e=>e.previousSibling&&e.previousSibling.nodeType===3&&e.previousSibling.data.trim()).length,small:[...d.querySelectorAll('.rgCard *')].filter(e=>e.checkVisibility()&&parseFloat(getComputedStyle(e).fontSize)<13).length}})
  assert.deepEqual(r,{wide:false,low:[],wrap:[],inline:0,small:0},w+' page '+i)}await q.context().close()}
 // Found by name through Cik Aedes, and from Tools in two taps. Longer questions are not caught by the name.
 {const q=await open(),to=async t=>q.evaluate(t=>(cik.reply(t).to||[]).map(x=>x[0]),t)
  for(const t of ['high risk patients','High-risk patients?','high risk','comorbidities','pesakit berisiko tinggi','patient considerations'])assert.equal((await to(t))[0],'High-risk patients',t)
  for(const t of ['high risk of bleeding','high risk procedure platelet 40','high risk patient in shock','high risk patient bp 80/40'])assert.ok(await q.evaluate(t=>{const r=cik.reply(t);return r.text!=='Closest pages in this app:'||r.to[0][0]!=='High-risk patients'},t),t)
  await q.click('.icuHome');await q.click('#appFoot >> text=Tools');const ring=()=>q.evaluate("getComputedStyle($('library').querySelector('[data-back]')).outlineStyle");assert.equal(await ring(),'none','no ring after a tap');await q.keyboard.press('Tab');await q.keyboard.press('Shift+Tab');assert.equal(await ring(),'solid','ring for the keyboard');await q.click('#matches >> text=High-risk');assert.equal(await q.locator('.rgPicks button').count(),10);await q.click('.rgNav button');assert.ok(await q.locator('#matches .choice').count()===28,'Back returns to Tools')}
 assert.deepEqual(err,[]);await b.close();console.log('All high-risk checks passed')
})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
