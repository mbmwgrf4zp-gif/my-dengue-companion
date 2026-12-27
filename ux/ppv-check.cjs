// PPV / SVV: patient first, then the number. node ux/ppv-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[]
 for(const [w,h] of [[320,640],[390,844],[1366,800]]){
  const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(6000);p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate("gate.look();openTab(6,true,3)");await p.waitForTimeout(300)
  const text=()=>p.innerText('#shortCard')
  // Nothing chosen: no number boxes, no answer, no wall of unknowns.
  assert.equal(await p.locator('#pvStep .pvGrid button').count(),8);assert.equal(await p.isVisible('#ppv'),false);assert.doesNotMatch(await p.innerText('main'),/unknown|interpretation limited|unconfirmed/)
  // Every one of the 256 combinations: right tests, never a number, a leg raise never offered for a tight belly, a hold never offered to a breathing patient.
  if(w===390){const bad=await p.evaluate(()=>{const bad=[],K=['vent','rhythm','small','stiff','rv','abd','ratio','open'];v.ppv='25';v.svv='25'
   for(let m=0;m<256;m++){const on=K.filter((k,i)=>m>>i&1);K.forEach(k=>{if(ppvCheck.found().includes(k)!==on.includes(k))ppvCheck.tap(k)});const vis=e=>!!e&&e.checkVisibility(),t=$('vdNext')?.innerText||'',say=document.querySelector('#shortResult .vdSay')?.textContent||'',has=k=>on.includes(k)
    if(!m){if(say||t||vis($('ppv')))bad.push('empty '+say);continue}
    if(say!=='PPV and SVV cannot be trusted here'||vis($('ppv'))||/25/.test($('shortCard').innerText)||$('shortCard').dataset.vd!=='watch')bad.push([on,'number or answer'])
    const leg=/Leg raise with a flow measure/.test(t),hold=/End-expiratory hold/.test(t),tvc=/Tidal volume challenge/.test(t),echo=/Echo with a senior/.test(t)
    if(leg===has('abd')||echo!==has('abd')||has('abd')&&!/leg raise is less reliable too/.test(t))bad.push([on,'belly'])
    if(hold!==(!has('vent')&&(has('abd')||has('rhythm')||has('small'))))bad.push([on,'hold']);if(tvc!==(on.length===1&&has('small')))bad.push([on,'challenge'])
    if(/[Gg]ive (a |more )?(fluid|bolus)/.test(t))bad.push([on,'fluid'])}
   K.forEach(k=>{if(ppvCheck.found().includes(k))ppvCheck.tap(k)});v.ppv=v.svv='';update();return bad});assert.deepEqual(bad,[])}
  // One problem, by tapping. The links work and Back returns here with it still marked.
  await p.click('[data-k=small]');assert.match(await text(),/Small breaths make it read low[\s\S]*Flow up 10% or more[\s\S]*Cardiac output up 5% or more[\s\S]*PPV up 1 to 3\.5 points/);assert.equal(await p.isVisible('.pvNone'),false)
  await p.click('.vdGo >> text=How to do a leg raise');await p.waitForTimeout(150);assert.match(await p.innerText('#lesson'),/Legs elevated/);await p.locator('#lesson .bk').first().click();await p.waitForTimeout(150);assert.equal(await p.getAttribute('[data-k=small]','aria-pressed'),'true')
  await p.click('.vdGo >> text=Enter the flow result');assert(await p.isVisible('#before'));await p.click('.qtTabs >> text=PPV / SVV');assert.equal(await p.getAttribute('[data-k=small]','aria-pressed'),'true')
  // None: the number, at each edge.
  await p.click('[data-k=small]');await p.click('.pvNone');assert(await p.isVisible('#ppv'));assert.equal(await p.isVisible('#pmax'),false)
  for(const [x,s,re] of [['12','',/Likely to respond/],['11.9','',/unlikely to help/],['16','9',/disagree/],['','12',/Likely/]]){await p.fill('#ppv',x);await p.fill('#svv',s);assert.match(await p.innerText('#shortResult'),re,x+'/'+s)}
  await p.fill('#svv','');await p.click('#pvHand summary');await p.fill('#pmax','44');await p.fill('#pmin','36');assert.match(await p.innerText('#shortResult'),/PPV 20%[\s\S]*Likely/);assert.match(await text(),/That is not a reason to give fluid/)
  // Change opens the list, hides the number and keeps what was said until something is tapped.
  await p.click('.pvDone button');assert.equal(await p.isVisible('#ppv'),false);assert.equal(await p.locator('#shortResult .vdSay').count(),0);assert.equal(await p.evaluate("v.vent"),'1');await p.click('[data-k=rhythm]');assert.match(await text(),/It needs sinus rhythm/);await p.click('[data-k=rhythm]')
  // Values entered elsewhere count here, and a tidal volume of exactly 8 mL/kg is a problem.
  await p.click('.pvNone');await p.evaluate("v.vt='480';v.pbw='60';update()");assert.match(await text(),/8 mL\/kg entered[\s\S]*cannot be trusted/);await p.evaluate("v.vt='486';update()");assert(await p.isVisible('#ppv'));await p.evaluate("v.rv='1';openTab(6,true,3)");assert.match(await text(),/failing right heart/)
  // New patient clears it. Reading size, touch size, width.
  const g=await p.evaluate(()=>({over:document.documentElement.scrollWidth>innerWidth+1,small:[...$('pvStep').querySelectorAll('button:not(.origin)')].filter(e=>e.checkVisibility()&&e.getBoundingClientRect().height<43.5).map(e=>e.textContent),tiny:[...$('shortCard').querySelectorAll('*')].filter(e=>e.checkVisibility()&&[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&parseFloat(getComputedStyle(e).fontSize)<13).map(e=>e.textContent)}));assert.equal(g.over,false);assert.deepEqual(g.small.filter(x=>!/^(CPG|ICU|CALC)/.test(x)),[]);assert.deepEqual(g.tiny,[])
  await p.evaluate('fresh();openTab(6,true,3)');assert.equal(await p.locator('#pvStep [aria-pressed=true]').count(),0)
  // Other pages are untouched.
  await p.evaluate('openTab(6,true,4)');assert.equal(await p.locator('#pvStep').count(),0);assert(await p.isVisible('#before'));await p.close()}
 assert.deepEqual(err,[]);await b.close();console.log('PASS PPV / SVV: patient first, all 256 combinations, edges, 3 sizes')
})().catch(e=>{console.error(e);process.exit(1)})
