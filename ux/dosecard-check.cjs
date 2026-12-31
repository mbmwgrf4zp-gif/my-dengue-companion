// The dose for this patient on every Meds page. node ux/dosecard-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[]
 const open=async(kg=60,cm=165,w=390,h=844,more='')=>{const p=await(await b.newContext({viewport:{width:w,height:h}})).newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate(([kg,cm,more])=>{if($('gate').open)$('gate').close();v.kg=kg?String(kg):'';v.height=cm?String(cm):'';v.sex=v.sex||'1';eval(more)},[kg,cm,more]);return p}
 const see=async(p,id)=>{await p.evaluate(id=>{meds.open();meds.card(id)},id);await p.waitForTimeout(90);const e=p.locator('#doseNow');return await e.count()?await e.innerText():''}
 let p=await open()
 // Every fixed figure on the picture card is written in that drug's own entry.
 const rows=await p.evaluate(()=>meds.rows.map(r=>[r.id,r.name,r.dose+' '+r.watch,doseCard.fixed[r.id]]));assert.equal(rows.length,46)
 for(const [id,n,text,f] of rows)if(f){for(const m of (f[0]+' '+f[1]).matchAll(/\d+(?:\.\d+)?(?:–\d+)?/g))assert(text.includes(m[0]),n+' '+m[0]);for(const h of f[2]||[])assert(h===24?/daily|24 h/.test(text):new RegExp('every (6–)?'+h+' h|every '+h+'–').test(text)||text.includes('–'+h+' h'),n+' every '+h)}
 // Warnings beside the number are the entry's own sentences.
 for(const [id,t] of Object.entries(await p.evaluate('doseCard.keep'))){assert(rows[id][2].includes(t),rows[id][1]+' warning');assert((await see(p,+id)).includes(t),rows[id][1]+' warning shown')}
 // Every pump step is inside the drug's stated range.
 const range={3:[.01,3],4:[.04,1],5:[.01,.03],6:[.5,40],7:[.375,.75]};for(const [id,l] of Object.entries(await p.evaluate('doseCard.steps')))for(const x of l)assert(x>=range[id][0]&&x<=range[id][1],id+' '+x)
 // Sums by hand at 60 kg. Induction drugs use lean weight, 48.6 kg at 165 cm in a man (owner's decision, 31 Dec 2026).
 const want={0:/1 g[\s\S]*4 g in 24 h/,1:/10 mg[\s\S]*30 mg/,12:/9 g[\s\S]*15–60 min[\s\S]*750 mg\/h[\s\S]*4 h, 3 g[\s\S]*375 mg\/h[\s\S]*6 g a day[\s\S]*Do not use both/,20:/300–600 mL/,21:/600–1200 mL/,28:/4 mg/,29:/3\.6 g/,30:/1\.2 g[\s\S]*at least 24 min/,31:/48\.6 kg, lean[\s\S]*49–97 mg/,32:/5–15 mg/,33:/49–73 mg/,34:/36–72 mg/,35:/60 mg[\s\S]*after induction/,26:/90–180 mg[\s\S]*10–20 mL/,36:/6 units\/h/,3:/4 mg in 50 mL[\s\S]*0\.1\s+4\.5\b/,4:/3 mg in 50 mL[\s\S]*0\.1\s+6\b/,5:/0\.03\s+1\.8/,6:/250 mg in 50 mL[\s\S]*5\s+3\.6/}
 for(const [id,re] of Object.entries(want))assert.match(await see(p,+id),re,rows[id][1])
 // Every page has a card and a picture, except guarded dexamethasone, which keeps its question.
 for(const [id,n,text] of rows){const t=await see(p,id);if(id===8)assert.equal(t,'');else assert(t.length>8,n);assert(await p.locator('#medPanel>h3 svg').count(),n+' picture');const dose=await p.evaluate(id=>meds.rows[id].dose,id);assert((await p.locator('.medDose').count()?await p.innerText('.medDose'):dose).includes(dose.slice(0,30))||id===8,n+' keeps its sentence')}
 for(const id of [10,11])assert.doesNotMatch(await see(p,id),/\d+ ?m?g/,'no invented dose '+id)
 // Milrinone waits for kidney function. The ladder follows the mixture.
 assert.match(await see(p,7),/kidney function is set/);await p.evaluate("(()=>{$('mdKidney').value='1';meds.contextChange()})()");await p.waitForTimeout(90);assert.match(await p.innerText('#doseNow'),/0\.375\s+\d/);await p.evaluate("(()=>{$('mdKidney').value='3';meds.contextChange()})()");await p.waitForTimeout(90);assert.doesNotMatch(await p.innerText('#doseNow'),/0\.375\s+\d/);assert.match(await see(p,19),/Not adjusted/);await p.evaluate("(()=>{$('mdKidney').value='0';meds.contextChange()})()")
 await see(p,3);await p.fill('#mdAmount','8');await p.waitForTimeout(90);assert.match(await p.innerText('#doseNow'),/8 mg in 50 mL[\s\S]*0\.1\s+2\.25/)
 // The other calculator still opens, and a weight typed there is the one shown.
 await see(p,30);await p.selectOption('#mdBasis','4');await p.fill('#mdCustom','50');await p.waitForTimeout(90);assert.match(await p.innerText('#doseNow'),/50 kg[\s\S]*1 g[\s\S]*20 min/)
 await p.context().close()
 // Caps and lower-weight rules.
 p=await open(110,205);assert.match(await see(p,29),/4\.5 g[\s\S]*Maximum reached/);assert.match(await see(p,30),/2 g[\s\S]*Maximum reached[\s\S]*40 min/);await p.context().close()
 p=await open(38,150);assert.match(await see(p,28),/2 mg/);assert.match(await see(p,1),/19 mg/);assert.match(await see(p,0),/Under 50 kg/);assert.doesNotMatch(await see(p,0),/limit/);await p.context().close()
 // One weight per drug, picked by the app. Nothing to choose, at any size (owner's decision, 31 Dec 2026).
 p=await open(90,150);for(const [id,re] of [[12,/For 90 kg, actual weight[\s\S]*13\.5 g[\s\S]*1,?125 mg\/h/],[30,/For 90 kg, actual weight[\s\S]*1\.8 g/],[29,/For 90 kg, actual weight[\s\S]*4\.5 g/],[3,/For 64\.\d+ kg, adjusted weight/],[36,/For 90 kg, actual weight[\s\S]*9 units\/h/],[21,/For 64\.\d+ kg, adjusted weight/]]){assert.match(await see(p,id),re,'picked '+id);assert.equal(await p.locator('.dcKg').count(),0,'no choice '+id)}
 // Acetylcysteine counts up to 110 kg; levetiracetam and phenytoin reach their own maximum.
 {const o=await open(140,170);let t=await see(o,12);assert.match(t,/For 110 kg[\s\S]*Counted up to 110 kg/);assert.match(t,/16\.5 g/);assert.match(await see(o,29),/4\.5 g[\s\S]*Maximum reached/);assert.match(await see(o,30),/2 g[\s\S]*Maximum reached/);await o.context().close()}
 // No height or sex: actual weight, and the card says what is missing.
 {const o=await open(90,0);const t=await see(o,3);assert.match(t,/For 90 kg, actual weight/);assert.match(t,/Add height for adjusted weight/);await o.context().close()}
 await p.context().close()
 // Lorazepam and paracetamol go by the actual weight and never wait for a choice.
 for(const [kg,cm,l,q] of [[70,150,/For 70 kg, actual[\s\S]*4 mg/,/1 g/],[70,155,/4 mg/,/1 g/],[39,110,/2 mg/,/Under 50 kg/]]){const o=await open(kg,cm);assert.match(await see(o,28),l);assert.match(await see(o,0),q);await o.context().close()}
 // Nothing on a drug page is folded away.
 // Since 2.54 there is no Precautions box, so one open section is enough.
 {const o=await open();for(const [id,n] of rows){await see(o,id);assert.deepEqual(await o.evaluate(()=>[...$('medPanel').querySelectorAll('details')].filter(d=>d.checkVisibility()).map(d=>d.textContent.slice(0,30))),[],n+' folded');assert(await o.locator('#medPanel .medOpen h4:visible').count()>=1,n)}await o.context().close()}
 // Red cells: the card and its calculator always use the same weight.
 p=await open(90,150);let t=await see(p,20);assert.match(t,/For 64\.\d+ kg, adjusted weight/);await p.click('.prbc42 button >> nth=1');await p.waitForTimeout(90);t=await p.innerText('#doseNow');assert.match(t,/For 48\.\d+ kg, ideal/);assert.match(t,/24\d–48\d mL/);assert.match(await p.innerText('.prbc42 output'),/24\d/);await p.fill('.prbc42 input','60');await p.waitForTimeout(90);assert.match(await p.innerText('#doseNow'),/60 kg[\s\S]*300–600 mL/);await p.context().close()
 p=await open(60,165,390,844,"v.kg='90';v.height='150';v.fb='Adjusted';v.dose=bodyMass(90,150,+v.sex).Adjusted");assert.match(await see(p,20),/For 64\.\d+ kg, adjusted[\s\S]*32\d–64\d mL/);assert.match(await p.innerText('.prbc42 output'),/32\d/);await p.context().close()
 // No weight, pregnancy without a chosen weight, under 18.
 p=await open(0,0);assert.match(await see(p,12),/needs a weight/);await p.click('.dcFor button');assert(await p.evaluate("$('gate').open"));await p.context().close()
 p=await open(60,165,390,844,"v.preg='1';v.pw=''");assert.match(await see(p,12),/needs a weight/);await p.context().close()
 p=await open(60,165,390,844,"v.age='15'");assert.equal(await see(p,12),'');await p.context().close()
 // Fits, readable, easy to tap, on small and large screens.
 for(const [w,h] of [[320,640],[390,844],[820,1180],[1366,800]]){p=await open(90,150,w,h);for(const [id,n] of rows){await see(p,id);const r=await p.evaluate(()=>{const e=$('doseNow'),d=$('medPanel');return {over:d.scrollWidth>d.clientWidth+1,cut:e?[...e.querySelectorAll('*')].filter(x=>x.scrollWidth>x.clientWidth+1&&getComputedStyle(x).display!=='inline'&&!x.closest('svg')).map(x=>x.className||x.tagName+x.textContent.slice(0,20)):[],small:e?[...e.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height<44).length:0,tiny:e?[...e.querySelectorAll('*')].filter(x=>x.childNodes.length&&[...x.childNodes].some(c=>c.nodeType===3&&c.data.trim())&&parseFloat(getComputedStyle(x).fontSize)<13).length:0}});assert.deepEqual(r,{over:false,cut:[],small:0,tiny:0},w+' '+n+' '+JSON.stringify(r))}await p.context().close()}
 assert.deepEqual(err,[]);await b.close();console.log('All dose card checks passed · 46 drugs')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,900));process.exit(1)})
