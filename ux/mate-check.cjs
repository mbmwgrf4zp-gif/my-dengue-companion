// Coloured cards, and Cik Aedes at every calculator. node ux/mate-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
const url='file://'+path.join(__dirname,'../dist/index.html')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[];let bad=0
 const open=async(w=390,h=844,o={})=>{const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',...o}),p=await c.newPage();p.on('pageerror',e=>err.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);await p.evaluate("gate.open(true);gate.guess('kg',60);gate.guess('height',165);gate.pass()");await p.waitForTimeout(100);return p}
 const step=async(n,fn)=>{try{const r=await fn();console.log('PASS',n,r?'· '+r:'')}catch(e){bad++;console.log('FAIL',n,'·',e.message.split('\n').slice(0,5).join(' ').slice(0,700))}}
 // Fluid volume asks one question at a time: answer the first two, then the numbers show. fresh leaves it at the first question.
 const tool=async(p,i,fresh)=>{await p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close());libraryOpen()");await p.waitForTimeout(60);await p.evaluate(i=>[...document.querySelectorAll('#matches .choice')].find(e=>e.textContent.replace(/\u00ad/g,'').startsWith(['Fluid volume','HCT change','Urine output','Blood products','ROX','HACOR','AKI','IAP','DIC','HLH','Pulse pressure','Stop IV','In and out','P/F ratio','Go home?','High-risk'][i])).click(),i);if(i===0&&!fresh&&await p.evaluate("$('shortCard').dataset.ask!=='amount'")){await p.click('#shortCard .qtSelect button:has-text("Shock resuscitation")');await p.click('#shortCard .qtSelect button:has-text("Infusion")')}await p.waitForTimeout(700)}
 const fill=(p,x)=>p.evaluate(x=>{const f=[...document.querySelectorAll('input[type=number],input[inputmode=decimal]')].filter(e=>e.offsetParent);f.forEach((e,i)=>{e.value=Array.isArray(x)?x[i]??'':x;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))})},x)
 const her=p=>p.evaluate(()=>{const x=[...document.querySelectorAll('.perch')];return {n:x.length,b:x[0]?.querySelector('b')?.textContent||'',p:x[0]?.querySelector('p').textContent||'',plain:!!x[0]?.classList.contains('plain')}})
 // Her space must not touch anything else the reader needs.
 const clear=p=>p.evaluate(()=>{const r=document.querySelector('.perch').getBoundingClientRect(),hit=[];for(const e of document.querySelectorAll('input,select,button,summary,.metric,#rgResult,.note,output,h2,label')){if(!e.offsetParent||!e.checkVisibility({contentVisibilityAuto:true})||e.closest('.perch,nav,#appFoot,header'))continue;if(getComputedStyle(e).position==='fixed'||e.closest('dialog')!==document.querySelector('.perch').closest('dialog'))continue;const q=e.getBoundingClientRect();if(q.width&&q.left<r.right-1&&q.right>r.left+1&&q.top<r.bottom-1&&q.bottom>r.top+1)hit.push(e.tagName+' '+e.textContent.slice(0,30))}return {hit,wide:document.documentElement.scrollWidth>innerWidth+1,out:r.left<-1||r.right>innerWidth+1}})
 const jokes=/You typed it|I could have told you|before you forget|I would\.|You decide/

 for(const [w,h] of [[320,700],[390,844],[1280,800]])await step('all 15 tools have her once, in her own space, '+w+' px',async()=>{
  const p=await open(w,h);for(let i=0;i<15;i++){await tool(p,i);assert.equal((await her(p)).n,1,'tool '+i+' empty');await fill(p,40);await p.waitForTimeout(600);const x=await her(p),c=await clear(p);assert.equal(x.n,1,'tool '+i);assert.deepEqual(c,{hit:[],wide:false,out:false},'tool '+i)}
 })
 await step('she repeats the number on the screen and nothing else',async()=>{
  const p=await open();let n=0;for(const i of [0,1,2,4,5,7,8,10,12,13]){for(const x of [40,[30,20,25,12],[90,60,18,2]]){await tool(p,i);await fill(p,x);await p.waitForTimeout(650);const said=(await her(p)).b,seen=(await p.evaluate("(document.querySelector('#vdNext')&&document.querySelector('#shortResult')||(e=>e.matches('.resScale')?e.previousElementSibling:e)(document.querySelector('.perch').previousElementSibling)).innerText")).replace(/\s+/g,' ');for(const d of said.match(/-?\d+(\.\d+)?/g)||[]){n++;assert(seen.includes(d),'tool '+i+' said '+said+' but the screen shows '+seen.slice(0,120))}}}assert(n>20,'only '+n+' numbers');return n+' numbers compared'
 })
 await step('a changed number changes her words; a cleared one empties them',async()=>{
  const p=await open();await tool(p,1);await fill(p,[40,44]);await p.waitForTimeout(650);assert.match((await her(p)).b,/10%/);await fill(p,[40,48]);await p.waitForTimeout(650);assert.match((await her(p)).b,/20%/);await fill(p,['','']);await p.waitForTimeout(650);assert.equal((await her(p)).b,'')
 })
 await step('dangerous results: plain style, no jokes',async()=>{
  const p=await open();for(const [name,i,x] of [['HCT up 20%',1,[40,48]],['HCT falling',1,[45,35]],['narrow pulse pressure',10,[100,80]],['low SBP',10,[80,40]],['low urine',2,[10,4]],['ROX low',4,[90,80,35]],['DIC',8,[20,10,0.5,9]],['IAP 25',7,[25,60]]])for(let k=0;k<3;k++){await p.evaluate('restart()').catch(()=>{});await tool(p,i);await fill(p,x);await p.waitForTimeout(650);const h=await her(p);assert(h.b,name+' said nothing');assert(h.plain,name+' not plain: '+h.p);assert.doesNotMatch(h.p,jokes,name)}
 })
 await step('blood, HLH and medicine calculators never joke',async()=>{
  const p=await open();for(const i of [3,9]){await tool(p,i);await fill(p,40);await p.waitForTimeout(600);assert.doesNotMatch((await her(p)).p,jokes)}
  let n=0;await p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close());meds.open()");for(let i=0;i<46;i++){const ok=await p.evaluate(i=>{try{meds.card(i);return true}catch(e){return false}},i);if(!ok)continue;await p.waitForTimeout(120);if(!await p.evaluate("!!$('mdOutput')?.offsetParent"))continue;await p.waitForTimeout(500);await fill(p,10);await p.waitForTimeout(600);const h=await her(p);n++;assert.equal(h.n,1,'medicine '+i);assert.doesNotMatch(h.p,jokes);const seen=await p.innerText('#mdOutput');for(const d of h.b.match(/\d+(\.\d+)?/g)||[])assert(seen.includes(d),h.b+' / '+seen);assert.deepEqual(await clear(p),{hit:[],wide:false,out:false},'medicine '+i)}
  assert(n>0,'no medicine calculator opened');return n+' medicine calculators'
 })
 await step('results and stored values are the same with and without her',async()=>{
  const run=async off=>{const c=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'}),p=await c.newPage();await p.clock.setFixedTime(new Date('2026-12-24T10:00:00Z'));if(off)await p.route('**/mate.js*',r=>r.abort());await p.goto(url);await p.evaluate("gate.open(true);gate.guess('kg',60);gate.guess('height',165);gate.pass()");const out=[];for(let i=0;i<15;i++){await tool(p,i);await fill(p,37);await p.waitForTimeout(150);out.push(await p.evaluate("[...document.querySelectorAll('#shortResult,#result,#rgResult,#btBody,#flags')].filter(e=>e.offsetParent).map(e=>e.textContent).join('|')+JSON.stringify(v)"))}assert.equal(await p.evaluate("typeof mate"),off?'undefined':'object');return out}
  const x=await run(false),y=await run(true);x.forEach((t,i)=>{if(t!==y[i]){let k=0;while(t[k]===y[i][k])k++;assert.fail('tool '+i+': '+t.slice(Math.max(0,k-60),k+40)+' <> '+y[i].slice(Math.max(0,k-60),k+40))}})
 })
 await step('she stays away from the shock, bleeding and phase pages',async()=>{
  const p=await open();await p.evaluate("restart()");for(const s of ["shell33.start(0)","restart();shell33.start(1)","restart()"]){await p.evaluate(s).catch(()=>{});await p.waitForTimeout(500);assert.equal((await her(p)).n,0,s)}
 })
 await step('she hovers on the spot: no flying across at any calculator, stays on her side when the number changes, moves over when tapped',async()=>{
  const p=await open(390,844,{reducedMotion:'no-preference'}),side=()=>p.evaluate("document.querySelector('.perch').classList.contains('right')"),moving=()=>p.evaluate("document.querySelector('.perch').getAnimations({subtree:true}).filter(a=>!/^(hoverHere|flutter)$/.test(a.animationName)).length")
  await tool(p,1);await p.waitForTimeout(600);const a=await side();assert.equal(await moving(),0);for(const x of [[40,44],[40,48],[45,35]]){await fill(p,x);await p.waitForTimeout(600);assert.equal(await moving(),0);assert.equal(await side(),a)}
  await p.evaluate("document.querySelector('.perch').click()");assert.notEqual(await side(),a);assert.equal(await moving(),0);assert.equal(await p.getAttribute('.perch','aria-hidden'),'true')
 })
 await step('typing keeps its place: she never takes focus or removes the box being typed in',async()=>{
  const p=await open(390,844,{reducedMotion:'no-preference'});await tool(p,1);const f=p.locator('#shortFields input').first();await f.click();await p.keyboard.type('4');await p.waitForTimeout(800);await p.keyboard.type('5');assert.equal(await p.evaluate("document.activeElement.value"),'45')
 })
 await step('cards: 28 tools and every medicine group coloured, pictured, readable; red only for High-risk, Warning signs and Avoid (owner, 31 Dec 2026)',async()=>{
  const read=p=>p.evaluate(()=>[...document.querySelectorAll('#matches .choice,#mdList .mdGrid>button')].filter(e=>e.offsetParent).map(e=>{const s=getComputedStyle(e),l=c=>{const a=c.match(/\d+/g).slice(0,3).map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]},c=x=>{const m=l(s.backgroundColor),t=l(getComputedStyle(x).color);return (Math.max(m,t)+.05)/(Math.min(m,t)+.05)},[r,g,bl]=s.backgroundColor.match(/\d+/g).map(Number);return {t:e.innerText.split('\n')[0],pic:!!e.querySelector('.ico')||e.matches('.pic'),min:Math.min(...[e,...e.querySelectorAll('small')].map(c)),warm:r>g&&r>bl,cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,h:e.offsetHeight}}))
  for(const w of [320,360,390,1280]){const p=await open(w,800);await p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close());libraryOpen()");await p.waitForTimeout(120);const t=await read(p);assert.equal(t.length,28);await p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close());meds.open()");await p.waitForTimeout(150);const m=await read(p);assert.equal(m.length,13);for(const x of [...t,...m])assert(x.pic&&x.min>=4.5&&x.warm===['Avoid in dengue','High-risk patient?','Warning signs'].includes(x.t)&&!x.cut&&x.h>=44,w+' '+JSON.stringify(x))}
 })
 await step('every medicine card still opens its own list',async()=>{
  const p=await open(),full={Shock:/Hydrocortisone/,Bleeding:/Cryoprecipitate/,Intubation:/Rocuronium/,Seizures:/Lorazepam/,'Liver failure':/Acetylcysteine/,Infection:/Ceftriaxone/,Electrolytes:/Potassium/,Glucose:/Dextrose/,Overload:/Furosemide/,'Cardiac':/Milrinone/,HLH:/Etoposide/,'Fever & nausea':/Paracetamol/,'Own medicines':/Metformin/,'Avoid in dengue':/NSAIDs/}
  for(const [n,re] of Object.entries(full)){await p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close());meds.open()");await p.waitForTimeout(100);await p.locator('.mdGrid button b',{hasText:new RegExp('^'+n+'$')}).click();await p.waitForTimeout(60);assert.equal(await p.innerText('#medPanel h2'),n);assert.match(await p.innerText('#mdList'),re,n)}
 })
 assert.deepEqual(err,[]);await b.close();console.log(bad?bad+' FAILED':'All mate checks passed');process.exit(bad?1:0)
})()
