// The moving pictures: four on Tools, four on Medications. node ux/tilemove-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],open=async(o={})=>{const p=await(await b.newContext({viewport:{width:390,height:844},...o})).newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate('gate.look();libraryOpen()');await p.waitForTimeout(250);return p}
 const live=p=>p.evaluate(()=>document.getAnimations().filter(a=>a.effect.target?.closest?.('#matches')&&a.playState==='running').map(a=>[a.effect.target.closest('.tile').querySelector('span').textContent,a.animationName,a.effect.getTiming().iterations,a.effect.getTiming().duration]))
 let p=await open(),l=await live(p);const names=[...new Set(l.map(x=>x[0].replace(/Bolus.*/,'').trim()))].sort()
 // Since the Apple set (owner, 1 Jan 2027) every tool that has something to show keeps moving, gently, on this page only.
 assert.deepEqual(names,["AKI","Blood products","Call doctor?","DIC","Dengue tests","Flow change","Fluid volume","Go home?","HACOR","HCT change","HLH","Heart, brain","IAP","In and out","Lactate","Lines","P/F ratio","PPV / SVV","Perfusion","Pulse pressure","ROX","Stop IV?","Urine output","Vent","Warning signs"]);assert(l.every(x=>x[2]===Infinity),'keeps moving')
 // The triangle beats slowly and never flashes: under one beat in two seconds, and it stays visible.
 assert(l.find(x=>x[1]==='mvBeat')[3]>=2000);const op=await p.evaluate(async()=>{let m=1;for(let i=0;i<25;i++){m=Math.min(m,+getComputedStyle(document.querySelector('.mvBeat')).opacity);await new Promise(r=>setTimeout(r,60))}return m});assert.equal(op,1)
 // Movement stays inside the tile, never pushes the page, and the tiles still work.
 const box=()=>p.evaluate(()=>[...document.querySelectorAll('#matches .tile')].map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join()}).join(' ')),a=await box();for(let i=0;i<8;i++){await p.waitForTimeout(300);assert.equal(await box(),a)}
 await p.click('#matches >> text=ROX');await p.waitForTimeout(150);assert.deepEqual(await live(p),[],'rests when Tools is closed');await p.context().close()
 // Still in a shock pathway, like everything else that moves for show.
 p=await open();await p.evaluate("document.body.classList.add('stillAir')");assert.deepEqual(await live(p),[]);await p.context().close()
 // Less motion: the still pictures, with no stray drops.
 p=await open({reducedMotion:'reduce'});assert.deepEqual(await live(p),[]);assert(await p.evaluate("[...document.querySelectorAll('.mvDrop,.mvPee,.mvFade')].every(e=>getComputedStyle(e).opacity==='0')"),'no stray drops or half-faded marks');await p.context().close()
 // Medications: four move, and nothing moves on any drug page or list beside a dose.
 const med=p=>p.evaluate(()=>[...new Set(document.getAnimations().filter(a=>a.playState==='running'&&/^mv/.test(a.animationName)).map(a=>a.effect.target.closest('#medPanel button')?.querySelector('b').textContent||'elsewhere'))].sort())
 // Since the Apple set every problem tile moves on this page, and still nothing moves on a drug's own page.
 const four=['Avoid in dengue','Bleeding','Cardiac','Fever & nausea','Glucose','Infection','Intubation','Liver failure','Overload','Seizures','Shock'];for(const [w,h] of [[320,640],[390,844],[1366,800]]){p=await open({viewport:{width:w,height:h}});await p.evaluate("closeLibrary();meds.open()");await p.waitForTimeout(250);assert.deepEqual(await med(p),four)
  const b2=()=>p.evaluate(()=>[...document.querySelectorAll('.mdGrid button')].map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join()}).join(' ')),a2=await b2();for(let i=0;i<4;i++){await p.waitForTimeout(300);assert.equal(await b2(),a2)}
  if(w===390)for(let i=0;i<46;i++){await p.evaluate(i=>meds.card(i),i);await p.waitForTimeout(25);assert.deepEqual(await med(p),[],'drug '+i)}
  await p.evaluate('meds.menu()');await p.waitForTimeout(150);if(w===390)assert.deepEqual(await p.evaluate("document.body.classList.add('stillAir')")||await med(p),[]);await p.context().close()}
 p=await open({reducedMotion:'reduce'});await p.evaluate("closeLibrary();meds.open()");await p.waitForTimeout(200);assert.deepEqual(await med(p),[]);assert.equal(await p.evaluate("getComputedStyle(document.querySelector('.mvStrike')).strokeDasharray"),'none');await p.context().close()
 assert.deepEqual(err,[]);await b.close();console.log('All tile movement checks passed')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,700));process.exit(1)})
