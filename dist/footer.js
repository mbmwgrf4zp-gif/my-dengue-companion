function showInfo(id){
 if(id==='sourcesApp'&&typeof pdfCacheStatus44==='function')pdfCacheStatus44()
 const dialog=document.getElementById(id)
 dialog.querySelectorAll('a:not([download])').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
 dialog.showModal()
 dialog.scrollTop=0
}
async function shareApp(copyOnly=false){
 const url=new URL('./',location.href).href
 const title='MY Dengue Companion'
 const text=title+'\n\nAdult dengue at the bedside, based on the Malaysian CPG 2026.\n\n• Shock and fluid volumes in mL, from the patient’s weight\n• Febrile, critical or recovery: what to look for\n• Blood products, medicines and ICU scores\n• 70 short lessons. Start with the must-know 12\n\nWorks offline after you open it once. For clinicians: check results against the CPG.\n\nStuck on the ward? Ask Cik Aedes. She started it.'
 const message=text+'\n\n'+url
 const note=document.getElementById('footNote')
 try{
  if(!copyOnly&&navigator.share){await navigator.share({text:message});return}
  await navigator.clipboard.writeText(message)
  note.textContent='Message and app link copied.'
 }catch(e){if(e.name!=='AbortError')prompt('Copy the message and app link',message)}
}

// The Home logo's wings flutter when it is tapped. The page changes at once; the flutter plays on the bar of the page that is now showing.
document.addEventListener('click',e=>{
 if(!e.target.closest?.('.hub'))return
 setTimeout(()=>{const b=[...document.querySelectorAll('.hub')].find(x=>x.offsetParent||x.getClientRects().length);if(!b)return;b.classList.remove('buzz');void b.offsetWidth;b.classList.add('buzz');setTimeout(()=>b.classList.remove('buzz'),500)},0)
},true)
