// Pages never open blank. The coloured line and Cik Aedes are in place before the first frame, and nothing on the page changes size afterwards. node ux/paint-check.cjs
const {chromium,webkit}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate('gate.look()');await p.waitForTimeout(300)
 for(const [name,fn] of [['Pulse','tool(0)'],['Fluid','tool(1)'],['HCT','tool(2)'],['Urine','tool(3)'],['HLH','tool(4)'],['Discharge','tool(5)'],['ICU','tool(6)'],['Blood','tool(7)'],...[1,8,9,10,11,12,13].map(i=>['guide '+i,'roundsGuide.show('+i+')'])]){
  await p.evaluate('steadyBar.leave();shell33.home?.();libraryOpen()');await p.waitForTimeout(550)
  // Look at every frame from the tap on: where the first box is, whether she is there, and whether anything is animating or see-through.
  const r=await p.evaluate(fn=>new Promise(done=>{new Function(fn)();const seen=[];let n=0;const look=()=>{const box=$('library').open?$('library').querySelector('.rg'):document.querySelector('main'),h=box.querySelector('h1,h2,h3,button');seen.push([document.body.classList.contains('tooled'),!!document.querySelector('.perch'),Math.round(h.getBoundingClientRect().top),+getComputedStyle(box).opacity>=.99,box.getAnimations().length]);if(++n<45)requestAnimationFrame(look);else done(seen)};requestAnimationFrame(look)}),fn)
  assert.deepEqual([...new Set(r.map(String))],[String(r[0])],name+' changed after it was drawn: '+[...new Set(r.map(String))].join(' then '));assert.equal(r[0][3]&&!r[0][4],true,name);await p.waitForTimeout(80);assert.equal(await p.evaluate("($('library').open?$('library').querySelector('.rg'):document.querySelector('main')).style.opacity"),'',name+' redraw ended')}
 assert.deepEqual(err,[]);await b.close();console.log('All paint checks passed')
})().catch(e=>{console.log('FAIL',e.message.slice(0,700));process.exit(1)})
