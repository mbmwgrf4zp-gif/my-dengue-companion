function showInfo(id){
 if(id==='sourcesApp'&&typeof pdfCacheStatus44==='function')pdfCacheStatus44()
 const dialog=document.getElementById(id)
 dialog.querySelectorAll('a:not([download])').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
 dialog.showModal()
 dialog.scrollTop=0
}
async function shareApp(){
 const url=new URL('./',location.href).href
 const title='MY Dengue Companion'
 const text=title+'\n\nAdult dengue at the bedside, for clinicians. Based on the Malaysian CPG 2026.\n\n• Is it dengue? The CPG checklist\n• Shock and fluid volumes in mL\n• When to call ICU\n• Bleeding and blood products\n• 70 short lessons\n\nOpen it, then Add to Home Screen. Works offline.\n\nStuck on the ward? Ask Cik Aedes. She started it.'
 const message=text+'\n\n'+url
 const note=document.getElementById('footNote')
 try{
  if(navigator.share){await navigator.share({text:message});return}
  await navigator.clipboard.writeText(message)
  note.textContent='Message and app link copied.'
 }catch(e){if(e.name!=='AbortError')prompt('Copy the message and app link',message)}
}

// The Home logo's wings flutter when it is tapped. The page changes at once; the flutter plays on the bar of the page that is now showing.
document.addEventListener('click',e=>{
 if(!e.target.closest?.('.hub'))return
 setTimeout(()=>{const b=[...document.querySelectorAll('.hub')].find(x=>x.offsetParent||x.getClientRects().length);if(!b)return;b.classList.remove('buzz');void b.offsetWidth;b.classList.add('buzz');setTimeout(()=>b.classList.remove('buzz'),500)},0)
},true)

// The ring round Back is for people using a keyboard. After a tap it looked like a fault, so it waits for the Tab key.
addEventListener('pointerdown',()=>{document.documentElement.dataset.tapped='1'},true)
addEventListener('keydown',e=>{if(e.key==='Tab')delete document.documentElement.dataset.tapped},true)
