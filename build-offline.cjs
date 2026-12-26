// Regenerate deterministic shell and reference versions; run before deployment.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert')
const dir='dist',read=f=>fs.readFileSync(path.join(dir,f)),hash=x=>crypto.createHash('sha256').update(x).digest('hex')
const pdf='cpg-2026.pdf',pdfHash=hash(read(pdf)),pdfSize=read(pdf).length,pdfCache='dengue-cpg-'+pdfHash.slice(0,16)
// Keep the PDF hash with the page code, and update asset query strings from actual file content.
const offline=read('offline.js').toString().replace(/^const PDF_HASH44=.*\n/,'')
fs.writeFileSync(path.join(dir,'offline.js'),'const PDF_HASH44='+JSON.stringify(pdfHash)+',PDF_SIZE44='+pdfSize+',PDF_CACHE44='+JSON.stringify(pdfCache)+';\n'+offline)
let html=read('index.html').toString()
html=html.replace(/((?:src|href)=")([a-zA-Z0-9_-]+\.(?:js|css|svg|webmanifest))(?:\?v=[^"]*)?"/g,(_,a,file)=>a+file+'?v='+hash(read(file)).slice(0,12)+'"')
fs.writeFileSync(path.join(dir,'index.html'),html)
const referenced=[...html.matchAll(/(?:src|href)="([a-zA-Z0-9_-]+\.(?:js|css|svg|webmanifest)\?v=[^"]+)"/g)].map(m=>m[1])
const other=fs.readdirSync(dir).filter(f=>!['sw.js',pdf,'index.html'].includes(f)&&!referenced.some(x=>x.split('?')[0]===f))
const files=[...new Set(['./','./index.html',...referenced.map(f=>'./'+f),...other.map(f=>'./'+f),'./icon.svg'])].sort()
for(const f of files)assert(fs.existsSync(path.join(dir,f==='./'?'index.html':f.slice(2).split('?')[0])),f)
const digest=hash('fresh-shell-v1\n'+files.map(f=>f+':'+hash(read(f==='./'?'index.html':f.slice(2).split('?')[0]))).join('\n')).slice(0,16)
const code=`const cache='dengue-my-${digest}',files=${JSON.stringify(files)},pdfCache=${JSON.stringify(pdfCache)},pdfName=${JSON.stringify(pdf)},pdfHash=${JSON.stringify(pdfHash)}
// A fresh release must not seed its offline cache with a stale HTTP-cached shell.
const shellRefs=${JSON.stringify(referenced)}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache)
 try{
  await c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))
  for(const entry of ['./','./index.html']){
   const response=await c.match(new URL(entry,self.registration.scope).href)
   if(!response)throw Error('Missing offline shell')
   const html=await response.text()
   if(!shellRefs.every(ref=>html.includes(ref)))throw Error('Stale offline shell')
  }
 }catch(err){await caches.delete(cache);throw err}
})()))
// Never activates by itself over an open older client. The one exception is the user agreeing to Update now in More.
self.addEventListener('message',e=>{if(e.data==='dengue-update-confirmed')self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('dengue-my-')&&k!==cache)||(k.startsWith('dengue-cpg-')&&k!==pdfCache)).map(k=>caches.delete(k))))))
const pdfUrl=()=>new URL(pdfName,self.registration.scope).href
async function readPdf(req){
 const c=await caches.open(pdfCache),saved=await c.match(pdfUrl())
 if(!saved||saved.headers.get('X-Dengue-PDF-Hash')!==pdfHash){
  try{return await fetch(req)}catch{return new Response('<h1>CPG not available offline</h1><p>Reconnect to the internet and save the CPG from Clinical sources.</p>',{status:503,headers:{'Content-Type':'text/html; charset=UTF-8'}})}
 }
 const range=req.headers.get('Range')
 if(!range)return saved
 const parts=/^bytes=(\\d*)-(\\d*)$/.exec(range),data=await saved.arrayBuffer(),size=data.byteLength
 if(!parts||(!parts[1]&&!parts[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 const start=parts[1]?+parts[1]:Math.max(0,size- +parts[2]),end=parts[1]&&parts[2]?Math.min(size-1,+parts[2]):size-1
 if(start<0||start>=size||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':'application/pdf','Accept-Ranges':'bytes','Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':String(end-start+1)}})
}
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET')return
 if(url.href===pdfUrl()){e.respondWith(readPdf(req));return}
 if(files.some(f=>new URL(f,self.registration.scope).href===url.href))e.respondWith(caches.open(cache).then(c=>c.match(req)).then(r=>r||fetch(req)))
})
`
fs.writeFileSync(path.join(dir,'sw.js'),code)
console.log('Generated shell',digest,files.length,'assets; PDF',pdfSize,'bytes')
