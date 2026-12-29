// Short, transient reviews. Keep the underlying questionnaire intact.
const roundUI=(()=>{
const titles=['Consultant round','What am I missing?','Fluid paradox','Disease trajectory']
const scenarios=[
['Persistent shock despite fluid','Compare perfusion before and after the last intervention. Look for continued leakage, occult loss, pump failure and vasoplegia. Mixed mechanisms are possible.',22,'shock','Persistent shock'],
['Falling HCT, worsening shock','Check the sample and timing against fluid given. Dilution can lower HCT, but instability raises concern for occult bleeding. Assess both in parallel.',77,'blood','Bleeding review'],
['Rising HCT, positive balance','Recorded intake can coexist with intravascular depletion. Review leakage, serial perfusion and congestion before deciding on more fluid.',75,'fluid','Further fluid'],
['Persistent oliguria','Check collection time, catheter patency and retention. Review perfusion, renal injury, venous congestion and possible raised abdominal pressure.',88,'urine','Urine assessment'],
['Lactate rising despite better BP','Recheck the sample, peripheral perfusion and cardiac output. Review adrenergic drugs and reduced hepatic clearance alongside ongoing hypoperfusion.', 'lactateReview','metabolic','Metabolic review'],
['Increasing oxygen requirement','Compare effort and oxygen support. Use lung and cardiac ultrasound to assess effusion, oedema and pump dysfunction. Consider ARDS. If ventilated, check tube and circuit.',87,'resp','Respiratory review'],
['Persistent or recurrent fever','Reconsider the diagnosis and look for secondary infection. Review cytopenias, ferritin and organ dysfunction for possible HLH in parallel.',85,'infection','Infection review']]
evidence.roundSources=['Table 14, p. 49 · pp. 52–55','Assess perfusion, response and congestion together. Reconsider occult blood loss when the response is unexpected. The six questions are an app adaptation.']
evidence.fluidSources=['Figure 13 and Recommendation 8 · pp. 52–53','Assess fluid responsiveness and tolerance together. The four quadrants are a bedside interpretation.']
evidence.trendSources=['§4.2 · pp. 9–11 · Tables 9–10, pp. 38–39','The curves illustrate possible phase changes. They are schematic and cannot predict an individual course.']
evidence.lactateReview=['Lactate kinetics in shock · supplementary ICU review','Trend lactate alongside bedside perfusion. Interpretation is extrapolated from critical care evidence, including septic shock.','ICU']
const qs=[
['Which phase?','Febrile','Critical','Reabsorption','Uncertain'],
['Is perfusion adequate?','Adequate','Impaired','Uncertain'],
['Is plasma leakage ongoing?','Likely','Unlikely','Uncertain'],
['Occult bleeding?','Suspected','Unlikely','Uncertain'],
['Is fluid accumulating?','Likely','Unlikely','Uncertain'],
['What needs reassessment next?','Perfusion','Bleeding','Leakage','Fluid tolerance','Monitoring interval']]
const trend=[
['Temperature','Fever','Settling','Normalising',[2,1,4,9,17,17,17]],
['HCT','Baseline','May rise','Falls or stabilises',[15,15,13,3,7,13,14]],
['Platelets','Falling','Low','Recovering',[2,5,11,16,17,12,4]],
['Plasma leakage','Limited','May peak','Resolves',[17,17,13,2,9,17,17]],
['Circulating volume','Variable','May fall','May recover',[6,7,9,17,11,5,6]],
['Urine output','Variable','May fall','Diuresis',[10,10,13,17,11,2,7]],
['Overload risk','Variable','May increase','May persist',[17,17,15,11,4,3,12]]]
const quadrants=[
['Responsive · tolerant','Potential flow benefit. Check the cause of hypoperfusion and the response to previous fluid. Reassess flow and tolerance after any intervention.','fluid'],
['Responsive · limited tolerance','Flow may increase while congestion worsens. Review pulmonary and venous congestion, cardiac function and bleeding before further volume.','cardiac'],
['Unresponsive · tolerant','Tolerance alone does not imply benefit. Verify test conditions and look for bleeding, vasoplegia or cardiac dysfunction.','shock'],
['Unresponsive · limited tolerance','Review congestion and pump function. Reconsider the shock mechanism before repeating fluid.','cardiac']]
let state=[],stack=[],page=0
const dlg=()=>$('roundPanel')
const button=(label,cmd,attr='')=>'<button type="button" '+attr+' onclick="'+cmd+'">'+label+'</button>'
const pick=(label,i,attr)=>button(label,'roundUI.pick('+i+')',attr)
const go=(title,i)=>button(title+' ›','roundUI.open('+i+',true)')
const jump=(label,target)=>button(label+' ›',"roundUI.jump('"+target+"')")
const grid=html=>'<div class="ruGrid">'+html+'</div>'
function reset(){state=[];stack=[]}
function open(i,nested=false){
 if(!nested){reset();if($('library').open)closeLibrary()}
 else stack.push([page,state])
 page=i;state=[]
 if(!dlg().open)dlg().showModal()
 draw()
}
function back(){
 if(state.length&&page!==3)state.pop()
 else if(stack.length)[page,state]=stack.pop()
 else {dlg().close();return}
 draw()
}
function select(i){
 if(page===3||page===1)state=[i]
 else if(page===2&&state.length===2)state[1]=i
 else state.push(i)
 draw()
}
function route(target){
 dlg().close()
 if(/^r[0-9]/.test(target))roundsGuide.show(+target.slice(1))
 else if(target[0]==='t')tool(+target.slice(1))
 else openReference('@'+target)
}
function summary(x){
 const [p,f,l,b,c,n]=x
 let items=[]
 if(f!==0)items.push('Reassess perfusion now. Compare mental state, peripheral perfusion, pulse pressure and urine output. Review shock mechanisms.')
 if(b!==1)items.push('Clarify concealed (occult) loss now. Compare serial HCT with perfusion and the timing of fluid or transfusion.')
 if(c!==1)items.push('Review oxygen requirement, lung findings and cumulative balance before more fluid.')
 if(l!==1)items.push('Review ongoing leakage against HCT, ultrasound and circulation.')
 if(p===2&&l===0)items.push('Ongoing leakage conflicts with presumed reabsorption. Recheck the phase.')
 if(!items.length)items.push('Recheck the clinical trajectory against the monitoring schedule.')
 const targets=['shock','blood','fluid','r1','r0']
 return '<h3>Round summary</h3>'+items.map(a=>'<p>'+a+'</p>').join('')+
 grid((f!==0?jump('Shock review','shock'):'')+(b!==1?jump('Bleeding review','blood'):'')+(!((n===0&&f!==0)||(n===1&&b!==1))?jump(qs[5][1+n],targets[n]):'')+(n!==4?jump('Monitoring','r0'):'')+go('Fluid paradox',2))+
 '<details><summary>Review answers</summary>'+x.map((v,j)=>'<p>'+qs[j][0]+' <b>'+qs[j][1+v]+'</b></p>').join('')+'</details>'+badge('roundSources',true)+button('New round','roundUI.open(0)')
}
function consult(){
 let k=state.length
 if(k===6)return summary(state)
 const [q,...opts]=qs[k]
 return '<progress value="'+(k+1)+'" max="6"></progress><small>Question '+(k+1)+' of 6</small><h3>'+q+'</h3>'+opts.map((a,j)=>pick(a,j)).join('')+(k>1&&state[1]!==0?jump('Open shock review now','shock'):'')+(k>3&&state[3]!==1?jump('Review bleeding now','blood'):'')
}
function trouble(){
 if(!state.length)return scenarios.map(([s],i)=>pick(s,i)).join('')
 const i=state[0],[q,text,src,target,label]=scenarios[i]
 return '<h3>'+q+'</h3><p>'+text+'</p>'+badge(src,true)+(i===0?'<details><summary>Equipment and delivery checks</summary><p>Verify the arterial signal, ventilation changes, drug delivery and infusion lines.</p></details>':'')+jump(label,target)+[go('Fluid paradox',2),jump('Blood products','t7'),go('Fluid paradox',2),grid(jump('KDIGO','r11')+jump('Abdominal pressure','r12')),'<button onclick="follow(\'t6\');openTab(6,true,1)">Lactate change</button>',jump('Respiratory support','r5'),jump('HLH screen','t4')][i]+jump('Monitoring schedule','r0')
}
function fluid(){
 if(!state.length)return '<h3>Is perfusion adequate?</h3>'+['Adequate','Impaired','Uncertain'].map((s,i)=>pick(s,i)).join('')+badge(71)
 if(state[0]===0)return '<h3>Perfusion adequate</h3><p>Responsiveness alone gives no indication for a bolus. Review ongoing losses, oral intake and tolerance.</p>'+jump('Reduce or stop IV?','r1')+badge(75,true)
 if(state[0]===2)return '<h3>Clarify perfusion</h3><p>Compare serial examination, pressure, urine output and flow. Check for compensated shock.</p>'+jump('Perfusion assessment','shock')+badge(71,true)
 const k=state[1],q=quadrants[k]
 return '<h3>Impaired perfusion</h3><p>Use a valid dynamic test and assess congestion. Choose the matching pair.</p>'+
 grid(quadrants.map(([s],j)=>pick(s.replace(' · ','<br>'),j,'aria-pressed="'+(k===j)+'"')).join(''))+pick('Test or tolerance uncertain',4,'aria-pressed="'+(k===4)+'"')+
 (q?'<p>'+q[1]+'</p>'+jump('Open assessment',q[2]):k===4?'<p>Check rhythm, ventilation, signal quality and the flow measurement. Reassess congestion with examination and ultrasound.</p>'+'<button onclick="follow(\'t6\');openTab(6,true,3)">PPV / SVV</button>':'')+badge('fluidSources',true)
}
function chart(){
 if(typeof sky!=='undefined')return sky.fullHTML(['Review intake and warning signs as fever settles.','Fever can settle as leakage worsens. Falling HCT with instability warrants a bleeding assessment.','Reabsorbed fluid can worsen congestion if IV fluid continues.'])+badge('trendSources',true)+jump('Monitoring schedule','r0')
 let p=state[0]??1
 return '<p>Illustrative trends only · Each row has its own scale. Phase lengths vary.</p><div class="ruTabs">'+qs[0].slice(1,4).map((a,i)=>pick(a,i,'aria-pressed="'+(i===p)+'"')).join('')+'</div>'+
 trend.map(([name,...a])=>'<div class="ruTrend"><b>'+name+'</b><span>'+a[p]+'</span><svg aria-hidden="true" viewBox="0 0 300 21" preserveAspectRatio="none"><rect x="'+p*100+'" width="100" height="21" rx="5" fill="#f5dce4"/><polyline fill="none" stroke="#862142" stroke-width="2" stroke-linejoin="round" points="'+a[3].map((y,j)=>j*50+','+(y+1)).join(' ')+'"/></svg></div>').join('')+
 '<p>'+['Review intake and warning signs as fever settles.','Fever can settle as leakage worsens. Falling HCT with instability warrants a bleeding assessment.','Reabsorbed fluid can worsen congestion if IV fluid continues.'][p]+'</p>'+badge('trendSources',true)+jump('Monitoring schedule','r0')
}
function draw(){
 const d=dlg()
 d.innerHTML='<div class="rgNav">'+backButton('roundUI.back()')+'</div><h2 tabindex="-1">'+titles[page]+'</h2>'+[consult,trouble,fluid,chart][page]()
 if(typeof sky!=='undefined'){d.ontouchstart=d.ontouchend=null;if(page===3)sky.bind()}
 d.scrollTop=0
 d.querySelector('h2').focus({preventScroll:true})
}
// Where this page stands, so Back can return to it.
function mark(){
 const p=page,s=[...state],k=stack.map(([a,b])=>[a,[...b]])
 return {key:'round'+p,label:p===3?'Trajectory':'Round',deep:s.length>0&&p!==3||k.length>0,deepLabel:'Back',open(){open(p);state=[...s];stack=k.map(([a,b])=>[a,[...b]]);draw()}}
}
return {mark,trend,open,back,pick:select,jump:route,reset,summary,add:add=>titles.forEach((s,i)=>add(s,['review bedside','troubleshoot shock bleeding fever oliguria lactate oxygen HCT','responsive tolerance congestion','phases trends platelets graph'][i],'roundUI.open('+i+')'))}
})()
