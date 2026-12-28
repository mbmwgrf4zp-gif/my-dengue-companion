// Bleeding: what is missing? Two tabs (owner's decision, 27 Dec 2026). Ordinary blood tests open first, because most hospitals have no ROTEM or TEG.
// The product rules are the CPG's (pp. 55-58). The traces are drawings, and the normal ranges are labelled Not in the CPG. Nothing is stored.
const clot=(()=>{
 Object.assign(evidence,{
  vClot:['pp. 56–57','For significant bleeding only. Fibrinogen under 100 mg/dL: give cryoprecipitate. Fibrinogen 100 mg/dL or more and PT or aPTT over 1.5 times normal: consider FFP. Consider platelets for significant bleeding. Do not correct a number alone.'],
  vClotHow:['pp. 55–56, with MOH patient blood management','The CPG allows ROTEM or TEG as an adjunct in selected patients with significant or refractory bleeding, not for routine use. It gives no trace patterns and no cut-offs. The patterns are adapted from the MOH Patient Blood Management consensus.','MOH'],
  vClotNorm:['Not in the CPG','Published normal ranges for ROTEM delta and TEG 5000 (kaolin): Volod and others, Journal of Clinical Medicine 2022;11(3):860, Table 1. Machines differ, and each laboratory must set its own.','ICU']})
 // One trace: how long it waits, how thick it gets, how fast, and when it melts.
 function trace(wait,mm,tau,melt,H,col,line){
  const W=300,mid=H/2,k=H/150,p=[]
  for(let t=wait;t<=60;t+=1){let a=mm*(1-Math.exp(-(t-wait)/tau));if(melt&&t>melt)a*=Math.max(.05,Math.exp(-(t-melt)/9));p.push([t*5,a*k])}
  const a=p.map(([x,y])=>x+' '+(mid-y).toFixed(1)),b=p.map(([x,y])=>x+' '+(mid+y).toFixed(1)).reverse()
  return '<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true" preserveAspectRatio="none"><path d="M0 '+mid+'H'+W+'" stroke="#7e8ba3"/><path d="M0 '+mid+'H'+wait*5+'" stroke="#ffd36b" stroke-width="5"/><path d="M'+a.join('L')+'L'+b.join('L')+'Z" fill="'+col+'" stroke="'+line+'" stroke-width="1.500"/></svg>'}
 const T={fib:[[3,30,7,0],[3,3.5,3,0]],late:[[13,58,7,0],[13,16,4,0]],plt:[[3,30,7,0],[3,16,3,0]],ly:[[3,52,5,17],[3,14,3,16]],ok:[[3,62,5,0],[3,16,3,0]]}
 const pair=(k,big)=>'<span class="clPair'+(big?' big':'')+'">'+(big?'<em>Whole clot</em>':'')+trace(...T[k][0],130,'#58b6ff','#a9d8ff')+(big?'<em>Fibrin only</em>':'')+trace(...T[k][1],64,'#ffa45c','#ffd0a8')+'</span>'
 const all=['EXTEM CT','42–74 s','R','4.6–9.1 min'],thick=['EXTEM MCF','49–71 mm','MA','50–70 mm'],fibn=['FIBTEM MCF','9–25 mm','Functional fibrinogen MA','15–32 mm'],melt=['ML','under 15%','LY30','0–7.5%']
 // [name, what is missing, drawing in words, look for, means, no machine, careful, normal ranges]
 const F={
  fib:['Both thin','Fibrinogen','Top trace thin, bottom trace almost flat','The bottom trace is almost flat. The top one is thin too, because fibrin is part of the clot.','Fibrinogen is short.','Send a fibrinogen level.','Platelets can be short at the same time. Check the count too.',[fibn]],
  late:['Starts late','Clotting factors','A long yellow line before both clots start','A long wait before the clot starts. It may still reach a normal thickness.','Clotting factors are short, or an anticoagulant is working.','Send PT and aPTT.','Ask about heparin, warfarin and DOACs before giving plasma.',[all]],
  plt:['Top thin, bottom normal','Platelets','Top trace thin, bottom trace normal','The whole clot is thin, but the fibrin part is normal.','Platelets are few or weak.','Send a platelet count.','The trace can look normal in a patient on aspirin or clopidogrel. Ask about them.',[thick,fibn]],
  ly:['Clot melts away','Clot breaking down','Both clots form, then shrink to a line','The clot forms, then thins to a line.','The clot is being broken down too fast (hyperfibrinolysis).','No routine blood test shows this clearly.','An early reading can look normal. Let the test run on.',[melt]],
  ok:['Looks normal','Clots early, stays thick','Top trace thick, bottom trace thin and steady, neither melts','A short wait, a thick top trace, a steady bottom trace, and no melting.','Clotting is not the main problem.','PT, aPTT, fibrinogen and platelets say the same.','A normal trace does not stop a bleeding vessel. Find the site.',[all,thick,fibn,melt]]}
 const own=new Set(),has=k=>own.has(k),box=()=>$('clPanel')
 let tab=0,at='',top=0,open_=false
 const links={cryo:['Cryoprecipitate dose','clot.dose(2)'],ffp:['FFP dose','clot.dose(1)'],plt:['Platelet dose','clot.dose(3)'],type:['Bleeding: type results','clot.type()'],bleed:['Suspected bleeding','steadyBar.leave();shell33.start(4)'],shock:['Treat shock',"steadyBar.leave();journey.open('shock')"]}
 function answer(){
  const h=has
  if(h('ly'))return ['bad','The clot is breaking down','Call haematology now.',['Keep replacing blood and treating shock.','Tranexamic acid has not been shown to improve bleeding in dengue (CPG p. 57). Decide with haematology.',...(h('fib')?['Fibrinogen is short too. Under 100 mg/dL: give cryoprecipitate. Still bleeding: give under 150, consider under 200 (not in the dengue CPG).']:[])],h('fib')?['cryo','shock','bleed']:['shock','bleed']]
  if(h('fib'))return ['watch','Fibrinogen is short','Check a level. Under 100 mg/dL: give cryoprecipitate.',['Only with significant bleeding.','Still bleeding: give under 150, consider under 200 (not in the dengue CPG).',...(h('late')?['Fix fibrinogen first, then recheck PT and aPTT.']:[]),h('plt')?'Platelets look short too. Check the count.':'Check the platelet count too.'],['cryo','type',...(h('plt')?['plt']:[])]]
  if(h('late'))return ['watch','Clotting factors are short','Check PT and aPTT. Ask about anticoagulants.',['PT or aPTT over 1.5×, and fibrinogen 100 mg/dL or more: consider FFP.','Only with significant bleeding. FFP is a large volume: watch for overload.',...(h('plt')?['Platelets look short too. Check the count.']:[])],['ffp','type',...(h('plt')?['plt']:[])]]
  if(h('plt'))return ['watch','Platelets are few or weak','Check the count. Consider platelets if bleeding is significant.',['No significant bleeding: do not give platelets for the number.','Ask about aspirin and clopidogrel.'],['plt','bleed']]
  if(h('ok'))return ['info','Clotting looks normal','Still bleeding? Find the site.',['Call surgery, endoscopy or obstetrics early.','Clotting can change fast. Repeat after more blood.'],['bleed','shock']]
  return null}
 const zoom='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5"/></svg>'
 const tile=k=>{const f=F[k],on=has(k);return '<div class="usTile'+(on?' on':'')+'"><button type="button" class="usPick" data-cl="'+k+'" aria-pressed="'+on+'" onclick="clot.tap(\''+k+'\')">'+pair(k)+'<b>'+f[0]+'</b><small>'+f[1]+'</small></button><button type="button" class="usZoom" aria-label="Look closer: '+f[0]+'" onclick="clot.look(\''+k+'\')">'+zoom+'</button></div>'}
 const bar=t=>'<div class="medNav">'+backButton('clot.back()')+'<strong tabindex="-1">'+t+'</strong><i></i></div>'
 const go=ks=>'<div class="usGo">'+ks.map(k=>'<button type="button" onclick="'+links[k][1].replace(/"/g,'&quot;')+'">'+links[k][0]+'</button>').join('')+'</div>'
 function verdictHtml(){
  const a=tab?answer():null;if(!a)return ''
  const [c,t,line,more,g]=a
  return '<div class="usAnswer" data-vd="'+c+'"><b>'+t+'</b><span>'+line+'</span><details'+(open_?' open':'')+' ontoggle="clot.keep(this.open)"><summary>What to do</summary><ul>'+more.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+go(g)+'</details></div>'}
 const row=(test,give,p)=>'<button type="button" class="clRow" onclick="clot.dose('+p+')"><span>'+test+'</span><b>'+give+'</b></button>'
 const labs=()=>'<h2>Bleeding: what is missing?</h2><p class="usLead">Send PT, aPTT, fibrinogen and platelets. Tap a row for the dose.</p>'+row('Fibrinogen under 100 mg/dL','Cryoprecipitate',2)+row('Fibrinogen 100–199 and still bleeding (not in the dengue CPG)','Cryoprecipitate: give <span class="nw">under 150,</span> consider <span class="nw">under 200</span>',2)+row('PT or aPTT over 1.5×, fibrinogen 100 or more','Consider FFP',1)+row('Significant bleeding, platelets low','Consider platelets',3)+
  '<p class="clNote"><b>Red cells come first.</b> Do not wait for these results or for the HCT to fall.</p><p class="clNote"><b>No significant bleeding?</b> Do not correct a number alone.</p><button type="button" class="clType" onclick="clot.type()">Significant bleeding: type the results</button>'+badge('vClot')+badge('vFib')
 const traces=()=>'<h2>Which trace matches?</h2><p class="usLead">Tap all that match. Top is the whole clot (EXTEM, or kaolin TEG). Bottom is fibrin only (FIBTEM, or functional fibrinogen). Yellow is the wait.</p><div class="usGrid clGrid">'+['fib','late','plt','ly'].map(tile).join('')+'</div><div class="usWide clOk">'+tile('ok')+'</div>'+(own.size?'<button type="button" class="usClear" onclick="clot.clear()">Clear all</button>':'')+'<p class="usNote">Drawings, not patient traces and not to scale. For selected significant or refractory bleeding, not routine.</p>'+badge('vClotHow',true)
 function draw(focus){
  at='';const d=box(),y=d.scrollTop,h0=d.querySelector('.usAnswer')?.offsetHeight||0
  d.innerHTML=bar('What is missing?')+'<div class="usTop" aria-live="polite">'+verdictHtml()+'</div><div class="usBody"><div class="clTabs" role="group" aria-label="Which tests do you have?">'+['Blood tests','ROTEM / TEG'].map((t,i)=>'<button type="button" aria-pressed="'+(tab===i)+'" onclick="clot.show('+i+')">'+t+'</button>').join('')+'</div>'+(tab?traces():labs())+'</div>'
  srcLine.run() // the source line is part of the height, so it is there before the scroll is put back
  if(focus!==undefined){const h1=d.querySelector('.usAnswer')?.offsetHeight||0;d.scrollTop=y+(y>40?h1-h0:0);d.querySelector('[data-cl="'+focus+'"]')?.focus({preventScroll:true})}}
 function tap(k){if(has(k))own.delete(k);else{if(k==='ok')own.clear();else own.delete('ok');own.add(k)}tab=1;draw(k)}
 const ranges=k=>'<table class="clNorm"><caption>Published normal ranges</caption><thead><tr><th>ROTEM delta</th><th>TEG 5000</th></tr></thead><tbody>'+F[k][7].map(([a,b,c,d])=>'<tr><td>'+a+'<b>'+b+'</b></td><td>'+c+'<b>'+d+'</b></td></tr>').join('')+'</tbody></table><p class="usNote">Not in the CPG. Machines differ, so use your own laboratory’s limits.</p>'+badge('vClotNorm',true)
 function look(k){
  const f=F[k],d=box(),fig=(j,cap)=>'<figure role="img" aria-label="Drawing. '+F[j][2]+'.">'+pair(j,1)+'<figcaption>'+cap+'</figcaption></figure>';top=d.scrollTop;at=k
  d.innerHTML=bar(f[0])+'<div class="usBody usLook"><div class="cxFilms'+(k==='ok'?' one':'')+'">'+fig(k,f[2]+'.')+(k==='ok'?'':fig('ok','Normal, to compare.'))+'</div><dl><div><dt>Look for</dt><dd>'+f[3]+'</dd></div><div><dt>Means</dt><dd>'+f[4]+'</dd></div><div><dt>No machine?</dt><dd>'+f[5]+'</dd></div><div class="trap"><dt>Careful</dt><dd>'+f[6]+'</dd></div></dl>'+ranges(k)+'<button type="button" class="primary usSee" onclick="clot.see(\''+k+'\')">'+(has(k)?'Remove this trace':'It looks like this')+'</button></div>'
  d.scrollTop=0;d.querySelector('strong').focus({preventScroll:true})}
 function back(){if(at){const k=at;draw();box().scrollTop=top;box().querySelector('[data-cl="'+k+'"]')?.focus({preventScroll:true})}else box().close()}
 function open(t=0){const d=box();tab=t;at='';open_=false;draw();if(!d.open)d.showModal();d.scrollTop=0}
 const blood=()=>{steadyBar.leave();tool(7)}
 box().addEventListener('close',()=>{if(!box().open)at=''})
 return {at:()=>at,tab:()=>tab,open,tap,look,back,answer,has,
  show(i){tab=i;draw();box().scrollTop=0},
  see(k){tap(k);box().scrollTop=0},
  clear(){own.clear();draw();box().scrollTop=0},
  dose(p){blood();bloodPick('btPage',1);bloodPick('btProduct',p)},
  type(){blood();bloodPick('btPage',0);bloodPick('btReason',0);bloodOpen.coag=true;bloodPick('btPage',0);document.querySelector('.btFold')?.scrollIntoView({block:'start'})},
  keep(x){open_=x}}
})()
