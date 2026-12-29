// Night on the ward: a teaching game on the CPG's own monitoring chart (Appendix 10, p. 113). Five fictional patients, five readings each.
// The learner works out the pulse pressure, decides when to call the MO, and picks what to say. Limits are the ones printed on the chart, nothing else.
// It reads nothing from the patient session and saves nothing. Which beds are done is kept only until the page closes.
const nightWard=(()=>{
 const T=['8 pm','10 pm','12 mn','2 am','4 am'],said=['8 p.m.','10 p.m.','midnight','2 a.m.','4 a.m.'],LAST=T.length-1
 // hct and urine are due every second reading. first = the first change worth noticing. keys = the five facts that matter in the call.
 const beds=[
  {id:'razif',bed:4,name:'Encik Razif',age:32,he:'he',day:5,usual:40,line:'Abdominal pain and vomiting. The fever is settling.',
   temp:[37.9,37.4,37.0,36.9,36.8],rr:[18,18,20,22,24],bp:['122/78','118/80','116/84','114/88','112/92'],pr:[92,96,102,110,118],sp:[98,98,98,97,97],crt:[2,2,2,3,4],hand:['Warm','Warm','Warm','Cold','Cold'],hct:[41,'',44,'',48],ur:[350,'',180,'',90],
   first:[2,'HCT up to 44%, urine output halved, and pulse pressure down to 32 mmHg'],keys:['bp','pr','hand','hct','ur'],less:['Platelets 48','NS1 was positive on day 3','He has an itchy rash'],
   sus:'plasma leakage and compensated shock',what:'Plasma leakage, going into compensated shock',why:'His systolic BP stayed normal all night, but his diastolic BP rose, so his pulse pressure narrowed. A normal systolic BP does not rule out compensated shock.',p:12,next:'Work out the pulse pressure every time. Do not wait for the systolic BP to fall.'},
  {id:'mei',bed:7,name:'Cik Mei',age:24,he:'she',day:5,usual:38,line:'The fever went this morning. She is drinking well.',
   temp:[37.1,36.9,36.8,36.8,36.7],rr:[16,16,18,16,16],bp:['112/70','108/68','110/70','106/68','110/72'],pr:[84,80,78,76,78],sp:[99,98,99,98,99],crt:[2,2,2,2,2],hand:['Warm','Warm','Warm','Warm','Warm'],hct:[39,'',40,'',39],ur:[320,'',300,'',340],
   keys:[],less:[],
   what:'A steady night',why:'A systolic BP of 106 mmHg looks low, but her pulse pressure, pulse, hands, HCT and urine output all stayed the same. She is still in the days when leakage can happen, so vital signs go on every 2 to 4 hours.',p:38,next:'Look at the whole column, and compare it with the one before.'},
  {id:'salmah',fell:49,when:' this morning',bed:2,name:'Puan Salmah',age:45,he:'she',day:6,usual:37,line:'In shock this morning, better after fluid. HCT was 49% then.',
   temp:[36.9,36.8,36.8,36.6,36.4],rr:[18,20,22,24,28],bp:['114/74','112/76','108/76','100/74','92/72'],pr:[98,100,106,122,132],sp:[98,98,97,97,96],crt:[2,2,3,4,5],hand:['Warm','Warm','Warm','Cold','Cold'],hct:[45,'',39,'',34],ur:[280,'',150,'',60],
   first:[2,'HCT down to 39%, but the pulse is faster and pulse pressure is narrower'],keys:['was','bp','pr','hand','hct'],was:'She was in shock this morning',less:['Platelets 31','NS1 was positive on day 2','She has a rash on both legs'],
   sus:'occult bleeding',what:'Suspect occult bleeding',why:'A falling HCT can look like recovery. In recovery the patient gets better. She got worse, and the CPG says to suspect occult bleeding: bleeding you cannot see.',p:55,next:'When the HCT falls, look at the patient. Better, or worse?'},
  {id:'hashim',bed:9,name:'Encik Hashim',age:64,he:'he',day:5,usual:42,line:'Usual BP 160/90. He takes a beta-blocker. The fever went today.',
   temp:[37.2,37.0,36.9,36.8,36.7],rr:[18,18,20,22,24],bp:['148/86','140/88','132/88','124/90','118/92'],pr:[64,66,68,68,70],sp:[98,98,97,97,97],crt:[2,2,3,4,4],hand:['Warm','Warm','Warm','Cold','Cold'],hct:[43,'',46,'',50],ur:[300,'',170,'',70],
   first:[2,'BP 132/88 mmHg, well below his usual 160/90. HCT up and urine output down'],keys:['was','bp','hand','hct','ur'],was:'His usual BP is 160/90, and he takes a beta-blocker',less:['Platelets 55','NS1 was positive on day 3','He has aching knees'],
   sus:'early shock',what:'Early shock behind a “normal” BP',why:'A normal BP is low for him, and the beta-blocker hid the fast pulse. By 2 a.m. his hands were cold and CRT was 4 seconds, two hours before his pulse pressure fell below 30 mmHg.',p:76,next:'Ask for the usual BP and the medicines. Then assess peripheral perfusion: hands and CRT.'},
  {id:'kumar',fell:41,bed:11,name:'Encik Kumar',age:58,he:'he',day:7,usual:40,line:'Eating again. On room air. IV fluid still runs at 3 mL/kg/h.',
   temp:[36.8,36.8,36.7,36.7,36.8],rr:[18,20,23,26,30],bp:['126/76','128/76','130/78','134/78','138/80'],pr:[82,84,88,94,100],sp:[98,97,96,95,92],crt:[2,2,2,2,2],hand:['Warm','Warm','Warm','Warm','Warm'],hct:[41,'',38,'',36],ur:[420,'',500,'',520],
   first:[2,'Respiratory rate up from 18 to 23/min, and SpO₂ slowly falling'],keys:['rr','sp','drip','hct','bp'],drip:'IV fluid is still running at 3 mL/kg/h',less:['Platelets 88 and rising','NS1 was positive on day 2','He has an itchy rash'],plot:'rr',
   sus:'fluid overload',what:'Fluid overload in recovery',why:'His pulse pressure was normal all night, but his respiratory rate kept rising. In recovery the leaked fluid returns to the circulation, so IV fluid should be reduced or stopped.',p:37,next:'Count the respiratory rate for a full minute, and ask if IV fluid is still needed.'}]
 const pair=b=>b.split('/').map(Number),pp=(x,i)=>{const [s,d]=pair(x.bp[i]);return s-d},map=(x,i)=>{const [s,d]=pair(x.bp[i]);return d+(s-d)/3}
 // The limits printed on the chart, p. 113.
 const limits=[['Respiratory rate above 24','rr',(x,i)=>x.rr[i]>24],['Pulse pressure below 30','pp',(x,i)=>pp(x,i)<30],['MAP below 65','map',(x,i)=>map(x,i)<65],['Pulse below 50','pr',(x,i)=>x.pr[i]<50],['Pulse above 120','pr',(x,i)=>x.pr[i]>120],['Pulse higher than the systolic BP','pr',(x,i)=>x.pr[i]>pair(x.bp[i])[0]],['SpO₂ 95% or less','sp',(x,i)=>x.sp[i]<=95]]
 const over=(x,i)=>limits.filter(l=>l[2](x,i)),limitAt=x=>T.findIndex((_,i)=>over(x,i).length)
 const small=t=>/^[PR][a-z]/.test(t)?t[0].toLowerCase()+t.slice(1):t
 const done=new Set()
 let run=null,on=false
 const $n=id=>document.getElementById(id),cap=t=>t[0].toUpperCase()+t.slice(1),him=x=>x.he==='he'?'him':'her',his=x=>x.he==='he'?'his':'her'
 const btn=(js,label,cls='')=>'<button type="button"'+(cls?' class="'+cls+'"':'')+' onclick="nightWard.'+js+'">'+label+'</button>'
 const cite=p=>'<a class="cite" target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+(p+22)+'">CPG p. '+p+' ↗</a>'
 const limitList=()=>'<details class="nwLimits"><summary>When the chart says to call</summary><ul>'+limits.map(l=>'<li>'+l[0]+'</li>').join('')+'</ul><p>Printed in red as well: pale or mottled skin, CRT over 3 seconds, cold hands, weak pulse. '+cite(113)+'</p></details>'

 // ---- the chart ----
 const H=152
 const scale=x=>{const all=[...x.bp.flatMap(pair),...x.pr],lo=Math.min(...all)-9,hi=Math.max(...all)+9;return {y:v=>+(H-(v-lo)/(hi-lo)*H).toFixed(1),ticks:[40,60,80,100,120,140,160].filter(v=>v>lo+4&&v<hi-4)}}
 // One small drawing per column, so it always lines up with the numbers: ∨ upper, ∧ lower, × pulse, and the gap once it is worked out.
 function column(x,i,full,fresh){
  const {y,ticks}=scale(x),[s,d]=pair(x.bp[i]),a=y(s),b=y(d),p=y(x.pr[i]),g=s-d,low=g<30
  return '<svg class="nwPlot" viewBox="0 0 40 '+H+'" width="40" height="'+H+'" aria-hidden="true">'+ticks.map(t=>'<path class="grid" d="M-60 '+y(t)+'H100"/>').join('')+
   (full?'<g class="gap'+(low?' low':'')+(fresh?' fresh':'')+'"><rect x="3" y="'+a+'" width="22" height="'+(b-a).toFixed(1)+'" rx="3"/><text x="14" y="'+((a+b)/2+5).toFixed(1)+'" text-anchor="middle">'+g+'</text></g>':'')+
   '<path class="bpMark" d="M6 '+(a-7).toFixed(1)+'L14 '+a+'L22 '+(a-7).toFixed(1)+'M6 '+(b+7).toFixed(1)+'L14 '+b+'L22 '+(b+7).toFixed(1)+'"/><path class="prMark" d="M29 '+(p-4).toFixed(1)+'l8 8m0 -8l-8 8"/></svg>'
 }
 const axis=x=>{const {y,ticks}=scale(x);return '<div class="nwAxis" style="height:'+H+'px" aria-hidden="true">'+ticks.map(t=>'<i style="top:'+(y(t)-9).toFixed(1)+'px">'+t+'</i>').join('')+'</div>'}
 function chart(x,at,told,all){
  const cols=T.map((_,i)=>i),known=i=>i<at||i===at&&told
  const row=(name,cls,get,k,red)=>'<tr class="'+cls+'"><th scope="row">'+name+'</th>'+cols.map(i=>{if(i>at)return '<td class="nwNext"></td>';const t=get(i),call=known(i)&&k&&over(x,i).some(l=>l[1]===k);return '<td class="'+(call?'nwCall':red&&red(i)?'nwRed':'')+(i===at&&!all?' nwNow':'')+'">'+(t===''?'<span class="vh">not due</span>':t)+(call?'<span class="vh"> at the chart’s limit</span>':'')+'</td>'}).join('')+'</tr>'
  return '<div class="nwChart"><table><caption class="vh">Monitoring chart for '+x.name+'</caption><thead><tr><th scope="col">Time</th>'+T.map((t,i)=>'<th scope="col"'+(i>at?' class="later"':'')+'>'+t+'</th>').join('')+'</tr></thead><tbody>'+
   row('Temp','',i=>x.temp[i].toFixed(1))+row('RR, /min','rr',i=>x.rr[i],'rr')+
   '<tr class="nwGraph" aria-hidden="true"><th>'+axis(x)+'</th>'+cols.map(i=>'<td class="'+(i>at?'nwNext':'')+'">'+(i>at?'':column(x,i,known(i),i===at&&told&&!all))+'</td>').join('')+'</tr>'+
   row('BP <span class="nwKey" aria-hidden="true">∨ ∧</span>','',i=>x.bp[i].replace('/','/<wbr>'))+row('Pulse <span class="nwKey p" aria-hidden="true">×</span>','',i=>x.pr[i],'pr')+row('Pulse pressure','pp',i=>known(i)?pp(x,i):'?','pp')+row('SpO₂','',i=>x.sp[i]+'%','sp')+
   row('CRT','cc',i=>x.crt[i]+' s','',i=>x.crt[i]>3)+row('Hands','cc',i=>x.hand[i],'',i=>x.hand[i]==='Cold')+row('HCT','',i=>x.hct[i]===''?'':x.hct[i]+'%')+row('Urine, mL','',i=>x.ur[i])+'</tbody></table></div>'
 }

 // ---- what to say ----
 const latest=(a,i)=>{let j=i;while(a[j]==='')j--;return j}
 const moved=(now,was)=>now===was?', the same as at 8 p.m.':', '+(now>was?'up':'down')+' from '+was
 function fact(x,k,i){
  if(k==='was'||k==='drip')return x[k]
  if(k==='bp')return 'BP '+x.bp[i]+' mmHg, pulse pressure '+pp(x,i)+(i?moved(pp(x,i),pp(x,0)):'')
  if(k==='pr')return 'Pulse '+x.pr[i]+'/min'+(i?moved(x.pr[i],x.pr[0]):'')
  if(k==='hand')return 'Hands '+x.hand[i].toLowerCase()+', CRT '+x.crt[i]+' seconds'
  if(k==='rr')return 'Respiratory rate '+x.rr[i]+'/min'+(i?moved(x.rr[i],x.rr[0]):'')
  if(k==='sp')return 'SpO₂ '+x.sp[i]+'% on room air'+(i?moved(x.sp[i],x.sp[0]):'')
  if(k==='hct'){const j=latest(x.hct,i);return 'HCT '+x.hct[j]+'%, '+(x.fell?x.hct[j]===x.fell?'':'down from '+x.fell+'%'+(x.when||'')+', ':'')+'usual '+x.usual+'%'}
  const j=latest(x.ur,i);return 'Urine output '+x.ur[j]+' mL in 4 hours'+(j?moved(x.ur[j],x.ur[0]):'')
 }
 const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[x[i],x[j]]=[x[j],x[i]]}return x}
 const five=5

 // ---- pages ----
 const who=x=>'<header class="nwWho"><h3 id="qHead" tabindex="-1">'+x.name+', '+x.age+'. Day '+x.day+'</h3><p>'+x.line+' Usual HCT '+x.usual+'%.</p></header>'
 function listPage(){
  const next=beds.find(x=>!done.has(x.id))
  return '<div class="learnPage nwPage"><p>Five patients, one night. Read the CPG’s monitoring chart, work out the pulse pressure, and decide when to call the MO.</p>'+
   beds.map(x=>'<button type="button" class="practiseRow'+(x===next?' nwUp':'')+'" onclick="nightWard.start(\''+x.id+'\')"><span>Bed '+x.bed+'. '+x.name+', '+x.age+'<small>Day '+x.day+'. '+x.line+'</small></span><b>'+(done.has(x.id)?'Done':x===next?'Start':'')+'</b></button>').join('')+
   limitList()+'<p class="learnNote">All five patients are fictional. Nothing here is saved.</p></div>'
 }
 function sums(){
  const {x,at}=run,[s,d]=pair(x.bp[at])
  return '<div class="nwAsk"><h4 id="nwQ" tabindex="-1">Pulse pressure at '+said[at]+'?</h4><p id="nwSay" aria-live="polite">'+(run.slip?'Not '+run.slip+'. Take the diastolic from the systolic: '+s+' minus '+d+'.':'Systolic BP minus diastolic BP')+'</p><div class="nwPick">'+run.opts.map(o=>btn('sum('+o+')',o)).join('')+'</div></div>'
 }
 function chartPage(){
  const {x,at,told}=run
  return '<div class="learnPage nwPage nwPlay">'+who(x)+chart(x,at,told)+'<div class="nwDo">'+(told?'<h4 id="nwQ" tabindex="-1" class="vh">Call, or wait?</h4><div class="nwGo">'+btn('call()','Call the MO now','primary')+btn('wait()',at<LAST?'Next reading, '+said[at+1]:'Finish the night, no call')+'</div>':sums())+'</div></div>'
 }
 function callPage(){
  const {x,at,picked,list}=run,left=five-picked.length
  return '<div class="learnPage nwPage nwCallPage">'+'<header class="nwWho"><p>It is '+said[at]+(at===2?'.':'')+' The MO picks up</p><h3 id="qHead" tabindex="-1">What do you say?</h3><p>Pick the five facts that matter most about '+x.name+'. They go into your SBAR.</p></header>'+
   '<div class="nwFacts">'+list.map((k,i)=>'<button type="button" aria-pressed="'+picked.includes(i)+'" onclick="nightWard.pick('+i+')">'+words(i)+'</button>').join('')+'</div>'+
   btn('make()',left?left===five?'Pick five':'Pick '+left+' more':'Make the call','primary nwMake')+btn('unsay()','Back to the chart','nwBack')+'</div>'
 }
 const words=i=>{const {x,at,list}=run,k=list[i];return x.less.includes(k)?k:fact(x,k,at)}
 function verdict(){
  const {x,called}=run,L=limitAt(x),F=x.first?.[0]
  const names=L<0?'':over(x,L).map(l=>small(l[0])).join(', ')
  if(L<0)return called===null?['Right. No call needed','Nothing reached the chart’s limits, and nothing was changing.']:['You called at '+said[called],'Nothing had reached the chart’s limits, and nothing was changing. If you are worried, calling is still fine.']
  if(called===null)return ['Nobody called tonight','The chart asked for a call at '+said[L]+': '+names+'.']
  if(called>L)return ['You called at '+said[called]+', '+2*(called-L)+' hours late','The chart asked for a call at '+said[L]+': '+names+'.']
  if(called===L)return ['You called at '+said[called],'That is when the chart asks for a call: '+names+'.']
  if(called>=F)return ['Good catch at '+said[called],'You saw the change '+2*(L-called)+' hours before the chart’s limit.']
  return ['You called at '+said[called],'Nothing had clearly changed yet. If you are worried, calling is still fine. The first change came at '+said[F]+'.']
 }
 function said5(){
  const {x,called,picked,list}=run;if(!run.made)return ''
  const missed=x.keys.filter(k=>!picked.some(i=>list[i]===k)),extra=picked.filter(i=>x.less.includes(list[i]))
  const right=five-missed.length,back=i=>/^(was|drip)$/.test(list[i])||/^NS1/.test(list[i]),B=picked.filter(back),A=picked.filter(i=>!back(i))
  // SBAR. The suspicion is said only once something had changed.
  const sbar=()=>'<dl class="nwSbar">'+[['Situation','Doctor, I am calling about '+x.name+', '+x.age+', bed '+x.bed+'. I am worried about '+him(x)+'.'],['Background',['Day '+x.day+' of dengue',...B.map(words)].join('. ')+'.'],['Assessment',A.map(words).join('. ')+'.'+(called>=x.first[0]?' I suspect '+x.sus+'.':'')],['Recommendation','Please come and review '+him(x)+' now. What should I do while you are on the way?']].map(([k,t])=>'<div><dt>'+k+'</dt><dd>'+t+'</dd></div>').join('')+'</dl>'
  return '<section class="nwCard"><h4>Your call: '+right+' of '+five+' that matter</h4>'+sbar()+
   (missed.length?'<p><b>Add next time:</b></p><ul>'+missed.map(k=>'<li>'+fact(x,k,called)+'</li>').join('')+'</ul>':'')+(extra.length?'<p><b>This can wait:</b> '+extra.map(words).join('. ')+'.</p>':'')+'</section>'
 }
 // Lines for the whole night. After the call they are pale: the simulated course without one.
 function trend(){
  const {x,called}=run,W=340,h=190,X=i=>44+i*62,rr=x.plot==='rr',sets=rr?[[x.rr,'pr','RR']]:[[x.bp.map(b=>pair(b)[0]),'bp','Systolic'],[x.bp.map(b=>pair(b)[1]),'bp','Diastolic'],[x.pr,'pr','Pulse']]
  const all=sets.flatMap(s=>s[0]).concat(rr?[24]:[]),lo=Math.min(...all)-(rr?3:8),hi=Math.max(...all)+(rr?3:12),y=v=>+(h-(v-lo)/(hi-lo)*(h-10)).toFixed(1),end=called===null?LAST:called
  const pts=(a,f,t)=>a.map((v,i)=>[i,v]).filter(([i])=>i>=f&&i<=t).map(([i,v])=>X(i)+','+y(v)).join(' ')
  const area=(f,t)=>rr||t<=f?'':'<polygon points="'+pts(sets[0][0],f,t)+' '+pts(sets[1][0],f,t).split(' ').reverse().join(' ')+'"/>'
  const line=(f,t)=>area(f,t)+sets.map(([a,c])=>'<polyline class="'+c+'" points="'+pts(a,f,t)+'"/>'+a.map((v,i)=>i>=f&&i<=t&&(i>f||!f)?'<circle class="'+c+'" cx="'+X(i)+'" cy="'+y(v)+'" r="4.5"/>':'').join('')).join('')
  // Names sit at the left end, where the three lines are furthest apart.
  const tag=sets.map(([a,c,n],j)=>'<text class="'+c+'" x="'+(X(0)-2)+'" y="'+(y(a[0])+(rr||(x.pr[0]<sets[1][0][0]?j===2:j===1)?20:-10))+'">'+n+' '+a[0]+'</text>').join(''),ends=sets.map(([a,c],j)=>'<text class="'+c+'" x="'+(X(LAST)+8)+'" y="'+(y(a[LAST])+5+nudge(sets,j,y))+'">'+a[LAST]+'</text>').join('')
  const say=rr?'Respiratory rate through the night: '+x.rr.join(', ')+'. The chart asks for a call above 24.':'BP through the night: '+x.bp.join(', ')+'. Pulse: '+x.pr.join(', ')+'.'
  return '<section class="nwCard"><h4>'+(rr?'Respiratory rate, all night':'Pulse pressure, all night')+'</h4><svg class="nwTrend" viewBox="0 0 '+W+' '+(h+30)+'" role="img" aria-label="'+say+'">'+(rr?'<path class="lim" d="M40 '+y(24)+'H300"/><text class="lim" x="'+(X(0)-2)+'" y="'+(y(24)-7)+'">Call above 24</text>':'')+(end<LAST?'<g class="pale">'+line(end,LAST)+'</g>':'')+'<g>'+line(0,end)+'</g>'+tag+ends+T.map((t,i)=>'<text x="'+X(i)+'" y="'+(h+22)+'" text-anchor="middle">'+t+'</text>').join('')+'</svg>'+(end<LAST?'<p>The pale part is the simulated course without a call.</p>':'')+'</section>'
 }
 // Keeps the three end numbers from sitting on each other.
 function nudge(sets,j,y){
  const at=sets.map(s=>y(s[0].at(-1))),o=at.map((v,k)=>[v,k]).sort((a,b)=>a[0]-b[0]);for(let n=1;n<o.length;n++)if(o[n][0]-o[n-1][0]<16)o[n][0]=o[n-1][0]+16
  return +(o.find(v=>v[1]===j)[0]-at[j]).toFixed(1)
 }
 function story(){
  const {x,called}=run,L=limitAt(x);if(L<0)return ''
  const rows=[[x.first[0],0,'','First change: '+x.first[1]],[L,1,'lim','The chart asks for a call: '+over(x,L).map(l=>small(l[0])).join(', ')]]
  if(called!==null)rows.push([called,called<L?.5:2,'you','You called'])
  return '<section class="nwCard"><h4>When did it start?</h4><ol class="nwTime">'+rows.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(([i,,c,t])=>'<li><b>'+T[i]+'</b><span class="'+c+'">'+t+'</span></li>').join('')+'</ol></section>'
 }
 function resultPage(){
  const {x}=run,[head,say]=verdict(),next=beds.find(b=>!done.has(b.id))
  return '<div class="learnPage nwPage nwResult"><header class="nwWho"><p>'+x.name+', '+x.age+'</p><h3 id="qHead" tabindex="-1">'+head+'</h3><p>'+say+'</p></header>'+
   '<section class="nwCard"><h4>'+x.what+'</h4><p>'+x.why+' '+cite(x.p)+'</p></section>'+trend()+story()+said5()+
   '<section class="nwCard"><h4>Next time</h4><p>'+x.next+'</p></section>'+
   '<details class="nwLimits"><summary>See the full chart</summary>'+chart(x,LAST,true,true)+'<p>Red boxes are the chart’s limits. '+cite(113)+'</p></details>'+
   '<div class="learnNext">'+(next?btn("start('"+next.id+"')",'Next: bed '+next.bed,'primary'):btn('leave()','All five done','primary'))+(next?btn('leave()','All beds'):'')+'</div><p class="learnNote">Fictional patient. Nothing here is saved.</p></div>'
 }
 const page=()=>!on?listPage():run.step==='call'?callPage():run.step==='result'?resultPage():chartPage()

 // ---- moves ----
 const show=(keep,id='qHead')=>{learnV3.redraw(keep);$n(id)?.focus({preventScroll:true})}
 const near=[[-10,10],[4,10],[-10,-4]]
 function options(){const g=pp(run.x,run.at);run.opts=[g,...near[(run.at+beds.indexOf(run.x))%3].map(n=>g+n)].sort((a,b)=>a-b);run.slip=0;run.told=false}
 // The sums and the buttons sit under the chart. Bring them up clear of the bottom bar, which is redrawn just after the page.
 const reveal=()=>requestAnimationFrame(()=>{const d=document.querySelector('.nwDo');if(!d)return;const box=$n('learnV3'),bar=[...document.querySelectorAll('.footBar')].find(b=>b.offsetHeight)?.getBoundingClientRect().top??innerHeight,need=d.getBoundingClientRect().bottom+18-bar;if(need>0&&!matchMedia('(min-width:1024px)').matches)box.scrollTop+=need})
 function start(id){const x=beds.find(b=>b.id===id);if(!x)return;run={x,at:0,step:'chart',called:null,picked:[],list:[],made:false};on=true;options();learnV3.at('night');show()}
 function sum(n){if(!run||run.told)return;if(n!==pp(run.x,run.at)){run.slip=n;show(true,'nwQ');return}run.told=true;run.slip=0;show(true,'nwQ');reveal()}
 function wait(){if(!run?.told||run.step!=='chart')return;if(run.at<LAST){run.at++;options();show(true,'nwQ');reveal()}else end()}
 function call(){if(!run?.told||run.step!=='chart')return;run.called=run.at;if(!run.x.keys.length)return end();run.step='call';run.picked=[];run.list=shuffle([...run.x.keys,...run.x.less]);show()}
 function unsay(){run.step='chart';run.called=null;show(false,'nwQ');reveal()}
 function pick(i){const p=run.picked,n=p.indexOf(i);if(n>=0)p.splice(n,1);else if(p.length<five)p.push(i);else return;learnV3.redraw(true);document.querySelectorAll('.nwFacts button')[i].focus({preventScroll:true})}
 function make(){if(run?.picked.length!==five)return;run.made=true;end()}
 function end(){run.step='result';done.add(run.x.id);show()}
 function leave(silent){on=false;if(!silent){learnV3.redraw();document.querySelector('#learnV3 h2').focus({preventScroll:true})}}
 return {page,start,sum,wait,call,unsay,pick,make,leave,on:()=>on,back:v=>{on=v&&!!run},count:()=>done.size,size:beds.length,test:{beds,T,limits,over,limitAt,pp,map,fact,get run(){return run}}}
})()
