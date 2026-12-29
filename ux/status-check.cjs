// v1.4.4: every part of the app agrees about how the patient is now. node ux/status-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),url='file://'+path.join(__dirname,'../dist/index.html'),err=[]
 const p=await(await b.newContext({viewport:{width:390,height:844}})).newPage();p.on('pageerror',e=>err.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url)
 const txt=s=>p.locator(s).innerText(),pick=t=>p.locator('#companion button',{hasText:t}).first().click(),fresh=()=>p.reload()
 // 1. Recovery with findings against it.
 const mark=(id,i)=>p.evaluate(([id,i])=>journey.mark(id,i),[id,i]),ids=['well','diuresis','stable','rising','organ']
 for(const id of ids){await fresh();await p.evaluate("journey.open('end')");await mark(id,1);await p.evaluate("journey.decide('recovery')");assert.match(await txt('#companion'),/Recovery not confirmed/,id);assert.match(await txt('#companion'),/Every 2–4 h/);assert.doesNotMatch(await txt('#companion'),/Every 6–8 h|Start recovery assessment/);assert.notEqual(await p.evaluate('journey.state.at'),'recovery')}
 await p.click('text=I have checked. This is recovery');assert.equal(await p.evaluate('journey.state.at'),'recovery');assert.match(await txt('#companion'),/Every 6–8 h/);assert.match(await txt('#companion'),/Not confirmed/)
 await p.evaluate("journey.open('end')");await mark('well',1);assert.equal(await p.evaluate('journey.state.at'),'end','a new No takes the phase back');await p.evaluate("shell33.home();journey.set('recovery')");assert.match(await txt('#companion'),/Recovery not confirmed/,'from Home too')
 await fresh();await p.evaluate("journey.set('recovery')");assert.match(await txt('#companion'),/Every 6–8 h/,'nothing against it: no question')
 await fresh();await p.evaluate("journey.open('end')");for(const id of ids)await mark(id,0);await p.evaluate("journey.decide('recovery')");assert.equal(await p.evaluate('journey.state.at'),'recovery')
 await fresh();await p.evaluate("Object.assign(pairs,{urine:['','0']});journey.set('recovery')");assert.match(await txt('#companion'),/Urine 0 mL\/kg\/h/)
 // 2. Current status after escalation: warning signs, compensated shock, bleeding.
 await fresh();await p.evaluate('v.kg=60;v.height=165;v.sex=1');const home=async()=>{await p.evaluate('shell33.home()');return (await txt('.home-lead')).replace(/\n+/g,' ')}
 await p.evaluate('shell33.start(0)');await p.evaluate('answer(0);answer(1);answer(1);answer(0);answer(0)');assert.equal(await p.evaluate('current'),'@cInitial');let h=await home();assert.match(h,/Compensated shock\. Result ready/);assert.match(h,/Started as: Warning signs without shock/)
 await p.evaluate('shell33.resume()');assert.match(await txt('#companion .callNow'),/Call your senior now\. Arrange HDU or ICU\.\s*Start fluid now, do not wait for the bed\./)
 await p.evaluate("proceedStage('bleeding')");h=await home();assert.match(h,/Suspected bleeding/);await p.evaluate("shell33.resume();answer(0)");h=await home();assert.match(h,/Major bleeding\. Result ready/);assert.doesNotMatch(h,/Warning signs without shock\. Result/)
 // Leaving shock never relaxes the monitoring: CPG Table 10 times for shock, until the doctor confirms recovery.
 for(const i of [1,2]){const q=await(await b.newContext({viewport:{width:390,height:844}})).newPage();q.on('dialog',d=>d.accept());await q.goto(url);await q.evaluate('shell33.start('+i+");answer(0);journey.set('recovery')");const t=await q.locator('#companion').innerText();assert.match(t,/keep the shock monitoring/);assert.match(t,/Every 15–30 min until stable, then every 1–2 h/);assert.match(t,/Hourly/);assert.match(t,/every 4–6 h after compensated shock, every 2–4 h after decompensated shock/);assert.doesNotMatch(t,/Every 2–4 h\.|Every 4–12 h/);await q.context().close()}
 // A bolus already running is never told to start again.
 for(const i of [1,2]){const q=await(await b.newContext({viewport:{width:390,height:844}})).newPage();await q.goto(url);await q.evaluate("Object.assign(v,{kg:'60',height:'165',sex:'1'});shell33.start("+i+");answer(1)");const t=await q.locator('.callNow').innerText();assert.match(t,/Call your senior now[\s\S]*already running/);assert.doesNotMatch(t,/Start fluid/);await q.context().close()}
 // 3. The other pages know it.
 await p.evaluate("journey.set('recovery')");assert.match(await txt('#companion'),/Shock pathway used|Stop: this page/);await p.evaluate("journey.open('icu');needIcu.no()");assert.match(await txt('#icuAnswer'),/^Call ICU to discuss[\s\S]*shock pathway was opened[\s\S]*HDU or ICU/)
 await p.evaluate('shell33.start(0)');h=await home();assert.match(h,/Warning signs without shock/);assert.match(h,/Shock and bleeding pathways were also used/)
 await fresh();await p.evaluate("journey.open('icu');needIcu.no()");assert.match(await txt('#icuAnswer'),/^Stay in ward/,'New patient starts clean')
 // Looked at and left at once: not counted. Bleeding review that finds none: not counted.
 await p.evaluate("shell33.start(1);backQ();journey.open('icu');needIcu.no()");assert.match(await txt('#icuAnswer'),/^Stay in ward/)
 for(const i of [1,2]){await fresh();await p.evaluate('shell33.start('+i+');answer(0)');await p.evaluate("journey.open('icu');needIcu.no()");assert.match(await txt('#icuAnswer'),/^Call ICU/)}
 for(const i of [1,2]){await fresh();await p.evaluate('v.kg=60;v.height=165;v.sex=1;shell33.start('+i+');answer(0)');await p.evaluate('shell33.apply&&0');assert.equal(await p.locator('.callNow').count()+await p.locator('#skip33,button:has-text("Treat now, skip weight")').count()>0,true)}
 // 4. Maintenance: CPG Table 12, and never with shock entered.
 for(const [kg,want] of [[30,70],[40,80],[50,90],[60,100],[70,110],[90,110]]){await fresh();await p.evaluate(kg=>{Object.assign(v,{kg:String(kg),height:'190',sex:'1',purpose:'1',mode:'1',measured:'1'});const m=bodyMass(kg,190,1);v.fb='Actual';v.dose=m.Actual;tool(1)},kg);await p.waitForTimeout(60);if(!await p.locator('#maintBox').count())await p.locator('#shortCard button',{hasText:'Febrile maintenance'}).first().click().catch(()=>{});await p.waitForTimeout(80);const t=await txt('#maintBox');assert.match(t,new RegExp('\\b'+want+'\\s*mL/h'),kg+' '+t);assert.ok(!await p.locator('#shortFields').isVisible())}
 await p.evaluate("Object.assign(v,{shock:'1'});tool(1)");await p.waitForTimeout(80);if(await p.locator('#maintBox').count())assert.doesNotMatch(await txt('#maintBox'),/mL\/h/)
 // 5. Cik Aedes: the order of two HCT readings, and the auditor's cases.
 await fresh();const r=q=>p.evaluate(q=>{const x=cik.reply(q);return {kind:x.kind||'',finds:(x.finds||[]).map(f=>f.id).join(),head:x.head||'',text:x.text||'',to:(x.to||[]).map(t=>t[0]||t).join('|')}},q)
 const up=['HCT 48 from 40','HCT 48, was 40','HCT 48 (baseline 40)','HCT 48 previously 40','HCT 48 today, 40 yesterday','hct 40 yesterday, 48 today','HCT was 40 now 48','HCT 40 to 48','PCV 48 dari 40','HCT now 48, baseline 40'],down=['HCT 32 from 40','HCT 32, was 40','hct 40 yesterday, 32 today','HCT 40 to 32','HCT 32 today, 40 yesterday']
 for(const q of up){assert.match((await r(q)).head,/HCT 40 to 48: a rise of 20%/,q);assert.equal((await r('BP 110/85, cold hands, CRT 4 s, '+q+', platelets 22')).finds,'shock',q)}
 for(const q of down){assert.match((await r(q)).head,/HCT 40 to 32: a fall of 20%/,q);assert.equal((await r('BP 110/85, cold hands, CRT 4 s, '+q)).finds,'shock,bleed',q)}
 assert.match((await r('hct 48 40')).head,/Which HCT came first/);assert.equal((await r('cold hands, HCT 48, platelets 22')).finds,'shock');assert.equal((await r('cold hands, BP low, HCT 48')).finds,'shock')
 assert.equal((await r('Day 5, BP 110/85, HR 120, cold hands, CRT 4 seconds, HCT 48 from 40, platelets 22. Can I wait?')).finds,'shock')
 for(const q of ['day 7, afebrile 2 days, eating well, BP 120/70, HR 80, urine 1.2 mL/kg/h, HCT 40 stable, platelets 60 rising. next?','stable recovery, urine output 1.5 mL/kg/h, appetite good, HCT stable']){const x=await r(q);assert.match(x.head,/Ready to go home|leakage is ending/,q);assert.doesNotMatch(x.text,/Doses are calculated|rise of 20/)}
 assert.doesNotMatch((await r('urine 0.3 ml/kg/h what to do')).text,/Doses are calculated/)
 // 6. The copied handover opens with the status now.
 await fresh();await p.evaluate("Object.assign(v,{kg:'60',height:'165',sex:'1'});navigator.clipboard&&(navigator.clipboard.writeText=async x=>{window.copied=x})||Object.defineProperty(navigator,'clipboard',{value:{writeText:async x=>{window.copied=x}}});shell33.start(0);answer(0);answer(1);answer(1);answer(0);answer(0)");{const t=await p.evaluate('handCard.open();handCard.message()');assert.match(t,/Problem: Compensated shock/);assert.match(t,/Started as: Warning signs without shock\./)}
 assert.deepEqual(err,[]);await b.close();console.log('All status checks passed')
})().catch(e=>{console.log('FAIL',e.message.slice(0,900),(e.stack||'').split('\n').find(l=>/status-check/.test(l)));process.exit(1)})
