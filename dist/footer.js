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
 const text=title+'\n\nAdult dengue at the bedside, for clinicians. Based on the Malaysian CPG 2026.\n\nShock doses in mL, help for each phase, and 70 short lessons.\n\nOpen it, then Add to Home Screen. Works offline.\n\nStuck on the ward? Ask Cik Aedes. She started it.'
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

// Learn: the cover opens when tapped. The page opens at once; on a phone it covers the bar, so a copy of the icon finishes on top.
document.addEventListener('click',e=>{
 const svg=e.target.closest?.('button')?.querySelector('.cpgIcon')
 if(!svg||matchMedia('(prefers-reduced-motion: reduce)').matches||!svg.animate)return
 const flick=(x,after)=>{x.querySelector('.cpgCover').animate([{transform:'none'},{transform:'scaleX(.12) skewY(-9deg)',offset:.45},{transform:'scaleX(.12) skewY(-9deg)',offset:.6},{transform:'none'}],{duration:520,easing:'ease-in-out'}).onfinish=after}
 const r=svg.getBoundingClientRect(),low=innerWidth<1024;if(!low)return flick(svg,()=>{})
 const g=svg.cloneNode(true);g.classList.add('cpgGhost');const box=document.createElement('div');box.className='cpgFly';box.setAttribute('aria-hidden','true');box.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';box.append(g)
 setTimeout(()=>{if('popover' in box)box.setAttribute('popover','manual');document.body.append(box);try{box.showPopover?.()}catch{};flick(g,()=>box.remove());setTimeout(()=>box.remove(),900)},0)
},true)

// The ring round Back is for people using a keyboard. After a tap it looked like a fault, so it waits for the Tab key.
addEventListener('pointerdown',()=>{document.documentElement.dataset.tapped='1'},true)
addEventListener('keydown',e=>{if(e.key==='Tab')delete document.documentElement.dataset.tapped},true)
