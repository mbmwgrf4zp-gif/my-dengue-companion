// Rearranging the Tools and Medications tiles (owner's decision, 2 Jan 2027).
// What must hold: a tap while rearranging moves a tile and opens nothing; no tile is ever lost,
// duplicated or added; the order is kept on the device and comes back; Reset puts it back; and a
// saved order from an older release, naming tiles that have gone, never empties a grid.
// Needs PLAYWRIGHT.
const path=require('path'),http=require('http'),fs=require('fs'),assert=require('assert/strict'),{chromium}=require(process.env.PLAYWRIGHT)
const root=path.join(__dirname,'../dist')
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.pdf':'application/pdf','.json':'application/json'}
let n=0;const ok=(x,m)=>{n++;assert(x,m)}

const grids={
 tools:{open:'libraryOpen()',sel:'#matches',count:28},
 meds:{open:'meds.open()',sel:'#mdList .mdGrid',count:14}
}
const keys=(p,sel)=>p.evaluate(s=>[...document.querySelector(s).children]
  .map(e=>e.getAttribute('onclick')||e.className.trim().split(/\s+/)[0]),sel)

;(async()=>{
 const srv=http.createServer((q,r)=>{const f=path.join(root,q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0])
   fs.readFile(f,(e,d)=>e?(r.statusCode=404,r.end()):(r.setHeader('content-type',type[path.extname(f)]||'application/octet-stream'),r.end(d)))}).listen(0)
 const base='http://127.0.0.1:'+srv.address().port+'/'
 const b=await chromium.launch()

 for(const [g,cfg] of Object.entries(grids)){
  const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})
  const p=await ctx.newPage()
  const errs=[];p.on('pageerror',e=>errs.push(e.message))
  await p.goto(base);await p.evaluate(cfg.open);await p.waitForTimeout(700)

  const before=await keys(p,cfg.sel)
  ok(before.length===cfg.count,g+': the grid starts with '+cfg.count+' tiles, saw '+before.length)

  await p.evaluate(x=>arrange.edit(x),g);await p.waitForTimeout(200)
  ok(await p.evaluate(()=>!!document.getElementById('arrangeBar')),g+': rearranging shows its bar')

  // a tap while rearranging must move a tile and open nothing
  const openBefore=await p.evaluate(()=>document.querySelectorAll('dialog[open]').length)
  await p.evaluate(s=>document.querySelector(s).children[4].click(),cfg.sel);await p.waitForTimeout(150)
  ok(await p.evaluate(()=>!!document.querySelector('.arrangePick')),g+': the first tap picks a tile up')
  await p.evaluate(s=>document.querySelector(s).children[0].click(),cfg.sel);await p.waitForTimeout(300)
  const openAfter=await p.evaluate(()=>document.querySelectorAll('dialog[open]').length)
  ok(openAfter===openBefore,g+': rearranging opened nothing, dialogs '+openBefore+' then '+openAfter)

  const after=await keys(p,cfg.sel)
  ok(after.length===cfg.count,g+': still '+cfg.count+' tiles after a move, saw '+after.length)
  ok(new Set(after).size===after.length,g+': no tile is duplicated')
  ok([...before].sort().join('|')===[...after].sort().join('|'),g+': the same tiles, in a new order')
  ok(after[0]===before[4],g+': the tile moved to the front')
  ok(after.join('|')!==before.join('|'),g+': the order really changed')

  await p.evaluate(()=>arrange.done())
  ok(!await p.evaluate(()=>!!document.getElementById('arrangeBar')),g+': Done puts the bar away')

  // it comes back after a reload
  await p.reload();await p.evaluate(cfg.open);await p.waitForTimeout(700)
  const back=await keys(p,cfg.sel)
  ok(back.join('|')===after.join('|'),g+': the order is still there after a reload')

  // a saved order from an older release: one name gone, one name that never existed
  await p.evaluate(x=>{const a=JSON.parse(localStorage.getItem('dengue-order'));a[x]=a[x].slice(1).concat('someTileThatLeft()');localStorage.setItem('dengue-order',JSON.stringify(a))},g)
  await p.reload();await p.evaluate(cfg.open);await p.waitForTimeout(700)
  const stale=await keys(p,cfg.sel)
  ok(stale.length===cfg.count,g+': a stale saved order still shows every tile, saw '+stale.length)
  ok([...stale].sort().join('|')===[...before].sort().join('|'),g+': a stale saved order loses none and invents none')

  // Reset puts the first tiles back where the app put them
  await p.evaluate(x=>arrange.reset(x),g);await p.waitForTimeout(200)
  await p.reload();await p.evaluate(cfg.open);await p.waitForTimeout(700)
  const reset=await keys(p,cfg.sel)
  ok(reset.join('|')===before.join('|'),g+': Reset order puts it back as it shipped')
  ok(!await p.evaluate(()=>!!(JSON.parse(localStorage.getItem('dengue-order')||'{}')).length),g+': Reset clears what was kept')

  ok(errs.length===0,g+': no script errors while rearranging: '+errs.slice(0,2).join(' / '))
  await ctx.close()
 }

 await b.close();srv.close()
 console.log('Rearranging keeps every tile and every action. '+n+' checks passed.')
})().catch(e=>{console.error(e);process.exit(1)})
