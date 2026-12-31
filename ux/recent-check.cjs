// The Recent row on Medications stays one line, and the page still fits. node ux/recent-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch()
 for(const [w,h,top,bot] of [[320,640,0,0],[375,667,20,0],[390,844,59,34],[393,852,59,34],[430,932,59,34],[820,1180,0,0],[1366,800,0,0]]){
  const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'}),p=await c.newPage();await p.goto('file://'+path.join(__dirname,'../dist/index.html'))
  if(top)await (await c.newCDPSession(p)).send('Emulation.setSafeAreaInsetsOverride',{insets:{top,bottom:bot}})
  await p.evaluate("gate.look();meds.open();meds.card(27);meds.card(9);meds.menu()");await p.waitForTimeout(250)
  const r=await p.evaluate(()=>{const s=document.querySelector('.mdRecent span').getBoundingClientRect(),q=document.querySelector('.mdRecent').getBoundingClientRect(),d=$('medPanel');return {label:s.height,row:q.height,over:d.scrollHeight-d.clientHeight,wide:d.scrollWidth-d.clientWidth}})
  assert(r.label<30&&r.row<60,w+' one line '+JSON.stringify(r));assert(r.wide<=1,w+' no sideways scroll');if(w===393||w===390)assert(r.over<=1,w+' fits '+r.over);console.log(w+'x'+h,JSON.stringify(r));if(w===393)await p.screenshot({path:'/tmp/ns/rec.png'}).catch(()=>{});await c.close()}
 await b.close();console.log('All Recent row checks passed')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,600));process.exit(1)})
