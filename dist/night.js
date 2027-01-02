// Dengue mastery: nights on the CPG's own monitoring chart (Appendix 10, p. 113), in four levels. All patients are fictional.
// Levels 1 and 2: work out what that bed turns on (pulse pressure, HCT rise or urine per kg), decide when to call the MO, and pick what to say. Levels 3 and 4 (nightcases.js): give the orders, and the next reading answers. A patient can die, in simulation only.
// Limits are the ones printed on the chart, and two more from the CPG: HCT 20% or more above usual (p. 17) and urine below 0.5 mL/kg/h (the ward sheet, p. 112). It reads nothing from the patient session. It saves only which beds were passed (owner's approval, 29 Dec 2026).
const nightWard=(()=>{
 const T=['8 pm','10 pm','12 mn','2 am','4 am'],said=['8 p.m.','10 p.m.','midnight','2 a.m.','4 a.m.'],LAST=T.length-1
 // work = the sum asked at each reading, '' for none. hct and urine are due every second reading. first = the first change worth noticing. keys = the five facts that matter in the call.
 const beds=[
  {id:'razif',bed:1,kg:70,work:['pp','pp','pp','pp','pp'],name:'Encik Razif',age:32,he:'he',day:5,usual:40,line:'Abdominal pain and vomiting. The fever is settling.',
   temp:[37.9,37.4,37.0,36.9,36.8],rr:[18,18,20,22,24],bp:['122/78','118/80','116/84','114/88','112/92'],pr:[92,96,102,110,118],sp:[98,98,98,97,97],crt:[2,2,2,3,4],hand:['Warm','Warm','Warm','Cold','Cold'],hct:[41,'',44,'',48],ur:[350,'',180,'',90],
   first:[2,'HCT up to 44%, urine output halved, and pulse pressure down to 32 mmHg'],keys:['bp','pr','hand','hct','ur'],less:['Platelets 48','NS1 was positive on day 3','He has an itchy rash'],
   sus:'plasma leakage and compensated shock',what:'Plasma leakage, going into compensated shock',why:'His systolic BP stayed normal all night, but his diastolic BP rose, so his pulse pressure narrowed. A normal systolic BP does not rule out compensated shock.',p:12,next:'Work out the pulse pressure every time. Do not wait for the systolic BP to fall.'},
  {id:'mei',bed:2,kg:52,work:['pp','','hct','pp','ur'],name:'Cik Mei',age:24,he:'she',day:5,usual:38,line:'The fever went this morning. Platelets are 24. She is drinking well.',
   temp:[37.1,36.9,36.8,36.6,36.7],rr:[16,16,18,14,16],bp:['108/68','104/64','102/62','96/58','104/66'],pr:[82,80,78,66,76],sp:[99,98,99,97,99],crt:[2,2,2,2,2],hand:['Warm','Warm','Warm','Warm','Warm'],hct:[39,'',41,'',40],ur:[320,'',260,'',330],
   keys:[],less:[],
   what:'A steady night, with frightening numbers',why:'Platelets of 24 do not predict bleeding (p. 17). A BP of 96/58 came while she slept, with a slower pulse, warm hands and the same pulse pressure. HCT rose by 8% at most, and urine stayed above 1 mL/kg/h. She is still in the days when leakage can happen, so vital signs go on every 2 to 4 hours.',p:38,next:'One frightening number is not a trend. Look at the whole column, then the one before it.'},
  {id:'salmah',fell:49,when:' this morning',bed:7,kg:60,work:['ur','','ur','','ur'],plot:'hct',name:'Puan Salmah',age:45,he:'she',day:6,usual:39,line:'In shock this morning, better after fluid. HCT was 49% then.',
   temp:[36.9,36.8,36.8,36.6,36.4],rr:[18,18,20,22,24],bp:['112/70','112/68','110/66','110/66','104/62'],pr:[88,94,102,108,126],sp:[98,98,97,97,97],crt:[2,2,3,3,4],hand:['Warm','Warm','Warm','Warm','Cold'],hct:[45,'',39,'',34],ur:[280,'',150,'',90],
   first:[2,'HCT down to 39%, but her pulse is faster and her urine output has almost halved'],keys:['was','pr','hand','hct','ur'],was:'She was in shock this morning',less:['Platelets 31','NS1 was positive on day 2','She has a rash on both legs'],
   sus:'occult bleeding',what:'Suspect occult bleeding',why:'A falling HCT can look like recovery, and her pulse pressure stayed above 40 mmHg all night. But in recovery the patient gets better. Her pulse climbed and her urine fell, and the CPG says to suspect occult bleeding: bleeding you cannot see.',p:55,next:'When the HCT falls, look at the pulse, hands and urine. Better, or worse?'},
  {id:'hashim',bed:3,kg:66,work:['pp','','hct','','hct'],plot:'hct',name:'Encik Hashim',age:64,he:'he',day:5,usual:42,line:'Usual BP 160/90. He takes a beta-blocker. The fever went today.',
   temp:[37.2,37.0,36.9,36.8,36.7],rr:[18,18,20,22,24],bp:['148/86','140/84','132/80','124/78','116/74'],pr:[64,66,68,68,70],sp:[98,98,97,97,97],crt:[2,2,3,3,4],hand:['Warm','Warm','Warm','Warm','Cold'],hct:[43,'',47,'',51],ur:[300,'',170,'',70],
   first:[2,'BP 132/80 mmHg, well below his usual 160/90. HCT up and urine output down'],keys:['was','bp','hand','hct','ur'],was:'His usual BP is 160/90, and he takes a beta-blocker',less:['Platelets 55','NS1 was positive on day 3','He has aching knees'],
   sus:'early shock',what:'Early shock behind a “normal” BP',why:'A normal BP is low for him, and the beta-blocker hid the fast pulse. His pulse pressure never fell below 42 mmHg. Cold hands, CRT of 4 seconds, a rising HCT and falling urine gave it away.',p:76,next:'Ask for the usual BP and the medicines. Then assess peripheral perfusion: hands and CRT.'},
  {id:'kumar',fell:41,bed:8,kg:70,work:['pp','','ur','',''],name:'Encik Kumar',age:58,he:'he',day:7,usual:40,line:'Eating again. On room air. IV fluid still runs at 3 mL/kg/h.',
   temp:[36.8,36.8,36.7,36.7,36.8],rr:[18,20,23,26,30],bp:['126/76','128/76','130/78','134/78','138/80'],pr:[82,84,88,94,100],sp:[98,97,96,95,92],crt:[2,2,2,2,2],hand:['Warm','Warm','Warm','Warm','Warm'],hct:[41,'',38,'',36],ur:[420,'',500,'',520],
   first:[2,'Respiratory rate up from 18 to 23/min, and SpO₂ slowly falling'],keys:['rr','sp','drip','hct','bp'],drip:'IV fluid is still running at 3 mL/kg/h',less:['Platelets 88 and rising','NS1 was positive on day 2','He has an itchy rash'],plot:'rr',
   sus:'fluid overload',what:'Fluid overload in recovery',why:'His pulse pressure was normal all night, but his respiratory rate kept rising. In recovery the leaked fluid returns to the circulation, so IV fluid should be reduced or stopped.',p:37,next:'Count the respiratory rate for a full minute, and ask if IV fluid is still needed.'},
  {id:'hidayah',lvl:2,bed:4,kg:62,work:['hct','','hct','','ur'],plot:'hct',tag:'30 weeks pregnant',name:'Puan Hidayah',age:29,he:'she',day:5,usual:33,line:'30 weeks pregnant. The fever is settling.',
   temp:[38.0,37.4,37.1,36.9,36.8],rr:[20,20,20,20,22],bp:['108/62','108/60','106/60','106/58','106/60'],pr:[88,92,96,100,104],sp:[98,98,98,98,98],crt:[2,2,2,3,3],hand:['Warm','Warm','Warm','Warm','Warm'],hct:[33,'',37,'',40],ur:[340,'',200,'',100],
   first:[2,'HCT 37%, up from her usual 33%, and urine output down'],keys:['was','bp','pr','hct','ur'],was:'She is 30 weeks pregnant',less:['Platelets 78','NS1 was positive on day 2','She has an itchy rash'],
   sus:'plasma leakage',ask:'Please come and review her now. Shall I call the obstetric team as well?',what:'Leakage hidden by pregnancy',why:'Her hands stayed warm and her pulse pressure stayed wide, as it is in pregnancy. But an HCT of 40%, which looks normal, is a rise of 21% for her, and her urine fell to 0.4 mL/kg/h. She is leaking, and this is the time to act: before shock.',p:71,next:'Compare her with her own booking results, and follow the trend.',
   real:[['A healthy 29-year-old, late in her first pregnancy. Her baby died on day 4 in hospital and she died on day 7. The autopsy showed bleeding in many organs.','Case report, Sri Lanka','https://doi.org/10.4038/sljid.v9i1.8215']]},
  {id:'jentik',bed:14,kg:74,work:['pp','','hct','','pp'],name:'Encik Hafiz',age:41,he:'he',day:5,usual:42,line:'District hospital, 4 a.m. Resuscitated for shock last night. The retrieval team flies him to the tertiary ICU at first light.',
   temp:[37.1,37.0,36.9,37.0,36.9],rr:[20,19,18,18,18],bp:['114/76','116/78','118/76','116/74','118/78'],pr:[92,88,86,84,82],sp:[98,99,99,99,99],crt:[2,2,2,2,2],hand:['Warm','Warm','Warm','Warm','Warm'],hct:[44,'',43,'',42],ur:[300,'',330,'',360],
   keys:[],less:[],
   what:'Stable enough to fly, and three things still undone',why:'Every column reads the same. His pulse pressure stays in the forties, the pulse is settling, hands are warm, CRT is 2 seconds, the HCT has come back to his own baseline of 42% and urine is above 1 mL/kg/h. He is stable, and stabilising him before and during transfer is only the first prerequisite. The receiving Medical or Emergency Department must be informed before he leaves, and the dengue clerking sheet, fluid chart, monitoring chart and investigations must be sent with him (p. 30). Notification to the district health office is a separate duty. It stays with the team that suspected dengue and does not fly out with the patient (p. 16).',p:30,next:'Stable is the first prerequisite for transfer, not the last. Ring the receiving team, send the charts with him, and notify the district before he goes.'}]
 const pair=b=>b.split('/').map(Number),pp=(x,i)=>{const [s,d]=pair(x.bp[i]);return s-d},map=(x,i)=>{const [s,d]=pair(x.bp[i]);return d+(s-d)/3}
 // The limits printed on the chart, p. 113.
 const limits=[['Respiratory rate above 24','rr',(x,i)=>x.rr[i]>24],['Pulse pressure below 30','pp',(x,i)=>pp(x,i)<30],['MAP below 65','map',(x,i)=>map(x,i)<65],['Pulse below 50','pr',(x,i)=>x.pr[i]<50],['Pulse above 120','pr',(x,i)=>x.pr[i]>120],['Pulse higher than the systolic BP','pr',(x,i)=>x.pr[i]>pair(x.bp[i])[0]],['SpO₂ 95% or less','sp',(x,i)=>x.sp[i]<=95]]
 // Two more reasons to call, from the CPG itself. They are judged on the reading that brings the result.
 const kgh=(x,i)=>x.ur[i]/4/x.kg,rise=(x,i)=>Math.round((x.hct[i]-x.usual)/x.usual*100)
 const more=[['HCT 20% or more above usual','hct',(x,i)=>x.kg&&!x.act&&x.hct[i]!==''&&rise(x,i)>=20,17],['Urine below 0.5 mL/kg/h','ur',(x,i)=>x.kg&&!x.act&&x.ur[i]!==''&&kgh(x,i)<.5,112]]
 const over=(x,i)=>[...limits,...more].filter(l=>l[2](x,i)),limitAt=x=>T.findIndex((_,i)=>over(x,i).length)
 const small=t=>/^[PRU][a-z]/.test(t)?t[0].toLowerCase()+t.slice(1):t
 const levels=['Spot it','Charts that mislead','You are the MO','ICU nights']
 const stories=[[0,4],[3],[1],[2]],lvl=x=>x.lvl||1,all=[...beds,...nightActs],every=taman.places.flatMap(p=>p.beds).map(id=>all.find(x=>x.id===id)),tried=new Set(),passed=id=>play.nights().includes(id)
 let run=null,on=false
 const $n=id=>document.getElementById(id),cap=t=>t[0].toUpperCase()+t.slice(1),him=x=>x.he==='he'?'him':'her',his=x=>x.he==='he'?'his':'her'
 // The lesson from the CPG first, then a published death with the same turning point, named as not from the CPG.
 const lesson=(x,head,say)=>'<section class="nwCard'+(x.real?' nwReal':'')+'">'+(x.real?'<b class="nwTag">Mortality learning point</b>':'')+'<h4>'+head+'</h4><p>'+say+'</p>'+(x.real?'<h5>This has happened</h5>'+x.real.map(([t,n,u])=>'<p>'+t+' <a target="_blank" rel="noopener noreferrer" href="'+u+'">'+n+'&nbsp;↗</a></p>').join('')+'<small>Published deaths, not from the CPG or a hospital review. They shaped this story, not the treatment.</small>':'')+'</section>'
 const btn=(js,label,cls='')=>'<button type="button"'+(cls?' class="'+cls+'"':'')+' onclick="nightWard.'+js+'">'+label+'</button>'
 const cite=p=>'<a class="cite" target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+(p+22)+'">CPG p. '+p+' ↗</a>'
 const limitList=()=>'<details class="nwLimits"><summary>When the chart says to call</summary><ul>'+limits.map(l=>'<li>'+l[0]+'</li>').join('')+'</ul><p>Printed in red as well: pale or mottled skin, CRT over 3 seconds, cold hands, weak pulse. '+cite(113)+'</p><p>Not on the chart’s list, but reasons to call as well: '+more.map(l=>small(l[0])+' '+cite(l[3])).join(', ')+'</p></details>'

 // ---- the chart ----
 const H=152
 const scale=x=>{const all=[...x.bp.flatMap(pair),...x.pr],lo=x.act?50:Math.min(...all)-9,hi=x.act?x.hi||152:Math.max(...all)+9;return {y:v=>+(H-(v-lo)/(hi-lo)*H).toFixed(1),ticks:[40,60,80,100,120,140,160].filter(v=>v>lo+4&&v<hi-4)}}
 // One small drawing per column, so it always lines up with the numbers: ∨ upper, ∧ lower, × pulse, and the gap once it is worked out.
 function column(x,i,full,fresh){
  const {y,ticks}=scale(x),[s,d]=pair(x.bp[i]),a=y(s),b=y(d),p=y(x.pr[i]),g=s-d,low=g<30
  return '<svg class="nwPlot" viewBox="0 0 40 '+H+'" width="40" height="'+H+'" aria-hidden="true">'+ticks.map(t=>'<path class="grid" d="M-60 '+y(t)+'H100"/>').join('')+
   (full?'<g class="gap'+(low?' low':'')+(fresh?' fresh':'')+'"><rect x="3" y="'+a+'" width="22" height="'+(b-a).toFixed(1)+'" rx="3"/><text x="14" y="'+((a+b)/2+5).toFixed(1)+'" text-anchor="middle">'+g+'</text></g>':'')+
   '<path class="bpMark" d="M6 '+(a-7).toFixed(1)+'L14 '+a+'L22 '+(a-7).toFixed(1)+'M6 '+(b+7).toFixed(1)+'L14 '+b+'L22 '+(b+7).toFixed(1)+'"/><path class="prMark" d="M29 '+(p-4).toFixed(1)+'l8 8m0 -8l-8 8"/></svg>'
 }
 const axis=x=>{const {y,ticks}=scale(x);return '<div class="nwAxis" style="height:'+H+'px" aria-hidden="true">'+ticks.map(t=>'<i style="top:'+(y(t)-9).toFixed(1)+'px">'+t+'</i>').join('')+'</div>'}
 function chart(x,at,told,all){
  const tt=x.tt||T,cols=tt.map((_,i)=>i),known=i=>i<at||i===at&&told,shown=i=>known(i)||!!x.work&&x.work[i]!=='pp'
  const row=(name,cls,get,k,red)=>'<tr class="'+cls+'"><th scope="row">'+name+'</th>'+cols.map(i=>{if(i>at)return '<td class="nwNext"></td>';const t=get(i),call=known(i)&&k&&over(x,i).some(l=>l[1]===k);return '<td class="'+(call?'nwCall':red&&red(i)?'nwRed':'')+(i===at&&!all?' nwNow':'')+'">'+(t===''?'<span class="vh">not due</span>':t)+(call?'<span class="vh"> at the chart’s limit</span>':'')+'</td>'}).join('')+'</tr>'
  return '<div class="nwChart"><table><caption class="vh">Monitoring chart for '+x.name+'</caption><thead><tr><th scope="col">Time</th>'+tt.map((t,i)=>'<th scope="col"'+(i>at?' class="later"':'')+'>'+t+'</th>').join('')+'</tr></thead><tbody>'+
   (x.act?'':row('Temp','',i=>x.temp[i].toFixed(1)))+row('RR, /min','rr',i=>x.rr[i],'rr')+
   '<tr class="nwGraph" aria-hidden="true"><th>'+axis(x)+'</th>'+cols.map(i=>'<td class="'+(i>at?'nwNext':'')+'">'+(i>at?'':column(x,i,shown(i),i===at&&told&&!all))+'</td>').join('')+'</tr>'+
   row('BP <span class="nwKey" aria-hidden="true">∨ ∧</span>','',i=>x.bp[i].replace('/','/<wbr>'))+row('Pulse <span class="nwKey p" aria-hidden="true">×</span>','',i=>x.pr[i],'pr')+row('Pulse pressure','pp',i=>shown(i)?pp(x,i):'?','pp')+(x.map?row('MAP','',i=>Math.round(map(x,i)),'map'):'')+row('SpO₂','',i=>x.sp[i]+'%','sp')+
   row('CRT','cc',i=>x.crt[i]+' s','',i=>x.crt[i]>3)+row('Hands','cc',i=>x.hand[i],'',i=>x.hand[i]==='Cold')+(x.extra?row(x.row,'',i=>x.extra[i]):'')+row('HCT','',i=>x.hct[i]===''?'':x.hct[i]+'%','hct')+row(x.act?'Urine, mL/h':'Urine, mL','',i=>x.ur[i],'ur')+'</tbody></table></div>'
 }

 // ---- what to say ----
 const latest=(a,i)=>{let j=i;while(a[j]==='')j--;return j}
 const moved=(now,was)=>now===was?', the same as at the start of the night':', '+(now>was?'up':'down')+' from '+was
 function fact(x,k,i){
  if(k==='was'||k==='drip')return x[k]
  if(k==='bp')return 'BP '+x.bp[i]+' mmHg, pulse pressure '+pp(x,i)+(i?moved(pp(x,i),pp(x,0)):'')
  if(k==='pr')return 'Pulse '+x.pr[i]+'/min'+(i?moved(x.pr[i],x.pr[0]):'')
  if(k==='hand')return 'Hands '+x.hand[i].toLowerCase()+', CRT '+x.crt[i]+' seconds'
  if(k==='rr')return 'Respiratory rate '+x.rr[i]+'/min'+(i?moved(x.rr[i],x.rr[0]):'')
  if(k==='sp')return 'SpO₂ '+x.sp[i]+'% on room air'+(i?moved(x.sp[i],x.sp[0]):'')
  if(k==='hct'){const j=latest(x.hct,i);return 'HCT '+x.hct[j]+'%, '+(x.fell?x.hct[j]===x.fell?'':'down from '+x.fell+'%'+(x.when||'')+', ':'')+'usual '+x.usual+'%'+(!x.fell&&x.hct[j]>x.usual?', up '+rise(x,j)+'%':'')}
  const j=latest(x.ur,i);return 'Urine output '+x.ur[j]+' mL in 4 hours, '+kgh(x,j).toFixed(1)+' mL/kg/h'+(j?moved(x.ur[j],x.ur[0]):'')
 }
 const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[x[i],x[j]]=[x[j],x[i]]}return x}
 const five=5

 // ---- pages ----
 const who=x=>'<header class="nwWho"><h3 id="qHead" tabindex="-1">'+x.name+', '+x.age+'. Day '+x.day+'</h3><p>'+x.line+' Usual HCT '+x.usual+'%. '+x.kg+' kg.</p></header>'
 // The path: one thing to do next, then four levels. Each level ends with a short stop, and holds its beds, the older patient stories and nothing locked.
 // Cik Aedes stands at the top only. One of her family is caught for each bed passed.
 const stops=[["play.shockRun()",'Shock or not?',()=>play.streak()?'Best streak '+play.streak():'Read the numbers, decide'],...[0,6,12].map((a,i)=>['play.seven('+a+",'practise')",'Recommendations '+(a+1)+' to '+[6,12,17][i],()=>play.known17(a)+' of '+[6,6,5][i]+' known'])]
 function path(){
  const next=every.find(x=>!passed(x.id)),n=caught(),half=play.half(),lost=x=>tried.has(x.id)&&!passed(x.id)
  const said={out:'Not caught yet. Meet the patient',loose:'Still loose. Open the case file to catch',caught:'Caught',rattle:'Rattling. 3 scenes to keep',kept:'Caught for good'}
  const spots=every.map(x=>{const st=state(x);return {id:x.id,bed:x.bed,lvl:lvl(x),state:st,say:'Difficulty '+lvl(x)+' of 4. '+said[st]+(st==='out'?'':'. '+kin.of(x.id).who),js:'nightWard.'+(st==='out'?'start':st==='loose'||st==='rattle'?'open':'meet')+"('"+x.id+"')"}})
  const tally=taman.places.map(p=>[p.beds.filter(id=>held(by(id))).length,p.beds.length])
  const asLine=line(spots,next)
  return '<div class="learnPage practisePage nwPage pathPage"><section class="kinHead">'+cik.bug(n===kin.all.length?'furious':n?'caught':'smug')+'<span><b>'+kin.says(n)+'</b><small>Caught: '+n+' of '+kin.all.length+'</small></span></section>'+ // Loose and rattling ones are met on the road itself, from their own bed (owner's decision, 31 Dec 2026).

   (half?'<button type="button" class="practiseRow carry" onclick="play.resume()"><span>Carry on<small>'+half.title+'</small></span></button>':'')+
   (next?'<button type="button" class="hero nextBed" onclick="nightWard.start(\''+next.id+'\')"><small>'+(lost(next)?'She got away. Try again':n?'Next patient':'Start here')+'</small><b>Bed '+next.bed+'</b><span>'+(next.tag?next.tag+'. ':'')+next.age+' years, day '+next.day+' of dengue. About '+(next.nodes?4:3)+' minutes.</span></button>':
    '<section class="nwCard"><h4>Every patient passed</h4><p>Play any bed again, or open a case file from any place on the road.</p></section>')+
   '<div class="tmSwitch" role="group" aria-label="Show the road as">'+['Map','List'].map((t,i)=>'<button type="button" aria-pressed="'+(asList===!!i)+'" onclick="nightWard.view('+!!i+')">'+t+'</button>').join('')+'</div>'+
   (asList?asLine:taman.draw(spots,tally,next?.id,n===kin.all.length))+'<p class="tmKey">'+taman.drops(1)+' easier, '+taman.drops(4)+' harder. Tap '+(asList?'a place':'a building')+' to see its CPG pages and case files.</p>'+
   '<button type="button" class="quizMe" onclick="play.quick()"><b>Just quiz me</b><small>6 questions, 1 minute'+(play.dues()?'. '+play.dues()+' to review':'')+'</small></button>'+
   '<details class="mapList"><summary>Patient stories</summary>'+
   levels.map((t,i)=>{const old=patients.filter(p=>stories[i].includes(p.g)),read=old.filter(p=>play.told(p.id)).length
    return '<details class="nwOld"><summary>'+t+'<span>'+read+' of '+old.length+'</span></summary>'+old.map(p=>'<button type="button" onclick="play.start(\''+p.id+'\')"><span>'+p.title+'<small>'+p.name+'</small></span><b>'+(play.told(p.id)?'Done':'')+'</b></button>').join('')+'</details>'}).join('')+'</details>'+
   '<section class="nwCard"><h4>To catch one</h4><p>Pass the night shift: catch it early, treat by the CPG, and hand over well. Then close the case file. There is no timer.</p></section>'+limitList()+'<p class="learnNote">All patients are fictional and every response is simulated. Passing a bed is practice, not proof of competence.</p>'+play.saved()+'</div>'
 }
 // The same road as a rail line: every case by name, with how much of the CPG each place has covered.
 let asList=false
 function view(list){asList=list;learnV3.redraw(true);document.querySelector('.tmSwitch [aria-pressed=true]')?.focus({preventScroll:true})}
 function line(spots,next){
  const seen=usedPages(),name={out:'',loose:'Still loose',caught:'Caught',rattle:'Rattling the glass',kept:'Kept for good'}
  return '<div class="rail">'+taman.places.map((p,i)=>{const [a,b]=p.ch.reduce(([x,y],[,l])=>{const [c,d]=share(l,seen);return [x+c,y+d]},[0,0])
   return '<section class="rl'+i+'"><button type="button" class="rlHead" onclick="nightWard.place('+i+')"><b>'+p.name+'</b><span>CPG pages '+a+' of '+b+' <i aria-hidden="true">›</i></span></button>'+
    p.beds.map(id=>{const s=spots.find(x=>x.id===id),x=by(id),up=x===next,out=s.state==='out',note=up?(tried.has(id)?'Got away. Next stop':'Next stop'):out&&tried.has(id)?'Got away':name[s.state]
     return '<button type="button" class="rlStop is-'+s.state+(up?' up':'')+'" onclick="'+s.js+'"><i aria-hidden="true">'+(up?train:out?'':kin.draw(id,''))+'</i><span><b>'+(out?caseFiles[id].title:kin.of(id).who)+'</b><small>Bed '+x.bed+(note?'. '+note:'')+' '+taman.drops(lvl(x))+'</small></span></button>'}).join('')+
    (p.beds.length?'':'<button type="button" class="rlStop rlEnd" onclick="nightWard.place('+i+')"><i aria-hidden="true">'+cik.bug('smug')+'</i><span><b>Last stop</b><small>Cik Aedes waits here</small></span></button>')+'</section>'}).join('')+'</div>'
 }
 const train='<svg viewBox="0 0 38 48"><rect width="38" height="43" rx="10" fill="#17468f"/><rect x="5" y="7" width="28" height="15" rx="4" fill="#cfe9fa"/><path d="M19 7v15" stroke="#17468f" stroke-width="2.5"/><circle cx="9" cy="32" r="3.6" fill="#ffe08a"/><circle cx="29" cy="32" r="3.6" fill="#ffe08a"/><path d="M7 43l-3 5M31 43l3 5" stroke="#46536a" stroke-width="3" stroke-linecap="round"/></svg>'
 // ---- one place on the road: its beds, its case files and the CPG pages it holds ----
 const by=id=>all.find(x=>x.id===id),usedPages=()=>new Set(play.files().flatMap(id=>caseFile.pages(id)))
 // The pages of one chapter that any case file uses, and how many of them are in a file you finished.
 const inside=(list,p)=>list.some(([a,z])=>typeof p==='string'?p===a:p>=a&&p<=(z??a)),book=[...new Set(Object.keys(caseFiles).flatMap(id=>caseFile.pages(id)))]
 const share=(list,seen)=>{const all=book.filter(p=>inside(list,p));return [all.filter(p=>seen.has(p)).length,all.length]}
 let spot=null
 function place(i){spot=i;learnV3.show('night')}
 const caseRow=x=>{const c=caseFiles[x.id],st=play.files().includes(x.id);return '<button type="button" class="placeRow" onclick="nightWard.open(\''+x.id+'\',true)"><span>'+c.title+'<small>'+c.who+'. '+(caseFile.half(x.id)?'Carry on':'Full case, '+c.sc.length+' scenes, about '+Math.round(c.sc.length*.85)+' minutes')+'</small></span><b>'+(st?'✓<span class="vh">finished</span>':'Case file')+'</b></button>'}
 function placePage(){
  const p=taman.places[spot],seen=usedPages(),n=caught(),end=!p.beds.length,rows=p.ch.map(([name,list])=>[name,list,...share(list,seen)]),got=rows.reduce((a,r)=>a+r[2],0),whole=rows.reduce((a,r)=>a+r[3],0)
  return '<div class="learnPage nwPage placePage"><header class="placeHead">'+taman.building(spot)+'<div><h3 id="qHead" tabindex="-1">'+p.name+'</h3><p>'+p.line+'</p></div></header>'+
   (end?'<section class="kinHead">'+cik.bug(n===kin.all.length?'furious':'smug')+'<span><b>'+(n===kin.all.length?'Fine. You win. Now clear the water at home, every week.':'Catch my whole family first. Then we talk.')+'</b><small>'+n+' of '+kin.all.length+' caught, '+play.files().length+' of '+Object.keys(caseFiles).length+' case files, '+book.filter(q=>seen.has(q)).length+' of '+book.length+' CPG pages</small></span></section>':
   p.beds.map(by).map(x=>'<section class="nwCard placeBed"><h4>Bed '+x.bed+' '+taman.drops(lvl(x))+'</h4>'+(state(x)==='out'?'':'<p>'+kin.of(x.id).who+'. '+{loose:'Still loose: close the case file to catch '+(kin.of(x.id).male?'him':'her'),caught:'Caught',rattle:'Rattling the glass',kept:'Yours for good'}[state(x)]+'.</p>')+
    '<button type="button" class="placeRow" onclick="nightWard.start(\''+x.id+'\')"><span>'+x.name+', '+x.age+'<small>'+(x.tag?x.tag+'. ':'')+'Night shift, about '+(x.nodes?4:3)+' minutes</small></span><b>'+(passed(x.id)?'✓<span class="vh">passed</span>':'Night shift')+'</b></button>'+caseRow(x)+'</section>').join(''))+
   (p.stop===undefined?'':'<button type="button" class="pathStop" onclick="'+stops[p.stop][0]+'"><span>'+stops[p.stop][1]+'<small>'+stops[p.stop][2]()+'</small></span></button>')+
   (end?extraFiles():'')+
   '<section class="nwCard"><h4>In the CPG</h4><p>'+got+' of '+whole+' pages met in case files you finished</p><div class="placePages">'+rows.map(([name,list,a,b])=>'<a target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+pdf(list[0][0])+'"><span>'+name+'<small>p. '+list.map(([x,z])=>z&&z!==x?x+' to '+z:x).join(', ')+'</small></span><b>'+(a===b?'✓<span class="vh">all met</span>':a+' of '+b)+'</b></a>').join('')+'</div></section></div>'
 }
 // Files that belong to no bed. Earned, not given: they open once every one of the bed files is closed.
 const loose=()=>Object.keys(caseFiles).filter(id=>!by(id))
 function extraFiles(){const ids=loose();if(!ids.length)return ''
  const beds=every.map(x=>x.id),left=beds.filter(id=>!play.files().includes(id)).length
  return '<section class="nwCard placeBed"><h4>The district file</h4>'+(left?'<p>Close the '+(left===1?'last bed case file':'remaining '+left+' bed case files')+' to open it.</p>':'<p>Beyond the ward. What the health office does with the case you notified.</p>')+
   ids.map(id=>{const c=caseFiles[id],st=play.files().includes(id)
    return left?'<p class="placeShut"><b>'+c.title+'</b><small>'+c.sc.length+' scenes. Locked</small></p>':
     '<button type="button" class="placeRow" onclick="nightWard.open(\''+id+'\',true)"><span>'+c.title+'<small>'+c.who+'. '+(caseFile.half(id)?'Carry on':c.sc.length+' scenes, about '+Math.round(c.sc.length*.85)+' minutes')+'</small></span><b>'+(st?'✓<span class="vh">finished</span>':'Case file')+'</b></button>'}).join('')+'</section>'}
 const pdf=p=>typeof p==='string'?19+['xiv','xv','xvi','xvii'].indexOf(p):p+22
 // Passing the bed brings the glass down. Closing the case file catches her. Three days later she rattles, and three of its scenes again keep her for good. A caught one is never lost.
 const REST=3,state=x=>x.free?(!play.files().includes(x.id)?'loose':play.kin(x.id)===2?'kept':play.since(x.id)>=REST?'rattle':'caught'):!passed(x.id)?'out':play.kin(x.id)===2?'kept':!play.kin(x.id)?'loose':play.since(x.id)>=REST?'rattle':'caught'
 const held=x=>!['out','loose'].includes(state(x)),freeFile=()=>loose()[0]
 const gotFree=()=>{const id=freeFile();return !!id&&play.files().includes(id)}
 const caught=()=>every.filter(held).length+(gotFree()?1:0)
 // One of the caught, to read again. The others caught are one tap away.
 let look=null
 function meet(id){look=id;spot=null;learnV3.show('night')}
 function card(){
  const got=every.filter(held),x=got.find(b=>b.id===look)||got[0];if(!x)return path()
  const k=kin.of(x.id),st=state(x),i=got.indexOf(x),go=d=>got[(i+d+got.length)%got.length].id,days=REST-play.since(x.id)
  return '<div class="learnPage nwPage catchPage"><h3 id="qHead" tabindex="-1">'+k.who+'</h3>'+kin.draw(x.id)+'<section class="nwCard">'+tell(k)+'<p class="kinState">'+(st==='kept'?'Yours for good':st==='rattle'?'Rattling the glass':'Rattles in '+days+(days===1?' day':' days'))+'</p>'+'</section>'+
   '<div class="learnNext">'+(got.length>1?btn("meet('"+go(-1)+"')",'Previous')+btn("meet('"+go(1)+"')",'Next one'):'')+btn("start('"+x.id+"')",'Play bed '+x.bed+' again')+btn("open('"+x.id+"',true)",play.files().includes(x.id)?'Open the case file again':'Open the case file')+'</div>'+
   '<p class="learnNote">Dengue spreads through the bites of female Aedes aegypti and Aedes albopictus. '+cite(2)+' The characters are ours, not the CPG’s.</p></div>'
 }
 const tell=k=>'<h4>'+k.nick+'</h4><p class="kinWho">'+k.who+', '+(k.albo?'<i>'+k.role+'</i>':k.role)+'</p><p>'+k.trick+(k.bite?' '+cite(k.bite):'')+'</p><p><b>'+k.tell+'</b> '+cite(k.p)+'</p>'
 // On its own screen, after the result and never on it.
 function catchPage(){
  const {x}=run,k=kin.of(x.id),n=caught(),next=x.free?null:nextBed(x),home=taman.places.find(p=>p.beds.includes(x.id))||taman.places[taman.places.length-1],whole=x.free?every.every(held):home.beds.every(id=>held(by(id))),st=state(x)
  if(st==='loose'){const c=caseFiles[x.id];return '<div class="learnPage nwPage catchPage"><h3 id="qHead" tabindex="-1">Quick. '+(k.male?'He':'She')+' is still loose</h3>'+kin.draw(x.id,'loose')+'<section class="nwCard"><h4>'+k.nick+'</h4><p class="kinWho">'+k.who+', '+(k.albo?'<i>'+k.role+'</i>':k.role)+'</p><p>Close one case file to catch '+(k.male?'him':'her')+'.</p><p><b>'+c.title+'</b><br>'+c.who+'. '+c.sc.length+' scenes, about '+Math.round(c.sc.length*.85)+' minutes.</p></section><div class="learnNext">'+btn("open('"+x.id+"')",'Open the case file','primary')+btn('leave()','Later')+'</div></div>'}
  return '<div class="learnPage nwPage catchPage"><h3 id="qHead" tabindex="-1">'+(st==='kept'?k.who+' is yours for good':'You caught '+k.who)+'</h3>'+kin.draw(x.id,'fresh')+'<section class="nwCard">'+tell(k)+'</section>'+
   (n===kin.all.length?'<section class="kinHead">'+cik.bug('furious')+'<span><b>'+kin.says(n)+'</b><small>All '+n+' caught</small></span></section>':'<p class="kinCount">'+(whole?home.name+' is clear. ':'')+n+' of '+kin.all.length+' caught</p>')+
   '<div class="learnNext">'+(next?btn("start('"+next.id+"')",'Next: bed '+next.bed,'primary'):'')+btn('leave()','Back to the road',next?'':'primary')+'</div></div>'
 }
 function seeCatch(){if(run?.fresh&&run.step==='result'){run.step='catch';show()}}
 // The case file (cases.js). No mosquito inside it: some scenes are about shock and death. all = from a place page: always the whole file.
 let set=null
 function open(id,whole){const x=by(id);if(!x){if(!caseFiles[id])return;caseFile.open(id,false);set={x:null,id};on=true;learnV3.at('night');return show()}caseFile.open(id,!whole&&state(x)==='rattle'&&play.files().includes(id));set={x};on=true;learnV3.at('night');show()}
 // A file finished well: the bed first, then she is caught; when she rattles she is kept.
 function closed(id,review){const x0=by(id);if(!x0){const was=play.kin(id);if(!review)play.file(id);play.hold(id,review?2:1);if(set)set.fresh=play.kin(id)>was;return}const st=state(x0);if(!review)play.file(id);const was=play.kin(id);if(review||st==='rattle')play.hold(id,2);else play.hold(id,1);set.fresh=passed(id)&&play.kin(id)>was}
 const after=(id,pass)=>{const x=by(id);if(!x)return !pass?btn('leave()','Later'):set?.fresh?btn('caughtFree()','Now catch her','primary'):btn('leave()','Back to the road','primary');const k=kin.of(id),h=k.male?'him':'her';return !pass?btn('leave()','Later'):set.fresh?btn('caughtNow()',play.kin(id)===2?'See '+k.who:'Now catch '+h,'primary'):passed(id)?btn('leave()','Back to the road','primary'):'<p>'+k.who+' is still hiding. Pass the night shift at bed '+x.bed+' to catch '+h+'.</p>'+btn("start('"+id+"')",'Go to bed '+x.bed,'primary')+btn('leave()','Later')}
 function caughtFree(){const id=freeFile();set=null;caseFile.drop();run={x:{id,free:1},step:'catch'};show()}
 function caughtNow(){const {x}=set;set=null;caseFile.drop();run={x,step:'catch'};show()}
 // The sum changes from bed to bed, as the sign that gives the patient away does.
 const kind=()=>run.x.work[run.at],WORK={
  pp:{q:()=>'Pulse pressure at '+said[run.at]+'?',v:pp,f:v=>v,hint:()=>'Systolic BP minus diastolic BP',how:x=>{const [s,d]=pair(x.bp[run.at]);return 'Take the diastolic from the systolic: '+s+' minus '+d+'.'},say:()=>''},
  hct:{q:()=>'How far is the HCT above usual?',v:rise,f:v=>v+'%',hint:x=>'(Now minus usual) ÷ usual. Usual is '+x.usual+'%.',how:x=>'Take '+x.usual+' from '+x.hct[run.at]+', then divide by '+x.usual+'.',say:(x,v)=>'HCT is '+(v?v+'% above usual':'at '+his(x)+' usual')+'. A rise of 20% marks plasma leakage. '+cite(17)},
  ur:{q:()=>'Urine in mL/kg/h?',v:(x,i)=>+kgh(x,i).toFixed(1),f:v=>v.toFixed(1),hint:x=>x.ur[run.at]+' mL in 4 hours, '+x.kg+' kg',how:x=>'Divide '+x.ur[run.at]+' by 4 hours, then by '+x.kg+' kg.',say:(x,v)=>'Urine is '+v.toFixed(1)+' mL/kg/h. The CPG asks for at least 0.5. '+cite(31)}}
 function sums(){
  const {x}=run,k=WORK[kind()]
  return '<div class="nwAsk"><h4 id="nwQ" tabindex="-1">'+k.q()+'</h4><p id="nwSay" aria-live="polite">'+(run.slip?'Not '+run.slip+'. '+k.how(x):k.hint(x))+'</p><div class="nwPick">'+run.opts.map((o,i)=>btn('sum('+i+')',k.f(o))).join('')+'</div></div>'
 }
 function chartPage(){
  const {x,at,told}=run
  return '<div class="learnPage nwPage nwPlay">'+who(x)+chart(x,at,told)+'<div class="nwDo">'+(told?'<h4 id="nwQ" tabindex="-1" class="vh">Call, or wait?</h4>'+(kind()&&kind()!=='pp'?'<p class="nwSum">'+WORK[kind()].say(x,WORK[kind()].v(x,at))+'</p>':'')+'<div class="nwGo">'+btn('call()','Call the MO now','primary')+btn('wait()',at<LAST?'Next reading, '+said[at+1]:'Finish the night, no call')+'</div>':sums())+'</div></div>'
 }
 function callPage(){
  const {x,at,picked,list}=run,left=five-picked.length
  return '<div class="learnPage nwPage nwCallPage">'+'<header class="nwWho"><p>'+(x.nodes?x.to+' picks up':'It is '+said[at]+(at===2?'.':'')+' The MO picks up')+'</p><h3 id="qHead" tabindex="-1">What do you say?</h3><p>Pick the five facts that matter most about '+x.name+'. They go into your SBAR.</p></header>'+
   '<div class="nwFacts">'+list.map((k,i)=>'<button type="button" aria-pressed="'+picked.includes(i)+'" onclick="nightWard.pick('+i+')">'+words(i)+'</button>').join('')+'</div>'+
   btn('make()',left?left===five?'Pick five':'Pick '+left+' more':'Make the call','primary nwMake')+(x.nodes?'':btn('unsay()','Back to the chart','nwBack'))+'</div>'
 }
 const words=i=>{const {x,at,list}=run,k=list[i];return x.facts?x.facts[k]||k:x.less.includes(k)?k:fact(x,k,at)}
 function verdict(){
  const {x,called}=run,L=limitAt(x),F=x.first?.[0]
  const names=L<0?'':over(x,L).map(l=>small(l[0])).join(', ')
  if(L<0)return called===null?['Right. No call needed','Nothing reached the chart’s limits, and nothing kept getting worse.']:['You called at '+said[called],'Nothing had reached the chart’s limits, and nothing kept getting worse. If you are worried, calling is still fine.']
  if(called===null)return ['Nobody called tonight','A call was due at '+said[L]+': '+names+'.']
  if(called>L)return ['You called at '+said[called]+', '+2*(called-L)+' hours late','A call was due at '+said[L]+': '+names+'.']
  if(called===L)return ['You called at '+said[called],'That is when a call is due: '+names+'.']
  if(called>=F)return ['Good catch at '+said[called],'You saw the change '+2*(L-called)+' hours before a call was due.']
  return ['You called at '+said[called],'Nothing had clearly changed yet. If you are worried on a real ward, calling is still fine. To pass, play again and find the first change.']
 }
 function said5(){
  const {x,called,picked,list}=run;if(!run.made)return ''
  const missed=x.keys.filter(k=>!picked.some(i=>list[i]===k)),extra=picked.filter(i=>x.less.includes(list[i]))
  const right=five-missed.length,back=i=>/^(was|drip)$/.test(list[i])||/^NS1/.test(list[i]),B=picked.filter(back),A=picked.filter(i=>!back(i))
  // SBAR. The suspicion is said only once something had changed.
  const sbar=()=>'<dl class="nwSbar">'+[['Situation','Doctor, I am calling about '+x.name+', '+x.age+', bed '+x.bed+'. I am worried about '+him(x)+'.'],['Background',['Day '+x.day+' of dengue',...B.map(words)].join('. ')+'.'],['Assessment',A.map(words).join('. ')+'.'+(called>=x.first[0]?' I suspect '+x.sus+'.':'')],['Recommendation',x.ask||'Please come and review '+him(x)+' now. What should I do while you are on the way?']].map(([k,t])=>'<div><dt>'+k+'</dt><dd>'+t+'</dd></div>').join('')+'</dl>'
  return '<section class="nwCard"><h4>Your call: '+right+' of '+five+' that matter</h4>'+sbar()+
   (missed.length?'<p><b>Add next time:</b></p><ul>'+missed.map(k=>'<li>'+fact(x,k,called)+'</li>').join('')+'</ul>':'')+(extra.length?'<p><b>This can wait:</b> '+extra.map(words).join('. ')+'.</p>':'')+'</section>'
 }
 // What makes a pass: caught early, treated by the CPG, handed over well.
 const ticks=()=>'<section class="nwCard"><h4>'+(run.marks.every(m=>m[0])?'Bed passed':'Not passed yet')+'</h4><ul class="nwTicks">'+run.marks.map(([ok,t,s])=>'<li class="'+(ok?'yes':'')+'"><i aria-hidden="true">'+(ok?'✓':'○')+'</i><span><b>'+t+'</b>'+(s?' '+s:'')+'<span class="vh">'+(ok?' Yes':' Not yet')+'</span></span></li>').join('')+'</ul></section>'
 const told5=()=>run.x.keys.filter(k=>run.picked.some(i=>run.list[i]===k)).length
 function mark(){
  const {x,called}=run,L=limitAt(x)
  run.marks=L<0?[[called===null,'Read it right.',called===null?'No call was needed.':'Nothing on the chart asked for a call.']]:[[called!==null&&called<=L&&called>=x.first[0],'Caught early.',called===null?'Nobody called.':called>L?'The call came late.':called<x.first[0]?'You called before the first change.':''],[!!run.made&&told5()>=4,'Handed over well.',run.made?told5()+' of 5 facts that matter.':'There was no call.']]
 }
 // Lines for the whole night. After the call they are pale: the simulated course without one.
 function trend(){
  const {x,called}=run,W=340,h=190,X=i=>44+i*62,rr=!!x.plot,one={rr:['Respiratory rate, all night',x.rr,'RR',24,'Call above 24'],hct:['HCT, all night',x.hct,'HCT',x.fell?0:x.usual*1.2,'20% above usual']}[x.plot],lim=one?.[3],sets=rr?[[one[1],'pr',one[2]]]:[[x.bp.map(b=>pair(b)[0]),'bp','Systolic'],[x.bp.map(b=>pair(b)[1]),'bp','Diastolic'],[x.pr,'pr','Pulse']]
  const all=sets.flatMap(s=>s[0]).filter(v=>v!=='').concat(lim?[lim]:[]),lo=Math.min(...all)-(rr?3:8),hi=Math.max(...all)+(rr?3:12),y=v=>+(h-(v-lo)/(hi-lo)*(h-10)).toFixed(1),end=called===null?LAST:called
  const pts=(a,f,t)=>a.map((v,i)=>[i,v]).filter(([i,v])=>v!==''&&i>=f&&i<=t).map(([i,v])=>X(i)+','+y(v)).join(' ')
  const area=(f,t)=>rr||t<=f?'':'<polygon points="'+pts(sets[0][0],f,t)+' '+pts(sets[1][0],f,t).split(' ').reverse().join(' ')+'"/>'
  const line=(f,t)=>area(f,t)+sets.map(([a,c])=>'<polyline class="'+c+'" points="'+pts(a,f,t)+'"/>'+a.map((v,i)=>v!==''&&i>=f&&i<=t&&(i>f||!f)?'<circle class="'+c+'" cx="'+X(i)+'" cy="'+y(v)+'" r="4.5"/>':'').join('')).join('')
  // Names sit at the left end, where the three lines are furthest apart.
  const tag=sets.map(([a,c,n],j)=>'<text class="'+c+'" x="'+(X(0)-2)+'" y="'+(y(a[0])+((rr?a[LAST]>a[0]:x.pr[0]<sets[1][0][0]?j===2:j===1)?20:-10))+'">'+n+' '+a[0]+'</text>').join(''),ends=sets.map(([a,c],j)=>'<text class="'+c+'" x="'+(X(LAST)+8)+'" y="'+(y(a[LAST])+5+nudge(sets,j,y))+'">'+a[LAST]+'</text>').join('')
  const say=rr?one[0]+': '+one[1].filter(v=>v!=='').join(', ')+'. '+(lim?one[4]+'.':''):'BP through the night: '+x.bp.join(', ')+'. Pulse: '+x.pr.join(', ')+'.'
  return '<section class="nwCard"><h4>'+(rr?one[0]:'Pulse pressure, all night')+'</h4><svg class="nwTrend" viewBox="0 0 '+W+' '+(h+30)+'" role="img" aria-label="'+say+'">'+(lim?'<path class="lim" d="M40 '+y(lim)+'H300"/><text class="lim" x="'+(X(0)-2)+'" y="'+(y(lim)-7)+'">'+one[4]+'</text>':'')+(end<LAST?'<g class="pale">'+line(end,LAST)+'</g>':'')+'<g>'+line(0,end)+'</g>'+tag+ends+T.map((t,i)=>'<text x="'+X(i)+'" y="'+(h+22)+'" text-anchor="middle">'+t+'</text>').join('')+'</svg>'+(end<LAST?'<p>The pale part is the simulated course without a call.</p>':'')+'</section>'
 }
 // Keeps the three end numbers from sitting on each other.
 function nudge(sets,j,y){
  const at=sets.map(s=>y(s[0].at(-1))),o=at.map((v,k)=>[v,k]).sort((a,b)=>a[0]-b[0]);for(let n=1;n<o.length;n++)if(o[n][0]-o[n-1][0]<16)o[n][0]=o[n-1][0]+16
  return +(o.find(v=>v[1]===j)[0]-at[j]).toFixed(1)
 }
 function story(){
  const {x,called}=run,L=limitAt(x);if(L<0)return ''
  const rows=[[x.first[0],0,'','First change: '+x.first[1]],[L,1,'lim','A call is due: '+over(x,L).map(l=>small(l[0])).join(', ')]]
  if(called!==null)rows.push([called,called<L?.5:2,'you','You called'])
  return '<section class="nwCard"><h4>When did it start?</h4><ol class="nwTime">'+rows.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(([i,,c,t])=>'<li><b>'+T[i]+'</b><span class="'+c+'">'+t+'</span></li>').join('')+'</ol></section>'
 }
 function resultPage(){
  const {x}=run,[head,say]=verdict(),next=nextBed(x)
  return '<div class="learnPage nwPage nwResult"><header class="nwWho"><p>'+x.name+', '+x.age+'</p><h3 id="qHead" tabindex="-1">'+head+'</h3><p>'+say+'</p></header>'+
   '<section class="nwCard"><h4>'+x.what+'</h4><p>'+x.why+' '+cite(x.p)+'</p></section>'+ticks()+trend()+story()+said5()+
   lesson(x,'Next time',x.next)+
   '<details class="nwLimits"><summary>See the full chart</summary>'+chart(x,LAST,true,true)+'<p>Red boxes are the chart’s limits. '+cite(113)+'</p></details>'+
   ways(next)+'</div>'
 }
 const nextBed=x=>{const i=every.indexOf(x);return [...every.slice(i+1),...every.slice(0,i)].find(b=>!passed(b.id))}
 const ways=next=>{const again=!run.marks.every(m=>m[0]);if(run.fresh)return '<div class="learnNext">'+btn('seeCatch()',state(run.x)==='loose'?'Now catch '+(kin.of(run.x.id).male?'him':'her'):'See who you caught','primary')+'</div><p class="learnNote">Fictional patient, simulated response. Only the beds you pass are saved, on this device.</p>';return '<div class="learnNext">'+(again?btn("start('"+run.x.id+"')",'Play again','primary'):next?btn("start('"+next.id+"')",'Next: bed '+next.bed,'primary'):'')+(again&&next?btn("start('"+next.id+"')",'Next: bed '+next.bed):'')+btn('leave()','Back to the road',again||next?'':'primary')+'</div><p class="learnNote">Fictional patient, simulated response. Only the beds you pass are saved, on this device.</p>'}

 // ---- giving the orders, levels 3 and 4 ----
 const clock=h=>{h%=24;return h===0?'12 mn':h<12?h+' am':h===12?'12 noon':h-12+' pm'},spoken=h=>{h%=24;return h===0?'midnight':h<12?h+' a.m.':h===12?'noon':h-12+' p.m.'}
 const gap=x=>x.step||1,hour=()=>run.x.from+(run.cols.length-1)*gap(run.x)
 // The last five readings, in the shape the chart wants.
 function view_(cols,x){
  const n=Math.max(0,cols.length-5),c=cols.slice(n),g=k=>c.map(v=>v[k]),tt=[0,1,2,3,4].map(i=>i<c.length?clock(x.from+(n+i)*gap(x)):''),tube=cols.findIndex(v=>v[8]==='Tube')
  return {name:x.name,act:1,map:x.map,tt,bp:g(0),pr:g(1),rr:g(2),sp:g(3),crt:g(4),hand:g(5),hct:g(6),ur:g(7),row:x.row,hi:x.hi,extra:x.row?c.map((v,i)=>tube>=0&&n+i>=tube?'Tube':v[8]):null,last:c.length-1}
 }
 const nodeNow=()=>{const n=run.x.nodes[run.node];return run.sos?n.sos:n}
 function ready(){if(!run.sos)run.saved[run.node]??=run.cols.slice();const n=nodeNow();run.opts=shuffle([n.ok,...n.no]);run.said=null}
 const seen=()=>{const v=view_(run.cols,run.x);return chart(v,v.last,true)}
 function actPage(){
  const {x,said:s}=run,n=nodeNow()
  return '<div class="learnPage nwPage nwPlay"><header class="nwWho"><h3 id="qHead" tabindex="-1">'+x.name+', '+x.age+'. Day '+x.day+'</h3><p>'+x.line+' Usual HCT '+x.usual+'%.</p></header>'+seen()+'<div class="nwDo">'+
   (s?'<section class="nwSaid '+(s.ok?'good':'bad')+'"><h4 id="nwQ" tabindex="-1">'+s.head+'</h4><p>'+s.why+' '+cite(s.p)+'</p></section><div class="nwGo">'+btn('on_()',s.next,'primary')+'</div>'
    :'<section class="nwAsk"><p>'+n.t+'</p><h4 id="nwQ" tabindex="-1">'+(n.q||'What now?')+'</h4><div class="nwOrders">'+run.opts.map((o,i)=>btn('order('+i+')',o[0])).join('')+'</div></section>')+'</div></div>'
 }
 function order(i){
  if(!run?.x.nodes||run.step!=='act'||run.said)return
  const n=nodeNow(),o=run.opts[i],ok=o===n.ok;if(!o)return
  const at=hour();run.log.push([at,o[0],ok])
  if(ok){run.cols.push(n.col);const last=run.node===run.x.nodes.length-1;run.said={ok,head:o[1],why:o[2],p:o[3],next:last?'Hand over':'Go on'}}
  else{run.wrong++;if(!run.node&&!run.sos)run.slow=true
   if(run.sos)return dead(o)
   run.cols.push(n.bad);run.said={ok,head:run.x.he==='he'?'He gets worse':'She gets worse',why:o[1],p:o[2],next:'What now?'}}
  show(true,'nwQ');reveal()
 }
 function on_(){
  const s=run?.said;if(!s)return
  if(!s.ok)run.sos=true
  else{if(run.node===run.x.nodes.length-1)return over_();run.sos=false;run.node++;const pre=run.x.nodes[run.node].pre;if(pre)run.cols.push(pre)}
  ready();show(true,'nwQ');reveal()
 }
 // The second chance was missed. Said plainly, then what turned it, and a way back to that moment.
 function dead(o){run.step='dead';run.turn=run.node;run.last=o;tried.add(run.x.id);show()}
 function rewind(){const r=run,to=r.turn;r.log.push([hour()+gap(r.x),cap(r.x.he)+' died. You went back',null]);r.cols=r.saved[to].slice();r.node=to;r.sos=false;r.step='act';ready();show(false,'nwQ');reveal()}
 const orders=()=>'<section class="nwCard"><h4>Your orders</h4><ol class="nwTime">'+run.log.map(([h,t,ok])=>'<li><b>'+clock(h)+'</b><span class="'+(ok===null?'nwGone':ok?'good':'lim')+'">'+t+(ok===null?'':'<span class="vh">'+(ok?'. Right':'. Wrong')+'</span>')+'</span></li>').join('')+'</ol></section>'
 function deadPage(){
  const {x,last}=run,n=x.nodes[run.turn]
  return '<div class="learnPage nwPage nwResult nwDead"><header class="nwWho"><p>Simulated patient</p><h3 id="qHead" tabindex="-1">'+x.name+' died before '+spoken(hour()+gap(x)).replace(' ','&nbsp;')+'</h3><p>'+last[1]+' '+cite(last[2])+'</p></header>'+
   '<section class="nwCard"><h4>The turning point</h4><p>'+n.t+'</p><p><b>What could have saved '+him(x)+':</b> '+n.ok[0]+'. '+n.ok[2]+' '+cite(n.ok[3])+'</p></section>'+orders()+
   lesson(x,x.what,x.rule+' '+cite(x.p))+
   '<div class="learnNext">'+btn('rewind()','Go back to that moment','primary')+btn('leave()','Back to the road')+'</div><p class="learnNote">This was a simulation. Real patients do not always follow the right order, or the wrong one.</p></div>'
 }
 function over_(){const x=run.x;run.step='call';run.picked=[];run.list=shuffle([...Object.keys(x.facts),...x.less]);show()}
 function actEnd(){
  const {x}=run,right=run.picked.filter(i=>x.facts[run.list[i]]).length
  run.right=right;run.marks=[[!run.slow,'Acted in time.',run.slow?'The first order was not the right one.':''],[!run.wrong,'Treated by the CPG.',run.wrong?run.wrong+(run.wrong>1?' orders':' order')+' made '+him(x)+' worse.':''],[right>=4,'Handed over well.',right+' of 5 facts that matter.']]
 }
 function actResult(){
  const {x,list,picked}=run,missed=Object.keys(x.facts).filter(k=>!picked.some(i=>list[i]===k)),v=view_(run.cols,x),say=i=>x.facts[list[i]]||list[i],back=i=>x.back.includes(list[i])||/^NS1/.test(list[i])
  return '<div class="learnPage nwPage nwResult"><header class="nwWho"><p>'+x.name+', '+x.age+'</p><h3 id="qHead" tabindex="-1">'+(run.wrong?'Alive, after a hard night':'A good night')+'</h3><p>'+x.end+'</p></header>'+
   ticks()+lesson(x,x.what,x.rule+' '+cite(x.p))+orders()+
   '<section class="nwCard"><h4>Your SBAR: '+run.right+' of 5 that matter</h4><dl class="nwSbar">'+[['Situation','I am calling about '+x.name+', '+x.age+', bed '+x.bed+'. I am worried about '+him(x)+'.'],['Background',['Day '+x.day+' of dengue',...picked.filter(back).map(say)].join('. ')+'.'],['Assessment',picked.filter(i=>!back(i)).map(say).join('. ')+'. I suspect '+x.sus+'.'],['Recommendation',x.ask]].map(([k,t])=>'<div><dt>'+k+'</dt><dd>'+t+'</dd></div>').join('')+'</dl>'+
   (missed.length?'<p><b>Add next time:</b></p><ul>'+missed.map(k=>'<li>'+x.facts[k]+'</li>').join('')+'</ul>':'')+'</section>'+
   '<details class="nwLimits"><summary>See the last readings</summary>'+chart(v,v.last,true,true)+'<p>Red boxes are the chart’s limits. '+cite(113)+'</p></details>'+ways(nextBed(x))+'</div>'
 }
 const page=()=>!on?spot===null?card():placePage():set?caseFile.page():run.step==='catch'?catchPage():run.x.nodes?(run.step==='act'?actPage():run.step==='dead'?deadPage():run.step==='call'?callPage():actResult()):run.step==='call'?callPage():run.step==='result'?resultPage():chartPage()

 // ---- moves ----
 const show=(keep,id='qHead')=>{learnV3.redraw(keep);$n(id)?.focus({preventScroll:true})}
 const near=[[-10,10],[4,10],[-10,-4]]
 function options(){const k=kind();run.slip=0;run.told=!k;if(!k){run.opts=[];return}
  const g=WORK[k].v(run.x,run.at),n=(run.at+beds.indexOf(run.x))%3
  const by=k==='pp'?near[n]:k==='hct'?(g<6?[4,9]:[[-5,5],[5,10],[-9,-4]][n]):g<.5?[.3,.8]:[[-.4,.4],[.3,.7],[-.3,.5]][n]
  run.opts=[g,...by.map(d=>k==='ur'?+(g+d).toFixed(1):g+d)].sort((a,b)=>a-b)}
 // The sums and the buttons sit under the chart. Bring them up clear of the bottom bar, which is redrawn just after the page.
 const reveal=()=>requestAnimationFrame(()=>{const d=document.querySelector('.nwDo');if(!d)return;const box=$n('learnV3'),bar=[...document.querySelectorAll('.footBar')].find(b=>b.offsetHeight)?.getBoundingClientRect().top??innerHeight,need=d.getBoundingClientRect().bottom+18-bar;if(need>0&&!matchMedia('(min-width:1024px)').matches)box.scrollTop+=need})
 function start(id){const x=every.find(b=>b.id===id);if(!x)return
  if(set){set=null;caseFile.drop()}
  if(x.nodes){run={x,step:'act',cols:x.cols.slice(),node:0,sos:false,wrong:0,slow:false,log:[],saved:{},picked:[],list:[],made:false};on=true;ready();learnV3.at('night');show();return}
  run={x,at:0,step:'chart',called:null,picked:[],list:[],made:false};on=true;options();learnV3.at('night');show()}
 function sum(i){if(!run||run.told)return;const k=WORK[kind()],n=run.opts[i];if(n!==k.v(run.x,run.at)){run.slip=k.f(n);show(true,'nwQ');return}run.told=true;run.slip=0;show(true,'nwQ');reveal()}
 function wait(){if(!run?.told||run.step!=='chart')return;if(run.at<LAST){run.at++;options();show(true,'nwQ');reveal()}else end()}
 function call(){if(!run?.told||run.step!=='chart')return;run.called=run.at;if(!run.x.keys.length)return end();run.step='call';run.picked=[];run.list=shuffle([...run.x.keys,...run.x.less]);show()}
 function unsay(){run.step='chart';run.called=null;show(false,'nwQ');reveal()}
 function pick(i){const p=run.picked,n=p.indexOf(i);if(n>=0)p.splice(n,1);else if(p.length<five)p.push(i);else return;learnV3.redraw(true);document.querySelectorAll('.nwFacts button')[i].focus({preventScroll:true})}
 function make(){if(run?.picked.length!==five)return;run.made=true;end()}
 function end(){if(run.x.nodes)actEnd();else mark();run.step='result';tried.add(run.x.id);if(run.marks.every(m=>m[0])){run.fresh=!passed(run.x.id);play.night(run.x.id)}show()}
 function leave(silent){on=false;if(set){set=null;caseFile.drop()}if(!silent)learnV3.show('practise')}
 // The strip on Home: the part of the road where the next patient waits. Not shown while a patient is being assessed.
 // After a bed is passed the strip travels to the next one, once. Nothing is saved for this: it compares with what Home showed last.
 let shown_=null,listening=false
 function home(){
  const l=$('learnV3');if(l&&!listening){listening=true;l.addEventListener('close',fresh)}
  const now=every.find(x=>!passed(x.id))||null,was=shown_,covered=!!l?.open&&was
  const next=covered?was.next:now,n=covered?was.n:caught(),from=!covered&&was?.next&&now&&was.next!==now?was.next:null
  if(!covered)shown_={next,n}
  const s=taman.stretch(next?.id),f=from&&taman.stretch(from.id),pin=(x,p,c)=>'<i class="trPin'+c+'" style="left:'+p.x+';top:'+p.y+'">'+x.bed+'</i>'
  return '<button type="button" class="trainHome'+(from?' go':'')+'" onclick="nightWard.road()"><span class="trMap" aria-hidden="true"><span style="--to:'+s.at+(f?';--from:'+f.at:'')+'">'+(f?pin(from,f,' old'):'')+(next?pin(next,s,''):'')+'</span></span><span class="trText"><b>Dengue CPG training</b><small>'+(next?n+' of '+every.length+'. Next: Bed '+next.bed:'Every patient passed')+'</small></span></button>'
 }
 // Learn opens over Home, so the strip is drawn again when Learn closes.
 function fresh(){const e=document.querySelector('.trainHome'),now=every.find(x=>!passed(x.id))||null;if(!e||shown_.next===now&&shown_.n===caught())return;const on=document.activeElement===e;e.outerHTML=home();if(on)document.querySelector('.trainHome').focus({preventScroll:true})}
 // From Home the map opens with the next bed in view.
 function road(){learnV3.open();const s=document.querySelector('.tmSpot.next'),d=$('learnV3');if(s){const r=s.getBoundingClientRect();if(r.bottom>innerHeight-90)d.scrollTop+=r.top-innerHeight/2}}
 return {page,path,home,road,meet,strip:()=>{const n=every.find(x=>!passed(x.id));return every.some(x=>passed(x.id))?'<button type="button" class="practiseRow tmStrip" onclick="learnV3.show(\'practise\')"><span>'+caught()+' of '+kin.all.length+' Aedes caught<small>'+(n?'Next: bed '+n.bed:'Every patient passed')+'</small></span></button>':''},seeCatch,open,closed,after,caughtNow,caughtFree,place,view,state:id=>{const x=by(id);return x?state(x):state({id,free:1})},start,sum,wait,call,unsay,pick,make,leave,on:()=>on,back:v=>{on=v&&!!(run||set)},order,on_,rewind,count:caught,size:every.length,ids:every.map(x=>x.id),test:{share,book,beds,acts:nightActs,view_,T,limits,more,kgh,rise,over,limitAt,pp,map,fact,get run(){return run},get set(){return set}}}
})()
