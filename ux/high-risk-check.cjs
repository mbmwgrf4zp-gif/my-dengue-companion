// High-risk patients come first: asked on the weight page, first on Tools, kept 24 hours beside the weight and only for that patient (owner's decision, 30 Dec 2026). node ux/high-risk-check.cjs
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],url='file://'+path.join(__dirname,'../dist/index.html')
 const ctx=async(w=390,h=844)=>{const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'}),p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>err.push(e.message));await p.goto(url);await p.waitForTimeout(200);return p}
 const rec=p=>p.evaluate("JSON.parse(localStorage.getItem('dengue-patient')||'null')"),names=p=>p.evaluate("patientHas.names().join()"),fill=p=>p.evaluate("gate.guess('kg',60);gate.guess('height',160)"),strip=p=>p.innerText('#matches .strip')
 const tools=async p=>{await p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.id!=='gate'&&d.close());libraryOpen()");await p.waitForTimeout(150);return strip(p)}
 let p=await ctx()
 // Asked, never compulsory. Six, then More.
 assert.deepEqual(await p.locator('.gateHas [data-has]').allInnerTexts(),['Diabetes','Hypertension','Kidney disease','Heart failure','Thalassaemia','Older adult']);assert.match(await p.innerText('.gateHas p'),/not known/)
 await fill(p);assert(!await p.isDisabled('.go'),'nothing tapped, still free to go on');assert(await p.isVisible('.shockNow'))
 await p.click('.moreHas');assert.deepEqual((await p.locator('.gateHas [data-has]').allInnerTexts()).slice(6),['Cirrhosis','Obesity','Beta-blocker']);assert.equal(await p.locator('.moreHas').count(),0)
 await p.click('[data-has="9"]');await p.click('[data-has="4"]');await p.click('[data-has="4"]');await p.click('[data-has="8"]');assert.equal(await p.getAttribute('[data-has="8"]','aria-pressed'),'true');assert.equal(await p.getAttribute('[data-has="4"]','aria-pressed'),'false','a second tap clears it')
 assert.equal(await p.evaluate("patientHas.state(4)"),'','cleared means not known, never No')
 await p.click('.go');await p.waitForTimeout(150);assert.equal((await rec(p)).has,'81,91');assert.equal(await names(p),'Thalassaemia,Beta-blocker')
 // Tools: first, red with a white border, says what can mislead.
 assert.match(await tools(p),/Thalassaemia and 1 more\s+HCT and pulse can mislead|Thalassaemia, Beta-blocker\s+HCT and pulse can mislead/);assert.equal(await p.evaluate("document.querySelector('#matches .choice').matches('.strip.on')"),true);const look=()=>p.evaluate("(()=>{const c=getComputedStyle(document.querySelector('#matches .strip'));return c.backgroundColor+' '+(c.boxShadow!=='none')})()");assert.equal(await look(),'rgb(165, 29, 54) true');assert.deepEqual(await p.evaluate("[...document.querySelectorAll('#matches .tone6')].map(e=>e.innerText.split(/\\n/)[0]).length"),2,'only two red tiles');assert.equal(await p.evaluate("document.querySelectorAll('#matches .choice')[2].innerText.replace(/\\s+/g,' ')"),'Dengue tests');await p.click('#matches .strip');assert.equal(await p.locator('.rgPicks [data-state=yes]').count(),2)
 // A change made elsewhere is kept, and does not make the weight look newer.
 const at=(await rec(p)).at;await p.waitForTimeout(20);await p.click('#rgRisk4');assert.equal((await rec(p)).has,'41,81,91');assert.equal((await rec(p)).at,at);await p.click('.rgNav button');await p.waitForTimeout(100);assert.match(await strip(p),/and 2 more/)
 // Next time: named before it is used, and used only after "Same patient".
 await p.reload();await p.waitForTimeout(200);assert.match(await p.innerText('.heldFacts'),/Diabetes, Thalassaemia, Beta-blocker/);assert.equal(await names(p),'','not used yet');await p.click('.gateEnd .go');await p.waitForTimeout(150);assert.equal(await names(p),'Diabetes,Thalassaemia,Beta-blocker')
 // Cancel puts them back.
 await p.evaluate('editWeight()');assert.equal(await p.locator('.gateHas [data-has]').count(),9,'More is open when one of its conditions is Yes');await p.click('[data-has="4"]');await p.click('[data-has="5"]');await p.click('.gateBack');assert.equal(await names(p),'Diabetes,Thalassaemia,Beta-blocker');assert.equal((await rec(p)).has,'41,81,91')
 // No is kept as No.
 await p.evaluate('patientHas.set(5,0)');assert.equal((await rec(p)).has,'41,50,81,91');await p.evaluate('editWeight()');assert.equal(await p.innerText('[data-has="5"]'),'No hypertension');await p.click('.go')
 // New patient: nothing follows.
 await p.reload();await p.waitForTimeout(200);await p.click('.newOne');assert.equal(await p.locator('.gateHas [aria-pressed=true]').count(),0);assert.equal(await rec(p),null);assert.equal(await names(p),'')
 // Just looking, or shock without a weight, never writes into an older patient's record.
 for(const way of ['#gate .look','#gate .shockNow']){await p.evaluate(()=>localStorage.setItem('dengue-patient',JSON.stringify({v:1,kg:'70',height:'170',sex:'',measured:'',preg:'',pw:'',has:'41',at:Date.now()-36e5})));await p.reload();await p.waitForTimeout(200);await p.click(way);await p.waitForTimeout(150);assert.equal(await names(p),'',way);await p.evaluate('patientHas.set(8,1)');assert.equal((await rec(p)).has,'41',way)}
 // Old and damaged records.
 for(const [has,want] of [[undefined,''],['x',''],['41;81',''],['41,81','Diabetes,Thalassaemia'],['',''],[41,'']]){await p.evaluate(has=>localStorage.setItem('dengue-patient',JSON.stringify({v:1,kg:'70',height:'170',sex:'',measured:'',preg:'',pw:'',has,at:Date.now()-36e5})),has);await p.reload();await p.waitForTimeout(150);await p.click('.gateEnd .go');await p.waitForTimeout(100);assert.equal(await names(p),want,'record '+has);assert.equal(await p.evaluate('+v.kg'),70)}
 await p.evaluate(()=>localStorage.setItem('dengue-patient',JSON.stringify({v:1,kg:'70',height:'170',sex:'',measured:'',preg:'',pw:'',has:'41',at:Date.now()-25*36e5})));await p.reload();await p.waitForTimeout(150);assert.equal(await p.locator('.heldFacts').count(),0,'gone after 24 hours');assert.equal(await rec(p),null)
 // Pregnancy stays with the weight and still reaches the strip.
 await fill(p);await p.check('[data-preg44]');await p.selectOption('[data-pw44]','booking');await p.click('.go');await p.waitForTimeout(150);assert.equal((await rec(p)).has,'');assert.match(await tools(p),/HCT|BP/)
 // Fits: nothing cut, every target big enough, first screen, longest names.
 for(const [w,h] of [[320,640],[360,740],[390,844],[430,932],[1366,800]]){const q=await ctx(w,h);await fill(q);await q.click('.moreHas');const s=await q.evaluate(()=>{const g=$('gate');return [g.scrollWidth>g.clientWidth,[...g.querySelectorAll('.gateHas button')].filter(e=>e.offsetHeight<44||e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.innerText)]});assert.deepEqual(s,[false,[]],w+'');for(const k of [[],[5,8],[4,5,8,9],[3]]){await q.evaluate(k=>{if(!window.x){window.x=1;gate.pass()}patientHas.load(k.map(i=>i+'1').join())},k);await q.waitForTimeout(80);await tools(q);const r=await q.evaluate(()=>{const e=document.querySelector('#matches .strip'),x=document.createRange();x.selectNodeContents(e.querySelector('span'));const t=x.getBoundingClientRect(),b=e.getBoundingClientRect();return [t.top>=b.top+3&&t.bottom<=b.bottom-3&&t.right<=b.right-14,e.innerText]});assert(r[0],w+' '+r[1])}await q.context().close()}
 assert.deepEqual(err,[]);await b.close();console.log('All high-risk checks passed')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,1100));process.exit(1)})
