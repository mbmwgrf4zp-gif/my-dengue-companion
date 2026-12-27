// This patient has, rapid test, lines and tubes, heart and brain signs. node ux/patient-has-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[]
 for(const [w,h] of [[320,640],[390,844],[1366,800]]){
  const p=await(await b.newContext({viewport:{width:w,height:h}})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>err.push(w+' '+e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'))
  const shut=()=>p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())),card=()=>p.innerText('#shortCard')
  const fine=async(sel,name)=>{const g=await p.evaluate(sel=>{const r=document.querySelector(sel),V=[...r.querySelectorAll('*')].filter(e=>e.checkVisibility()&&!e.closest('.footBar,.medNav,.mate'));return {wide:(x=>x.scrollWidth>x.clientWidth+1)(r.closest('dialog')||document.documentElement),low:V.filter(e=>e.tagName==='BUTTON'&&!e.closest('.origin')&&!e.classList.contains('origin')&&!/^(CPG|ICU|CALC|MOH)/.test(e.textContent)&&e.getBoundingClientRect().height<43.5).map(e=>e.textContent),tiny:V.filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&parseFloat(getComputedStyle(e).fontSize)<13).map(e=>e.textContent)}},sel);assert.deepEqual(g,{wide:false,low:[],tiny:[]},w+' '+name)}
  // Nothing tapped: no warning, one quiet question. Results read as before.
  await p.evaluate("tool(2)");await p.fill('#base','27');await p.fill('#cur','26');assert.equal(await p.locator('.uiCaution').count(),0);assert.deepEqual(await p.locator('.uiPill').allInnerTexts(),['Thalassaemia?','Kidney disease?','Pregnancy?']);assert.doesNotMatch(await card(),/does not rule out a leak/)
  // Tap it once from there. Back returns to the same page with the warning and the numbers kept.
  await p.evaluate('roundsGuide.show(3)');await p.click('.rgPicks >> text=Thalassaemia');assert.match(await p.innerText('#hasList'),/mislead you: HCT/);await p.click('.rgPicks >> text=Diabetes');assert.match(await p.innerText('#hasList'),/HCT and urine output/);await fine('#library .rg','high-risk');await p.locator('#library .rgNav button').first().click()
  assert.match(await card(),/Thalassaemia: do not rely on HCT[\s\S]*Small fall[\s\S]*does not rule out a leak/);assert.equal(await p.inputValue('#cur'),'26');assert.deepEqual(await p.locator('#shortCard .uiPill').allInnerTexts(),['Kidney disease?','Pregnancy?']);await fine('#shortCard','hct')
  await p.fill('#cur','27');assert.match(await card(),/does not rule out a leak/);await p.fill('#cur','20');assert.match(await card(),/Look for bleeding now[\s\S]*haemolysis can also/);await p.fill('#cur','34');assert.match(await card(),/Think plasma leakage/)
  await p.evaluate("tool(3)");assert.match(await card(),/urine can look good falsely/)
  // Every condition warns on its own pages and nowhere else.
  const pages={hct:'tool(2)',urine:'tool(3)',bp:'openTab(0,true,0)',pulse:'openTab(0,true,2)',day:'openTab(0,true,1)',warn:'openTab(0,true,3)',fluid:'tool(1)',lac:'openTab(6,true,1)'},want={0:['hct','bp','pulse'],1:[],2:['hct'],3:[],4:['urine'],5:['bp'],6:[],7:[],8:['hct'],9:['pulse']}
  for(const [k,on] of Object.entries(want)){await p.evaluate(k=>{roundsGuide.clear();roundsGuide.show(3);roundsGuide.risk(k)},+k);await shut();for(const [n,js] of Object.entries(pages)){await p.evaluate(js);assert.equal(await p.locator('#shortCard .uiCaution').count(),+on.includes(n),'condition '+k+' on '+n)}}
  // Diabetes: urine above the minimum is never green; without it, it is.
  for(const [on,lv] of [[false,'good'],[true,'info']]){await p.evaluate(on=>{roundsGuide.clear();if(on){roundsGuide.show(3);roundsGuide.risk(4);document.querySelectorAll('dialog[open]').forEach(d=>d.close())}v.kg='60';v.height='165';v.sex='1';v.measured='1';v.fb='1';weightRefresh44();tool(3)},on);await p.fill('#ml','300');await p.fill('#hours','2');assert.equal(await p.getAttribute('#shortCard','data-vd'),lv,'urine '+on);assert.equal(/sugar can drive it/.test(await card()),on)}
  // Pathway questions that depend on HCT, BP, pulse or urine.
  {const ask={cHct:[8],dHct:[2],hct:[0],cRepeat:[8],hidden:[8],counts:[8],bleeding:[8],bp:[5],need:[9],perfusionTrend:[5],diuresis:[4]}
   for(const [q,[k]] of Object.entries(ask)){const n=await p.evaluate(([q,k])=>{roundsGuide.clear();const see=()=>{answers.start=[1];path.length=0;path.push('start',q);current=q;shell33.resume();return new Promise(r=>setTimeout(()=>r($('companion').querySelectorAll('.hasPath .uiCaution').length+' '+$('companion').querySelectorAll('button').length),0))};return see().then(async a=>{roundsGuide.show(3);roundsGuide.risk(k);document.querySelectorAll('dialog[open]').forEach(d=>d.close());return [a,await see()]})},[q,k]);assert.match(n[0],/^0 /,q);assert.match(n[1],/^[1-9]/,q+' warns')}
   if(w===390)await p.screenshot({path:'/tmp/cxr/e3.png'})
   await p.evaluate("delete answers.start;path.length=0;current='start';roundsGuide.clear();shell33.home()")}
  await p.evaluate(()=>{roundsGuide.clear();roundsGuide.show(3);roundsGuide.risk(8);document.querySelectorAll('dialog[open]').forEach(d=>d.close())})
  assert.match(await p.evaluate("handCard?.innerText,handover?.text?.()||patientHas.names().join()"),/Thalassaemia/)
  // Nothing stored, and a new patient starts clean.
  assert.ok(!await p.evaluate(()=>/thalass|risk/i.test(JSON.stringify({...localStorage,...sessionStorage}))));await p.evaluate('gate.fresh()');assert.deepEqual(await p.evaluate('patientHas.names()'),[]);await shut()
  // Rapid test: every one of the 48 combinations against Table 5, typed again here.
  if(w===390){const T={early:{'100':/^Acute dengue$/,'110':/^Acute dengue$/,'101':/^Acute dengue, or secondary infection$/,'000':/^Negative. Dengue is still possible$/},late:{'110':/^Acute dengue$/,'010':/^Acute or recent dengue$/,'011':/^Acute, recent or secondary dengue$/,'001':/^Dengue is not ruled out$/,'000':/^Not dengue, by the CPG table$/}}
   for(const vac of [undefined,true])for(const day of ['early','5','late'])for(let m=0;m<8;m++){const a=[m>>2&1,m>>1&1,m&1],k=a.join(''),r=await p.evaluate(([d,a,v])=>bedPages.read(d,...a,v),[day,a,vac]);assert.notEqual(r.c,'good')
    if(vac){assert.match(r.line,/cannot confirm dengue. Send PCR/);continue}
    if(day==='5')assert.match(r.t,/no row for day 5/);else assert.match(r.t,T[day][k]||/^Not in the CPG table$/,day+k)
    assert.match(r.line+r.more.join(),/does not show how sick/);assert.equal(/notify within 24 hours/.test(r.more.join()),k!=='000')}
   assert.match(await p.evaluate("bedPages.read('early',0,0,0).line"),/repeat the rapid test/);assert.match(await p.evaluate("bedPages.read('late',0,0,1).line"),/high-titre dengue IgG/);assert.match(await p.evaluate("bedPages.read('late',1,1,0).line"),/High risk of severe/)}
  await p.evaluate("closeLibrary?.();libraryOpen()");await p.click('#matches >> text=Rapid test');await p.click('[data-bp=daylate]');await p.click('[data-bp=ns10]');await p.click('[data-bp=igm0]');assert.equal(await p.locator('#bpPanel .usAnswer').count(),0,'waits for all three');await p.click('[data-bp=igg1]');assert.match(await p.innerText('#bpPanel .usAnswer'),/not ruled out/);await fine('#bpPanel','rdt')
  await p.click('#bpPanel summary');await p.click('#bpPanel .usGo >> text=Warning signs');assert.match(await p.innerText('main'),/Abdominal|abdominal/);await p.click('#top33 button >> nth=0');await p.waitForTimeout(150);assert.equal(await p.evaluate("$('bpPanel').open"),true,'Back returns to the rapid test')
  await p.click('#bpPanel .medNav button >> nth=0');
  // Lines, and every sign: an answer, what to do, working links.
  await p.evaluate("bedPages.open('lines')");const L=await p.innerText('#bpPanel');for(const re of [/14G or 16G/,/under 2 hours/,/Avoid subclavian/,/under 20 × 10⁹\/L or INR is above 2/,/30–60 minutes/,/Through the mouth, not the nose/,/Consider early if urine is hard to measure and the patient is high-risk/,/no platelet cut-off for a CBD/,/Not in the dengue CPG: if platelets are low/])assert.match(L,re);await fine('#bpPanel','lines');await p.click('#bpPanel >> text=Platelets before a procedure');assert.match(await p.innerText('main'),/rocedure/);await shut()
  await p.evaluate("bedPages.open('signs')");const n=await p.locator('.bpGrid button').count();assert.equal(n,10)
  for(let i=0;i<n;i++){await p.locator('.bpGrid button').nth(i).click();assert.ok(await p.locator('#bpPanel .usAnswer li').count()>=2);assert.ok(await p.locator('#bpPanel .usAnswer').getAttribute('data-vd')!=='good')}
  await fine('#bpPanel','signs')
  if(w===390)for(let i=0;i<n;i++){await p.evaluate("bedPages.open('signs')");const b=p.locator('.bpGrid button').nth(i);if(await b.getAttribute('aria-pressed')==='false')await b.click();const links=p.locator('#bpPanel .usGo button'),m=await links.count();assert.ok(m)
   for(let j=0;j<m;j++){await p.evaluate("bedPages.open('signs')");await p.evaluate(j=>document.querySelectorAll('#bpPanel .usGo button')[j].click(),j);await p.waitForTimeout(60);assert.equal(await p.evaluate("$('bpPanel').open"),false,'link '+i+'/'+j);await shut()}}
  // Cik Aedes: urinary catheter.
  for(const [q,re] of [['cbd',/Consider early if urine is hard/],['plt 15 can insert cbd',/no platelet cut-off/],['foley catheter',/Consider early/],['kencing tiub',/Consider early/],['cbd no urine',/Check perfusion now, then/],['cbd bag empty',/Check perfusion now, then/]])assert.match(await p.evaluate(q=>cik.reply(q).text,q),re,q);for(const q of ['cbd bp 80/40','pesakit sejuk nak cbd'])assert.equal(await p.evaluate(q=>cik.reply(q).kind,q),'shock',q);for(const q of ['remove cbd','dilated cbd','cbd stone','blood in cbd'])assert.doesNotMatch(await p.evaluate(q=>cik.reply(q).text||'',q),/Consider early/,q)
  // Cik Aedes: the two corrected answers.
  const say=q=>p.evaluate(q=>{const r=cik.reply(q);return (r.head||r.title||'')+' '+(r.text||'')+' '+(r.to||[]).map(x=>x[0]).join('|')},q)
  assert.match(await say('ng tube in dengue'),/through the mouth/);assert.match(await say('noradrenaline peripheral'),/under 2 hours[\s\S]*Lines and tubes/);assert.doesNotMatch(await say('noradrenaline peripheral'),/does not say which line/);assert.match(await say('subclavian ok?'),/Avoid the subclavian/);assert.match(await say('central line in dengue'),/Avoid the subclavian/);assert.match(await say('ns1 negative igm negative igg positive day 7'),/Rapid test reader/)
  await p.context().close()}
 assert.deepEqual(err,[]);await b.close();console.log('PASS patient has, rapid test (48), lines, signs, 3 sizes')
})().catch(e=>{console.error(String(e.stack).slice(0,1800));process.exit(1)})
