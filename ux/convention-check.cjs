// The shared design rules: modifiers, Learn, references, colours, calm in shock, and clinical words unchanged.
// OLD=<earlier dist> ADDED=<approved new texts, by key> node ux/convention-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[],D=path.join(__dirname,'../dist')
 const open=async(o={},d=D)=>{const p=await(await b.newContext({viewport:{width:390,height:844},...o})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>err.push(e.message));p.on('dialog',x=>x.accept());await p.goto('file://'+d+'/index.html');return p}
 const shut=p=>p.evaluate(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()))
 const step=async(n,f)=>{const r=await f();console.log('PASS',n,r?'· '+r:'')}
 const pages={crit:"journey.open('critical')",feb:"journey.open('febrile')",rec:"journey.open('recovery')",shock:"journey.open('shock')",q:'shell33.start(1)',need:"journey.open('icu')",icu:"walkOpen(6);icuQuick.use('quick')",perf:'openTab(0,true,2)',pp:'openTab(0,true,0)',warn:'openTab(0,true,3)',hct:'tool(2)',fluid:'tool(1)',urine:'tool(3)',hlh:'tool(4)',blood:'tool(7)',lac:'openTab(6,true,1)',ppv:'openTab(6,true,3)',aki:'roundsGuide.show(11)',dic:'roundsGuide.show(13)',rox:'roundsGuide.show(9)',risk:'roundsGuide.show(3)',us:'pocus.open()',cxr:'cxr.open()',clot:'clot.open()',rdt:"bedPages.open('rdt')",lines:"bedPages.open('lines')",signs:"bedPages.open('signs')",med:'workspace.med(3)',meds:'meds.open()',tools:'libraryOpen()',learn:'learnV3.open()',lesson:'learnV3.topic(8)',guide:'guides.show(5)',ask:"cik.open();cik.put('ns1 negative igm positive day 7')",liver:"openReference('@liver')"}

 await step('modifiers: two pills, three answers, asked once',async()=>{
  const p=await open();await p.evaluate('openTab(0,true,2)');const pills=()=>p.locator('#shortCard .uiPill').allInnerTexts()
  assert.deepEqual(await pills(),['Beta-blocker?','Pregnancy?']);assert.equal(await p.evaluate('patientHas.state(9)'),'','unknown is not No');assert.deepEqual(await p.evaluate('patientHas.denied()'),[])
  await p.fill('#hr','92');await p.click('.uiPill >> text=Beta-blocker');assert.deepEqual(await p.locator('.uiAsk button').allInnerTexts(),['Yes','No','Not known']);await p.click('.uiAsk >> text=Yes')
  assert.match(await p.innerText('#shortCard .uiCaution'),/Caution[\s\S]*Beta-blocker: the pulse may not rise/);assert.deepEqual(await pills(),['Pregnancy?'],'separate');assert.equal(await p.inputValue('#hr'),'92')
  await p.click('.uiPill >> text=Pregnancy');await p.click('.uiAsk button >> nth=1');assert.deepEqual(await pills(),['No pregnancy']);assert.equal(await p.evaluate('patientHas.state(0)'),'no')
  // Not asked again on other pages: an answer already given is shown, not asked.
  await p.evaluate('openTab(0,true,0)');assert.deepEqual(await pills(),['Hypertension?','No pregnancy']);await p.evaluate('tool(2)');assert.deepEqual(await pills(),['Thalassaemia?','Kidney disease?','No pregnancy'])
  await p.evaluate('roundsGuide.show(3)');assert.deepEqual(await p.locator('.rgPicks [data-state=yes]').allInnerTexts(),['Beta-blocker\nYes']);assert.deepEqual(await p.locator('.rgPicks [data-state=no]').allInnerTexts(),['Pregnancy\nNo']);assert.match(await p.innerText('.rg'),/Blank means not known/)
  // Changed back to not known.
  await shut(p);await p.evaluate('openTab(0,true,2)');await p.click('.uiCaution .uiChange');await p.click('.uiAsk >> text=Not known');assert.equal(await p.evaluate('patientHas.state(9)'),'');assert.deepEqual(await pills(),['Beta-blocker?','No pregnancy'])
  // Pregnancy set with the weight counts here, and is changed there.
  await p.evaluate("patientHas.clear();v.preg='1';update()");assert.equal(await p.evaluate('patientHas.state(0)'),'yes');await p.locator('.uiCaution .uiChange').first().click();assert.match(await p.innerText('.uiAsk'),/Set with the patient weight/);await p.context().close()})

 await step('confirmed modifiers follow the patient through Assess, ICU, Tools and Meds',async()=>{
  const p=await open();await p.evaluate('patientHas.set(9,1);patientHas.set(0,1)');const miss=[]
  for(const n of ['crit','feb','rec','q','need','icu','perf','pp','hct','fluid','urine','lac','aki','dic','rox','med','liver']){await shut(p);await p.evaluate(pages[n]);await p.waitForTimeout(40);const t=await p.evaluate(()=>{const r=[...document.querySelectorAll('dialog[open]')].at(-1)||document.body;return [...r.querySelectorAll('.uiStrip,.uiCaution')].filter(e=>e.checkVisibility()).map(e=>e.innerText).join(' ')});if(!/Beta-blocker/.test(t)||!/Pregnan/.test(t))miss.push(n+': '+t)}
  assert.deepEqual(miss,[]);assert.equal(await p.locator('.uiStrip:visible').count()<=1,true);return '17 pages'})

 await step('New patient clears them. Reassessing the same patient keeps them',async()=>{
  const p=await open();await p.evaluate('patientHas.set(9,1);patientHas.set(0,0);shell33.start(1)');await p.evaluate("typeof restart==='function'&&restart()");assert.deepEqual(await p.evaluate('[patientHas.names(),patientHas.denied()]'),[['Beta-blocker'],['Pregnancy']])
  await p.evaluate('gate.fresh()');assert.deepEqual(await p.evaluate('[patientHas.names(),patientHas.denied(),patientHas.state(0)]'),[[],[],'']);await shut(p)
  await p.evaluate('patientHas.set(9,1)');await Promise.all([p.waitForEvent('load'),p.evaluate('shell33.action(5)')]);await p.waitForTimeout(200);assert.deepEqual(await p.evaluate('patientHas.names()'),[]);assert.equal(await p.evaluate(()=>/beta|pregnan.*no|thalass/i.test(JSON.stringify({...localStorage,...sessionStorage}))),false,'nothing stored')})

 await step('one Learn link a page, compact outside teaching; none in the reference list; nothing said twice',async()=>{
  const p=await open();for(const [n,js] of Object.entries(pages)){if(/^(learn|lesson)$/.test(n))continue;await shut(p);await p.evaluate(js);await p.waitForTimeout(40)
   const g=await p.evaluate(()=>{const r=[...document.querySelectorAll('dialog[open]')].at(-1)||document.body,v=q=>[...r.querySelectorAll(q)].filter(e=>e.checkVisibility()),T=v('.srcPage b,.srcPage small,.uiCaution b').map(e=>e.innerText);return {learn:v('.uiLearn,.uiLearnBig').length,big:v('.uiLearnBig').length,refs:v('.srcPage').length,old:/Where this comes from|Learn this|Source: |Tap here/.test(r.innerText),twice:T.filter((x,i)=>T.indexOf(x)!==i)}})
   assert(g.learn<=1,n+JSON.stringify(g));assert(g.refs<=1,n);assert.equal(g.big,n==='guide'?1:0,n);assert.equal(g.old,false,n);assert.deepEqual(g.twice,[],n)}})

 await step('every Learn link opens the lesson it names, and Back returns with the numbers kept',async()=>{
  const p=await open();let n=0;const P={...pages};for(let i=0;i<21;i++)P['g'+i]='guides.show('+i+')';for(let i=1;i<13;i++)P['r'+i]='roundsGuide.show('+i+')';for(const k of ['shock','comp','decomp','cardiac','neuro','liver','muscle','metabolic','resp','urine','hlh','infection','blood','fluid','recovery'])P['ref_'+k]="openReference('@"+k+"')"
  for(const [k,js] of Object.entries(P)){if(/^(learn|lesson)$/.test(k))continue;await shut(p);await p.evaluate(js);await p.waitForTimeout(40);const L=await p.evaluate(()=>{const r=[...document.querySelectorAll('dialog[open]')].at(-1)||document.body,e=[...r.querySelectorAll('.uiLearn,.uiLearnBig')].find(e=>e.checkVisibility());if(!e)return null;const t=e.innerText.replace(/^Learn:?\s*/,'').replace(/\s+/g,' ').trim(),id=r.id;e.click();return [t,id]});if(!L)continue
   await p.waitForTimeout(60);assert.equal((await p.innerText('#lessonTitle')).replace(/\s+/g,' ').trim(),L[0],k);if(k!=='ask'){await p.click('#learnV3 [data-back]');await p.waitForTimeout(50);assert.equal(await p.evaluate("$('learnV3').open"),false,k);if(L[1])assert.equal(await p.evaluate(i=>$(i).open,L[1]),true,k)}n++}
  await shut(p);await p.evaluate("shell33.home();tool(2)");await p.fill('#base','40');await p.fill('#cur','50');await p.evaluate('patientHas.set(8,1)');await p.click('#shortCard .uiLearn');await p.click('#learnV3 [data-back]');assert.deepEqual([await p.inputValue('#base'),await p.inputValue('#cur'),await p.evaluate('patientHas.names().join()')],['40','50','Thalassaemia']);return n+' links'})

 await step('reference list: three kinds kept apart, exact page, table and algorithm',async()=>{
  const p=await open();const kinds=async(js,box)=>{await shut(p);await p.evaluate(js);await p.waitForTimeout(40);await p.locator(box+' .srcPage .uiRefs').first().click();return p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('#srcSheet .srcKind')].map(e=>[e.dataset.kind,[...e.querySelectorAll('li>b')].map(x=>x.innerText)])))}
  assert.deepEqual(await kinds('roundsGuide.show(11)','#library'),{cpg:['§9.5.3, pp. 66–67'],more:['KDIGO AKI guideline, 2012, Tables 1–2']});assert.deepEqual(await kinds('openTab(0,true,2)','#shortCard'),{cpg:['Table 14, p. 49']});assert.match(JSON.stringify(await kinds("tool(2);v.base='40';v.cur='50';update()",'#shortCard')),/Algorithms 2–3, pp. xv–xvi.*"calc":\["HCT change"\]/)
  assert.match(await p.innerText('#srcSheet'),/Clinical references[\s\S]*CPG recommendation[\s\S]*App calculation/)
  // No label of any page is lost.
  const lost=await p.evaluate(()=>Object.keys(evidence).filter(k=>{const d=document.createElement('div');d.innerHTML=badge(k);const x=srcLine.read(d.firstChild);return !x.ref||x.ref!==(()=>{const e=document.createElement('div');e.innerHTML=evidence[k][0];return e.textContent})()||x.note!==(()=>{const e=document.createElement('div');e.innerHTML=evidence[k][1];return e.innerHTML})()}));assert.deepEqual(lost,[])})

 await step('no decoration moves while shock is managed; it does elsewhere',async()=>{
  const p=await open(),moving=()=>p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.target?.checkVisibility?.()).map(a=>a.animationName).filter(Boolean));await p.waitForTimeout(200);assert((await moving()).length>0)
  for(const js of [pages.shock,"shell33.start(1)","answer(0)","tool(1)","openTab(0,true,2)","guides.show(5)","journey.open('critical')"]){await shut(p);await p.evaluate(js);await p.waitForTimeout(150);assert.deepEqual(await moving(),[],js)}
  const still=await p.evaluate(async()=>{const a=journey.clock();await new Promise(r=>setTimeout(r,300));return journey.clock()-a});assert.equal(still,0,'the vessel stands still');await shut(p);await Promise.all([p.waitForEvent('load'),p.evaluate('shell33.action(5)')]);await p.waitForTimeout(200);await shut(p);await p.evaluate("journey.open('critical')");await p.waitForTimeout(150);assert(await p.evaluate(async()=>{const a=journey.clock();await new Promise(r=>setTimeout(r,300));return journey.clock()-a})>0,'and runs again for a new patient')
  await p.evaluate("shell33.home();document.querySelector('.flow').click();shell33.home();journey.open('shock');shell33.home()");await p.waitForTimeout(100);assert(await p.evaluate("document.querySelector('.flow').classList.contains('off')"),'paused by hand stays paused')})

 await step('colours: contrast on dark and light pages, a word with each, both phone settings, three sizes; nothing overlaps',async()=>{
  let low=99;for(const scheme of ['dark','light'])for(const [w,h] of [[320,640],[390,844],[1366,800]]){const p=await open({viewport:{width:w,height:h},colorScheme:scheme});await p.evaluate('patientHas.set(9,1);patientHas.set(4,1)')
   for(const [n,js] of Object.entries(pages)){await shut(p);await p.evaluate(js);await p.waitForTimeout(30)
    const g=await p.evaluate(()=>{const L=c=>{const a=c.match(/[\d.]+/g).slice(0,3).map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]},bg=e=>{for(;e;e=e.parentElement){const c=getComputedStyle(e).backgroundColor;if(!/, 0\)$/.test(c))return c}return 'rgb(16,23,39)'},r=[...document.querySelectorAll('dialog[open]')].at(-1)||document.body,U=[...r.querySelectorAll('.uiCaution,.uiPills,.uiStrip,.uiLearn,.uiLearnBig,.uiRefs,.uiAsk')].filter(e=>e.checkVisibility()),bad=[]
     let low=99;for(const u of U){for(const e of [u,...u.querySelectorAll('*')]){if(![...e.childNodes].some(n=>n.nodeType===3&&n.data.trim()))continue;const s=getComputedStyle(e),a=L(s.color),b=L(bg(e)),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);low=Math.min(low,k);if(k<4.5)bad.push(e.textContent+' '+k.toFixed(1));if(parseFloat(s.fontSize)<13)bad.push('small '+e.textContent)}
      if(u.matches('.uiCaution,.uiStrip')&&!/Caution/.test(u.textContent)||u.matches('.uiLearn,.uiLearnBig')&&!/Learn/.test(u.textContent)||u.matches('.uiRefs')&&!/eference/.test(u.textContent))bad.push('no word '+u.className);if(u.tagName==='BUTTON'&&u.offsetHeight<44)bad.push('low '+u.textContent)}
     const R=U.filter(e=>!U.some(x=>x!==e&&x.contains(e))).map(e=>[e,e.getBoundingClientRect()]);for(const [a,x] of R)for(const [b,y] of R)if(a!==b&&x.left<y.right-1&&y.left<x.right-1&&x.top<y.bottom-1&&y.top<x.bottom-1)bad.push('overlap '+a.className+' '+b.className)
     return {bad,low,wide:document.documentElement.scrollWidth>innerWidth+1||r.scrollWidth>r.clientWidth+1}});low=Math.min(low,g.low);assert.deepEqual([g.bad,g.wide],[[],false],[scheme,w,n].join(' '))}
   await p.context().close()}return 'lowest contrast '+low.toFixed(1)})

 await step('Learn button: CPG icon and wave everywhere; last on every tool, with the tool named in the header',async()=>{
  for(const [w,h] of [[320,640],[390,844],[1024,768],[1366,800]]){const p=await open({viewport:{width:w,height:h}})
   for(const [t,i] of [[0,0],[0,1],[0,2],[0,3],[1,0],[2,0],[3,0],[5,0],[6,0],[6,1],[6,2],[6,3],[6,4]]){await p.evaluate(([t,i])=>openTab(t,true,i),[t,i]);await p.waitForTimeout(30)
    const g=await p.evaluate(()=>{const c=$('shortCard'),s=c.querySelector('.srcPage'),b=c.querySelector('.uiLearn'),y=e=>e.getBoundingClientRect(),tab=c.querySelector('.qtTabs [aria-pressed=true]');return {top:s?y(s).top>=y($('shortFields')).bottom-1&&y(s).top>=y($('shortResult')).bottom-1:true,icon:b?!!b.querySelector('.cpgIcon'):true,wave:b?/svg/.test(getComputedStyle(b,'::after').backgroundImage):true,name:tab?tab.innerText===document.querySelector('#top33 strong').innerText&&tab.innerText===c.querySelector('.qtHead h1').textContent:true}})
    assert.deepEqual(g,{top:true,icon:true,wave:true,name:true},[w,t,i].join(' '))}
   await p.context().close()}})

 if(process.env.OLD)await step('clinical words, numbers and steps: the same as before',async()=>{
  const N=await open(),O=await open({},process.env.OLD);const say=async p=>p.evaluate(()=>{
   const out={},drop='.srcWrap,.uiStrip,.uiCaution,.uiPills,.uiAsk,.hasTop,.hasAsk,.hasPath,.hasWarn,#hasList,.perch,details.origin,.medTags,.medRefs,.btRef,script,style,.footBar,nav',txt=e=>{const c=e.cloneNode(true);c.querySelectorAll(drop).forEach(x=>x.remove());[...c.querySelectorAll('button')].filter(b=>/^(Lesson|Learn): /.test(b.textContent)).forEach(b=>b.remove());return c.textContent.replace(/ Blank means not known\./,'').replace(/reference, v[\d.]+/,'reference').replace(/\s+/g,' ').trim()}
   const shut=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())
   for(const r of meds.rows){shut();workspace.med(r.id);out['med '+r.name]=txt($('medPanel'))}
   for(let i=0;i<14;i++){shut();roundsGuide.show(i);out['round '+i]=txt($('library').querySelector('.rg'))}
   shut();for(const a of cikIntent.rules){const y=cikIntent.byId(a[0]);out['cik '+a[0]]=JSON.stringify([y.head,y.text,y.now,y.check,y.src,y.to])}
   for(const k in evidence)if(!/^intent_/.test(k))out['ev '+k]=JSON.stringify(evidence[k])
   answers.start=[1];path.length=0;path.push('start');for(const k in steps){try{current=k;shell33.resume();out['step '+k]=txt($('companion'))}catch{out['step '+k]='-'}}
   for(const k of Object.keys(plans)){try{current='@'+k;shell33.resume();out['plan '+k]=txt($('companion'))}catch{out['plan '+k]='-'}}
   const T=[[0,0,{sbp:'100',dbp:'75'}],[0,2,{hr:'120',crt:'4'}],[1,0,{kg:'60',dose:'60',fb:'1',purpose:'1',mode:'0',rate:'7',dur:'1'}],[2,0,{base:'40',cur:'50'}],[2,0,{base:'40',cur:'30'}],[3,0,{ml:'20',hours:'2',kg:'60',uw:'60'}],[6,0,{o2:'80',fio:'50'}],[6,1,{lac:'4',prior:'3'}],[6,2,{vent:'1',hold:'1',peak:'35',plat:'31',peep:'10'}],[6,4,{test:'1',method:'1',valid:'1',before:'10',after:'12'}]]
   for(const [t,i,x] of T){Object.assign(v,x);openTab(t,true,i);for(const k in x){v[k]=x[k];if($(k))$(k).value=x[k]}update();const c=$('shortCard');out['tool '+t+'.'+i+JSON.stringify(x)]=txt(c.querySelector('#shortResult'))+' | '+(c.querySelector('#vdNext')?txt(c.querySelector('#vdNext')):'')}
   return out})
  const n=await say(N),o=await say(O),diff=Object.keys(o).filter(k=>n[k]!==o[k]).map(k=>{let i=0;while(o[k][i]===n[k]?.[i])i++;return k+': '+o[k].slice(Math.max(0,i-30),i+90)+' >>> '+(n[k]||'').slice(Math.max(0,i-30),i+90)});assert.deepEqual(diff,[]);assert.deepEqual(Object.keys(n).filter(k=>!(k in o)&&!(process.env.ADDED||'').split(',').includes(k)),[]);return Object.keys(o).length+' texts, '+Object.values(o).filter(x=>x==='-').length+' could not be drawn alone'})
 else console.log('(words not compared: set OLD)')

 if(process.env.OLD)await step('length of pages',async()=>{const N=await open(),O=await open({},process.env.OLD),r=[];for(const n of ['perf','pp','warn','hct','fluid','urine','lac','aki','rox','dic','med','signs','lines','crit','feb','rec']){const h=[];for(const p of [O,N]){await shut(p);await p.evaluate(pages[n]);await p.waitForTimeout(60);h.push(await p.evaluate(()=>{const d=[...document.querySelectorAll('dialog[open]')].at(-1);return d?d.scrollHeight:document.documentElement.scrollHeight}))}r.push(n+' '+h.join('→'))}return r.join(', ')})
 assert.deepEqual(err,[]);await b.close();console.log('All convention checks passed')
})().catch(e=>{console.error('FAIL',String(e.stack).slice(0,2500));process.exit(1)})
