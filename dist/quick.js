// Short views use the same controls and calculation functions as the full forms.
let shortMode=false,shortIndex=0
const shortTools={
 0:[['Pulse pressure','sbp dbp'],['Illness day','onset time phase'],['Perfusion','hr crt poor shock'],['Warning signs','pain worse rest leak post low blood trend vom liver']],
 1:[['Regimen','purpose mode rate dur']],
 2:[['HCT change','unit base cur']],
 3:[['Urine output','ml hours']],
 5:[['Discharge checks','af well stable eat void dry rise off resolve breath'],['Handover','']],
 6:[['P/F ratio','o2 fio'],['Lactate','prior lac interval'],['Driving pressure','vent hold peak plat peep'],['PPV / SVV','pmax pmin ppv svv'],['Flow change','test method valid before after'],['Echo','lv rv eff lines vein'],['Perfusion','sbp dbp map crt'],['Urine','ml hours block']]
}
const shortNames={0:'Assessment',1:'Fluid volume',2:'HCT change',3:'Urine output',5:'Review',6:'ICU measures'}
function shortGroup(){return shortTools[tab][shortIndex]}
function shortStart(i,quick,index){
 shortMode=!!(quick&&shortTools[i]);shortIndex=index
 const main=document.querySelector('main')
 main.classList.toggle('shortMode',shortMode)
 main.classList.toggle('longMode',!shortMode&&i!==4)
 if(!$('form').prepend)return
 $('shortReturn')?.remove()
 if(i===4||i===7)return
 if(!shortMode){
 const back=document.createElement('button')
 back.id='shortReturn';back.textContent='Quick view';back.onclick=()=>openTab(i)
 document.querySelector('.toolTitle').append(back);return
 }
 const [title,keys]=shortGroup(),groups=shortTools[i],w=i===1||i===3||i===6&&title==='Urine'
 $('dock').classList.toggle('hlHidden',!w)
 const card=document.createElement('section')
 card.id='shortCard'
 card.innerHTML='<div class="qtHead"><h1>'+shortNames[i]+'</h1><button onclick="openTab('+i+',false)">Full view ›</button></div>'+
 (groups.length>1?'<div class="qtTabs">'+groups.map(([s],j)=>'<button aria-pressed="'+(j===index)+'" onclick="openTab('+i+',true,'+j+')">'+s+'</button>').join('')+'</div>':'')+
 '<div id="shortFields"></div><div id="shortResult" aria-live="polite"></div><div id="shortInfo"></div>'
 $('form').prepend(card)
 if(title==='Handover'){
 $('shortFields').append($('summary').closest('section'))
 return
 }
 for(const k of keys.split(' ')){
 const el=$(k),label=el.closest('label')
 $('shortFields').append(label)
 if(el.tagName==='SELECT'){
 const opts=[...el.options],buttons=document.createElement('div')
 buttons.className='qtButtons';buttons.setAttribute('role','group');buttons.setAttribute('aria-label',names[k])
 el.hidden=true
 for(const o of opts){
 const b=document.createElement('button')
 b.type='button';b.textContent=o.text;b.dataset.value=o.value
 b.onclick=()=>{if(el.value===o.value)return;el.value=o.value;el.dispatchEvent(new Event('input',{bubbles:true}))}
 buttons.append(b)
 }
 const wrap=document.createElement('div')
 wrap.className='qtSelect'+(opts.map(o=>o.text).join('|')==='Unknown|Yes|No'?' qtBinary':'')
 label.replaceWith(wrap);wrap.append(label,buttons)
 }else{
 el.enterKeyHint='next';el.onfocus=()=>el.select()
 el.onkeydown=e=>{
 if(e.key!=='Enter')return
 e.preventDefault()
 const inputs=[...$('shortFields').querySelectorAll('input')],next=inputs[inputs.indexOf(el)+1]
 if(next)next.focus();else el.blur()
 }
 }
 }
 if(i===1||keys.includes('hours')){
 const k=i===1?'dur':'hours'
 const strip=document.createElement('div')
 strip.id='qtTime';strip.className='qtButtons'
 $(k).closest('label').after(strip)
 }
 if(i===5)$('shortInfo').textContent='Only mark confirmed findings. Full view includes discharge advice and follow-up.'
 if(i===3)$('shortInfo').textContent='Use a measured volume and confirm the weight above.'
 if(i===2)$('shortInfo').textContent='Use the same unit for both samples.'
 if(i===1)$('shortInfo').textContent='Planned volume only. Open Full view for the B2 quota and intake record.'
 if(i===0&&title==='Warning signs')$('shortInfo').textContent='Record only assessed findings. Open Full view for the complete assessment.'
 if(i===6)$('shortInfo').textContent=getSections()[[1,1,2,3,5,4,0,6][index]][2]
 const key=i===6?['gas','lac','drive','ppv','flow','echo','bp','urine'][index]:i===0?['bp','day',71,32][index]:({1:'fluid',2:'hct',3:'urine',5:106})[i]
 if(key&&!(i===5&&index))$('shortInfo').innerHTML+=badge(key,key===106||key==='echo')+(i===6&&index!==5?badge(icuKeys[[1,1,2,3,5,4,0,6][index]],true):'')
 const last=[...$('shortFields').querySelectorAll('input')].at(-1)
 if(last)last.enterKeyHint='done'
}
function shortDraw(blocked=false){
 if(!shortMode||!$('shortCard')?.querySelectorAll||!$('form').prepend)return
 const [title,keys]=shortGroup(),out=$('shortResult')
 for(const wrap of $('shortFields').querySelectorAll('.qtSelect')){
 const el=wrap.querySelector('select')
 for(const b of wrap.querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.value===el.value)
 }
 if($('qtTime')){
 const bol=tab===1&&n('mode')===1,k=tab===1?'dur':'hours',times=bol?[15,20,30,60]:tab===1?[0.5,1,2,4]:[1,2,4,6]
 $('qtTime').innerHTML=times.map(t=>'<button aria-pressed="'+(n(k)===t)+'" onclick="shortTime(\''+k+'\','+t+')">'+t+(bol?' min':' h')+'</button>').join('')
 }
 out.innerHTML=''
 if(blocked||title==='Handover')return
 const pick={0:[[1],[0],[1],[]],1:[[0,1]],2:[[0,1]],3:[[0,1]],5:[[1]],6:[[4],[1],[],[],[2],[],[],[3]]}[tab][shortIndex]
 const metrics=$('result').querySelectorAll('.metric')
 if(pick.length)out.innerHTML='<div class="metrics">'+pick.map(j=>metrics[j]?.outerHTML||'').join('')+'</div>'
 if(tab===6){
 const calc=icuCalc()
 if(shortIndex===6)out.textContent='Pulse pressure · '+fmt(calc.f.pp)+' mmHg'
 if([1,2,3,5].includes(shortIndex))out.innerHTML+=$('out'+[1,1,2,3,5,4,0,6][shortIndex]).innerHTML
 }
 if(tab===1)$('shortInfo').textContent=fluid36().label
 if(tab===0&&shortIndex===2)out.textContent='CRT · '+fmt(n('crt'))+' s  ·  HR '+fmt(n('hr'),0)+' bpm'
 if(tab===0&&shortIndex===3)out.textContent=keys.split(' ').filter(k=>v[k]!==''&&v[k]!=null&&(!$(k).options||+v[k]>0)).length+' / 10 answered'
 if(tab===2&&hctIssue())out.textContent='Check units · 40 and 48 in %, or 0.40 and 0.48 in L/L.'
 else if(tab===2&&n('base')>=0&&n('cur')>=0&&!isFinite(facts().d))out.textContent='Check both samples and the selected unit.'
}
function shortTime(k,t){$(k).value=t;$(k).dispatchEvent(new Event('input',{bubbles:true}))}

function weightChoices(){
 for(const id of ['sex','fluidBasis','urineBasis']){
 const select=$(id),label=select.closest('label')
 let buttons=$(id+'Choices')
 if(!buttons){
 buttons=document.createElement('div');buttons.className='qtButtons';buttons.id=id+'Choices';buttons.setAttribute('role','group');buttons.setAttribute('aria-label',label.firstChild.textContent)
 if(id==='sex'){
 const wrap=document.createElement('div');wrap.className='qtCoefficient';label.replaceWith(wrap);wrap.append(label,buttons)
 }else label.after(buttons)
 }
 select.hidden=true
 buttons.innerHTML=''
 for(const opt of select.options){
 const b=document.createElement('button')
 b.type='button';b.textContent=opt.text;b.setAttribute('aria-pressed',opt.selected)
 b.onclick=()=>{
 if(select.value===opt.value)return
 select.value=opt.value
 if(id==='sex')previewWeight(false)
 else weightChoices()
 }
 buttons.append(b)
 }
 }
}
