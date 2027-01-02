// Samsung Internet recolours this app's Learn pages even though they ask for light only. Such a browser
// recolours CSS colours but not SVG paint, so dark SVG ink would land on a dark background and vanish.
// The marks carry a pale halo, which is SVG paint too and so survives. This holds them to it.
// Needs PLAYWRIGHT.
const path=require('path'),http=require('http'),fs=require('fs'),assert=require('assert/strict'),{chromium}=require(process.env.PLAYWRIGHT)
const root=path.join(__dirname,'../dist')
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.pdf':'application/pdf','.json':'application/json'}
const lum=p=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(p[0])+.7152*f(p[1])+.0722*f(p[2])}
let n=0;const ok=(x,m)=>{n++;assert(x,m)}
;(async()=>{
 const srv=http.createServer((q,r)=>{const f=path.join(root,q.url.split('?')[0]==='/'?'index.html':q.url.split('?')[0])
   fs.readFile(f,(e,d)=>e?(r.statusCode=404,r.end()):(r.setHeader('content-type',type[path.extname(f)]||'application/octet-stream'),r.end(d)))}).listen(0)
 const b=await chromium.launch()
 const shot=async(p,box)=>{const png=await p.screenshot({clip:box});return png}
 // the spread of light and dark within a mark's own box: a mark that vanished into the background is flat
 const spread=async(p,box)=>{const png=await p.screenshot({clip:box})
   const im=await p.evaluate(async d=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode()
     const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0)
     return Array.from(x.getImageData(0,0,c.width,c.height).data)},png.toString('base64'))
   const ls=[];for(let i=0;i<im.length;i+=4)ls.push(lum([im[i],im[i+1],im[i+2]]))
   ls.sort((a,b)=>a-b);return ls[Math.floor(ls.length*.98)]-ls[Math.floor(ls.length*.02)]}
 for(const dark of [false,true]){
  const ctx=await b.newContext({viewport:{width:390,height:844},colorScheme:dark?'dark':'light',serviceWorkers:'block'})
  const p=await ctx.newPage(),s=await ctx.newCDPSession(p)
  if(dark)await s.send('Emulation.setAutoDarkModeOverride',{enabled:true})
  await p.goto('http://127.0.0.1:'+srv.address().port+'/')
  // a browser that forces dark ignores the page's own colour-scheme, so take the opt-out away
  if(dark)await p.addStyleTag({content:'*,*::before,*::after{color-scheme:light !important}'})
  await p.evaluate('learnV3.open()');await p.evaluate("learnV3.show('practise')");await p.evaluate("learnV3.show('night')")
  await p.waitForTimeout(400)
  await p.evaluate(()=>nightWard.start('jentik'));await p.waitForTimeout(900)
  const marks=await p.evaluate(()=>[...document.querySelectorAll('.nwPlot .bpMark,.nwPlot .prMark')].map(e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}}).filter(o=>o.w>4&&o.h>4&&o.y>0&&o.y<800))
  ok(marks.length>=2,'the chart draws its marks: '+marks.length)
  for(const m of marks){
    const box={x:Math.max(0,m.x-5),y:Math.max(0,m.y-5),width:m.w+10,height:m.h+10}
    const sp=await spread(p,box)
    ok(sp>.18,(dark?'forced dark':'light')+': a chart mark is still drawn against its background, spread '+sp.toFixed(3))
  }
  // the road map: each pin's disc must stay pale, so the dark drawing on it is still readable
  await p.evaluate("learnV3.show('night')");await p.waitForTimeout(700)
  const discs=await p.evaluate(()=>[...document.querySelectorAll('.tmSpot i')].map(e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}}).filter(o=>o.w>10&&o.h>10&&o.y>60&&o.y+o.h<780))
  ok(discs.length>=3,'the map draws its pins: '+discs.length)
  for(const m of discs){
    const box={x:Math.max(0,m.x+m.w*.2),y:Math.max(0,m.y+m.h*.2),width:m.w*.6,height:m.h*.6}
    const png=await p.screenshot({clip:box})
    const data=await p.evaluate(async d=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode()
      const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0)
      return Array.from(x.getImageData(0,0,c.width,c.height).data)},png.toString('base64'))
    const ls=[];for(let i=0;i<data.length;i+=4)ls.push(lum([data[i],data[i+1],data[i+2]]))
    ls.sort((a,b)=>a-b)
    const pale=ls[Math.floor(ls.length*.75)]
    ok(pale>.45,(dark?'forced dark':'light')+': a pin disc is still pale, upper quartile '+pale.toFixed(3))
  }
  await ctx.close()
 }
 await b.close();srv.close()
 console.log('Forced dark leaves every chart mark and map pin visible. '+n+' checks passed.')
})().catch(e=>{console.error(e);process.exit(1)})
