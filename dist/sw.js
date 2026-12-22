const cache='dengue-my-68de9dc7032f65f7',files=["./","./aedes.webp","./app.js?v=79be4542ca45","./ascites41.webp","./bedside.css?v=d6cf7b37dec1","./bedside.js?v=ae89de7dc0ea","./blood.js?v=c38e60a8a41c","./blood.webp","./brand.css?v=5b7ab50277f2","./desktop.css?v=287459e841b8","./drip.webp","./effusion41.webp","./footer.css?v=626ebaa20ba9","./footer.js?v=5cb4c1475d85","./guides.js?v=599b067a75f5","./icon-180.png","./icon-192.png","./icon-32.png","./icon-512.png","./icon.svg","./icon.svg?v=42bf2d25f6ff","./icu.js?v=94acd9d1e45e","./index.html","./learn-content.js?v=5029dd388a14","./logos.html","./manifest.webmanifest?v=7c3415bf7469","./mark-1.png","./mark-1.svg","./mark-2.png","./mark-2.svg","./mark-3.png","./mark-3.svg","./mark-4.png","./mark-4.svg","./mark-5.png","./mark-5.svg","./meds.css?v=ff0185362cd2","./meds.js?v=8830ae8679c7","./offline.js?v=91b768c5ba1e","./photos.css?v=ef52a3c5add0","./questions.js?v=07448afccbe1","./quick.js?v=5b4b86a8fcaf","./review.js?v=ab1430c14593","./round.js?v=3da617f3a64c","./shell.css?v=9467a40c85be","./shell.js?v=edd4f9f2edf5","./sky.css?v=62135bbb1ddf","./sky.js?v=1bd16f8cbd9f","./sources.js?v=6a97d149639e","./team.webp","./v3-hero.webp","./v3-learn.webp","./v3.css?v=987924450107","./v3.js?v=206d5bb83550","./walk.js?v=fdbe2ea3ff7a"],pdfCache="dengue-cpg-2e045e07c1ea995b",pdfName="cpg-2026.pdf",pdfHash="2e045e07c1ea995be841c48fcac687642c29d79f0ee04830afbe5b7bec54bc69"
// A fresh release must not seed its offline cache with a stale HTTP-cached shell.
const shellRefs=["manifest.webmanifest?v=7c3415bf7469","icon.svg?v=42bf2d25f6ff","bedside.css?v=d6cf7b37dec1","footer.css?v=626ebaa20ba9","photos.css?v=ef52a3c5add0","brand.css?v=5b7ab50277f2","meds.css?v=ff0185362cd2","shell.css?v=9467a40c85be","sky.css?v=62135bbb1ddf","v3.css?v=987924450107","desktop.css?v=287459e841b8","icon.svg?v=42bf2d25f6ff","sources.js?v=6a97d149639e","review.js?v=ab1430c14593","round.js?v=3da617f3a64c","meds.js?v=8830ae8679c7","guides.js?v=599b067a75f5","icu.js?v=94acd9d1e45e","bedside.js?v=ae89de7dc0ea","questions.js?v=07448afccbe1","walk.js?v=fdbe2ea3ff7a","quick.js?v=5b4b86a8fcaf","blood.js?v=c38e60a8a41c","sky.js?v=1bd16f8cbd9f","shell.js?v=edd4f9f2edf5","learn-content.js?v=5029dd388a14","v3.js?v=206d5bb83550","app.js?v=79be4542ca45","footer.js?v=5cb4c1475d85","offline.js?v=91b768c5ba1e"]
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
// Do not activate over an open older client: keep its assets coherent until it closes.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('dengue-my-')&&k!==cache)||(k.startsWith('dengue-cpg-')&&k!==pdfCache)).map(k=>caches.delete(k))))))
const pdfUrl=()=>new URL(pdfName,self.registration.scope).href
async function readPdf(req){
 const c=await caches.open(pdfCache),saved=await c.match(pdfUrl())
 if(!saved||saved.headers.get('X-Dengue-PDF-Hash')!==pdfHash){
  try{return await fetch(req)}catch{return new Response('<h1>CPG not available offline</h1><p>Reconnect to the internet and save the CPG from Clinical sources.</p>',{status:503,headers:{'Content-Type':'text/html; charset=UTF-8'}})}
 }
 const range=req.headers.get('Range')
 if(!range)return saved
 const parts=/^bytes=(\d*)-(\d*)$/.exec(range),data=await saved.arrayBuffer(),size=data.byteLength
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
