const PDF_HASH44="2e045e07c1ea995be841c48fcac687642c29d79f0ee04830afbe5b7bec54bc69",PDF_SIZE44=17861161,PDF_CACHE44="dengue-cpg-2e045e07c1ea995b";
// Optional reference PDF storage is independent of the atomic shell cache.
async function pdfCacheStatus44(){
 const status=document.getElementById('pdfOfflineStatus44'),button=document.getElementById('pdfOfflineBtn44')
 if(!status||!button)return
 if(!('caches' in window)||!('serviceWorker' in navigator)){status.textContent='Offline PDF storage is unavailable in this browser. Save a device copy.';button.disabled=true;return}
 try{
  const c=await caches.open(PDF_CACHE44),r=await c.match(new URL('cpg-2026.pdf',location.href).href)
  const ready=!!r&&r.ok&&r.headers.get('X-Dengue-PDF-Hash')===PDF_HASH44
  status.textContent=ready?'CPG saved for offline use on this device.':'CPG not saved offline. Download when connected.'
  button.textContent=ready?'Refresh offline copy':'Save CPG for offline use (17.9 MB)'
 }catch{status.textContent='Offline storage unavailable. Save a device copy.'}
}
async function savePdf44(){
 const status=document.getElementById('pdfOfflineStatus44'),button=document.getElementById('pdfOfflineBtn44')
 if(!status||!button)return
 button.disabled=true;status.textContent='Downloading the full guideline…'
 try{
  const url=new URL('cpg-2026.pdf',location.href).href
  const r=await fetch(url,{cache:'reload'})
  if(!r.ok)throw Error('Download failed')
  const data=await r.arrayBuffer()
  if(data.byteLength!==PDF_SIZE44)throw Error('Incomplete download')
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('')
  if(digest!==PDF_HASH44)throw Error('Reference file mismatch')
  const c=await caches.open(PDF_CACHE44)
  await c.put(url,new Response(data,{headers:{'Content-Type':'application/pdf','Content-Length':String(data.byteLength),'Accept-Ranges':'bytes','X-Dengue-PDF-Hash':PDF_HASH44}}))
  await pdfCacheStatus44()
 }catch(e){status.textContent='CPG download not completed. Reconnect or free storage, then retry.'}
 finally{button.disabled=false}
}
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(async reg=>{
  const status=document.getElementById('offline')
  function waiting(){if(reg.waiting&&status)status.textContent='Update ready. Close all app windows and reopen to use it. '}
  if(reg.waiting)waiting()
  reg.addEventListener('updatefound',()=>{const w=reg.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')waiting()})})
  await navigator.serviceWorker.ready
  if(status&&!reg.waiting)status.textContent='App shell cached. '
  await pdfCacheStatus44()
 }).catch(()=>{const status=document.getElementById('offline');if(status)status.textContent='Offline app not confirmed. '})
}
