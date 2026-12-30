// Result scales: where the number sits against the limit the page already uses (owner's decision, 30 Dec 2026).
// Nothing is calculated here and no limit is new: the limits are those of verdict.js and review.js. Neutral blue where the page itself promises nothing.
const scales=(()=>{
 const R='#c93a52',G='#2f9a7c',Y='#876300',B='#5f86c4',D='#8a2038',O='#a65812'
 let hours=0 // ROX: which time on high flow the doctor chose. Kept only while the page is open.
 const pct=(x,a,b)=>Math.max(0,Math.min(100,100*(x-a)/(b-a)))
 // zones: [end, colour, name]. ticks: [value, words]. was: an earlier reading.
 const bar=({name='',min=0,max,zones,ticks=[],at,was,unit=''})=>{
  const ok=Number.isFinite(at),over=ok&&at>max?' over':ok&&at<min?' under':'';let from=min
  const z=zones.map(([end,c,t])=>{const w=pct(end,min,max)-pct(from,min,max);from=end;return '<i style="width:'+w.toFixed(2)+'%;background:'+c+'">'+(t||'')+'</i>'}).join('')
  return '<div class="scOne">'+(name?'<b class="scName">'+name+(ok?'<span>'+fmt(at)+unit+'</span>':'')+'</b>':'')+'<div class="scBar">'+z+ticks.filter(t=>t[2]!=='no').map(([x])=>'<u style="left:'+pct(x,min,max).toFixed(2)+'%"></u>').join('')+
   (Number.isFinite(was)?'<em class="was" style="left:'+pct(was,min,max).toFixed(2)+'%"></em>':'')+'<em class="now'+over+'"'+(ok?' style="left:'+pct(at,min,max).toFixed(2)+'%"':' hidden')+'></em></div>'+
   '<div class="scTicks">'+ticks.map(([x,t])=>{const p=pct(x,min,max);return '<span style="left:'+p.toFixed(2)+'%"'+(p<12?' class="l"':p>82?' class="r"':'')+'>'+t+'</span>'}).join('')+'</div></div>'}
 const wrap=(html,words)=>({html,words})
 const steps=(names,on,part)=>'<div class="scSteps">'+names.map((t,i)=>'<i class="'+(on>i?'on':'')+(on===i+1?' top':'')+'" style="--h:'+(i+1)+'">'+t+'</i>').join('')+'</div>'+(part?'<p>Some answers are not known, so it could be higher.</p>':'')
 // The P/F, lactate, ventilator and flow pages.
 const short=[
  ()=>{const x=icuCalc().pf,ok=x>0&&!(n('o2')<25);return bar({max:400,zones:[[100,D,'Severe'],[200,R,'Moderate'],[300,O,'Mild'],[400,G,'']],ticks:[[100,'100'],[200,'200'],[300,'300']],at:ok?x:NaN})},
  ()=>{const x=n('lac'),p=n('prior'),ok=x>0&&x<=30;return bar({max:10,zones:[[2,G],[10,R]],ticks:[[2,'2 mmol/L']],at:ok?x:NaN,was:ok&&p>0&&p<=30?p:NaN})+(ok&&p>0&&p<=30?'<p class="scKey"><em class="was"></em>Previous <em class="now"></em>Now</p>':'')},
  ()=>{const {dp}=icuCalc(),pl=n('plat'),ok=pl>0&&!(n('peak')<pl||pl<=n('peep'));return bar({name:'Plateau',max:45,zones:[[30,G],[45,R]],ticks:[[30,'Keep below 30']],at:ok?pl:NaN})+bar({name:'Driving pressure',max:30,zones:[[15,G],[30,O]],ticks:[[15,'15 or less']],at:ok?dp:NaN})},
  null,
  ()=>{const t=n('test'),x=icuCalc().change;if(![1,3].includes(t))return '';const lim=t===3?5:10;return bar({max:30,zones:[[lim,'#6b7b9c'],[30,B]],ticks:[[lim,lim+'% or more: responds']],at:x})}]
 const times=[[2,2.85],[6,3.47],[12,3.85]],num=k=>{const e=$('rg'+k);return e&&e.value!==''?+e.value:NaN}
 const result=()=>$('rgResult')?.textContent||''
 const long={
  // ROX has three limits, one for each time. The scale takes sides only after the time is chosen.
  9:()=>{const m=result().match(/^ROX ([\d.]+)/),k=times.find(t=>t[0]===hours),a=num(0),b=num(1),c=num(2),low=k&&m&&10000*a<k[1]*100*b*c
   return '<p class="scAsk">How long on high flow?</p><div class="scPick" role="group" aria-label="How long on high flow?">'+times.map(([h,l])=>'<button type="button" aria-pressed="'+(h===hours)+'" onclick="scales.time('+h+')">'+h+' h<small>limit '+l.toFixed(2)+'</small></button>').join('')+'</div>'+
    bar({max:8,zones:k?[[k[1],R],[8,B]]:[[8,'#6b7b9c']],ticks:k?[[k[1],k[1].toFixed(2)]]:times.map(t=>[t[1],'']),at:m?100*a/b/c:NaN})+
    (k&&m?'<p class="scSay" role="status"><b>'+(low?'Below':'Not below')+' the '+k[0]+'-hour limit.</b> '+(low?'':'Failure remains possible.')+'</p>':'')},
  10:()=>{const m=result().match(/^HACOR (\d+)/);return bar({max:25,zones:[[5.5,B],[25,R]],ticks:[[5.5,'above 5: higher risk']],at:m?+m[1]:NaN})},
  11:()=>{const t=result(),m=t.match(/tage (\d)/);return steps(['Stage 1','Stage 2','Stage 3'],m?+m[1]:0,/^At least/.test(t))},
  12:()=>{const ok=/^APP/.test(result());return bar({name:'Bladder pressure',unit:' mmHg',max:32,zones:[[12,B,''],[16,Y,'I'],[21,O,'II'],[26,R,'III'],[32,D,'IV']],ticks:[[12,'12'],[16,'16'],[21,'21'],[26,'26']],at:ok?num(0):NaN})+'<p>Grades apply if the pressure stays raised.</p>'},
  13:()=>{const m=result().match(/^ISTH (\d)/),s=m?+m[1]:0;return '<div class="scPips">'+Array.from({length:8},(_,i)=>'<i class="'+(s>i?s>=5?'hot':'on':'')+(i===4?' lim':'')+'"></i>').join('')+'</div><p>5 or more is compatible with overt DIC.</p>'}}
 function put(at,html){
  let e=at.nextElementSibling;if(!e?.matches('.resScale'))e=null
  if(!html){e?.remove();return}
  const box=e||document.createElement('div');if(!e){box.className='resScale';at.after(box)}
  if(box.dataset.was===html)return
  // The pin glides from where it was, so a change can be seen.
  const old=[...box.querySelectorAll('.scBar .now:not([hidden])')].map(x=>x.style.left)
  box.dataset.was=html;box.innerHTML=html
  box.querySelectorAll('.scBar,.scTicks,.scSteps,.scPips').forEach(x=>x.setAttribute('aria-hidden','true'))
  const now=[...box.querySelectorAll('.scBar .now:not([hidden])')];now.forEach((x,i)=>{const to=x.style.left;if(old[i]&&old[i]!==to){x.style.left=old[i];x.offsetWidth;x.style.left=to}})}
 function paint(){const at=$('shortResult');if(!at)return;const fn=shortMode&&tab===6&&short[shortIndex];put(at,fn?fn():'')}
 let page=-1
 const guide=i=>{const at=$('rgResult');if(at&&long[i]){page=i;put(at,long[i]())}}
 const draw=shortDraw;shortDraw=function(...a){draw(...a);paint()}
 const up=roundsGuide.update;roundsGuide.update=function(i){up(i);guide(i)}
 const show=roundsGuide.show;roundsGuide.show=(...a)=>{hours=0;const r=show(...a);guide(a[0]);return r}
 return {time(h){hours=hours===h?0:h;guide(9);document.querySelector('.scPick [onclick$="('+h+')"]')?.focus({preventScroll:true})},limits:times,page:()=>page}
})()
