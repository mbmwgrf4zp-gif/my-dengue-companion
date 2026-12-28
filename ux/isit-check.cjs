// "Is it dengue?" Every combination. Fictitious patients. node ux/isit-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict'),url='file://'+path.join(__dirname,'../dist/index.html')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[],open=async(o={})=>{const p=await(await b.newContext({viewport:{width:390,height:844},...o})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>err.push(e.message));p.on('dialog',x=>x.accept());await p.goto(url);return p}
 const p=await open(),say=()=>p.locator('#bpPanel .usAnswer>b').allInnerTexts(),was=await p.evaluate('JSON.stringify([v,answers,path])')
 await p.evaluate("journey.open('febrile')");assert.match(await p.innerText('.iiOpen'),/Is it dengue\? Test today/);await p.click('.iiOpen');assert.deepEqual(await say(),[]);assert.match(await p.innerText('#bpPanel'),/can be dengue, not only gastroenteritis[\s\S]*Treat shock now\. Do not wait for a test/)
 for(const gone of [0,1])for(const fit of ['','yes','no'])for(const test of ['','none','early','late','pos']){
  await p.evaluate(([g,f,t])=>{isIt.clear();if(g)isIt.set('gone',true);if(f)isIt.set('fit',f);if(t)isIt.set('test',t)},[gone,fit,test])
  const want=gone?'Think critical phase':test==='pos'?'Test positive: find the phase':fit==='no'?'Look for another cause':fit&&test?{none:'Test today',early:'Repeat the rapid test and FBC today',late:'Read all three results together'}[test]:'',t=(await say())[0]||''
  assert.equal(t,want,[gone,fit,test]+'');if(want)assert.match(await p.locator('#bpPanel .usAnswer').textContent(),/treat shock now/)
  if(test==='early'&&!gone)assert.doesNotMatch(await p.locator('#bpPanel .usAnswer').allInnerTexts()+'',/not dengue\b/i)}
 // A new patient starts clean, and nothing here touches the patient record.
 await p.evaluate("isIt.set('fit','yes');gate.fresh()");assert.equal(await p.evaluate('isIt.read()'),null);const q=await open();await q.evaluate("bedPages.open('isit')");await q.click('[data-bp=iifityes]');await q.click('[data-bp=iitestnone]');assert.equal(await q.evaluate("document.activeElement.dataset.bp"),'iitestnone');assert.equal(await q.evaluate('JSON.stringify([v,answers,path])'),was)
 assert.equal(await q.evaluate(()=>/iifit|gastro/i.test(JSON.stringify({...sessionStorage,...localStorage}))),false)
 await q.click('#bpPanel summary');await q.click('#bpPanel .usAnswer button:has-text("Rapid test reader")');assert(await q.isVisible('#bpPanel >> text=Days of fever'));await q.evaluate("bedPages.turn('isit')");await q.click('[data-bp=iigone]');await q.click('#bpPanel .usAnswer button:has-text("Is leakage starting?")');assert.equal(await q.evaluate("[journey.page(),$('bpPanel').open]+''"),'start,false')
 for(const x of ['when to suspect dengue','is it dengue','fever 3rd visit to gp','patient came back to same gp with fever','could it be dengue'])assert.match(await q.evaluate(x=>cik.reply(x).text,x),/FBC and a rapid test today[\s\S]*repeat the test/,x)
 for(const x of ['fever with loose stool','diarrhoea and vomiting'])assert.match(await q.evaluate(x=>cik.reply(x).text,x),/rapid test today/,x);assert.match(await q.evaluate("cik.reply('fever came back after settling').text"),/HLH/)
 for(const width of [320,360,1280]){const z=await open({viewport:{width,height:740}});await z.evaluate("bedPages.open('isit');isIt.set('fit','yes');isIt.set('test','early')");const m=await z.evaluate(()=>({w:$('bpPanel').scrollWidth>$('bpPanel').clientWidth+1,small:[...document.querySelectorAll('#bpPanel button')].filter(e=>e.checkVisibility()&&e.offsetHeight<44).map(e=>e.textContent)}));assert.deepEqual(m,{w:false,small:[]},width+'')}
 assert.deepEqual(err,[]);console.log('PASS isit');await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
