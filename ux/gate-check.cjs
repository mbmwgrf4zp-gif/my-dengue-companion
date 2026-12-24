// The weight screen: compulsory, quick, correct, safe. node ux/gate-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],url='file://'+path.join(__dirname,'../dist/index.html');let bad=0
 const open=async(o={})=>{const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,...o}),p=await c.newPage();p.on('pageerror',e=>err.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p}
 const step=async(n,fn)=>{try{const r=await fn();console.log('PASS',n,r?'· '+r:'')}catch(e){bad++;console.log('FAIL',n,'·',e.message.split('\n').slice(0,4).join(' ').slice(0,900))}}
 const up=p=>p.evaluate("$('gate').open"),need=p=>p.innerText('.gateEnd p')
 await step('opens first and cannot be passed without a weight',async()=>{
  const p=await open();assert(await up(p));assert(await p.isDisabled('.go')&&!await p.isDisabled('#gate .shockNow'))
  for(let i=0;i<4;i++)await p.keyboard.press('Escape');await p.waitForTimeout(50);assert(await up(p),'Escape');await p.evaluate("$('gate').close()");await p.waitForTimeout(50);assert(await up(p),'reopens');await p.evaluate('gate.pass()');assert(await up(p))
  await p.fill('#gate [data-weight44=height]','165');assert(await p.isDisabled('.go'),'height alone');for(const x of ['0','5','501','-60']){await p.fill('#gate [data-weight44=kg]',x);assert(await p.isDisabled('.go'),x)}
 })
 await step('no weight known: shock dose in mL, all by tapping, nothing typed',async()=>{
  const p=await open();let n=0;const tap=async s=>{n++;await p.click(s)}
  await tap('[data-kg="60"]');await tap('[data-height="160"]');await tap('#gate .shockNow');await tap('.jKey >> nth=1');await tap('.choice >> nth=0');assert.match(await p.innerText('.dose'),/1200 mL[\s\S]*Estimated/);return n+' taps from opening to dose'
 })
 await step('height not known: Continue waits, Treat shock does not, the button says what is missing, dose page asks, and Treat now, skip weight remains',async()=>{
  const p=await open();await p.click('[data-kg="60"]');assert.match(await need(p),/Add a height/);assert(await p.isDisabled('.go'));await p.click('#gate .shockNow');await p.click('.jKey >> nth=1');await p.click('.choice >> nth=0');assert(await p.isVisible('.weightStep'));assert.match(await p.innerText('#weight33'),/60 kg, add height/);await p.click('.stepSkip');assert.match(await p.innerText('.dose'),/20 mL\/kg/)
 })
 await step('shock starts with no weight at all: mL/kg only, never a volume, also after a bad number or an unanswered pregnancy question',async()=>{
  for(const first of ["0","gate.guess('kg',5)","gate.guess('kg',160);gate.guess('height',60)","gate.guess('kg',60);pregEdit44(true);gate.check()","gate.guess('kg',95);gate.guess('height',165)"]){
   const p=await open();await p.evaluate(first);await p.click('#gate .shockNow');await p.waitForFunction("!$('gate').open");await p.click('.jKey >> nth=1');await p.click('.choice >> nth=0');assert(await p.isVisible('.stepSkip'),first);await p.click('.stepSkip');const t=await p.innerText('.dose');assert.match(t,/20 mL\/kg/,first);assert.doesNotMatch(t,/\d{3,4} mL/,first);await p.waitForTimeout(40);assert(!await up(p));await p.context().close()}
 })
 await step('values match the approved weight window exactly',async()=>{
  const p=await open();for(const [kg,h,s] of [[60,165],[45,150],[80,180],[95,165,1],[95,165,2],[140,170,1],[72.5,162,1],[72,162],[74,164,2]]){
   await p.reload();await p.fill('#gate [data-weight44=kg]',String(kg));await p.fill('#gate [data-weight44=height]',String(h));const big=kg*1e4/h/h>27.5;assert.equal(await p.isVisible('.sexes'),big,kg+'/'+h)
   if(big){assert(await p.isDisabled('.go'));await p.click('[data-sex="'+s+'"]')}
   const r=await p.evaluate(([kg,h,s])=>{const m=bodyMass(kg,h,s);return [v.fb,v.dose,m.bmi>27.5?'Adjusted':'Actual',m.bmi>27.5?m.Adjusted:m.Actual,estimated44()]},[kg,h,s||0]);assert.equal(r[0],r[2]);assert.equal(r[1],r[3]);assert.equal(r[4],true)
   await p.click('.go');await p.waitForFunction("!$('gate').open");assert.match(await p.innerText('#weight33'),/kg Est/)}
 })
 await step('No patient, just looking: opens the app with no weight, clears half-typed values, and a dose still asks',async()=>{
  const p=await open();await p.fill('#gate [data-weight44=kg]','60');await p.fill('#gate [data-weight44=height]','160');await p.check('#gate [data-preg44]');await p.click('text=No patient, just looking');assert(!await up(p));assert.deepEqual(await p.evaluate("[v.kg,v.height,v.fb,v.dose,v.pw,!!yn('preg'),estimated44()]"),['','','','','',false,false]);assert.equal(await p.locator('#weight33 button').count(),0)
  await p.click('#appFoot >> text=Learn');assert(await p.evaluate("$('learnV3').open"));await p.evaluate('learnV3.close()');await p.waitForTimeout(60);assert(!await up(p))
  await p.click('#companion .shockNow');await p.click('.jKey >> nth=1');await p.click('.choice >> nth=0');assert(await p.isVisible('.weightStep'));assert.equal(await p.locator('.dose:visible').count(),0)
  await p.evaluate("restart();shell33.start(0);answer(0);answer(0);answer(1)");assert.doesNotMatch(await p.innerText('#companion'),/\d mL\/h/);await p.reload();await p.waitForTimeout(60);assert(await up(p),'asked again next time')
 })
 await step('measured, and withdrawn when the number changes',async()=>{const p=await open();await p.click('[data-kg="60"]');await p.click('[data-height="160"]');await p.check('#gate [data-measured44]');assert(!await p.evaluate('estimated44()'));await p.click('[data-kg="70"]');assert(await p.evaluate('estimated44()'));assert(!await p.isChecked('#gate [data-measured44]'))})
 await step('pregnancy: type must be chosen; changing it clears the weight',async()=>{
  const p=await open();await p.click('[data-kg="60"]');await p.check('#gate [data-preg44]');assert.match(await need(p),/Choose which weight/);assert(await p.isDisabled('.go'));await p.selectOption('#gate [data-pw44]','booking');await p.fill('#gate [data-weight44=kg]','55');await p.fill('#gate [data-weight44=height]','155');assert(!await p.isDisabled('.go'));assert.match(await p.innerText('.hangName'),/Booking/)
  await p.selectOption('#gate [data-pw44]','current');assert.equal(await p.inputValue('#gate [data-weight44=kg]'),'');assert(await p.isDisabled('.go'));await p.fill('#gate [data-weight44=kg]','66');await p.click('.go');await p.waitForFunction("!$('gate').open");assert.equal(await p.evaluate('pregLabel44()'),await p.evaluate("bodyMass(66,155,0).bmi>27.5")?'Current pregnancy weight, BMI may not reflect obesity':'Current pregnancy weight, may overestimate')
 })
 await step('slips are questioned: unusual weight, weight and height swapped, metres',async()=>{
  const p=await open();await p.fill('#gate [data-weight44=height]','160');await p.fill('#gate [data-weight44=kg]','16');assert.match(await need(p),/unusual for an adult/);assert.match(await p.innerText('.go'),/Yes, 16 kg is right/);await p.fill('#gate [data-weight44=kg]','160');await p.fill('#gate [data-weight44=height]','60');assert.match(await need(p),/Check the height/);assert(await p.isDisabled('.go'))
  await p.fill('#gate [data-weight44=kg]','60');await p.fill('#gate [data-weight44=height]','1.65');assert.match(await need(p),/Use centimetres/);assert(await p.isDisabled('.go'))
 })
 await step('bag level follows the number and is never read as a volume',async()=>{const p=await open(),f=()=>p.evaluate("+$('gate').style.getPropertyValue('--fill')");await p.click('[data-kg="50"]');const a=await f();await p.click('[data-kg="90"]');assert(await f()>a);assert.doesNotMatch(await p.innerText('#gate'),/\d+ ?mL/)})
 await step('asked once: not again on Home, a new assessment or a result; asked again for a new patient',async()=>{
  const p=await open();await p.click('[data-kg="60"]');await p.click('[data-height="160"]');await p.keyboard.press('Tab');await p.click('.go');await p.waitForFunction("!$('gate').open");await p.evaluate('shell33.start(2);answer(0);shell33.home();shell33.start(8);shell33.home()');await p.waitForTimeout(60);assert(!await up(p))
  await p.click('#appFoot >> text=More');await Promise.all([p.waitForNavigation(),p.click('#moreList >> text=New patient')]);await p.waitForTimeout(60);assert(await up(p));assert.equal(await p.evaluate("v.kg||''"),'')
 })
 await step('fits, reads and works at every size, with a keyboard and with reduced motion',async()=>{
  for(const [w,h] of [[320,640],[360,740],[390,844],[768,1024],[1366,768],[683,384],[390,430]]){
   const p=await open({viewport:{width:w,height:h},hasTouch:w<1024});await p.evaluate("gate.guess('kg',95);gate.guess('height',165)");const r=await p.evaluate(()=>{const g=$('gate'),o=[];if(g.scrollWidth>g.clientWidth)o.push('wide');for(const e of g.querySelectorAll('button,input[type=number]')){const x=e.getBoundingClientRect();if(x.width&&(x.height<40||x.width<38))o.push(e.textContent+x.width+'x'+x.height)}const e=g.querySelector('.gateEnd').getBoundingClientRect();if(e.bottom>innerHeight+1)o.push('buttons off screen');return o});assert.deepEqual(r,[],w+'x'+h);await p.context().close()}
  const p=await open({viewport:{width:1366,height:768},hasTouch:false});assert.equal(await p.evaluate('document.activeElement.dataset.weight44'),'kg');await p.keyboard.type('62');await p.keyboard.press('Enter');await p.waitForTimeout(40);assert(await up(p));await p.fill('#gate [data-weight44=height]','165');await p.keyboard.press('Enter');await p.waitForFunction("!$('gate').open");assert.equal(await p.evaluate('v.kg'),'62')
  const q=await open({reducedMotion:'reduce'});assert.equal(await q.evaluate("getComputedStyle(document.querySelector('.wave')).animationName"),'none')
 })
 const start=async(kg,h,s,o)=>{const p=await open(o);await p.evaluate(([k,h,s])=>{gate.guess('kg',k);gate.guess('height',h);if(s)gate.sex(s);gate.pass()},[kg,h,s]);await p.waitForFunction("!$('gate').open");return p}
 await step('weight follows: fluid, urine and accumulation, with nothing chosen again',async()=>{
  for(const [kg,h,s] of [[70,170],[95,165,1],[95,165,2],[45,150],[74,165]]){
   const p=await start(kg,h,s),m=await p.evaluate(([k,h,s])=>{const m=bodyMass(k,h,s||0);return m.bmi>27.5?['Adjusted',m.Adjusted]:['Actual',m.Actual]},[kg,h,s]);assert.deepEqual(await p.evaluate('[v.fb,v.dose,v.ub,v.uw]'),[...m,...m])
   await p.evaluate("Object.assign(v,{purpose:'2',mode:'0',rate:'10',dur:'1'});tool(1)");const shown=async()=>(await p.innerText('#shortResult')).replace(/[, ]/g,'');assert(+(await shown()).match(/([\d.]+)\s*mL/)[1]>0,await shown());assert.equal(await p.evaluate('fluid36().w'),m[1])
   await p.evaluate("v.ml='100';v.hours='2';tool(3)");assert.equal(await p.evaluate('facts().u'),100/2/m[1]);assert.match(await p.innerText('#weight33'),m[0]==='Adjusted'?/Adj/:/Actual/);assert.doesNotMatch(await p.innerText('main'),/denominator in the floating|Set weight\./)
   await p.evaluate('roundsGuide.show(8)');assert.equal(await p.inputValue('#rg2'),String(kg));assert.match(await p.innerText('.rgAsk'),/admission weight\?[\s\S]*an estimate/);await p.fill('#rg0','6000');await p.fill('#rg1','2000');assert.match(await p.innerText('#rgResult'),new RegExp((4000/(10*kg)).toFixed(2).replace('.','\\.')+'%'));await p.context().close()}
  const q=await start(60,160);await q.evaluate("pregEdit44(true);pregWeight44('booking');roundsGuide.show(8)");assert.equal(await q.inputValue('#rg2'),'','a booking weight is not an admission weight')
 })
 await step('every weight button opens the drip screen with the numbers in it, and returns to the same page',async()=>{
  const p=await start(95,165,1);const E='#gate ';
  for(const [go,at] of [['shell33.home()',"shell33.view()==='home'"],["journey.set('critical')","journey.page()==='critical'"],['tool(1)',"shell33.view()==='tool'&&tab===1"],['tool(3)',"shell33.view()==='tool'&&tab===3"],['restart();shell33.start(2);answer(0)',"shell33.view()==='result'"]]){
   await p.evaluate(go);await p.click('#weight33 button');assert(await up(p),go);assert.equal(await p.inputValue(E+'[data-weight44=kg]')+'/'+await p.inputValue(E+'[data-weight44=height]'),'95/165');assert.equal(await p.getAttribute(E+'[data-sex="1"]','aria-pressed'),'true');assert.match(await p.innerText('.hangUse'),/75\.1 kg adjusted/);assert.equal(await p.locator(E+'.look,'+E+'.shockNow').count(),0)
   await p.click('.go');assert(!await up(p));assert(await p.evaluate(at),'returns to '+go)}
  assert.match(await p.innerText('.dose'),/1502/);await p.click('#weight33 button');await p.fill(E+'[data-weight44=kg]','60');await p.click('.go');assert.match(await p.innerText('.dose'),/1200/)
  await p.evaluate("meds.open();meds.card(3)");await p.evaluate('meds.weight()');await p.selectOption('#select33','4');await p.fill('#custom33 input','72');await p.fill(E+'[data-weight44=kg]','61');await p.click('.go');assert.equal(await p.inputValue('#mdBasis')+'/'+await p.inputValue('#mdCustom'),'4/72');assert.match(await p.textContent('.medWeight'),/61 kg/);await p.evaluate("$('medPanel').close()")
  await p.evaluate('walkOpen(0,5)');await p.evaluate('editWeight()');await p.fill(E+'[data-weight44=kg]','62');await p.click('.go');assert(await p.evaluate("$('walk').open"));assert.equal(await p.evaluate('v.uw'),62)
 })
 await step('Cancel, Escape and a half-typed change put everything back; a changed weight clears an old rate',async()=>{
  const p=await start(95,165,1),keep="JSON.stringify(['kg','height','sex','measured','preg','pw','fb','dose','ub','uw','rate','dur'].map(k=>v[k]??''))";await p.evaluate("Object.assign(v,{purpose:'2',mode:'0',rate:'10',dur:'1'});tool(1)");const a=await p.evaluate(keep)
  for(const out of [()=>p.click('.gateBack'),()=>p.keyboard.press('Escape')]){await p.click('#weight33 button');await p.fill('#gate [data-weight44=kg]','6');await p.fill('#gate [data-weight44=height]','150');await p.check('#gate [data-preg44]');await p.check('#gate [data-measured44]');await out();await p.waitForTimeout(40);assert(!await up(p));assert.equal(await p.evaluate(keep),a)}
  await p.click('#weight33 button');await p.click('.go');assert.equal(await p.evaluate(keep),a,'Done without a change');await p.click('#weight33 button');await p.fill('#gate [data-weight44=kg]','60');await p.click('.go');assert.equal(await p.evaluate("v.rate+'|'+v.dur+'|'+v.dose+'|'+v.uw"),'||60|60')
  await p.click('#weight33 button');await p.fill('#gate [data-weight44=height]','');assert(await p.isDisabled('.go'));await p.keyboard.press('Escape');for(const [w,h] of [[320,640],[390,844],[1366,768]]){await p.setViewportSize({width:w,height:h});await p.evaluate('editWeight()');assert(await p.evaluate("(()=>{const g=$('gate'),u=g.querySelector('.hangUse').getBoundingClientRect(),i=g.querySelector('.hang input').getBoundingClientRect(),e=g.querySelector('.gateEnd').getBoundingClientRect();return g.scrollWidth<=g.clientWidth&&u.top>=i.bottom&&e.bottom<=innerHeight+1})()"),w);await p.keyboard.press('Escape')}
 })
 await step('nothing is painted over the buttons at the bottom',async()=>{for(const w of [320,390,1366]){const p=await open({viewport:{width:w,height:844}});await p.evaluate("gate.guess('kg',60)");assert.doesNotMatch(await p.evaluate("getComputedStyle(document.querySelector('#gate .shockNow')).boxShadow"),/26px/);await p.context().close()}})
 await step('no script errors',async()=>assert.deepEqual(err,[]))
 await b.close();console.log(bad?bad+' check(s) failed':'All weight screen checks passed');process.exitCode=bad?1:0
})()
