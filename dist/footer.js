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
 const text=title+'\n\n'+document.querySelector('meta[name="description"]').content+'\n\nStuck on the ward? Ask Cik Aedes. She started it.'
 const message=text+'\n\n'+url
 const note=document.getElementById('footNote')
 try{
  if(!copyOnly&&navigator.share){await navigator.share({text:message});return}
  await navigator.clipboard.writeText(message)
  note.textContent='Message and app link copied.'
 }catch(e){if(e.name!=='AbortError')prompt('Copy the message and app link',message)}
}
