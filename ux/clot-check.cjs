// Bleeding: what is missing? Blood tests and ROTEM / TEG drawings. node ux/clot-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],url='file://'+path.join(__dirname,'../dist/index.html')
 const open=async(w,h)=>{const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(6000);p.on('pageerror',e=>err.push(e.message));await p.goto(url);await p.evaluate('gate.look()');await p.waitForTimeout(400);return p}
 let p=await open(390,844);await p.evaluate('clot.open()')
 // Blood tests first; the CPG numbers, exactly.
 let t=await p.innerText('#clPanel');assert.match(t,/Fibrinogen under 100 mg\/dL\s+Cryoprecipitate\s+Fibrinogen 100–199 and still bleeding \(not in the dengue CPG\)\s+Cryoprecipitate: give under 150, consider under 200\s+PT or aPTT over 1\.5×, fibrinogen 100 or more\s+Consider FFP\s+Significant bleeding, platelets low\s+Consider platelets/);assert.match(t,/Red cells come first[\s\S]*Do not correct a number alone/)
 // Every combination of traces: right headline, always tied to a blood test or a call.
 const bad=await p.evaluate(()=>{const bad=[],ks=['fib','late','plt','ly'];for(let m=0;m<16;m++){const on=ks.filter((k,i)=>m>>i&1),h=k=>on.includes(k);clot.clear();on.forEach(k=>clot.tap(k));const a=clot.answer(),t=document.querySelector('#clPanel .usAnswer')?.textContent||'';if(!on.length){if(a||t)bad.push('empty');continue}
   const want=h('ly')?'The clot is breaking down':h('fib')?'Fibrinogen is short':h('late')?'Clotting factors are short':'Platelets are few or weak';if(a[1]!==want||!t.startsWith(want))bad.push([on,a[1]])
   if(/give cryoprecipitate/i.test(t)&&!/Under 100 mg\/dL/.test(t))bad.push([on,'cryo'])
   if(/FFP/.test(t)&&!/over 1\.5×, and fibrinogen 100/.test(t))bad.push([on,'ffp'])
   if(!h('ly')&&!/significant bleeding|bleeding is significant/i.test(t))bad.push([on,'bleeding'])
   if(h('ly')&&!/Tranexamic acid has not been shown/.test(t))bad.push([on,'txa'])
   if(h('fib')&&h('late')&&!h('ly')&&!/Fix fibrinogen first/.test(t))bad.push([on,'order'])
   if(h('plt')&&!/latelet/.test(t)&&!h('ly'))bad.push([on,'plt'])}
  clot.clear();clot.tap('fib');clot.tap('ok');if(clot.has('fib')||clot.answer()[1]!=='Clotting looks normal')bad.push('ok');clot.tap('plt');if(clot.has('ok'))bad.push('not ok');clot.clear();return bad});assert.deepEqual(bad,[]);await p.close()
 for(const [w,h] of [[320,640],[390,844],[768,1024],[1366,800]]){p=await open(w,h);await p.evaluate('clot.open()');await p.waitForTimeout(200)
  for(const i of [0,1]){await p.evaluate(i=>clot.show(i),i);const g=await p.evaluate(()=>{const d=$('clPanel');return [d.scrollWidth>d.clientWidth+1,[...d.querySelectorAll('button,b,small,p')].filter(e=>e.checkVisibility()&&(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'||parseFloat(getComputedStyle(e).fontSize)<13)).map(e=>e.innerText.slice(0,30)),[...d.querySelectorAll('button:not(.origin)')].filter(e=>e.checkVisibility()&&(e.offsetHeight<44||e.offsetWidth<44)).length]});assert.deepEqual(g,[false,[],0],w+' '+i+JSON.stringify(g))}
  for(const k of ['fib','late','plt','ly','ok']){await p.evaluate(k=>clot.look(k),k);assert.match(await p.innerText('#clPanel'),/Look for[\s\S]*Means[\s\S]*No machine\?[\s\S]*Careful[\s\S]*Published normal ranges[\s\S]*Not in the CPG/);assert.equal(await p.evaluate("$('clPanel').scrollWidth>$('clPanel').clientWidth+1"),false,w+k)}
  await p.evaluate("$('clPanel').close();shell33.home()");await p.evaluate('clot.open(1)');await p.evaluate("clot.look('late')");await p.click('#clPanel [data-back]');assert(await p.isVisible('.clGrid'));await p.evaluate('exits.step()');assert(!await p.isVisible('#clPanel'));await p.close()}
 // Ranges as published.
 p=await open(390,844);await p.evaluate("clot.open(1);clot.look('ok')");t=(await p.innerText('.clNorm')).replace(/\s+/g,' ');for(const x of ['EXTEM CT 42–74 s','R 4.6–9.1 min','EXTEM MCF 49–71 mm','MA 50–70 mm','FIBTEM MCF 9–25 mm','Functional fibrinogen MA 15–32 mm','ML under 15%','LY30 0–7.5%'])assert(t.includes(x),x)
 // In from the Blood page, back to it, and on to the right dose.
 await p.evaluate('steadyBar.leave();tool(7)');await p.click('.clDoor');assert(await p.isVisible('#clPanel'));assert(await p.isVisible('#clPanel .footBar'));assert(await p.isVisible('#clPanel .aeHead'));await p.click('#clPanel [data-back]');assert(await p.isVisible('.clDoor'))
 for(const [i,re] of [[0,/Cryoprecipitate · general/],[1,/Cryoprecipitate · general/],[2,/FFP · general/],[3,/Platelets · general/]]){await p.evaluate('clot.open()');await p.locator('.clRow').nth(i).click();assert(!await p.isVisible('#clPanel'));assert.match(await p.innerText('#btBody'),re)}
 await p.evaluate('clot.open()');await p.click('.clType');assert.equal(await p.evaluate('v.btReason'),0);assert(await p.isVisible('text=Fibrinogen (mg/dL)'))
 for(const [k,n] of [['fib',2],['late',2],['plt',2],['ly',2],['ok',2]])for(let i=0;i<n;i++){await p.evaluate(k=>{steadyBar.leave();clot.open(1);clot.clear();clot.tap(k)},k);await p.click('#clPanel .usAnswer summary');await p.locator('#clPanel .usGo button').nth(i).click();await p.waitForTimeout(80);assert(!await p.isVisible('#clPanel'),k+i)}
 await p.evaluate("steadyBar.leave();cik.open();cik.put('rotem')");await p.click('.found >> text=what is missing');assert(await p.isVisible('#clPanel'));await p.close()
 assert.deepEqual(err,[]);await b.close();console.log('All clot test checks passed')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,1000));process.exit(1)})
