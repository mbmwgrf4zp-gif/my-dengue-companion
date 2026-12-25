// Date boxes on every page that has one, forced to the width an iPhone draws them. node ux/date-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[],url='file://'+path.join(__dirname,'../dist/index.html');let n=0
 const pages={'fluid full':'openTab(1,false)','assessment full':'openTab(0,false)','quota':'quota.open()','illness day':'openTab(0,true,1)','ICU full':"openTab(6,false);document.querySelectorAll('details.icu').forEach(d=>d.open=true)",'blood given':'tool(7);bloodPick("btProduct",0);bloodPick("btPage",1)','blood page 2':'tool(7);bloodPick("btProduct",0);bloodPick("btPage",2)','guided timing':'walkOpen(0,1)','guided ICU':'walkOpen(6,0)'}
 for(const iphone of [false,true])for(const w of [320,375,390,430,768,1280])for(const [k,js] of Object.entries(pages)){
  const p=await(await b.newContext({viewport:{width:w,height:844}})).newPage();p.on('pageerror',e=>err.push(k+' '+e.message));await p.goto(url);await p.evaluate(js);await p.waitForTimeout(40)
  if(iphone)await p.addStyleTag({content:'input:is([type=date],[type=datetime-local]){min-width:226px!important}'})
  const r=await p.evaluate(()=>{const see=e=>e.checkVisibility()&&e.getBoundingClientRect().width>1,root=[...document.querySelectorAll('dialog[open]')].at(-1)||document,dates=[...root.querySelectorAll('input[type=date],input[type=datetime-local]')].filter(see),bad=[];for(const d of dates){const a=d.getBoundingClientRect(),box=(d.closest('label')||d).parentElement.getBoundingClientRect();if(a.right>box.right+1)bad.push('sticks out');for(const e of root.querySelectorAll('input,select,button,label')){if(e===d||e.contains(d)||!see(e)||e.closest('#appFoot,nav,header'))continue;const x=e.getBoundingClientRect();if(x.left<a.right-1&&x.right>a.left+1&&x.top<a.bottom-1&&x.bottom>a.top+1)bad.push(d.id+' over '+(e.id||e.innerText.slice(0,20)))}}return [dates.length,bad]})
  n+=r[0];assert.deepEqual(r[1],[],k+' '+w+(iphone?' iPhone width':''));await p.context().close()}
 assert(n>40,'date boxes seen '+n);assert.deepEqual(err,[]);await b.close();console.log('All date checks passed ·',n,'boxes')
})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)})
