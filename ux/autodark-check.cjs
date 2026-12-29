// Android Chrome can recolour light pages in dark mode. Learn and the febrile page must look the same with it on. Needs PLAYWRIGHT.
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert/strict'),{chromium}=require(process.env.PLAYWRIGHT)
const root=path.join(__dirname,'../dist'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp'}
;(async()=>{
 const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=path.join(root,u==='/'?'index.html':u);if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',type[path.extname(f)]||'application/octet-stream');r.end(fs.readFileSync(f))}).listen(0)
 const b=require('./no-gate.cjs')(await chromium.launch()),p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844},colorScheme:'dark'})).newPage(),s=await p.context().newCDPSession(p)
 await s.send('Emulation.setAutoDarkModeOverride',{enabled:true});await p.goto('http://127.0.0.1:'+srv.address().port+'/')
 // A plain light box proves the recolouring is on; the app's own white must survive it.
 const px=async sel=>{const png=(await p.locator(sel).first().screenshot()).toString('base64');return p.evaluate(async d=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);return [...x.getImageData(i.width/2|0,4,1,1).data].slice(0,3)},png)}
 await p.evaluate("learnV3.open();learnV3.show('practise');document.querySelector('.mapList').open=true");await p.waitForTimeout(700)
 await p.evaluate("(()=>{const e=document.createElement('div');e.id='probe';e.style='position:fixed;z-index:9;left:0;top:0;width:60px;height:60px;background:#fff;color-scheme:light';document.querySelector('#learnV3').append(e)})()")
 assert((await px('#probe')).every(v=>v<80),'dark mode is on');await p.evaluate("document.getElementById('probe').remove()")
 assert.deepEqual(await px('.nwLevel'),[255,255,255]);await b.close();srv.close();console.log('Android dark mode leaves the white pages white.')
})().catch(e=>{console.error(e);process.exit(1)})
