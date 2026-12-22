// Loaded only in the Claude-hosted copy, whose frame blocks confirm(), alert(), service workers and the PDF viewer.
(()=>{
 const box=document.createElement('dialog');box.id='hostAsk';box.setAttribute('aria-labelledby','hostText')
 box.innerHTML='<p id="hostText"></p><div class="row"><button type="button" id="hostNo">Cancel</button><button type="button" id="hostYes" class="primary"></button></div>'
 document.body.append(box)
 let last=null,accepted=new Set(),asked=false,yes=null
 const ask=(text,label,fn)=>{asked=true;$('hostText').textContent=text;$('hostYes').textContent=label;$('hostNo').hidden=!fn;yes=fn;if(!box.open)box.showModal()}
 document.addEventListener('click',e=>{if(!box.contains(e.target))last=e.target.closest('button,a,[onclick]')||e.target},true)
 // confirm() must answer at once: decline, ask in the page, then repeat the same tap once accepted.
 window.confirm=text=>{
  if(accepted.has(text))return true
  const target=last
  ask(text,'Continue',()=>{accepted.add(text);asked=false;target?.click();if(!asked)accepted.clear()})
  return false
 }
 window.alert=text=>ask(text,'OK',null)
 $('hostNo').onclick=()=>{accepted.clear();box.close()}
 box.addEventListener('cancel',()=>accepted.clear())
 $('hostYes').onclick=()=>{const fn=yes;yes=null;box.close();fn?.()}
 window.shareApp=()=>{$('footNote').textContent='Use Share at the top of this page on claude.ai.'}

 // Guideline reader: the same 144 pages as images.
 const pages=144,view=document.createElement('dialog');view.id='cpgView';view.setAttribute('aria-label','Management of Dengue in Adults, 4th edition')
 view.innerHTML='<div class="cpgBar"><button type="button" id="cpgPrev" aria-label="Previous page">‹</button><label><span class="cpgWord">Page</span><input id="cpgNo" aria-label="Guideline page" type="number" inputmode="numeric" min="1" max="'+pages+'"></label><span>of '+pages+'</span><button type="button" id="cpgNext" aria-label="Next page">›</button><button type="button" id="cpgZoom" aria-pressed="false">Zoom</button><button type="button" id="cpgDone">Done</button></div><div id="cpgScroll" tabindex="0"><img id="cpgPage" alt=""><p id="cpgFail" role="status" hidden>This page did not load. Check the connection and try again.</p></div>'
 document.body.append(view)
 let at=1
 const src=p=>'cpg/p'+String(p).padStart(3,'0')+'.webp'
 function page(p){
  at=Math.min(pages,Math.max(1,Math.round(+p)||at));$('cpgNo').value=at;$('cpgFail').hidden=true
  $('cpgPage').src=src(at);$('cpgPage').alt='Guideline PDF page '+at;$('cpgScroll').scrollTo(0,0)
  $('cpgPrev').disabled=at===1;$('cpgNext').disabled=at===pages
  if(at<pages)new Image().src=src(at+1)
 }
 $('cpgPage').onerror=()=>{$('cpgFail').hidden=false}
 $('cpgPrev').onclick=()=>page(at-1);$('cpgNext').onclick=()=>page(at+1);$('cpgNo').onchange=e=>page(e.target.value)
 $('cpgDone').onclick=()=>view.close()
 $('cpgZoom').onclick=e=>e.currentTarget.setAttribute('aria-pressed',view.classList.toggle('zoom'))
 view.addEventListener('keydown',e=>{if(e.target.id==='cpgNo')return;if(e.key==='ArrowRight')page(at+1);if(e.key==='ArrowLeft')page(at-1)})
 window.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href*="cpg-2026.pdf"]');if(!a)return
  e.preventDefault();e.stopImmediatePropagation();if(!view.open)view.showModal();page(+(/page=(\d+)/.exec(a.getAttribute('href'))?.[1]||1))
 },true)
 const css=document.createElement('style')
 css.textContent='#hostAsk{width:min(92vw,420px);border-radius:12px;padding:20px;margin:auto;font-size:17px}#hostAsk .row{margin:18px 0 0}#hostAsk button{flex:1}#cpgView{position:fixed;inset:0;width:100%;height:100dvh;max-width:none;max-height:none;margin:0;background:#3b3438}#cpgView[open]{display:flex;flex-direction:column}.cpgBar{display:flex;align-items:center;gap:8px;padding:calc(6px + env(safe-area-inset-top)) 10px 6px;background:var(--burgundy);color:#fff;font-size:15px}.cpgBar button{background:transparent;border:0;color:#fff;padding:8px 10px;min-width:44px}.cpgBar button:disabled{background:transparent!important;color:#ffffff70!important}.cpgBar button[aria-pressed=true]{background:#fff;color:var(--burgundy)}.cpgBar button:not(:disabled):hover{background:#ffffff24}.cpgBar *{white-space:nowrap;flex:none}.cpgBar label{display:flex;align-items:center;gap:6px;color:#fff;font-weight:500}.cpgBar input{width:62px!important;margin:0!important;color:var(--ink);min-height:44px!important;padding:6px!important}.cpgBar #cpgDone{margin-left:auto}#cpgScroll{flex:1;overflow:auto;text-align:center}#cpgPage{display:block;margin:0 auto;width:min(100%,900px);background:#fff}.zoom #cpgPage{width:max(1300px,120%);max-width:none}#cpgFail{color:#fff;padding:24px}#pdfOfflineBtn44,#sourcesApp a[download],#sourcesApp a[download]~p:not(#pdfOfflineStatus44){display:none!important}@media(max-width:479px){.cpgBar{gap:2px;padding-inline:4px}.cpgWord{display:none}}'
 document.head.append(css)
 window.pdfCacheStatus44=()=>{$('pdfOfflineStatus44').textContent='This copy needs a connection. Offline use is available on the GitHub version.'}
 window.pdfCacheStatus44();$('offline')&&($('offline').textContent='Online copy. ')
})()
