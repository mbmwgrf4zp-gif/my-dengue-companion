// Bedside ultrasound: tap what you see (owner's decision, 26 Dec 2026). The findings are those of CPG Appendix 8, with tamponade from Algorithm 4.
// Moving pictures are drawn by tools/echo-clips.py. They are animations, never a patient, and are always labelled so.
// Findings the ICU assessment also asks about use the same values, so both pages agree. Nothing is stored; New patient clears it.
const pocus=(()=>{
 Object.assign(evidence,{
  vPocus:['Appendix 8, p. 109 · pp. 24, 36–37, 52','Findings by phase. Signs can coexist and overlap, so use clinical judgement and repeat the scan. Ultrasound adds to the clinical picture and is done by trained staff. It has no proven cut-offs that predict outcome.'],
  vPocusHow:['ICU practice','Where to put the probe, what to look for and the common traps are the app’s own bedside tips. The CPG does not teach scanning.','ICU']})
 // [name, small print, moving picture, compare with, CPG pictures, where, look for, meaning, trap]
 const F={
  gb:['Thick gallbladder','Wall over 3 mm','','',['gb1','gb2','gb3'],'Right upper belly, just under the ribs.','A dark bag with a thick, striped wall. Measure the wall nearest the probe. Over 3 mm is thick.','Plasma is leaking. It can show early.','It does not mean cholecystitis by itself.'],
  pl:['Pleural fluid','','','',['pl'],'Low on the side of the chest, probe marker to the head. Do both sides.','A black space above the diaphragm, with lung moving in it.','Plasma is leaking.','Fluid in the chest does not mean the blood vessels are full.'],
  as:['Ascites','','','',['as'],'Right side between liver and kidney, then the left side, then above the bladder.','Black fluid around the liver or bowel.','Plasma is leaking. If HCT is falling, think of bleeding.','Fluid in the belly does not mean the blood vessels are full.'],
  flat:['Flat IVC','Under 1.5 cm','flat','full',['ivcs'],'Just below the breastbone, probe marker to the head. Follow the vein into the heart.','A narrow vein that almost closes with a breath. Under 1.5 cm.','The patient may be dry.','Not reliable alone, on a ventilator, or with a tight belly.'],
  fat:['Full IVC','Hardly varies','full','flat',['ivcw'],'Just below the breastbone, probe marker to the head. Follow the vein into the heart.','A wide vein that hardly changes with breathing.','Full, or the heart is struggling. In recovery, leaked fluid is coming back.','Not reliable alone. Check the heart and the lungs.'],
  bl:['B-lines','Wet lungs','wet','dry',['bl'],'Front and sides of the chest, both lungs.','Bright lines from the lung surface to the bottom of the screen. They move with each breath. Several in one view, on both sides.','Fluid in the lungs. In recovery, think overload.','One or two lines can be normal.'],
  hy:['Small, strong heart','Walls almost touch','strong','normal',[],'Below the left nipple, where you feel the heartbeat. All four chambers in view.','Small chambers. The walls almost touch with every beat.','Often dry or leaking.','Adrenaline and other drugs can also make it look like this.'],
  we:['Weak heart','Walls barely move','weak','normal',[],'Below the left nipple, where you feel the heartbeat. All four chambers in view.','The walls barely move in or thicken. The chambers may look large.','The pump is weak. Think myocarditis.','A normal troponin or ECG does not rule it out.'],
  vt:['Low VTI','Low flow','','',['vti'],'From the same place as the heart view, tilt up to see the aortic valve. Pulsed Doppler just below it.','Short waves. Compare with this patient’s earlier scan.','Little blood leaves the heart with each beat. Find out why: empty, weak or blocked.','A poor angle makes it look low. The CPG gives no number for low.'],
  ta:['Fluid around the heart, in shock','Possible tamponade','tamponade','normal',[],'Just below the breastbone, or where you feel the heartbeat.','A black ring around the heart. The right side caves in between beats.','The heart cannot fill. This is an emergency.','A small ring in a stable patient can be part of the leak. With shock, treat it as tamponade until proven otherwise.']}
 const groups=[['Leaking',['gb','pl','as']],['Empty or full',['flat','fat','bl']],['Heart',['hy','we','vt']]]
 // Shared with the ICU assessment: [field, value]. The rest are kept here only.
 const shared={bl:['lines','1'],pl:['pleura','1'],as:['asc','1'],hy:['lv','1'],we:['lv','3'],ta:['eff','3']},own=new Set(),rival={flat:'fat',fat:'flat',hy:'we',we:'hy'}
 const box=()=>$('usPanel'),has=k=>shared[k]?String(v[shared[k][0]]||'')===shared[k][1]:own.has(k)
 function set(k,on){if(shared[k])v[shared[k][0]]=on?shared[k][1]:has(k)?'':v[shared[k][0]];else on?own.add(k):own.delete(k)}
 function tap(k){const on=!has(k);set(k,on);if(on&&rival[k])set(rival[k],false);draw(k)}
 const links={shock:['Treat shock',"journey.open('shock')",1],bleed:['Suspected bleeding','shell33.start(4)',1],fluid:['Further fluid?','shell33.start(6)',1],wet:['Fluid accumulation','roundsGuide.show(8)'],heart:['Myocarditis','roundsGuide.show(7)'],icu:['Need ICU?',"journey.open('icu')",1]}
 // [colour, headline, one line to act on, more, links]
 function answer(){
  const h=has,leak=h('gb')||h('pl')||h('as'),dry=h('flat')||h('hy')
  if(h('ta'))return ['bad','Possible tamponade','Get expert help now. Do not wait for more tests.',['Urgent expert assessment for pericardiocentesis.','Call ICU and your senior together.'],['icu','shock']]
  if(h('bl')){
   const t=h('we')?'Weak heart, wet lungs':leak?'Leaking, and the lungs are wet':'Wet lungs'
   return ['bad',t,'More fluid may harm. Call your senior now.',['<b>Perfusion good:</b> reduce or stop IV fluid.','<b>Perfusion poor:</b> call ICU before the next bolus.',...(h('we')?['Ask ICU about inotropes.']:[]),'Check oxygen need and breathing effort.'],h('we')?['icu','wet','heart']:['icu','wet']]}
  if(h('we'))return ['bad','Weak heart','No blind boluses. Call ICU.',['Small, checked steps only. Look at perfusion and lungs after each one.','Ask ICU about inotropes. Do an ECG.',...(leak?['Plasma is leaking too, so fluid is a careful balance.']:[])],['icu','heart']]
  if(leak&&h('fat'))return ['watch','Leaking, but the IVC is full','Check the heart and the lungs before more fluid.',['In recovery, leaked fluid comes back. Reduce or stop IV fluid if perfusion is good.','If perfusion is poor, the pump may be the problem.'],['wet','fluid']]
  if(leak&&dry)return ['watch','Leaking, and looks empty','Check perfusion now.',['<b>Perfusion poor:</b> treat shock.','<b>Perfusion good:</b> keep to the fluid plan and scan again.','<b>HCT falling:</b> look for bleeding.'],['shock','bleed']]
  if(leak)return ['watch','Plasma is leaking','Check perfusion and HCT now.',['The blood vessels can still be empty.','Watch closely: this is how shock starts.','<b>HCT falling:</b> look for bleeding.'],['shock','bleed']]
  if(h('fat'))return ['watch','IVC is full','Check the heart and the lungs before more fluid.',['In recovery, reduce or stop IV fluid if perfusion is good.','The IVC alone does not decide fluid.'],['wet','fluid']]
  if(dry)return ['info',h('flat')&&h('hy')?'Looks empty':'May be dry','Check perfusion. This alone is not a reason to give fluid.',['<b>Perfusion poor:</b> treat shock.','<b>Perfusion good:</b> oral fluid if tolerated, and scan again.','Look for a leak: gallbladder, chest, belly.'],['shock']]
  if(h('vt'))return ['watch','Low flow','Find out why: empty, weak or blocked.',['Look at the IVC, the heart muscle and around the heart.','Check perfusion now.'],['shock']]
  return null}
 // What has not been looked at yet, so nobody stops at the first finding.
 const next=()=>{const h=has,l=[!(h('gb')||h('pl')||h('as'))&&'gallbladder, chest and belly',!(h('flat')||h('fat'))&&'IVC',!h('bl')&&'lungs',!(h('hy')||h('we'))&&'heart'].filter(Boolean);return l.length&&l.length<4?'Not marked yet: '+l.join(', ')+'.':''}
 const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
 const film=(k,label)=>'<canvas class="usFilm" data-film="'+k+'" width="280" height="280" role="img" aria-label="'+label+'"></canvas>'
 const cpg=k=>'<img src="cpg-us-'+k+'.webp" alt="">'
 const says={strong:'Animation: small heart, walls almost touching',weak:'Animation: large heart, walls barely moving',normal:'Animation: normal heartbeat',tamponade:'Animation: black fluid around the heart, right side caving in',flat:'Animation: narrow vein nearly closing with a breath',full:'Animation: wide vein, hardly changing',wet:'Animation: bright lines moving with the breath',dry:'Animation: normal lung, no bright lines'}
 const tile=k=>{const f=F[k],on=has(k);return '<div class="usTile'+(on?' on':'')+'"><button type="button" class="usPick" data-us="'+k+'" aria-pressed="'+on+'" onclick="pocus.tap(\''+k+'\')"><span class="usPic">'+(f[4].length?cpg(f[4].at(-1)):film(f[2],''))+'</span><b>'+f[0]+'</b>'+(f[1]?'<small>'+f[1]+'</small>':'')+'</button><button type="button" class="usZoom" aria-label="Look closer: '+f[0]+'" onclick="pocus.look(\''+k+'\')"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5"/></svg></button></div>'}
 let at='',top=0,open_=false
 const bar=t=>'<div class="medNav">'+backButton('pocus.back()')+'<strong tabindex="-1">'+t+'</strong><i></i></div>'
 function verdictHtml(){
  const a=answer();if(!a)return ''
  const [c,t,line,more,go]=a,n=next()
  return '<div class="usAnswer" data-vd="'+c+'"><b>'+t+'</b><span>'+line+'</span><details'+(open_?' open':'')+' ontoggle="pocus.keep(this.open)"><summary>What to do</summary><ul>'+more.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+(n?'<p>'+n+'</p>':'')+'<div class="usGo">'+go.map(k=>'<button type="button" onclick="pocus.go(\''+k+'\')">'+links[k][0]+'</button>').join('')+'</div></details></div>'}
 function draw(focus){
  at='';const d=box(),y=d.scrollTop,h0=d.querySelector('.usAnswer')?.offsetHeight||0
  d.innerHTML=bar('Bedside ultrasound')+'<div class="usTop" aria-live="polite">'+verdictHtml()+'</div><div class="usBody"><h2>What do you see?</h2><p class="usLead">Tap all that match. Leave the rest.</p>'+
   groups.map(([t,ks])=>'<h3>'+t+'</h3><div class="usGrid">'+ks.map(tile).join('')+'</div>').join('')+
   '<h3>Emergency</h3><div class="usWide">'+tile('ta')+'</div>'+
   (Object.keys(F).some(has)?'<button type="button" class="usClear" onclick="pocus.clear()">Clear all</button>':'')+
   '<p class="usNote">Scans add to the bedside, they do not replace it. Repeat them. Hearts are animations, not a patient.</p>'+badge('vPocus')+'</div>'
  if(focus!==undefined){
   // Keep the tapped picture under the finger when the answer appears above it.
   const h1=d.querySelector('.usAnswer')?.offsetHeight||0;d.scrollTop=y+(y>40?h1-h0:0)
   d.querySelector('[data-us="'+focus+'"]')?.focus({preventScroll:true})}
  play()}
 function look(k){
  const f=F[k],d=box();top=d.scrollTop;at=k
  const two=f[2]?'<div class="usPair"><figure>'+film(f[2],says[f[2]])+'<figcaption>'+f[0]+'</figcaption></figure><figure>'+film(f[3],says[f[3]])+'<figcaption>'+({normal:'Normal',dry:'Normal lung',full:'Full IVC',flat:'Flat IVC'})[f[3]]+'</figcaption></figure></div><p class="usNote">Animation made for this app. Not a patient.</p>'+(still()?'<button type="button" class="usPlay" onclick="pocus.run(this)">Play</button>':''):''
  const pics=f[4].length?'<div class="usCpg'+(k==='gb'?' real':'')+'">'+f[4].map(cpg).join('')+'</div><p class="usNote">'+(k==='gb'?'Two real scans, CPG Figure 10, p. 24, and the drawing in Appendix 8, p. 109.':'CPG drawing, Appendix 8, p. 109.')+'</p>':''
  d.innerHTML=bar(f[0])+'<div class="usBody usLook">'+two+pics+'<dl><div><dt>Look for</dt><dd>'+f[6]+'</dd></div><div><dt>Means</dt><dd>'+f[7]+'</dd></div><div class="trap"><dt>Careful</dt><dd>'+f[8]+'</dd></div><div><dt>Put the probe</dt><dd>'+f[5]+'</dd></div></dl><button type="button" class="primary usSee" onclick="pocus.see(\''+k+'\')">'+(has(k)?'Remove this finding':'I see this')+'</button>'+badge('vPocusHow',true)+'</div>'
  d.scrollTop=0;d.querySelector('strong').focus({preventScroll:true});play()}
 const see=k=>{tap(k);box().scrollTop=0}
 function back(){if(at){const k=at;draw();box().scrollTop=top;box().querySelector('[data-us="'+k+'"]')?.focus({preventScroll:true})}else box().close()}
 function clear(){for(const k in F)set(k,false);draw();box().scrollTop=0;box().querySelector('strong').focus({preventScroll:true})}
 function open(){const d=box();open_=false;draw();if(!d.open)d.showModal();d.scrollTop=0;play()}
 // Leaves for a page; a guide opens on top and Back returns here.
 function go(k){const [,fn,leave]=links[k];if(leave)steadyBar.leave();new Function(fn)()}
 // ---- moving pictures ---- [columns, frames, length of one loop in ms, frame shown when still]
 const reel={normal:[5,20,820,0],strong:[5,20,520,7],weak:[5,20,600,0],tamponade:[5,20,560,11],flat:[8,32,3800,14],full:[8,32,3800,0],wet:[8,32,3800,0],dry:[8,32,3800,0]},sheet={},file={normal:'echo-normal.webp',strong:'echo-strong.webp',weak:'echo-weak.webp',tamponade:'echo-tamponade.webp',flat:'echo-flat.webp',full:'echo-full.webp',wet:'echo-wet.webp',dry:'echo-dry.webp'}
 let raf=0,moving=false
 const pic=k=>sheet[k]||=Object.assign(new Image(),{src:file[k],onload:()=>play()})
 function paint(c,t,go){
  const k=c.dataset.film,[cols,n,ms,rest]=reel[k],im=pic(k);if(!im.complete||!im.naturalWidth)return
  const i=go?Math.floor(t/ms*n)%n:rest;if(c.dataset.i===String(i))return
  c.dataset.i=i;c.getContext('2d').drawImage(im,i%cols*280,Math.floor(i/cols)*280,280,280,0,0,280,280)}
 function step(t){
  raf=0;const d=box(),go=moving||!still(),all=d.querySelectorAll('.usFilm');if(!d.open||!all.length){moving=false;return}
  for(const c of all)paint(c,t,go)
  if(go&&!document.hidden)raf=requestAnimationFrame(step)}
 function play(){if(!raf)raf=requestAnimationFrame(step)}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)play()})
 function run(b){moving=!moving;b.textContent=moving?'Stop':'Play';play()}
 box().addEventListener('close',()=>{at='';moving=false})
 // The Echo button in ICU measures opens this page.
 document.addEventListener('click',e=>{const b=e.target.closest?.('#shortCard .qtTabs button');if(b&&tab===6&&b.textContent.trim()==='Echo'){e.stopPropagation();e.preventDefault();open()}},true)
 return {open,tap,look,see,back,clear,go,run,answer,has,keep:x=>{open_=x}}
})()
