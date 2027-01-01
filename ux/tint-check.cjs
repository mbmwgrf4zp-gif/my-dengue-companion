// Colour with a meaning on the reading cards: every marked word is really there, every card has its colour, nothing in the text changed, all readable. node ux/tint-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[],file='file://'+path.join(__dirname,'../dist/index.html')
 const pages=[["bedPages.open('lines')",7],["bedPages.open('tests')",4],...[[2,4],[4,10],[5,4],[6,4],[7,2]].map(([i,n])=>['roundsGuide.show('+i+')',n]),["roundsGuide.show(3);const N=document.querySelectorAll('.rgPicks button').length;for(let i=0;i<N;i++)document.querySelectorAll('.rgPicks button')[i].click()",10],...[0,1,2,3].map(i=>['roundsGuide.show(0);roundsGuide.phase('+i+')',0]),// Since 2.55 a drug page has neither the Precautions box nor the indication question, so only the dose card is coloured.
 ...[3,12,15,38,42].map(i=>['meds.open();meds.card('+i+')',1])]
 const seen=new Set()
 for(const w of [320,393,1280]){
  const open=async block=>{const p=await b.newPage({viewport:{width:w,height:900},reducedMotion:'reduce'});p.on('pageerror',e=>err.push(e.message));if(block)await p.route('**/tint.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await p.goto(file);await p.evaluate("v.kg='60';v.height='165';v.sex='1'");return p}
  const p=await open(),q=await open(true)
  for(const [js,n] of pages){
   const go=async p=>{await p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close());shell33.home()");await p.evaluate(js);await p.waitForTimeout(80);return p.evaluate(()=>{const d=[...document.querySelectorAll('dialog[open]')].pop()||document.querySelector('main');return d.textContent.replace(/\s+/g,' ')})}
   assert.equal(await go(p),await go(q),w+' '+js+': same words, same order')
   const r=await p.evaluate(()=>{const L=c=>{const a=c.match(/[\d.]+/g).slice(0,3).map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]},bg=e=>{for(;e;e=e.parentElement){const c=getComputedStyle(e).backgroundColor,m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.95))return c}return 'rgb(20,33,60)'},con=e=>{const a=L(getComputedStyle(e).color),z=L(bg(e));return (Math.max(a,z)+.05)/(Math.min(a,z)+.05)}
     const T=[...document.querySelectorAll('.tint')].filter(e=>e.checkVisibility());return {n:T.length,low:T.flatMap(e=>[...e.querySelectorAll('h2,h3,h4,p,li,mark,b,small,span')]).filter(e=>e.checkVisibility()&&e.textContent.trim()&&con(e)<4.5).map(e=>e.textContent.slice(0,40)+' '+con(e).toFixed(1)),cut:T.filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent.slice(0,30)),marks:[...document.querySelectorAll('mark')].map(m=>m.textContent),empty:T.length,names:T.map(e=>e.querySelector('h2,h3,h4,b')?.textContent.trim())}})
   assert.equal(r.n,n,w+' '+js+' coloured '+r.n);assert.deepEqual([r.low,r.cut],[[],[]],w+' '+js);r.names.forEach(x=>seen.add(x))
   if(n&&w===393){const miss=await p.evaluate(()=>{const o=[];for(const e of document.querySelectorAll('.tint')){const h=e.querySelector('h2,h3,h4,:scope>b')?.textContent.trim(),c=tint.cards[h];if(!c||e.closest('.wdMeds'))continue;const m=[...e.querySelectorAll('mark')].map(x=>x.textContent);for(const x of c.slice(2))if(!m.includes(x.split('|')[0]))o.push(h+': '+x)}return o});assert.deepEqual(miss,[],'every chosen word is on the page')}}
  // Red is only for avoid, stop and withhold.
  if(w===393){const red=[];for(const [js] of pages){await p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close());shell33.home()");await p.evaluate(js);await p.waitForTimeout(40);red.push(...await p.evaluate("[...document.querySelectorAll('mark.tk-r')].map(e=>e.textContent)"));red.push(...await p.evaluate("[...document.querySelectorAll('.tint-r')].filter(e=>e.checkVisibility()).map(e=>e.innerText.replace(/\\s+/g,' '))"))}for(const x of red)assert.match(x,/Avoid|Do not|precludes|Stop|Withhold/,x)}
  await p.close();await q.close()}
 const all=await(async()=>{const p=await b.newPage();await p.goto(file);return p.evaluate('Object.keys(tint.cards)')})();assert.deepEqual(all.filter(x=>!seen.has(x)),[],'no unused colour')
 assert.deepEqual(err,[]);await b.close();console.log('All colour checks passed · '+all.length+' kinds of card')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,1200));process.exit(1)})
