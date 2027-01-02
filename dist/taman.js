// The road: Dengue mastery as one road through six places, from a morning in the taman to a night in ICU and home at sunrise.
// The town is one picture, town.webp, made by tools/town.cjs. Pins, labels and lights are drawn over it, so each can change without a new picture.
const taman=(()=>{
 const W=360,H=1360
 // Each place: its beds in road order, a quiz on the way, and the CPG chapters it holds. Every page a case file uses belongs to one place only.
 const places=[
  {name:'Taman',line:'How dengue spreads, and how to stop it.',beds:['razif','mei'],
   ch:[['Spread and serotypes',[[2,4]]],['Home care',[[104,107]]],['Vaccines and mosquito control',[[81,83]]]]},
  {name:'Klinik',line:'History, tests and high-risk patients.',beds:['hashim','hidayah'],stop:1,
   ch:[['Look-alikes',[[13]]],['Tests',[[17,22],[100]]],['Outpatient care and medicines',[[27,29],[31,34],[101,103]]],['Pregnancy',[[70,73]]],['Hypertension and older adults',[[76,78]]]]},
  {name:'Emergency',line:'Triage, ultrasound and the first bolus.',beds:['mariam','lim'],stop:0,
   ch:[['Warning signs and phases',[[9,12],[14,15]]],['Who gets severe dengue',[[23,26]]],['Triage',[[35,36],[108]]],['Shock algorithms',[['xiv'],['xv'],['xvi'],['xvii'],[47,48]]],['Obesity',[[79]]],['Ultrasound',[[109]]]]},
  {name:'Ward',line:'Monitoring, fluid and bleeding.',beds:['salmah','kumar','bakar'],stop:2,
   ch:[['Leakage',[[5,8]]],['Monitoring',[[37,39],[110,113]]],['Fluid and quota',[[40,46],[114]]],['Bleeding and blood',[[53,58]]]]},
  {name:'ICU',line:'Heart, brain, liver, kidneys and HLH.',beds:['vincent','rajan','osman','amir'],
   ch:[['Fluid response',[[49,52],[115,116]]],['Organs and HLH',[[59,64]]],['Intensive care',[[65,69],[117]]],['Heart, kidney, liver, diabetes',[[74,75]]],['Thalassaemia and papaya leaf',[[80]]]]},
  {name:'Helipad',line:'Notification, and what must be true before he flies.',beds:['jentik'],
   ch:[['Notification',[[16]]],['Before transfer',[[30]]]]},
  {name:'Home',line:'Discharge, follow-up and the end of the road.',beds:[],stop:3,
   ch:[['Discharge',[[84]]],['Review and audit',[[85,87]]]]}]
 // Where each building stands in the picture: middle, top and height.
 const stand=[[76,60,150],[288,263,115],[72,438,135],[285,626,146],[75,855,162],[295,1060,62],[82,1244,80]]
 // How far down the road each pin stands. The curve is the one the picture was made with.
 const down={jentik:1170,razif:85,mei:175,hashim:275,hidayah:365,mariam:465,lim:560,salmah:655,kumar:747,bakar:840,vincent:920,rajan:985,osman:1110,amir:1230},road=y=>180+92*Math.sin(2*Math.PI*(y-25)/390)
 // The helipad is off the road, so its pin stands on the pad in the picture.
 const off={jentik:295},spotX=id=>off[id]??road(down[id])
 const disc='<svg class="tmDisc" viewBox="0 0 2 2" aria-hidden="true"><circle cx="1" cy="1" r="1" fill="#f4f6f7"/></svg>'
 const drop='<svg viewBox="0 0 10 14" aria-hidden="true"><path d="M5 0Q10 7 10 9.5A5 4.5 0 0 1 0 9.5Q0 7 5 0Z"/></svg>'
 const drops=n=>'<span class="tmDrops"><span class="vh">Difficulty '+n+' of 4</span>'+drop.repeat(n)+'</span>'
 const pc=(v,all)=>(v/all*100).toFixed(2)+'%',at=(x,y)=>'left:'+pc(x,W)+';top:'+pc(y,H)
 // The same building, cut from the picture for the top of its page.
 const building=i=>{const [x,y,h]=stand[i],w=150,t=w*.78,X=Math.min(Math.max(x-w/2,0),W-w),Y=Math.min(Math.max(y+h/2-t/2,0),H-t);return '<i class="tmHouse" style="background-position:'+pc(X,W-w)+' '+pc(Y,H-t)+'" aria-hidden="true"></i>'}
 // items: {id, bed, lvl, state, say, js}. tally: [caught, all] for each place. won: every one caught.
 function draw(items,tally,next,won){
  return '<div class="taman">'+places.map((p,i)=>{const [a,b]=tally[i],clean=b?a===b:won,[x,y,h]=stand[i]
    return '<button type="button" class="tmPlace'+(clean?' clean':'')+'" style="'+at(x,y+h)+';--h:'+(h/W).toFixed(3)+'" onclick="nightWard.place('+i+')"><i><b>'+p.name+'</b><span>'+(b?a+' of '+b+' caught':won?'All clear':'Finish here')+'</span></i></button>'}).join('')+
   '<i class="tmGlow" style="'+at(90,552)+'" aria-hidden="true"></i><i class="tmGlow slow" style="'+at(75,886)+'" aria-hidden="true"></i>'+
   '<i class="tmCik" style="'+at(road(1290),1285)+'" aria-hidden="true">'+cik.bug(won?'furious':'smug')+'</i>'+
   items.map(x=>{const y=down[x.id],cx=spotX(x.id),out=x.state==='out',n=x.id===next
    return '<button type="button" class="tmSpot is-'+x.state+(n?' next':'')+(cx>240?' left':'')+'" style="'+(cx>240?'right:'+pc(W-cx,W):'left:'+pc(cx,W))+';top:'+pc(y-20,H)+'" onclick="'+x.js+'" aria-label="'+(n?'Next. ':'')+'Bed '+x.bed+'. '+x.say+'"><i aria-hidden="true">'+disc+kin.draw(x.id,out?'shadow':x.state==='loose'||x.state==='rattle'?x.state:'')+'</i><b aria-hidden="true">'+(n?'<u>Next</u>':'')+'Bed '+x.bed+(x.state==='kept'?' ✓':'')+drops(x.lvl)+'</b></button>'}).join('')+'</div>'
 }
 // One bed's stretch of road for the strip on Home: how far down the picture to look, and where the pin stands.
 function stretch(id){const k=places.findIndex(p=>p.beds.includes(id)),i=k<0?places.length-1:k,mid=stand[i][1]+stand[i][2]/2,y=down[id]??mid;return {at:-(Math.min(y+48,Math.max(y-48,mid))/H*100).toFixed(2)+'%',x:pc(spotX(id),W),y:pc(y,H)}}
 return {draw,places,building,drops,stretch}
})()
