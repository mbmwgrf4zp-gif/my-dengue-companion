// Chest X-ray: tap what you see (owner's decision, 26 Dec 2026). The CPG says when to do one (p. 36) and what makes the lungs fail (p. 64).
// The films are real, openly licensed pictures from Wikimedia Commons. None shows a dengue patient, and every page says so.
// Nothing is stored; New patient clears it. The small brain MRI card for the brain guide is also here.
const cxr=(()=>{
 Object.assign(evidence,{
  vCxr:['pp. 36, 64','Not routine in uncomplicated dengue. Do one in respiratory distress, to look for pleural effusion from plasma leakage and to exclude pneumonia or cardiogenic pulmonary oedema. In severe dengue, breathing can fail from pleural effusion, pulmonary oedema from fluid overload, or ARDS.'],
  vCxrHow:['ICU practice','How to read the film, what can look the same and the common traps are the app’s own bedside tips. The CPG does not teach X-ray reading and has no X-ray pictures.','ICU'],
  vMri:['p. 63','In dengue encephalitis, MRI may be normal, show brain swelling that is not specific, or show the classic double doughnut sign. Do a lumbar puncture if there is no contraindication.']})
 const commons='https://commons.wikimedia.org/wiki/File:',H='James Heilman, MD',M='Mikael Häggström, MD'
 // [name, small print, film, what the film shows, look for, meaning, careful, credit]
 const F={
  fl:['White at the base','Pleural fluid','cxr-effusion.webp','Large effusion on the patient’s right','White at the bottom of the chest. The sharp corner beside the diaphragm is gone, and the upper edge curves up at the side.','Plasma is leaking into the chest.','Lying flat, the fluid spreads behind the lung and only looks like a grey haze. Small effusions can be missed, so scan the chest too.',[H,'CC BY-SA 3.0','Effusion.png','https://creativecommons.org/licenses/by-sa/3.0/']],
  ov:['White from the middle, both sides','Wet lungs','cxr-overload.webp','Wet lungs with small effusions. The circle marks wet lung, the arrow marks fluid','White haze spreading out from the middle on both sides. The heart often looks big. There may be fluid at the bases.','Too much fluid, or cardiac dysfunction.','A film taken from the front, sitting or lying, makes any heart look bigger. Scan the heart to tell overload from a weak pump.',[H,'CC BY-SA 3.0','PulmEdema.PNG','https://creativecommons.org/licenses/by-sa/3.0/']],
  pn:['One white patch','Pneumonia?','cxr-pneumonia.webp','Pneumonia in the right middle lobe. The arrow marks it','One patch, on one side, often with dark air tubes running through it.','Think of infection on top of dengue.','With low platelets, blood in the lung can look the same. Ask about coughing blood.',[M,'CC0','X-ray_of_lobar_pneumonia.jpg','https://creativecommons.org/publicdomain/zero/1.0/']],
  ar:['Patchy white all over','ARDS?','cxr-ards.webp','Severe ARDS on a ventilator. The lines and tubes are not the finding','Patchy white through both lungs, out to the edges. The heart is often a normal size.','The lungs are inflamed and stiff. Think of ARDS.','Overload can look the same, and both can be present. Scan the heart, the lungs and the IVC.',[H,'CC BY-SA 4.0','ARDSSevere.png','https://creativecommons.org/licenses/by-sa/4.0/']],
  ok:['Looks clear','No white areas','cxr-normal.webp','Normal chest. Dx is right, Sin is left','Dark lungs to the edges, sharp corners at both bases, and a heart less than half the width of the chest.','No large effusion, wet lung or patch.','It does not rule out a leak. Ultrasound can show one earlier.',[M,'CC0','Normal_posteroanterior_(PA)_chest_radiograph_(X-ray).jpg','https://creativecommons.org/publicdomain/zero/1.0/']]}
 const own=new Set(),has=k=>own.has(k),box=()=>$('cxPanel')
 const links={scan:['Bedside ultrasound','pocus.open()',1],shock:['Treat shock',"journey.open('shock')",1],bleed:['Suspected bleeding','shell33.start(4)',1],icu:['Need ICU?',"journey.open('icu')",1],wet:['Fluid accumulation','roundsGuide.show(8)'],air:['Respiratory support','roundsGuide.show(5)'],lact:['Lactate change','tool(6);openTab(6,true,1)',1]}
 // [colour, headline, one line to act on, more, links]. The most urgent finding answers first.
 function answer(){
  const h=has
  if(h('ar'))return ['bad','Think of ARDS','Call ICU now.',['Check oxygen need and breathing effort.','Overload can look the same. Scan the heart, lungs and IVC.','More fluid may harm. Ask before the next bolus.',...(h('pn')?['Look for infection too.']:[])],['icu','air','scan']]
  if(h('ov'))return ['bad',h('fl')?'Wet lungs, with pleural fluid':'Wet lungs','More fluid may harm. Call your senior now.',['<b>Perfusion good:</b> reduce or stop IV fluid.','<b>Perfusion poor:</b> call ICU before the next bolus.','Scan the heart: overload and a weak pump look the same.',...(h('pn')?['Look for infection too.']:[])],['scan','icu','wet','air']]
  if(h('pn'))return ['watch',h('fl')?'Think of pneumonia, with pleural fluid':'Think of pneumonia','Look for infection. Check oxygen need now.',['Cultures, then antibiotics by the local guide.','Low platelets or coughing blood: it may be bleeding in the lung.',...(h('fl')?['The fluid may be the dengue leak or the infection.']:[])],['air','scan']]
  if(h('fl'))return ['watch','Plasma is leaking','Check perfusion and HCT now.',['The blood vessels can still be empty.','<b>HCT falling:</b> look for bleeding.','<b>Breathless:</b> call your senior. Check both sides with ultrasound.'],['shock','bleed','scan']]
  if(h('ok'))return ['info','Nothing seen','A clear X-ray does not rule out a leak.',['Go by perfusion, HCT and breathing.','Ultrasound can show a leak earlier.','<b>Still breathing fast:</b> check a blood gas and lactate.'],['scan','lact']]
  return null}
 const big='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5"/></svg>'
 const tile=k=>{const f=F[k],on=has(k);return '<div class="usTile'+(on?' on':'')+'"><button type="button" class="usPick" data-cx="'+k+'" aria-pressed="'+on+'" onclick="cxr.tap(\''+k+'\')"><span class="usPic"><img src="'+f[2]+'" alt=""></span><b>'+f[0]+'</b><small>'+f[1]+'</small></button><button type="button" class="usZoom" aria-label="Look closer: '+f[0]+'" onclick="cxr.look(\''+k+'\')">'+big+'</button></div>'}
 const credit=k=>{const [who,lic,file,url]=F[k][7];return '<a href="'+commons+encodeURI(file)+'" target="_blank" rel="noopener">'+who+'</a>, <a href="'+url+'" target="_blank" rel="noopener">'+lic+'</a>'}
 const bar=t=>'<div class="medNav">'+backButton('cxr.back()')+'<strong tabindex="-1">'+t+'</strong><i></i></div>'
 let at='',top=0,open_=false
 function verdictHtml(){
  const a=answer();if(!a)return ''
  const [c,t,line,more,go_]=a
  return '<div class="usAnswer" data-vd="'+c+'"><b>'+t+'</b><span>'+line+'</span><details'+(open_?' open':'')+' ontoggle="cxr.keep(this.open)"><summary>What to do</summary><ul>'+more.map(x=>'<li>'+x+'</li>').join('')+'</ul><div class="usGo">'+go_.map(k=>'<button type="button" onclick="cxr.go(\''+k+'\')">'+links[k][0]+'</button>').join('')+'</div></details></div>'}
 function draw(focus){
  at='';const d=box(),y=d.scrollTop,h0=d.querySelector('.usAnswer')?.offsetHeight||0
  d.innerHTML=bar('Chest X-ray')+'<div class="usTop" aria-live="polite">'+verdictHtml()+'</div><div class="usBody"><h2>What do you see?</h2><p class="usLead">Tap all that match. Do one when the patient is breathless, not as routine.</p><div class="usGrid cxGrid">'+['fl','ov','pn','ar'].map(tile).join('')+'</div><div class="usWide cxClear">'+tile('ok')+'</div>'+
   (own.size?'<button type="button" class="usClear" onclick="cxr.clear()">Clear all</button>':'')+
   '<p class="usNote">Real X-rays, not dengue patients. Tap the magnifier for the source.</p>'+badge('vCxr')+'</div>'
  srcLine.run() // the source line is part of the height, so it is there before the scroll is put back
  if(focus!==undefined){
   const h1=d.querySelector('.usAnswer')?.offsetHeight||0;d.scrollTop=y+(y>40?h1-h0:0)
   d.querySelector('[data-cx="'+focus+'"]')?.focus({preventScroll:true})}}
 function tap(k){if(has(k))own.delete(k);else{if(k==='ok')own.clear();else own.delete('ok');own.add(k)}draw(k)}
 function look(k){
  const f=F[k],d=box();top=d.scrollTop;at=k
  const fig=(j,cap)=>'<figure><img src="'+F[j][2]+'" alt="Chest X-ray. '+F[j][3]+'."><figcaption>'+cap+'</figcaption></figure>'
  d.innerHTML=bar(k==='ok'?'Normal X-ray':f[1].replace('?',''))+'<div class="usBody usLook"><div class="cxFilms'+(k==='ok'?' one':'')+'">'+fig(k,f[3]+'.')+(k==='ok'?'':fig('ok','Normal, to compare.'))+'</div><dl><div><dt>Look for</dt><dd>'+f[4]+'</dd></div><div><dt>Means</dt><dd>'+f[5]+'</dd></div><div class="trap"><dt>Careful</dt><dd>'+f[6]+'</dd></div></dl><button type="button" class="primary usSee" onclick="cxr.see(\''+k+'\')">'+(has(k)?'Remove this finding':'I see this')+'</button><p class="usNote">Real X-rays, not dengue patients, cropped for this app. '+credit(k)+(k==='ok'?'':'. Normal film: '+credit('ok'))+'. From Wikimedia Commons.</p>'+badge('vCxrHow',true)+'</div>'
  d.scrollTop=0;d.querySelector('strong').focus({preventScroll:true})}
 const see=k=>{tap(k);box().scrollTop=0}
 function back(){if(at){const k=at;draw();box().scrollTop=top;box().querySelector('[data-cx="'+k+'"]')?.focus({preventScroll:true})}else box().close()}
 function clear(){own.clear();draw();box().scrollTop=0;box().querySelector('strong').focus({preventScroll:true})}
 function open(){const d=box();open_=false;draw();if(!d.open)d.showModal();d.scrollTop=0}
 function go(k){const [,fn,leave]=links[k];if(leave)steadyBar.leave();new Function(fn)()}
 box().addEventListener('close',()=>{if(!box().open)at=''})
 // Brain MRI, for the brain guide. The drawing shows the rings in the two thalami; it is not a patient.
 const rings=x=>'<ellipse cx="'+x+'" cy="74" rx="17" ry="20" fill="#dfe6ef"/><ellipse cx="'+x+'" cy="74" rx="12" ry="15" fill="#4b5668"/><ellipse cx="'+x+'" cy="74" rx="7" ry="9.500" fill="#c3ccd8"/><ellipse cx="'+x+'" cy="74" rx="3.200" ry="4.600" fill="#232c3a"/>'
 const brain='<svg viewBox="0 0 150 150" role="img" aria-label="Drawing of a brain slice with a ring inside a ring on both sides, near the middle"><rect width="150" height="150" fill="#05070b"/><path d="M75 8C38 8 20 40 20 76s22 66 55 66 55-30 55-66S112 8 75 8z" fill="#c9d1dc"/><path d="M75 14C43 14 26 43 26 76s20 60 49 60 49-27 49-60S107 14 75 14z" fill="#626e81"/><path d="M75 14v36M75 102v34M38 40q10 6 8 18M112 40q-10 6-8 18M32 78q10 0 14 9M118 78q-10 0-14 9M46 118q8-6 7-14M104 118q-8-6-7-14" stroke="#2b3444" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M70 36q-9 8-11 18 8-1 13-9zM80 36q9 8 11 18-8-1-13-9z" fill="#121925"/>'+rings(55)+rings(95)+'</svg>'
 const mri=()=>'<div class="mriCard"><h3>Brain MRI in dengue</h3><div>'+brain+'<ul><li><b>Can be normal.</b> That does not rule out encephalitis.</li><li><b>Brain swelling,</b> not specific.</li><li><b>Double doughnut:</b> a ring inside a ring, on both sides.</li></ul></div><p>Bleeding comes first: image the brain urgently for a new focal sign or persistent drowsiness.</p><small>Drawing, not a patient. </small>'+badge('vMri')+'</div>'
 return {at:()=>at,open,tap,look,see,back,clear,go,answer,has,mri,keep:x=>{open_=x}}
})()
