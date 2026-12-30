// The version card in More. It looks for a new version, and changes to it only after the user taps Update now and then agrees.
// Presentation and app updates only. No clinical content. Nothing is sent anywhere: the check asks this site for its own files.
const appUpdate=(()=>{
 let state='idle',asked=false,busy=false
 const sw=navigator.serviceWorker,here=()=>document.querySelector('.build33')?.textContent.match(/v[\d.]+/)?.[0]||''
 const say={idle:['Version','Not checked yet'],busy:['Checking…',''],none:['Up to date',''],loading:['Downloading the new version…',''],offline:['You are offline','Connect, then check'],failed:['Could not check','Try again'],ready:['Update ready',''],going:['Updating…','The app will restart'],stuck:['Close the app completely','Then open it again to finish']}
 function draw(){
  const box=document.getElementById('upCard');if(!box)return
  // The copy on claude.ai has no offline version to change, so it shows its version only.
  if(!sw||!document.querySelector('script[src^="offline.js"]')){box.className='upCard';box.innerHTML='<p role="status"><b>Version '+here().slice(1)+'</b></p>';return}
  box.className='upCard'+(state==='ready'?' ready':'')+(asked?' asking':'')
  if(asked){box.innerHTML='<p role="status"><b>Update now?</b><small>The app restarts and this patient’s answers are cleared. Weight, height and conditions stay for 24 hours.</small></p><button type="button" class="yes" onclick="appUpdate.go()">Restart and update</button><button type="button" class="wait" onclick="appUpdate.later()">Later</button>';return}
  const [head,sub]=say[state]
  box.innerHTML='<p role="status"><b>'+(state==='idle'?'Version '+here().slice(1):head)+'</b><small>'+(state==='ready'?'You have '+here():sub||(state==='none'?'Version '+here().slice(1):''))+'</small></p>'+
   (state==='ready'?'<button type="button" class="yes" onclick="appUpdate.ask()">Update now</button>':/busy|loading|going|stuck/.test(state)?'':'<button type="button" onclick="appUpdate.check()">Check</button>')
 }
 const set=s=>{state=s;draw()}
 // Another window of the app may have agreed to the update. This one is left as it is, and only offers it.
 let moved=false;sw?.addEventListener('controllerchange',()=>{moved=true})
 const waiting=r=>r.waiting||moved||(sw.controller&&r.active&&sw.controller!==r.active)
 async function check(){
  if(busy||!sw||state==='going')return
  if(asked)return
  busy=true
  try{
   const r=await sw.getRegistration();if(!r)throw Error()
   if(waiting(r)){set('ready');return}
   if(!navigator.onLine){set('offline');return}
   set('busy');await r.update()
   const w=r.installing
   if(w){set('loading');await new Promise(done=>{const f=()=>{if(w.state!=='installing')done()};w.addEventListener('statechange',f);f()})}
   // The very first save of the app is not an update.
   set(w&&w.state==='redundant'?'failed':waiting(r)?'ready':'none')
  }catch{set(navigator.onLine?'failed':'offline')}finally{busy=false}
 }
 // A dot on More, on every page, once a new version is saved and waiting. It never opens anything or changes the version.
 const dot=r=>document.documentElement.classList.toggle('upReady',!!(r&&waiting(r)))
 let looked=Date.now()
 if(sw&&document.querySelector('script[src^="offline.js"]'))sw.ready.then(r=>{
  dot(r)
  r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state!=='installing')dot(r)})})
  sw.addEventListener('controllerchange',()=>dot(r))
  // An app left open for days looks again when it is brought back, at most once an hour.
  document.addEventListener('visibilitychange',()=>{if(document.hidden||!navigator.onLine||state==='going'||Date.now()-looked<36e5)return;looked=Date.now();r.update().catch(()=>{})})
 }).catch(()=>{})
 // Later sits where Update now was, and a second tap within a second does nothing, so a double tap cannot clear a patient.
 function ask(){asked=Date.now();draw();document.querySelector('#upCard .wait')?.focus({preventScroll:true})}
 function later(){if(Date.now()-asked<1000)return;asked=false;draw()}
 async function go(){
  if(!asked||Date.now()-asked<1000)return
  asked=false;set('going')
  const r=await sw.getRegistration().catch(()=>null)
  if(!r){set('failed');return}
  let gone=false
  const restart=()=>{if(gone)return;gone=true;exits.leave();location.reload()}
  if(!r.waiting){waiting(r)?restart():set('none');return}
  sw.addEventListener('controllerchange',restart,{once:true})
  r.waiting.postMessage('dengue-update-confirmed')
  // A version that does not know this message stays as it is: closing the app still finishes the update.
  setTimeout(()=>{if(!gone){sw.removeEventListener('controllerchange',restart);set('stuck')}},8000)
 }
 // Opening More looks by itself. It never changes the version by itself.
 const open=()=>{asked=false;draw();check()}
 return {open,check,ask,later,go}
})()
