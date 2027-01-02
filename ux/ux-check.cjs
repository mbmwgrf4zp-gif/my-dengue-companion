// Browser checks for the v4 interface. Needs Playwright with Chromium (development only; the app has no dependencies).
// node ux/ux-check.cjs [path-to-original-dist]   The optional path enables the old-versus-new clinical text comparison.
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert/strict')
const T={js:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',webp:'image/webp',png:'image/png',pdf:'application/pdf',webmanifest:'application/json'}
let failed=0
const step=async(name,fn)=>{try{const r=await fn();console.log('PASS',name,r?'· '+r:'')}catch(e){failed++;console.log('FAIL',name,'·',e.message.split('\n').slice(0,6).join(' | '))}}
function serve(dir){const s={dir};s.srv=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=path.join(s.dir,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('Content-Type',T[f.split('.').pop()]||'');fs.createReadStream(f).pipe(r)});return new Promise(ok=>s.srv.listen(0,()=>{s.url='http://localhost:'+s.srv.address().port+'/';ok(s)}))}
const screens={
 home:'0',safeStop:"shell33.start(0);answer(0);answer(0);answer(1);Object.assign(v,{kg:'60',height:'165'});weightRefresh44();Object.assign(v,{sbp:'75',dbp:'60',crt:'5',shock:'1',bleed:'1'});bedsideHome()",safeQuota:"shell33.start(0);answer(0);answer(0);answer(1);Object.assign(v,{kg:'60',height:'165'});weightRefresh44();clinicalInput43('qused','5300')",safePressure:"Object.assign(v,{sbp:'88',dbp:'60'});shell33.start(1);answer(0)",safeFlow:"shell33.start(6);answer(0);answer(2);answer(1);clinicalInput43('flowBefore','100');clinicalInput43('flowAfter','100');stageAnswer40('dynamicResult',0)",safeRecovery:"Object.assign(v,{sbp:'75',dbp:'60'});journey.set('recovery')",bloodFirst:"Object.assign(v,{kg:'62',height:'170',sbp:'75',dbp:'60',bleed:'1'});weightRefresh44();shell33.start(2);answer(0)",bloodHold:"Object.assign(v,{kg:'62',height:'170',sbp:'75',dbp:'60',bleed:'1'});weightRefresh44();shell33.start(2);answer(2);answer(1);answer(3)",bloodNoWeight:"v.bleed='1';shell33.start(2);answer(0)",late:"shell33.start(0);answer(0);answer(0);answer(1);Object.assign(v,{kg:'60',height:'165',start:new Date(Date.now()+288e5-50*36e5).toISOString().slice(0,16)});weightRefresh44();bedsideHome()",fell:"shell33.start(0);answer(0);answer(0);answer(1);Object.assign(v,{kg:'60',height:'165'});weightRefresh44();clinicalInput43('qused','5600');proceedStage('bFirst');answer(0);clinicalInput43('qused','100');leaveIntake45()",askOpen:'cik.open()',askTalk:"cik.open();cik.put('can give NSAID?');cik.put('hct falling')",askShock:"cik.open();cik.put('bp 70')",askNone:"cik.open();cik.put('durian')",quizFace:'learnV3.open();learnV3.topic(6);learnV3.answer(1)',jFebrile:"journey.set('febrile')",jStart:"journey.open('start');journey.mark('temp',0);journey.decide('start')",jCritical:"journey.set('critical')",jTime:"journey.set('critical');journey.onset(2)",jEnd:"journey.open('end');journey.decide('end')",jRecovery:"journey.open('end');journey.mark('rising',1);journey.decide('recovery')",jShock:"journey.open('shock')",jOther:"journey.open('other')",homeHere:"journey.set('critical');shell33.home()",homeResult:'shell33.start(2);answer(0);shell33.home()',question:'shell33.start(2)',mechanisms:'shell33.start(3)',hctQuestion:'shell33.start(2);answer(2);answer(1)',result:'shell33.start(2);answer(0)',bleeding:'shell33.start(4);answer(0)',hlhResult:'shell33.start(5);answer(4);answer(0)',b2:'shell33.start(0);answer(0);answer(0);answer(1)',
 fluid:'tool(1)',hct:'tool(2)',urine:'tool(3)',hlh:'tool(4)',icu:'tool(6)',discharge:'tool(5)',assessment:'openTab(0,false)',icuFull:'openTab(6,false)',fluidFull:'openTab(1,false)',blood:"tool(7);bloodPick('btReason',0)",bloodCalc:"tool(7);bloodPick('btPage',1);bloodPick('btProduct',0)",
 tools:'libraryOpen()',schedule:'roundsGuide.show(0)',meds:'meds.open()',medCard:'meds.open();meds.card(3)',dexa:'meds.open();meds.card(8)',learn:'learnV3.open()',library:"learnV3.open();learnV3.show('lessons')",patient:"learnV3.open();play.start('better')",patientTold:"learnV3.open();play.start('fine');play.tap(0)",patientPick:"learnV3.open();play.start('triage');play.test.run.i=3;play.start('sugar');play.tap(0)",patientSort:"learnV3.open();play.practise('cla');play.tap(0)",learnQuick:"learnV3.open();learnV3.show('quick')",learnDrill:'learnV3.open();play.shockRun();play.shock(1)',learnMap:"learnV3.open();learnV3.show('map')",learnPart:"learnV3.open();learnV3.show('map');play.part('dss')",learnEnd:"learnV3.open();play.practise('vir');play.tap(0);play.next();play.tap(1);play.next()",lesson:'learnV3.open();learnV3.topic(1)',cases:"learnV3.open();learnV3.show('cases')",guides:"learnV3.open();learnV3.show('guides')",guide:'guides.show(3)',trajectory:'roundUI.open(3)',round:'roundUI.open(0)',missing:'roundUI.open(1)',guided:'walkOpen(0)',guidedStep:'walkOpen(6,0)',sources:"showInfo('sourcesApp')",about:"showInfo('aboutApp')",more:'shell33.more()',weight:'editWeight()'}
;(async()=>{
 const now=await serve(path.join(__dirname,'../dist')),b=require('./no-gate.cjs')(await chromium.launch()),errors=[]
 const open=async(opt={},url=now.url)=>{const c=await b.newContext({viewport:{width:1366,height:768},serviceWorkers:'block',...opt}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p}
 // Layout, size and contrast on every screen at every required width, plus 200% zoom equivalents.
 for(const [w,h] of [[320,640],[360,740],[390,844],[683,384],[768,1024],[1024,768],[1366,768],[1920,1080]])await step('layout '+w+'x'+h+', '+Object.keys(screens).length+' screens',async()=>{
  const bad=[]
  const p=await open({viewport:{width:w,height:h},hasTouch:w<1024})
  for(const [name,js] of Object.entries(screens)){
   await p.goto(now.url);await p.evaluate(js);await p.waitForTimeout(40)
   const r=await p.evaluate(()=>{
    const out=[],scope=[...document.querySelectorAll('dialog:modal')].at(-1)||document.body
    if(document.documentElement.scrollWidth>innerWidth+1)out.push('page overflows to '+document.documentElement.scrollWidth)
    for(const d of document.querySelectorAll('dialog[open]'))if(d.scrollWidth>d.clientWidth+1)out.push(d.id+' overflows by '+(d.scrollWidth-d.clientWidth))
    const lum=c=>{const [r,g,b]=c.map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b}
    const cv=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
    const rgb=s=>{cv.clearRect(0,0,1,1);cv.fillStyle=s;cv.fillRect(0,0,1,1);const d=cv.getImageData(0,0,1,1).data;return [d[0],d[1],d[2],d[3]/255]}
    const tw=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT),seen=new Set()
    while(tw.nextNode()){
     const e=tw.currentNode.parentElement
     if(!tw.currentNode.data.trim()||seen.has(e)||e.closest('[inert],svg,option,script,style,#sheet33:not([open]),[hidden]')||!e.checkVisibility({visibilityProperty:true}))continue
     seen.add(e);const box=e.getBoundingClientRect();if(!box.width||box.height<2)continue
     const cs=getComputedStyle(e);if(cs.clipPath!=='none'||e.closest('h2')&&getComputedStyle(e.closest('h2')).clipPath!=='none')continue
     let bg=[255,255,255,1];const chain=[];for(let x=e;x;x=x.parentElement)chain.unshift(rgb(getComputedStyle(x).backgroundColor))
     for(const c of chain)bg=bg.map((v,i)=>i<3?v*(1-c[3])+c[i]*c[3]:1)
     const f=rgb(cs.color),a=lum(f.slice(0,3)),z=lum(bg.slice(0,3)),ratio=(Math.max(a,z)+.05)/(Math.min(a,z)+.05)
     const big=parseFloat(cs.fontSize)>=24||parseFloat(cs.fontSize)>=18.66&&+cs.fontWeight>=700
     if(ratio<(big?3:4.5))out.push('contrast '+ratio.toFixed(2)+' "'+e.textContent.trim().slice(0,24)+'"')
     if(parseFloat(cs.fontSize)<12.9&&innerWidth>=360)out.push('small text '+cs.fontSize+' "'+e.textContent.trim().slice(0,24)+'"')
    }
    if(innerWidth<1024)for(const e of scope.querySelectorAll('button,input:not([type=radio],[type=range]),select')){
     if(e.closest('[inert]')||!e.checkVisibility())continue
     const x=(e.type==='checkbox'&&e.closest('label')||e).getBoundingClientRect();if(x.width&&(x.height<38||x.width<38))out.push('target '+Math.round(x.width)+'x'+Math.round(x.height)+' "'+e.textContent.trim().slice(0,20)+'"')
     if(!e.textContent.trim()&&!e.getAttribute('aria-label')&&!e.labels?.length&&!e.getAttribute('aria-labelledby'))out.push('unnamed '+e.tagName+' '+e.id)
    }
    return [...new Set(out)].slice(0,6)
   })
   if(r.length)bad.push(name+': '+r.join('; '))
  }
  await p.context().close();assert.equal(bad.length,0,bad.join(' || '))
 })
 await step('workstation rail: every entry opens one pane and keeps the rail live',async()=>{
  const p=await open(),keys=await p.$$eval('#rail [data-key]',a=>a.map(x=>x.dataset.key))
  for(const k of [...keys,...keys.slice().reverse()]){
   await p.click('#rail [data-key="'+k+'"]');await p.waitForTimeout(30)
   const s=await p.evaluate(()=>({cur:document.querySelector('#rail [aria-current]')?.dataset.key,n:document.querySelectorAll('dialog[open]').length,modal:!!document.querySelector('dialog:modal')}))
   assert.equal(s.cur,k);assert(s.n<=1&&!s.modal,k+' '+JSON.stringify(s))
  }
  await p.context().close();return keys.length+' entries, both directions'
 })
 await step('keyboard: skip link, arrows, Enter, Escape, search shortcut, focus return',async()=>{
  const p=await open()
  await p.evaluate('shell33.start(2)');await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowDown')
  assert.match(await p.evaluate('document.activeElement.textContent'),/First bolus underway/)
  assert.equal(await p.evaluate('current'),'dStage');await p.keyboard.press('Enter');assert.equal(await p.evaluate('current'),'@dMonitor')
  await p.keyboard.press('/');assert.equal(await p.evaluate('document.activeElement.id'),'askQ')
  await p.keyboard.type('noradrenaline');await p.keyboard.press('Escape');assert.equal(await p.evaluate("$('library').open"),false)
  await p.focus('#rail [data-key=medPanel]');await p.keyboard.press('Enter');assert(await p.evaluate("$('medPanel').open&&$('companion').inert"))
  await p.keyboard.press('Escape');assert(await p.evaluate("!$('medPanel').open&&!$('companion').inert"))
  assert.equal(await p.evaluate('document.activeElement.dataset.key'),'medPanel')
  await p.evaluate('shell33.home()');await p.focus('#rail [data-key=assess]');await p.keyboard.press('Enter');assert(await p.evaluate("$('hub').open"));await p.keyboard.press('Escape');assert.equal(await p.evaluate("$('hub').open"),false);await p.evaluate('walkOpen(0)');await p.keyboard.press('Escape');assert.equal(await p.evaluate("$('walk').open"),false);await p.evaluate('shell33.home()')
  const outline=await p.evaluate(()=>{const e=document.querySelector('#welcome .shockNow');e.focus({focusVisible:true});return getComputedStyle(e).outlineStyle+getComputedStyle(e).outlineWidth});assert.equal(outline,'solid3px')
  await p.context().close()
 })
 await step('mobile bedside path: weight, dose, calculator, resume, reassess, new patient',async()=>{
  const p=await open({viewport:{width:390,height:844},hasTouch:true})
  await p.click('#companion .shockNow');await p.click('.jKey >> nth=1');await p.click('text=Not started')
  await p.fill('[data-weight44=kg]','60');await p.fill('[data-weight44=height]','165');await p.click('.stepShow')
  assert.match(await p.innerText('.dose strong'),/1200 mL\s+(·\s+)?15–30 min/)
  assert.match(await p.innerText('#weight33'),/60 kg\s*estimated/)
  await p.click('#appFoot >> text=Tools');await p.click('#matches >> text=HCT change');await p.fill('#base','40');await p.fill('#cur','48')
  assert.match(await p.innerText('#shortResult'),/8[\s\S]*20/)
  await p.click('#appFoot .hub');assert(await p.isVisible('text=Reassess patient'));await p.click('text=Previous result')
  assert.match(await p.innerText('.dose'),/1200 mL/)
  await p.click('#appFoot .hub');await p.click('#appFoot >> text=More');await p.waitForTimeout(100) // history settles just after a tap
  await Promise.all([p.waitForNavigation(),p.click('#moreList >> text=New patient')]);assert.equal(await p.evaluate("v.kg===undefined&&current==='start'&&!v.base"),true)
  await p.context().close()
 })
 await step('patient pane mirrors entered values and never keeps them after reload',async()=>{
  const p=await open();await p.evaluate('workspace.panel(true)');await p.click('#casePane >> text=Set weight');await p.fill('#gate [data-weight44=kg]','95');await p.fill('#gate [data-weight44=height]','165');await p.click('#gate [data-sex="2"]')
  await p.click('#gate .go')
  const t=await p.innerText('#casePane'),want=await p.evaluate("v.fb+' '+fmt(v.dose,2)");assert(t.includes(want)&&t.includes('95 kg'),t)
  assert.equal(await p.evaluate("[...Object.keys(localStorage).filter(k=>k!=='dengue-patient'),...Object.keys(sessionStorage)].join()"),'');assert.doesNotMatch(await p.evaluate("localStorage.getItem('dengue-patient')||''"),/sbp|dbp|hct|hr"|plt/);await p.reload();assert.match(await p.innerText('#casePane'),/No weight/);await p.evaluate('workspace.panel(true)');assert.match(await p.innerText('#casePane'),/Not entered/)
  await p.context().close();return want+' kg'
 })
 await step('HCT conflict hides treatment and links back to the warning',async()=>{
  const p=await open({viewport:{width:390,height:844}});await p.evaluate('shell33.start(2);answer(2);answer(1);answer(0)');await p.click('.stepSkip')
  const f=p.locator('.panel41 input');await f.nth(0).fill('40');await f.nth(1).fill('32')
  assert(!await p.isVisible('#routeTreatment44'));assert(await p.isVisible('.guardJump'));await p.click('.guardJump');assert(await p.evaluate("document.activeElement.closest('#routeGuard44')!==null"))
  await f.nth(1).fill('48');assert(await p.isVisible('#routeTreatment44'));assert(!await p.isVisible('.guardJump'));await p.context().close()
 })
 await step('paediatric guard holds in the medication index',async()=>{
  const p=await open();await p.evaluate("v.age='9'");await p.click('#rail [data-key=medPanel]');assert(!await p.isVisible('#medIndex'));assert.match(await p.innerText('#medPanel'),/Adult references only/);await p.context().close()
 })
 await step('Learn: 70 lessons, search, filters, cases, 21 guides, return from guide',async()=>{
  for(const width of [390,1366]){
   const p=await open({viewport:{width,height:800}});await p.evaluate("learnV3.open();learnV3.show('lessons')");assert.equal(await p.locator('.lessonRow').count(),70)
   await p.fill('#learnSearch','HLH');const n=await p.locator('.lessonRow').count();assert(n>0&&n<19);await p.evaluate('learnV3.resetSearch()')
   for(let i=0;i<70;i++){await p.evaluate('learnV3.topic('+i+')');await p.evaluate('learnV3.answer(dengueLessons['+i+'].correct)');assert.match(await p.innerText('#learnFeedback'),/Correct/)}
   await p.evaluate('learnV3.topic(18)');await p.click('.learnAside .guideLink[onclick*="guide("] >> nth=0');assert(await p.evaluate("$('lesson').open||$('roundPanel').open"));await p.evaluate("$('lesson').open?$('lesson').close():$('roundPanel').close()");await p.waitForTimeout(60);assert(await p.evaluate("$('learnV3').open&&!!$('lessonTitle')"))
   await p.evaluate("learnV3.show('cases')");assert.match(await p.innerText('.learnProgress'),/70 of 70/);await p.evaluate("learnV3.show('guides')");assert.equal(await p.locator('.guideGrid .guideLink').count(),21);await p.context().close()
  }
 })
 await step('trajectory: labelled illustrative, pauses, and starts paused with reduced motion',async()=>{
  const at=p=>p.evaluate("$('full34').style.getPropertyValue('--p')")
  const p=await open();await p.evaluate('roundUI.open(3)');assert.match(await p.innerText('#full34'),/not this patient’s data/i)
  const a=await at(p);await p.waitForTimeout(300);assert.notEqual(await at(p),a);await p.click('#full34 .hold');const c=await at(p);await p.waitForTimeout(300);assert.equal(await at(p),c)
  const q=await open({reducedMotion:'reduce'});await q.evaluate('roundUI.open(3)');const d=await at(q);await q.waitForTimeout(300);assert.equal(await at(q),d);await p.context().close();await q.context().close()
 })
 await step('home: one screen, no scrolling, at most 16 things to tap',async()=>{
  const sizes=[]
  for(const [w,h] of [[390,844],[412,915],[360,740],[1366,768],[1920,1080]]){
   const p=await open({viewport:{width:w,height:h},hasTouch:w<1024});await p.evaluate('document.fonts.ready')
   const r=await p.evaluate(()=>({over:document.documentElement.scrollHeight-innerHeight,n:[...document.querySelectorAll('#companion button,#top33 button,#appFoot button')].filter(e=>e.checkVisibility()).length,words:$('companion').innerText.trim().split(/\s+/).length}))
   assert(r.over<=0,w+'x'+h+' scrolls by '+r.over);assert(r.n<=16,r.n+' controls');sizes.push(w+': '+r.n+' controls, '+r.words+' words');assert.match(await p.evaluate("[...document.fonts].map(f=>f.family+f.status).join()"),/DM Sans\W*loaded/);await p.context().close()
  }
  return sizes.join('; ')
 })
 await step('home: vessel lines up with its stops; nothing overlaps; title stays on one line with a weight set',async()=>{
  for(const [w,h] of [[390,844],[360,740],[1366,768]])for(const js of ["shell33.home()","shell33.start(2);answer(0);shell33.home()"]){
   const p=await open({viewport:{width:w,height:h},hasTouch:w<1024});await p.evaluate("Object.assign(v,{kg:'60',height:'160',fb:'Actual',dose:60});"+js);await p.waitForTimeout(60)
   const r=await p.evaluate(()=>{const b=s=>document.querySelector(s).getBoundingClientRect(),o=[],a=b('.vessel'),c=b('.stops');/* it may run past the stops, faded, by 18 px above and 6 below */if(a.top>c.top+1||a.top<c.top-19||a.bottom<c.bottom-1||a.bottom>c.bottom+7)o.push('vessel '+a.top+'-'+a.bottom+' stops '+c.top+'-'+c.bottom);if(a.bottom>b('.shockNow').top)o.push('vessel under the bar');if(b('.shockNow').bottom+5>b('.home-more').top)o.push('bar touches buttons');const t=document.querySelector('#top33 strong');if(innerWidth>=390&&innerWidth<1024&&t.getClientRects().length&&t.offsetHeight>30)o.push('title wraps '+t.offsetHeight);if(b('.askHome').height>70)o.push('ask wraps');return o})
   assert.deepEqual(r,[],w+' '+js);await p.context().close()
  }
 })
 await step('bottom bar: Home is the centre logo, in the same place on every page, named for screen readers, covering nothing',async()=>{
  for(const w of [320,390,430]){
   const p=await open({viewport:{width:w,height:844},hasTouch:true});let spot
   for(const js of ['shell33.home()',"journey.set('critical')","journey.set('febrile')",'tool(2)','shell33.start(2);answer(0)']){
    await p.evaluate(js);await p.waitForTimeout(30);assert.equal(await p.locator('#appFoot button').count(),5,js);assert.equal(await p.locator('#appFoot button').nth(2).getAttribute('aria-label'),'Home');assert.equal((await p.innerText('#appFoot .hub')).trim(),'')
    const b=await p.locator('.hub').boundingBox(),mid=Math.round(b.x+b.width/2);assert(Math.abs(mid-w/2)<=1,js+' off centre '+mid);spot??=mid;assert.equal(mid,spot)
    if(await p.locator('#companion .shockNow').isVisible()){const s=await p.locator('#companion .shockNow').boundingBox();assert(s.y+s.height+5<=b.y-16+1||s.y>844,js+' logo touches Treat shock')}
    if(js!=='shell33.home()'){await p.click('.hub');assert.equal(await p.evaluate('shell33.view()'),'home');await p.evaluate('restart()')}
   }
   assert.equal(await p.locator('.hub[aria-current]').count(),1)
   // No circle; a blue line on Home only; wings flutter on a tap, on the page that is now showing, and then stop.
   const mark=()=>p.evaluate("[getComputedStyle(document.querySelector('#appFoot .hub'),'::before').content,getComputedStyle(document.querySelector('#appFoot .hub'),'::after').content]"),fly=()=>p.evaluate("document.querySelector('#appFoot .hub').getAnimations({subtree:true}).length")
   assert.deepEqual(await mark(),['none','""']);await p.evaluate('tool(2)');await p.waitForTimeout(40);assert.deepEqual(await mark(),['none','none']);assert.equal(await fly(),0);await p.click('#appFoot .hub');await p.waitForTimeout(60);const n=await fly(),calm=await p.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches");assert.equal(n,calm?0:2);await p.waitForTimeout(700);assert.equal(await fly(),0);await p.context().close()
  }
 })
 await step('red bar never hides what the keyboard moves to',async()=>{
  for(const js of ["journey.open('start')","journey.open('end')","journey.set('febrile')","journey.set('recovery')"]){
   const p=await open({viewport:{width:390,height:844}});await p.evaluate(js+";document.querySelector('.jPage h1').focus()")
   for(let i=0;i<24;i++){await p.keyboard.press('Tab');const r=await p.evaluate(()=>{const e=document.activeElement,b=document.querySelector('.jPage>.shockNow');if(!e.closest('.jPage')||e===b)return 0;const x=(e.closest('label')||e).getBoundingClientRect(),y=b.getBoundingClientRect();return x.bottom>y.top+2&&x.top<y.bottom?Math.round(x.bottom-y.top)+' '+(e.closest('label')||e).textContent.slice(0,30):0});assert(!r,js+' hidden by '+r)}
   await p.context().close()
  }
 })
 const landed="shell33.view()==='tool'||shell33.view()==='result'||!!document.querySelector('dialog[open]:not(#library)')||!!($('library').open&&$('library').querySelector('.rg'))"
 await step('tools: one screen, 25 tools, two taps, nothing cut or overlapping, own bottom bar',async()=>{
  for(const [w,h] of [[320,700],[360,800],[390,844],[430,932],[1366,820]]){
   const p=await open({viewport:{width:w,height:h},hasTouch:w<1000});await p.evaluate('libraryOpen()');await p.waitForTimeout(80)
   const r=await p.evaluate(()=>({n:document.querySelectorAll('#matches .choice').length,cut:[...document.querySelectorAll('#matches .choice,#matches small')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.innerText),over:$('library').scrollWidth>$('library').clientWidth+1,scroll:$('library').scrollHeight-$('library').clientHeight,bar:getComputedStyle(document.querySelector('.footBar')).display}))
   assert.equal(r.n,25);assert.deepEqual(r.cut,[]);assert(!r.over);if(w>=360)assert(r.scroll<=1,w+' scrolls '+r.scroll);assert.equal(r.bar,w<1000?'flex':'none');await p.context().close()
  }
  const p=await open({viewport:{width:390,height:844},hasTouch:true})
  for(let i=0;i<25;i++){await p.reload();await p.click('#appFoot >> text=Tools');const b=p.locator('#matches .choice').nth(i),t=await b.innerText();await b.click();assert(await p.evaluate(landed),t);if(await p.locator('.rgNav').isVisible()){await p.click('.rgNav [data-back]');assert.equal(await p.locator('#matches .choice').count(),25,'back to Tools from '+t)}await p.waitForTimeout(120)}
  for(const [t,ok] of [['Meds',"$('medPanel').open"],['Learn',"$('learnV3').open"],['More',"!!document.querySelector('dialog[open]:not(#library)')"]]){await p.reload();await p.evaluate('libraryOpen()');await p.click('.footBar >> text='+t);assert(await p.evaluate(ok+"&&!$('library').open"),t)}
  await p.reload();await p.evaluate('tool(2);libraryOpen()');await p.click('.footBar .hub');assert.equal(await p.evaluate("shell33.view()+$('library').open"),'homefalse');await p.context().close()
 })
 await step('guides: everything that left Tools opens from Other problems or Learn, and Back returns there',async()=>{
  const p=await open({viewport:{width:390,height:844},hasTouch:true});await p.evaluate("journey.open('other')")
  // The old list is still built by the app. Every entry must have a home.
  const lost=await p.evaluate(async()=>{const old=[],add=(t,h,fn)=>old.push(fn);roundUI.add(add);roundsGuide.add(add);for(let i=0;i<8;i++)old.push('tool('+i+')');for(const k of ['comp','decomp','shock','fluid','blood','urine','resp','hlh','recovery','cardiac','neuro','liver','muscle','infection','metabolic','critical','febrile'])old.push("openReference('@"+k+"')");old.push('walkOpen(0)','walkOpen(6)');const has=[...document.querySelectorAll('.shelf button')].map(b=>b.getAttribute('onclick'));libraryOpen();await new Promise(r=>setTimeout(r,60));has.push(...[...document.querySelectorAll('#matches .choice')].map(b=>b.getAttribute('onclick')),'roundUI.open(3)');closeLibrary();shell33.more();await new Promise(r=>setTimeout(r,60));has.push(...[...document.querySelectorAll('#sheet33 button')].map(b=>(b.getAttribute('onclick')||'').match(/^shell33\.go\('(.+)'\)$/)).filter(Boolean).map(m=>m[1]));document.getElementById('sheet33').close();return {lost:old.filter(f=>!has.some(x=>x===f||x.startsWith(f+';'))),twice:has.filter((f,i)=>has.indexOf(f)!==i),n:old.length}})
  assert.equal(lost.lost.join(),'');assert.equal(lost.twice.join(),'roundsGuide.show(3)','only High-risk patients is in both places, since 1.4.8');assert.equal(lost.n,45)
  await p.evaluate("learnV3.open();learnV3.show('guides')");assert.equal(await p.locator('.guideGrid .guideLink').count(),21);await p.evaluate("learnV3.show('lookup')");assert(await p.locator('.lookCard >> text=Disease trajectory').isVisible())
  const total=await p.locator('.shelf button').count();assert.equal(total,29)
  for(let i=0;i<total;i++){
   await p.waitForTimeout(40);await p.reload();await p.evaluate("journey.open('other')");const b=p.locator('.shelf button').nth(i),t=await b.textContent();await p.locator('.shelf details',{has:p.locator('button',{hasText:t})}).first().locator('summary').click();await b.click();assert(await p.evaluate(landed),t)
   const back=await p.evaluate("document.querySelector('dialog[open]')?.id||''")
   if(!back||back==='library')await p.click(back?'.rgNav [data-back]':'#top33 [data-back]');else await p.evaluate("document.querySelector('dialog[open]').id==='walk'?walkClose():document.querySelector('dialog[open]').close()")
   assert.equal(await p.evaluate('shell33.view()+journey.page()'),'journeyother','back from '+t);assert(await b.isVisible(),'fold stays open after '+t)
  }
  await p.context().close()
 })
 await step('safety checks work by touch: stop card, quota while typing, usual BP, bleeding question, locked test result',async()=>{
  const p=await open({viewport:{width:390,height:844},hasTouch:true}),say=async s=>assert.match(await p.innerText('#companion'),s),not=async s=>assert.doesNotMatch(await p.innerText('#companion'),s)
  const set="Object.assign(v,{kg:'60',height:'165'});weightRefresh44();"
  await p.evaluate("shell33.start(0);answer(0);answer(0);answer(1);"+set+"Object.assign(v,{sbp:'75',dbp:'60',shock:'1'});bedsideHome()");await say(/Stop: this page/);await not(/mL\/h/);await p.click('.safe45 li >> nth=0 >> text=Old or wrong');await say(/Stop: this page/);await p.click('.safe45 li >> nth=0 >> text=Old or wrong');await not(/Stop: this page/);await say(/180–300 mL\/h/)
  const q='[data-input44=qused]';await p.click(q);await p.keyboard.type('5200');await say(/Rate hidden: 48-hour quota/);assert.equal(await p.evaluate("document.activeElement.dataset.input44+'/'+document.activeElement.value"),'qused/5200','typing is not interrupted');await not(/180–300/);await p.keyboard.press('Backspace');await say(/180–300 mL\/h/);await say(/4880 mL left/);assert.equal(await p.inputValue(q),'520')
  await p.fill(q,'');await p.click(q);await p.keyboard.type('54001');assert.equal(await p.inputValue(q),'54001','digits stay in order through a redraw');await p.fill(q,'');await p.evaluate("[...document.querySelectorAll('#companion details')].forEach(d=>d.open=true)");await p.fill(q,'5000');await p.evaluate("[...document.querySelectorAll('#companion details')].forEach(d=>d.open=true)");const w='#companion [data-weight44=kg] >> visible=true';await p.fill(w,'');await p.click(w);await p.keyboard.type('58.5');assert.equal(await p.inputValue(w),'58.5','weight digits stay in order');await p.fill(w,'60')
  await p.fill(q,'5400');await p.click('.hold45 >> text=Shock: decompensated');assert.equal(await p.evaluate('current'),'dStage');await p.click('.choice >> nth=0');await say(/1200 mL/);await not(/quota/)
  await p.evaluate("restart();shell33.home();Object.assign(v,{sbp:'88',dbp:'50'});shell33.start(1);answer(0)");await say(/Dose hidden: systolic BP is 88/);await not(/600 mL/);await p.click('text=This is the usual BP');await say(/600 mL/);await p.evaluate("v.sbp='80';bedsideHome()");await say(/Dose hidden: systolic BP is 80/);await p.click('text=Switch to decompensated');assert.equal(await p.evaluate('current'),'dStage')
  await p.evaluate("restart();v.usual45='';Object.assign(v,{base:'50',cur:'44',unit:'0'});syncHct44();shell33.home();shell33.start(1);answer(2);answer(1);answer(2)");await say(/One question before more fluid/);await not(/600 mL/);await p.click('text=No bleeding found');await say(/600 mL/);await say(/none found/)
  await p.fill('.panel41 input >> nth=1','43');await say(/One question before more fluid/);await p.click('text=Yes or not sure');assert.equal(await p.evaluate('current'),'@occult')
  await p.evaluate("restart();shell33.home();shell33.start(6);answer(0);answer(2);answer(1)");await p.fill('[data-input44=flowBefore]','100');await p.fill('[data-input44=flowAfter]','100');await p.click('text=Likely responsive >> nth=0');assert.equal(await p.evaluate('current'),'dynamicResult');assert(await p.isDisabled('.choice >> nth=0'));await p.click('text=Poor signal');assert(!await p.isDisabled('.choice >> nth=0'))
  await p.context().close()
 })
 await step('plain words: the code B2 appears only where the CPG is cited, with its meaning, and the finder still knows it',async()=>{
  const p=await open({viewport:{width:390,height:844}}),left=[];await p.evaluate("Object.assign(v,{kg:'60',height:'165'});weightRefresh44()")
  const strip=()=>p.evaluate(()=>{const c=[...document.querySelectorAll('#companion,main,dialog[open]')].map(e=>{const x=e.cloneNode(true);x.querySelectorAll('.cpgNote,details.origin,.learnText').forEach(n=>n.remove());return x.textContent}).join(' ');return /\bB2\b/.exec(c)?c.slice(c.search(/\bB2\b/)-50,c.search(/\bB2\b/)+40):''})
  for(const id of ['bInitial','bIncrease','bStep','bLow','oral','bReview','cInitial','uncertainSigns']){await p.evaluate(id=>{path.length=0;path.push('start');answers.start=[0];current='@'+id;reference='';bedsideHome()},id);const x=await strip();if(x)left.push(id+': '+x)}
  for(const js of ["restart();shell33.start(0)","answer(0)","answer(0)","openTab(1,false)","v.purpose='4';openTab(1,false)","tool(1)","tool(7)","editWeight()"]){await p.evaluate(js);const x=await strip();if(x)left.push(js+': '+x)}
  assert.deepEqual(left,[]);await p.keyboard.press('Escape')
  await p.evaluate("restart();shell33.start(0);answer(0);answer(0);answer(1)");assert.match(await p.innerText('.cpgNote >> nth=0'),/Group B2 is the CPG name for warning signs without shock/)
  await p.evaluate("cik.open();cik.put('b2')");assert.match(await p.innerText('#ask'),/warning signs/i);await p.context().close()
 })
 await step('second audit, by touch: quota follows into the calculator, falling total is questioned, blood comes first even with no weight',async()=>{
  const p=await open({viewport:{width:390,height:844},hasTouch:true}),q='[data-input44=qused]',calc=()=>p.innerText('#shortCard')
  const toCalc=async()=>{await p.click('#appFoot >> text=Tools');await p.click('#matches >> text=Fluid volume');if(await p.locator('#askBar button').count())await p.click('#askBar button >> nth=0');await p.click('#shortCard .qtSelect button:has-text("Warning signs, no shock")');await p.fill('#rate','5');await p.click('#shortCard button:text-is("1 h")')}
  await p.evaluate("Object.assign(v,{kg:'60',height:'165'});weightRefresh44();shell33.start(0);answer(0);answer(0);answer(1)");await p.fill(q,'5600');assert.match(await p.innerText('#companion'),/Rate hidden: 48-hour quota/)
  await toCalc();assert.match(await calc(),/5600 of 5400 mL/);assert.doesNotMatch(await calc(),/300\s*mL/);await p.click('#top33 [data-back]');await p.click('#library [data-back]');await p.click('.stage40 >> text=Yes');assert.match(await p.innerText('#companion'),/Rate hidden: 48-hour quota/)
  await toCalc();assert.match(await calc(),/5600 of 5400 mL/);assert.doesNotMatch(await calc(),/300\s*mL/);await p.click('#top33 [data-back]');await p.click('#library [data-back]')
  await p.fill(q,'100');await p.locator(q).blur();assert.match(await p.innerText('#companion'),/Total intake has gone down/);await p.click('text=5600 mL is right');assert.match(await p.innerText('#companion'),/Rate hidden: 48-hour quota/);await p.fill(q,'100');await p.locator(q).blur();await p.click('text=100 mL is right');assert.match(await p.innerText('#companion'),/5300 mL left/)
  await p.evaluate("restart();shell33.home();Object.assign(v,{sbp:'75',dbp:'60',bleed:'1'});shell33.start(2);answer(0)");assert.match(await p.innerText('#companion'),/give blood first[\s\S]*300–600 mL[\s\S]*1200 mL/);await p.click('text=Blood has started');assert.match(await p.innerText('#companion'),/blood has started/);await p.context().close()
  const n=await open({viewport:{width:390,height:844},hasTouch:true});await n.evaluate("v.bleed='1';shell33.start(2);answer(0)");const t=await n.innerText('#companion');assert(t.indexOf('give blood first')>=0&&t.indexOf('give blood first')<t.indexOf('Weight for fluid volume'));assert.match(t,/Packed red cells 5–10 mL\/kg/);await n.click('.stepSkip');assert.match(await n.innerText('.dose'),/20 mL\/kg/);await n.context().close()
 })
 await step('home: everything that left it is still at most three taps away',async()=>{
  const p=await open({viewport:{width:390,height:844},hasTouch:true}),at=()=>p.evaluate("(answers.start?.[0]??'')+'|'+current")
  const routes=[[1,'#companion .shockNow','.jKey >> nth=0'],[2,'#companion .shockNow','.jKey >> nth=1'],[3,'#companion .shockNow','.jKey >> nth=2'],[0,'.stop.critical','.jKey >> nth=3'],[4,'.icuHome','.jTools >> text=Bleeding or other problems','.jKey >> nth=0'],[5,'.icuHome','.jTools >> text=Bleeding or other problems','.jKey >> nth=1'],[6,'.icuHome','.jTools >> text=Bleeding or other problems','.jKey >> nth=2'],[7,'.stop.recovery','.jNext'],[8,'.askHome','.stepBy']]
  for(const [i,...taps] of routes){await p.evaluate('restart();shell33.home()');for(const t of taps)await p.click(t);assert.equal((await at()).split('|')[0],String(i),taps.join(' then '))}
  await p.evaluate('restart();shell33.home()');await p.reload();await p.click('#appFoot >> text=More');await p.click('text=CPG and references');assert(await p.evaluate("$('sourcesApp').open"));await p.context().close()
 })
 await step('home: no weight button until a weight is set',async()=>{
  const p=await open({viewport:{width:390,height:844},hasTouch:true});assert.equal(await p.locator('#weight33 button').count(),0);await p.evaluate("journey.set('critical')");assert.equal(await p.locator('#weight33 button').count(),1);await p.evaluate("Object.assign(v,{kg:'60'});shell33.home()");assert.match(await p.innerText('#weight33'),/60 kg/);await p.context().close()
 })
 await step('journey: shock is one tap from every stop and on screen at every size',async()=>{
  for(const [w,h] of [[320,640],[360,740],[390,844],[768,1024],[1366,768]]){
   const p=await open({viewport:{width:w,height:h},hasTouch:w<1024})
   for(const js of ['shell33.home()',"journey.set('febrile')","journey.open('start')","journey.set('critical')","journey.open('end')","journey.set('recovery')"]){
    await p.evaluate(js);await p.waitForTimeout(30);const crit=js.includes("'critical'"),x=await p.locator(crit?'.jKey.shock >> nth=0':'#companion .shockNow').boundingBox(),limit=w<1024?h-64:h
    if(w<1024&&!crit)assert(x.y>=0&&x.y+x.height<=limit+1,w+' '+js+' shock bar at '+Math.round(x.y+x.height))
    if(!crit){await p.click('#companion .shockNow');assert.equal(await p.locator('.jKey.shock').count(),3)}
    await p.click('.jKey.shock >> nth=1');assert.equal(await p.evaluate("answers.start[0]+current"),'2dStage');await p.evaluate('restart()')
   }
   await p.context().close()
  }
 })
 await step('journey: only the doctor sets the phase; nothing clinical is written',async()=>{
  const p=await open({viewport:{width:390,height:844}}),snap=()=>p.evaluate("JSON.stringify([v,answers,path,current,reference])"),before=await snap()
  await p.click('.turn >> nth=0');assert.equal(await p.evaluate('journey.state.at'),'')
  for(const id of ['temp','hct','plt','us'])await p.locator('.signs input[name=j-'+id+'] >> nth=0').check({force:true})
  assert.match(await p.innerText('.readout'),/Present:.*temperature.*HCT.*platelets.*ultrasound/i);assert.equal(await p.evaluate('journey.state.at'),'','four signs must not choose a phase')
  await p.click('.decide >> text=Between febrile and critical');assert.equal(await p.evaluate('journey.state.at'),'start');assert.match(await p.innerText('.between'),/monitor as if critical[\s\S]*2–4 h[\s\S]*2–4 h[\s\S]*4–12 h/i)
  await p.click('.decide >> text=/^Critical$/');await p.click('.jNext');assert.equal(await p.evaluate('journey.state.at'),'critical','looking at the next border must not move the patient')
  await p.click('#top33 [data-back]');assert.match(await p.innerText('h1'),/Critical phase/);await p.click('#top33 [data-back]');assert.match(await p.innerText('h1'),/leakage starting/);assert.equal(await p.evaluate('journey.state.at'),'critical','going back must not move the patient');await p.click('#appFoot .hub');assert.match(await p.innerText('.stops [aria-current]'),/Critical[\s\S]*Patient is here/)
  assert.equal(await snap(),before);await p.waitForTimeout(150);await p.reload();assert.equal(await p.evaluate('journey.state.at'),'');await p.context().close()
 })
 await step('journey: a patient who never leaks can go from Febrile straight to Recovery',async()=>{
  const p=await open({viewport:{width:390,height:844}});await p.click('.stop.febrile');await p.click('text=Go to Recovery');assert.equal(await p.evaluate('journey.state.at'),'recovery');assert.equal(await p.locator('.jNote').count(),0);await p.context().close()
 })
 await step('journey time: a range, always estimated, moves with the clock, never counts down',async()=>{
  const p=await open({viewport:{width:390,height:844}});await p.evaluate("journey.set('critical')")
  const at=async(i,h)=>p.evaluate(([i,h])=>{journey.onset(i);if(journey.state.onset.when)journey.state.onset.when-=h*3600000;journey.show();return [$('jTime').textContent,$('jTimeNote').textContent,!!document.querySelector('.onset .est44')]},[i,h])
  const want=[[0,0,'About 0–6 h in'],[1,0,'About 6–12 h in'],[2,0,'About 12–24 h in'],[2,8,'About 20–32 h in'],[3,0,'More than 24 h in'],[3,30,'More than 48 h in'],[1,60,'More than 48 h in'],[4,0,'Start of leakage not known']]
  for(const [i,h,t] of want){const r=await at(i,h);assert.equal(r[0],t);assert.equal(r[2],i!==4);assert.doesNotMatch(r.join(),/left|remaining|to go/)}
  assert.match((await at(2,30))[1],/Check whether it is ending/);assert.match((await at(2,0))[1],/Patients vary/);await p.context().close()
 })
 await step('journey: weight edits, tools and guides return to the same stop; shared readings are shown, not ticked',async()=>{
  const p=await open({viewport:{width:390,height:844}});await p.evaluate("Object.assign(v,{base:'40',cur:'50',unit:'0',plt:'80'});journey.open('start')")
  assert.match(await p.innerText('.signs'),/Entered: 25% relative[\s\S]*Entered: 80/);assert.equal(await p.locator('.signs input:checked').evaluateAll(a=>a.filter(x=>x.parentNode.textContent==='Not checked').length),4)
  await p.evaluate("journey.set('critical')");await p.click('text=Critical phase review');await p.click('#top33 [data-back]');assert.match(await p.innerText('h1'),/Critical phase/)
  await p.click('.jTools >> text=HCT change');await p.click('#top33 [data-back]');assert.match(await p.innerText('h1'),/Critical phase/)
  await p.click('#weight33 button');await p.fill('#gate [data-weight44=kg]','60');await p.fill('#gate [data-weight44=height]','165');await p.click('#gate .go');assert.match(await p.innerText('h1'),/Critical phase/);assert.match(await p.innerText('#weight33'),/60 kg/);await p.context().close()
 })
 await step('vessel: flows, pauses, rests off screen and behind panels, still with reduced motion',async()=>{
  const t=p=>p.evaluate('journey.clock()'),moves=async p=>{const a=await t(p);await p.waitForTimeout(300);return await t(p)>a},p=await open({viewport:{width:390,height:844}})
  assert(await moves(p));await p.click('.flow');assert(!await moves(p));await p.click('.flow');assert(await moves(p));await p.evaluate('libraryOpen()');await p.waitForTimeout(60);assert(!await moves(p));await p.evaluate('closeLibrary()');await p.waitForTimeout(60);assert(await moves(p))
  await p.setViewportSize({width:390,height:200});await p.evaluate('scrollTo(0,9999)');await p.waitForTimeout(80);assert(!await moves(p));await p.evaluate('shell33.start(2)');assert(!await moves(p))
  const cost=await p.evaluate("new Promise(ok=>{shell33.home();const a=performance.now();for(let i=0;i<200;i++)journey.run();ok((performance.now()-a)/200)})")
  const q=await open({viewport:{width:390,height:844},reducedMotion:'reduce'});assert(!await moves(q));assert(await q.evaluate("[...document.querySelector('.vessel').getContext('2d').getImageData(0,0,80,200).data].some(x=>x)"),'still frame is drawn');await p.context().close();await q.context().close();return cost.toFixed(2)+' ms a frame'
 })
 await step('dose bag: amount and time never break, the stated time is the one shown, plain block otherwise',async()=>{
  const p=await open({viewport:{width:320,height:640},hasTouch:true}),seen=[]
  for(const [kg,h] of [[45,160],[95,165],[180,170]])for(const id of await p.evaluate("Object.keys(plans).filter(k=>plans[k].dose)")){
   const r=await p.evaluate(([id,kg,h])=>{Object.assign(v,{kg:String(kg),height:String(h),sex:'1',ub:'Actual',uw:kg,measured:''});const m=bodyMass(kg,h,1);v.fb=m.bmi>27.5?'Adjusted':'Actual';v.dose=m[v.fb];current='@'+id;reference='';bedsideHome()
    const box=document.querySelector('.dose'),s=box?.querySelector('strong');if(!s)return null
    const plain=document.createElement('div');plain.innerHTML=fluidDoseDisplay44(plans[id])
    const head=box.querySelector('p>b').textContent,ring=decodeURIComponent(box.style.getPropertyValue('--ring'))
    return {dial:box.classList.contains('dial'),same:s.textContent===plain.querySelector('strong').textContent,head,bag:/<rect x="21"/.test(ring),lines:[...s.querySelectorAll('.amt,.dur')].map(x=>[x.textContent,x.getClientRects().length,x.getBoundingClientRect().width])}},[id,kg,h])
   if(!r)continue
   assert(r.same,id+' text changed')
   if(r.dial){seen.push(id);assert(r.lines.length===2&&r.lines.every(l=>l[1]===1&&l[2]<=244),id+JSON.stringify(r.lines));assert(r.bag,id);assert(r.head.endsWith(r.lines[1][0].trim()),id+r.lines[1][0])}
  }
  // Editing the weight redraws the dose; the bag must follow.
  await p.evaluate("Object.assign(v,{kg:'60',height:'165',fb:'Actual',dose:60});current='@dInitial';bedsideHome()");await p.evaluate("document.querySelector('[data-dose44]').innerHTML=fluidDoseDisplay44(plans.dInitial)");assert.equal(await p.innerText('.dial .amt'),'1200 mL')
  await p.context().close();assert(seen.includes('dInitial'));return [...new Set(seen)].join(', ')
 })
 await step('Learn wallet: one topic open at a time, count follows, keyboard works',async()=>{
  const p=await open({viewport:{width:390,height:844},hasTouch:true});await p.evaluate("learnV3.open();learnV3.show('lessons')");assert.equal(await p.locator('.lessonRow:visible').count(),0);await p.click('.rest .mustHead')
  await p.focus('.pocket >> nth=0');await p.keyboard.press('Enter');assert.equal(await p.locator('.lessonRow:visible').count(),9);await p.click('text=Clinic and emergency');assert.equal(await p.locator('.wallet .open').count(),1)
  await p.click('text=Medication pitfalls in dengue');await p.evaluate('learnV3.answer(dengueLessons[7].correct)');await p.click('.learnBack');assert.match(await p.innerText('.t2 .pocket'),/1 of 5 done/);await p.context().close()
 })
 await step('no request leaves the app during a full session',async()=>{
  const p=await open(),out=[];p.on('request',r=>{if(!r.url().startsWith(now.url))out.push(r.url())})
  for(const js of Object.values(screens)){await p.evaluate(js);await p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")}
  assert.deepEqual(out,[]);await p.context().close()
 })
 const oldDir=process.argv[2]
 if(oldDir){
  const was=await serve(oldDir)
  // From v4.1 the text differs by approved changes, so this comparison is for checking a purely visual change: TEXT=1.
  if(process.env.TEXT)await step('clinical text identical to the original build',async()=>{
   const a=await open({},was.url),n=await open()
   const crawl=`(()=>{
    const out={},done=new Set(),norm=s=>s.replace(/\\s+/g,' ').trim()
    const text=()=>{const c=$('companion').querySelector('.newScreen').cloneNode(true);c.querySelectorAll('.guardJump,.weightStep').forEach(x=>x.remove());return norm(c.textContent)}
    const setups=[()=>{},()=>{Object.assign(v,{kg:'95',height:'165',sex:'1',ub:'Actual',uw:95,sbp:'84',dbp:'70',hr:'128',ml:'60',hours:'3'});v.fb='Adjusted';v.dose=bodyMass(95,165,1).Adjusted},()=>{Object.assign(v,{base:'40',cur:'30',unit:'0',card:'1',preg:'1',kg:'60',height:'165',fb:'Actual',dose:60});syncHct44()}]
    let k=0,stack=[],seed=7;const rnd=m=>{seed=(seed*1103515245+12345)%2147483648;return seed%m}
    window.confirm=()=>true
    for(let s=0;s<3;s++)for(let run=0;run<420;run++){
     for(const key of Object.keys(v))if(key!=='time'&&key!=='when')delete v[key];pairs={};older={};former={};restart();setups[s]()
     answer(run%9);let hops=0
     while(steps[current]&&hops++<25){out[s+'|'+path.join('>')+'|'+Object.values(answers).join('/')+'|'+current]=text();if(steps[current].multi){markMechanism(rnd(5));markMechanism(rnd(4));if(!picks.length)markMechanism(4);submitMechanisms()}else answer(run<9*9&&hops===1?Math.floor(run/9)%steps[current].choices.length:rnd(steps[current].choices.length))}
     out[s+'|'+path.join('>')+'|'+Object.values(answers).join('/')+'|'+current]=text()
    }
    for(const r of Object.keys(refs)){try{openReference('@'+r);out['ref|'+r]=text()}catch(e){out['ref|'+r]='ERR '+e.message}}
    reference='';restart()
    for(const [i,q] of [[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1],[4,1],[5,0],[5,1],[6,0],[6,1],[7,1]]){openTab(i,!!q);out['tool|'+i+q]=norm($('form').textContent+$('result').textContent+$('flags').textContent)}
    for(let i=0;i<meds.rows.length;i++){meds.card(i);out['med|'+i]=norm($('medPanel').textContent)}
    $('medPanel').close();return out})()`
   const [x,y]=[await a.evaluate(crawl),await n.evaluate(crawl)],kx=Object.keys(x)
   assert.deepEqual(Object.keys(y),kx);const said=t=>t.replaceAll('\u200b','').replace('Fluid maths','Fluid volume').replace(/Tolerating oral fluids\?|Drinking at least 1–2 mL\/kg\/h\?/g,'[oral question, v15]').replace(/CPG: IV fluid is not needed if oral intake reaches 1–2 mL\/kg\/h\.(?: For this patient: \d+–\d+ mL\/h\.)?/g,'').replace(/ ?Quota not checked ?Enter total oral and IV intake(?: below)?\. Limit [\d,]+ mL in 48 h\. ?/g,'').replace(/Select fluid weight\.|Select the urine denominator in the floating header\.|Set weight\.|Add height to use this weight\.|Confirm weight\./g,'[weight message, v14]'),diff=kx.filter(k=>said(x[k])!==said(y[k]));if(process.env.TEXT==='2')for(const k of diff){const o=said(x[k]),w=said(y[k]);let i=0;while(o[i]===w[i])i++;console.log(k,'| OLD',o.slice(Math.max(0,i-30),i+90),'| NEW',w.slice(Math.max(0,i-30),i+170))}
   assert.equal(diff.length,0,diff.length+' differ, e.g. '+diff.slice(0,2).map(k=>{let i=0;while(x[k][i]===y[k][i])i++;return k+': OLD '+x[k].slice(i-20,i+60)+' NEW '+y[k].slice(i-20,i+60)}).join(' / '))
   const results=new Set(kx.filter(k=>/\|@/.test(k)).map(k=>k.split('|').at(-1)));await a.context().close();await n.context().close();return kx.length+' states, '+results.size+' result pages, '+kx.filter(k=>k.startsWith('med|')).length+' medication cards'
  })
  await step('PWA: installs, works offline, waits politely when updating from the original',async()=>{
   const sw={dir:oldDir},s=await serve(oldDir),c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage();await p.goto(s.url);await p.evaluate('navigator.serviceWorker.ready.then(()=>1)');await p.waitForTimeout(800)
   await p.reload();s.dir=path.join(__dirname,'../dist');await p.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())");await p.waitForTimeout(2500)
   assert(await p.evaluate("navigator.serviceWorker.getRegistration().then(r=>!!r.waiting)"),'update should wait');assert(!(await p.content()).includes('app.css'),'open client must keep the old shell')
   await p.close();await new Promise(r=>setTimeout(r,800));const q=await c.newPage();await q.goto(s.url);await q.waitForTimeout(800);if(!(await q.content()).includes('app.css')){await q.reload()}
   assert((await q.content()).includes('app.css'),'new shell after reopening')
   const keys=await q.evaluate('caches.keys()');await c.setOffline(true);s.srv.closeAllConnections();s.srv.close();await q.goto(s.url);assert(await q.isVisible('text=Which phase?'));await q.evaluate('shell33.start(2);answer(0)');await q.click('.stepSkip');assert.match(await q.innerText('.dose'),/20 mL\/kg/);await q.evaluate("learnV3.open();learnV3.show('lessons')");assert.equal(await q.locator('.lessonRow').count(),70)
   await c.close();return keys.filter(k=>k.startsWith('dengue-my')).length+' shell cache kept'
  })
  was.srv.close()
 }
 await step('no script errors anywhere',async()=>assert.deepEqual([...new Set(errors)],[]))
 await b.close();now.srv.close();console.log(failed?failed+' check(s) failed':'All UX checks passed');process.exitCode=failed?1:0
})()
