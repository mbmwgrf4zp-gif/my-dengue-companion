// Fibrinogen is typed and shown in mg/dL everywhere; the stored value and the scoring rules stay in g/L. node ux/fib-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),fs=require('fs'),assert=require('assert/strict')
const dist=path.join(__dirname,'../dist')
;(async()=>{
 const left=[]
 for(const f of fs.readdirSync(dist).filter(f=>f.endsWith('.js')))for(const m of fs.readFileSync(path.join(dist,f),'utf8').matchAll(/[Ff]ibrinogen[^.;|{}]{0,40}(?:\d(?:\.\d)?|·|\() ?g\/L/g))left.push(f+': '+m[0])
 assert.deepEqual(left,[],'a g/L fibrinogen sentence is left')
 const b=require('./no-gate.cjs')(await chromium.launch()),p=await(await b.newContext({viewport:{width:390,height:844}})).newPage(),err=[]
 p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+dist+'/index.html')
 let n=0
 // 1. component panel
 await p.evaluate("v.pt='1.2';v.aptt='1.2';document.body.insertAdjacentHTML('beforeend','<div id=fibTest>'+component43()+'</div>')")
 const box=p.locator('#fibTest input').first(),out=p.locator('#component43').last()
 for(const [x,want,g] of [['80',/give cryoprecipitate/,.8],['99',/give cryoprecipitate/,.99],['100',/^No cryo/,1],['101',/^No cryo/,1.01],['200',/^No cryo/,2],['300',/^No cryo/,3],['20',/give cryoprecipitate/,.2],['1.5',/^Is 1.5 in g\/L\? Then enter 150 mg\/dL/,null],['0.8',/^Is 0.8 in g\/L\? Then enter 80 mg\/dL/,null],['3',/then enter 300/i,null],['',/^Enter fibrinogen in mg\/dL/,null]]){
  await box.fill(x);await box.dispatchEvent('input');const t=await out.innerText();assert.match(t,want,'panel '+x+' → '+t)
  assert.equal(await p.evaluate("v.fib===''||v.fib==null?null:+v.fib"),g,'stored '+x);n++}
 assert.match(await p.locator('#fibTest').innerText(),/Fibrinogen \(mg\/dL\)/)
 await box.fill('200');await box.dispatchEvent('input');assert.match(await p.evaluate("component43()"),/value="?200/);await p.evaluate("$('fibTest').remove()")
 // 2. HScore and HLH-2004, typed in the real box
 await p.evaluate("tool(4)")
 const part=()=>p.evaluate("(score().parts.find(x=>/Fib/.test(x))||'')")
 for(const [x,pts] of [['80',30],['150',30],['249',30],['250',30],['251',0],['300',0]]){
  await p.evaluate("hlOpen('fib')");assert.match(await p.locator('#hlName').innerText(),/mg\/dL/);await p.fill('#hlInput',x);await p.click('#hlDone');assert.match(await part(),new RegExp('\\b'+pts+'$'),'HScore '+x);assert.equal(await p.evaluate("hlShown('fib',v.fib)"),x);n++}
 for(const x of ['1.5','2.5','19']){await p.evaluate("hlOpen('fib')");await p.fill('#hlInput',x);await p.waitForTimeout(20);assert.ok(await p.locator('#hlDone').isDisabled(),'HScore accepts '+x);assert.match(await p.locator('#hlPrev').innerText(),/g\/L\? Then enter/);await p.evaluate("$('hlExactDialog').close()");n++}
 for(const [x,yes] of [['149',true],['150',true],['151',false]]){assert.equal(await p.evaluate(x=>{v.fib=fibStore(x);return hlCheck('fib',y=>y<=1.5)},x),yes,'HLH-2004 '+x);n++}
 assert.deepEqual(await p.evaluate('hlBands.fib.slice(0,2)'),[['≤250','>250'],['≤150','>150']])
 // 3. DIC score
 for(const [x,pt] of [['99',1],['100',0],['300',0],['1.5',null]]){const t=await p.evaluate(x=>{roundsGuide.show(13);[120,1,x,1].forEach((y,i)=>{const e=$('rg'+i);e.value=y;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))});return $('rgResult').textContent},x)
  pt==null?assert.match(t,/^Is 1.5 in g\/L/):assert.match(t,new RegExp('ISTH '+pt+' \\(0 \\+ 0 \\+ '+pt+' \\+ 0\\)'),x+' '+t);n++}
 // 4. Cik Aedes
 for(const [q,want] of [['fibrinogen 80',/80 mg\/dL is below/],['fibrinogen 200',/200 mg\/dL is not below/],['fibrinogen 1.5',/1.5 g\/L is 150 mg\/dL, not below/],['fibrinogen 0.8',/0.8 g\/L is 80 mg\/dL, below/]]){assert.match(await p.evaluate(q=>cik.reply(q).text,q),want);n++}
 assert.deepEqual(err,[]);await b.close();console.log('All fibrinogen checks passed ·',n,'values')
})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)})
