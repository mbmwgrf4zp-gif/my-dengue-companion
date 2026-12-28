// Need ICU? Every combination of ticks gives the right answer, the wording is in place, and the bleeding steps stay reachable. node ux/icu-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),url='file://'+path.join(__dirname,'../dist/index.html'),err=[]
 const open=async(w=390,h=844,o={})=>{const p=await(await b.newContext({viewport:{width:w,height:h},...o})).newPage();p.on('pageerror',e=>err.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p}
 let p=await open()
 // 1. All 2,048 combinations, against a rule written separately here.
 const R=['shock','bleed','breath','brain','heart','liver','kidney','ill'],C=['settled','frail','worse']
 assert.deepEqual(await p.evaluate(()=>[needIcu.refer.map(x=>x[0]),needIcu.call.map(x=>x[0])]),[R,C])
 await p.click('.icuHome');assert.equal(await p.evaluate('needIcu.verdict()'),'');assert.ok(!await p.locator('#icuAnswer').isVisible(),'no answer before anything is ticked')
 const wrong=await p.evaluate(([R,C])=>{const all=[...R,...C],bad=[];for(let m=0;m<2048;m++){all.forEach((k,i)=>needIcu.tick(k,!!(m>>i&1)));const want=m&255?'refer':m?'call':'';const h=document.querySelector('#icuAnswer h2')?.textContent||'';if(needIcu.verdict()!==want||h!==({refer:'Keep calm. Refer to ICU now',call:'Call ICU to discuss','':''})[want])bad.push(m)}return bad},[R,C]);assert.deepEqual(wrong,[])
 // 2. By hand: what each answer must say.
 const text=()=>p.locator('#icuAnswer').innerText(),tick=async(id,on)=>p.locator(`.icuTick input[onchange*="'${id}'"]`).setChecked(on)
 for(const id of R){await tick(id,true);const t=await text();assert.match(t,/^Keep calm\.\s*Refer to ICU now/);assert.match(t,/Start treatment now\. Do not wait for the bed/);assert.match(t,/Illness day/);assert.match(t,/Fluid given so far/);assert.ok(await p.locator('#icuAnswer .jTools button').count()>0,id);await tick(id,false)}
 await tick('settled',true);assert.match(await text(),/Call now\. The CPG says dengue shock is managed in HDU or ICU/);await tick('shock',true);assert.match(await text(),/^Keep calm\.\s*Refer/);await tick('shock',false);await tick('settled',false)
 for(const id of ['frail','worse']){await tick(id,true);const t=await text();assert.match(t,/^Call ICU to discuss/);assert.match(t,/Refer\. Do not wait for the discussion/);await tick(id,false)}
 assert.ok(!await p.locator('#icuAnswer').isVisible(),'unticking everything never means stay')
 await tick('worse',true);await p.click('#icuNone');const t=await text();assert.match(t,/^Stay in ward for now/);assert.match(t,/Tick again at once if/);assert.match(t,/Recheck/);assert.match(t,/Still worried\? Call ICU/);assert.equal(await p.locator('.icuTick :checked').count(),0)
 await tick('bleed',true);assert.match(await text(),/^Keep calm\.\s*Refer/);assert.equal(await p.getAttribute('#icuNone','aria-pressed'),'false')
 // 3. The way on and back. Ticks survive a look at the steps and go with the patient.
 await p.locator('#icuAnswer .jTools button',{hasText:'Suspected bleeding'}).click();assert.equal(await p.evaluate("shell33.view()"),'question')
 await p.evaluate("exits.step()");await p.waitForTimeout(80);assert.ok(await p.locator('.icuTick :checked').count()===1,'back returns to the ticks')
 await p.locator('#companion>.jPage>.jTools button',{hasText:'Bleeding or other'}).click();assert.equal(await p.locator('.jKey').count(),3);await p.evaluate("exits.step()");assert.match(await p.locator('h1').first().innerText(),/Need ICU/)
 await p.evaluate("exits.step()");assert.match(await p.locator('h1').first().innerText(),/Which phase/)
 await p.evaluate("journey.open('shock')");await p.click('text=Bleeding or other problems');await p.evaluate("exits.step()");assert.match(await p.locator('h1').first().innerText(),/Which shock/)
 await p.reload();await p.evaluate("journey.open('icu')");assert.equal(await p.locator('.icuTick :checked').count(),0,'a new patient starts clean')
 assert.ok(!await p.evaluate(()=>JSON.stringify({...localStorage,...sessionStorage}).match(/icu|settled/i)),'nothing stored')
 // 4. Cik Aedes stays away, and points here when asked.
 assert.equal(await p.locator('#companion .bug,#companion .mate').count(),0)
 for(const q of ['when to refer icu','need icu?'])assert.ok(await p.evaluate(q=>JSON.stringify((cik.reply(q).to||[]).map(x=>x.label||x[0]||x)).includes('Need ICU?')||!!cik.reply(q).kind,q),q)
 // 5. Fits, can be read and pressed, at every width.
 for(const [w,h] of [[320,568],[375,667],[390,844],[768,1024],[1280,800]]){const q=await open(w,h);await q.evaluate("journey.open('icu');needIcu.tick('settled',true);journey.show(true)")
  const r=await q.evaluate(()=>{const see=[...document.querySelectorAll('#companion *')].filter(e=>e.checkVisibility()&&e.id!=='icuSay');return {wide:document.documentElement.scrollWidth>innerWidth,small:see.filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&parseFloat(getComputedStyle(e).fontSize)<13).length,tap:see.filter(e=>e.matches('button,.icuTick')&&e.getBoundingClientRect().height<44).map(e=>e.textContent)}});assert.deepEqual(r,{wide:false,small:0,tap:[]},w+' '+JSON.stringify(r))
  await q.click('#icuNone');await q.waitForTimeout(700);assert.ok(await q.evaluate(()=>{const h=document.querySelector('#icuAnswer h2').getBoundingClientRect();return h.top>50&&h.bottom<innerHeight-60}),'answer in view '+w);assert.ok(!await q.locator('#icuBar').isVisible(),'bar covers the answer '+w);await q.context().close()}
 // 6. The monitor on Home: named, pressable, lined up with Treat shock and Cik Aedes, its words inside its screen. The pressed "None of these" stays readable without a mouse.
 for(const [w,h] of [[320,568],[375,667],[393,760],[1280,800]]){const q=await open(w,h),B=q.locator('.icuHome');assert.equal(await B.getAttribute('aria-label'),'Need ICU? Keep calm and refer ICU');await B.scrollIntoViewIfNeeded();const r=await B.boundingBox();assert.ok(r.height>=58&&r.width>=100,w+' tap area');
  const g=await q.evaluate(()=>{const R=e=>document.querySelector(e).getBoundingClientRect(),m=R('.icuHome'),c=R('.home-more button:not(.icuHome)'),s=R('.shockNow'),t=R('.icuHome span');return {top:Math.abs(m.top-c.top),height:Math.abs(m.height-c.height),left:Math.abs(m.left-s.left),spare:Math.min(t.left-m.left,m.right-t.right)}});assert.ok(g.top<=1&&g.height<=1&&(w>=1024||g.left<=1)&&g.spare>=8,w+' '+JSON.stringify(g))
  await q.evaluate("journey.open('icu');needIcu.no()");const [ink,bg]=await q.locator('#icuNone').evaluate(e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor].map(c=>c.match(/\d+/g).slice(0,3).map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4)).map(([r,g,b])=>.2126*r+.7152*g+.0722*b));assert.ok((Math.max(ink,bg)+.05)/(Math.min(ink,bg)+.05)>=4.5,'None of these contrast');await q.context().close()}
 {const q=await open(390,844);await q.evaluate("journey.open('icu')");const t=await q.innerText('.icuSet.refer');assert.match(t,/Significant bleeding\s+Needs treatment, such as gut, brain or hidden bleeding\./);assert.match(t,/Severe transaminitis\s+AST or ALT 1000 or more, with or without encephalopathy\./);assert.match(t,/Acute respiratory failure, or needs HFNC or NIV\./);assert.equal(await q.locator('.icuAir').count(),0);await q.evaluate("needIcu.tick('bleed',true)");assert.equal(await q.locator('.icuAir').count(),0,'only with the breathing tick');await q.evaluate("needIcu.tick('breath',true)");assert.match(await q.innerText('.icuAir'),/On HFNC or NIV\? Do not wait for it to fail\. Getting worse on it means review for intubation now\./);assert.match(await q.innerText('#icuAnswer'),/^Keep calm\./)
  for(const [b,re] of [['ROX',/ROX/],['HACOR',/HACOR/]]){await q.click('.icuAir >> text='+b);assert.match(await q.innerText('#library .rg h2, #library .rg h1'),re);await q.click('#library [data-back]');assert(await q.isVisible('.icuAir'),'back to the answer')}
  await q.context().close()}
 assert.deepEqual(err,[]);await b.close();console.log('All ICU card checks passed · 2,048 combinations')
})().catch(e=>{console.log('FAIL',e.message.slice(0,700));process.exit(1)})
