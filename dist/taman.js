// The road: Dengue mastery as one road through six places, from a morning in the taman to a night in ICU and home at sunrise.
// Thirteen small pools of still water, each hiding one of the Aedes family. The CPG says to eliminate breeding sites (p. 81) and to look for them in and around the home (p. 105); it does not list these.
const taman=(()=>{
 const W=360
 // Each place: its beds in road order, a quiz on the way, and the CPG chapters it holds. Every page a case file uses belongs to one place only.
 const places=[
  {name:'Taman',when:'Morning',line:'How dengue spreads, and how to stop it.',beds:['razif','mei'],y:0,h:196,x:62,sky:['#cfeaf6','#dcebd6'],
   ch:[['Spread and serotypes',[[2,4]]],['Home care',[[104,107]]],['Vaccines and mosquito control',[[81,83]]]]},
  {name:'Klinik',when:'Midday',line:'History, tests, notification and high-risk patients.',beds:['hashim','hidayah'],stop:1,y:196,h:200,x:298,sky:['#dff0e4','#cfe5d8'],
   ch:[['Look-alikes',[[13]]],['Notification',[[16]]],['Tests',[[17,22],[100]]],['Outpatient care and medicines',[[27,34],[101,103]]],['Pregnancy',[[70,73]]],['Hypertension and older adults',[[76,78]]]]},
  {name:'Emergency',when:'Afternoon',line:'Triage, ultrasound and the first bolus.',beds:['mariam','lim'],stop:0,y:396,h:200,x:62,sky:['#f6e3c8','#f3d9c0'],
   ch:[['Warning signs and phases',[[9,12],[14,15]]],['Who gets severe dengue',[[23,26]]],['Triage',[[35,36],[108]]],['Shock algorithms',[['xiv'],['xv'],['xvi'],['xvii'],[47,48]]],['Obesity',[[79]]],['Ultrasound',[[109]]]]},
  {name:'Ward',when:'Evening',line:'Monitoring, fluid and bleeding.',beds:['salmah','kumar','bakar'],stop:2,y:596,h:312,x:288,sky:['#e9bfae','#b9a3c4'],
   ch:[['Leakage',[[5,8]]],['Monitoring',[[37,39],[110,113]]],['Fluid and quota',[[40,46],[114]]],['Bleeding and blood',[[53,58]]]]},
  {name:'ICU',when:'Night',line:'Heart, brain, liver, kidneys and HLH.',beds:['vincent','rajan','osman','amir'],y:908,h:322,x:180,sky:['#2b3566','#1c2547'],
   ch:[['Fluid response',[[49,52],[115,116]]],['Organs and HLH',[[59,64]]],['Intensive care',[[65,69],[117]]],['Heart, kidney, liver, diabetes',[[74,75]]],['Thalassaemia and papaya leaf',[[80]]]]},
  {name:'Home',when:'Sunrise',line:'Discharge, follow-up and the end of the road.',beds:[],stop:3,y:1230,h:190,x:92,sky:['#f7b98b','#fbe3b4'],
   ch:[['Discharge',[[84]]],['Review and audit',[[85,87]]]]}]
 const H=1420
 const at={razif:[176,104,'pot'],mei:[292,104,'bath'],hashim:[62,304,'tyre'],hidayah:[178,304,'vase'],mariam:[180,504,'nut'],lim:[296,504,'gutter'],salmah:[62,712,'pail'],kumar:[178,704,'can'],bakar:[82,844,'drum'],vincent:[62,1032,'tank'],rajan:[298,1032,'tin'],osman:[108,1164,'barrow'],amir:[252,1164,'sheet']}
 const water=(x,y,rx,ry=5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#58a9d8"/>'
 // Each holder in a 64 by 48 box, with its water. Dry ones lie on their side.
 const box={
  pot:['<path d="M14 12H50L45 42H19Z" fill="#c4683a"/><path d="M10 8H54V16H10Z" fill="#d97f4e"/><ellipse cx="32" cy="43" rx="22" ry="4" fill="#a9532b"/>',water(32,12,18,4)],
  bath:['<path d="M28 18H36V42H28Z" fill="#b8bec9"/><path d="M8 12Q32 34 56 12Z" fill="#ccd2dc"/><path d="M20 44H44" stroke="#a5adba" stroke-width="6" stroke-linecap="round"/>',water(32,12,23,4)],
  pail:['<path d="M12 12H52L47 44H17Z" fill="#cf3f4d"/><path d="M12 13Q32 -10 52 13" fill="none" stroke="#7b8596" stroke-width="3"/>',water(32,13,19,4)],
  tyre:['<ellipse cx="32" cy="30" rx="29" ry="15" fill="#262b35"/><ellipse cx="32" cy="27" rx="29" ry="14" fill="#3a414e"/>',water(32,27,15,6)],
  can:['<path d="M16 16H44V44H16Z" fill="#2f7d6b"/><path d="M44 34L60 18" stroke="#2f7d6b" stroke-width="7" stroke-linecap="round"/><path d="M16 22Q2 24 5 34T16 38" fill="none" stroke="#2f7d6b" stroke-width="5"/>',water(30,16,14,4)],
  vase:['<path d="M22 8H42Q40 18 48 28Q50 44 32 44Q14 44 16 28Q24 18 22 8Z" fill="#6a4fa3"/><path d="M26 8Q20 -4 12 -4M34 8Q36 -8 46 -8" stroke="#2f7d4b" stroke-width="3" fill="none"/><circle cx="12" cy="-4" r="6" fill="#e4567a"/><circle cx="46" cy="-8" r="6" fill="#f0b63c"/>',water(32,9,10,3)],
  drum:['<path d="M12 10H52V44H12Z" fill="#2f62a0"/><path d="M12 21H52M12 33H52" stroke="#234b7c" stroke-width="4"/>',water(32,11,20,5)],
  nut:['<path d="M10 18Q12 44 32 44Q52 44 54 18Z" fill="#7b5634"/><ellipse cx="32" cy="18" rx="22" ry="7" fill="#f4efe4"/>',water(32,18,16,4)],
  gutter:['<path d="M2 14H62V26Q62 34 54 34H10Q2 34 2 26Z" fill="#98a3b3"/><path d="M46 34V46" stroke="#98a3b3" stroke-width="9"/>',water(32,15,27,4)],
  tank:['<rect x="10" y="12" width="44" height="32" rx="6" fill="#4d5b70"/><path d="M10 24H54" stroke="#3a4557" stroke-width="3"/><path d="M36 6L58 2" stroke="#4d5b70" stroke-width="5" stroke-linecap="round"/>',water(32,13,20,4)],
  tin:['<path d="M15 12H49V44H15Z" fill="#dfe4ec"/><path d="M15 22H49V36H15Z" fill="#e08a2c"/>',water(32,12,17,4)],
  barrow:['<path d="M6 14H54L44 34H18Z" fill="#d79a22"/><path d="M50 18L63 10M22 34L14 45M40 34L46 45" stroke="#5a6373" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="42" r="6" fill="#262b35"/>',water(30,15,21,4)],
  sheet:['<path d="M2 36Q8 14 20 20T34 16T48 20T62 36Q32 48 2 36Z" fill="#3f86b5"/>',water(32,30,17,5)]}

 const holder=(k,dry)=>'<svg class="tmBox'+(dry?' dry':'')+'" viewBox="0 -14 64 62" aria-hidden="true">'+box[k][0]+(dry?'':box[k][1])+'</svg>'
 const road='M-10 140C60 168 130 172 200 164S330 190 318 238S220 352 120 364S20 392 40 440S120 560 220 568S350 580 330 640S250 768 170 772S20 740 26 830S150 912 230 904S340 930 336 1000S250 1100 180 1090S30 1080 40 1160S150 1232 220 1226S330 1240 318 1300S230 1392 140 1396'
 const tree=(x,y,s=1,c='#7fb283')=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-3 0H3V18H-3Z" fill="#7d5c3d"/><circle cy="-6" r="15" fill="'+c+'"/><circle cx="-9" cy="2" r="9" fill="'+c+'"/><circle cx="9" cy="2" r="9" fill="'+c+'"/></g>'
 // The six buildings, each in a 104 by 84 box.
 const house=(roof,wall,x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M4 26H56V60H4Z" fill="'+wall+'"/><path d="M-2 28L30 2L62 28L56 33L30 12L4 33Z" fill="'+roof+'"/><path d="M23 38H37V60H23Z" fill="#7b5634"/></g>'
 const panes=(x,y,c,r,on,off,w=12,h=10)=>Array.from({length:c*r},(_,i)=>'<rect x="'+(x+i%c*(w+6))+'" y="'+(y+(i/c|0)*(h+7))+'" width="'+w+'" height="'+h+'" rx="1.5" fill="'+(i%4===2?off:on)+'"/>').join('')
 const cross=(x,y,c,s=1)=>'<path d="M'+(x-3*s)+' '+(y-9*s)+'h'+6*s+'v'+6*s+'h'+6*s+'v'+6*s+'h-'+6*s+'v'+6*s+'h-'+6*s+'v-'+6*s+'h-'+6*s+'v-'+6*s+'h'+6*s+'z" fill="'+c+'"/>'
 const art=[
  house('#b4502f','#f6f1e6',2,20,.95)+house('#4d7f9c','#fbf3df',46,30,.88),
  '<path d="M8 28H96V82H8Z" fill="#fff"/><path d="M2 18H102V30H2Z" fill="#2f7d5b"/>'+cross(52,50,'#2f7d5b',1.3)+'<path d="M16 42H34V56H16ZM70 42H88V56H70Z" fill="#bfe0d2"/><path d="M42 66H62V82H42Z" fill="#8fbfa9"/>',
  '<path d="M4 20H80V82H4Z" fill="#fff"/><path d="M0 12H84V24H0Z" fill="#c8213b"/>'+cross(24,46,'#c8213b',1.2)+'<path d="M44 34H72V48H44Z" fill="#c4d6e8"/><path d="M40 56H76V82H40Z" fill="#94a8bf"/><g transform="translate(50 54)"><path d="M0 4H34V24H0Z" fill="#fff" stroke="#c9d1dc"/><path d="M34 10H46L52 18V24H34Z" fill="#fff" stroke="#c9d1dc"/><path d="M0 16H52V19H0Z" fill="#c8213b"/><path d="M37 12H45L48 17H37Z" fill="#7fb0d6"/><path d="M14 0H22V4H14Z" fill="#2f6fd0"/><circle cx="11" cy="25" r="5" fill="#262b35"/><circle cx="41" cy="25" r="5" fill="#262b35"/></g>',
  '<path d="M6 8H98V82H6Z" fill="#f2eef4"/><path d="M2 2H102V12H2Z" fill="#6f5a8c"/>'+panes(15,20,4,3,'#ffd873','#c9c0d8',14,12)+'<path d="M42 66H62V82H42Z" fill="#8d7ba6"/>',
  '<path d="M6 14H98V82H6Z" fill="#e8edf8"/><path d="M2 8H102V18H2Z" fill="#5f79b8"/><rect x="14" y="26" width="76" height="28" rx="4" fill="#0e1730"/><path d="M18 41H34L38 33L44 49L49 37L53 41H86" fill="none" stroke="#57e09a" stroke-width="2.5"/><path d="M42 62H62V82H42Z" fill="#8fa5d8"/><path d="M14 62H32V72H14ZM72 62H90V72H72Z" fill="#ffd873"/>',
  house('#b4502f','#fff6e2',20,16,1.12)+'<circle cx="14" cy="66" r="10" fill="#7fae6f"/><circle cx="92" cy="68" r="9" fill="#7fae6f"/>']
 const building=(i,cls='')=>'<svg class="tmHouse '+cls+'" viewBox="-4 -2 112 88" aria-hidden="true">'+art[i]+'</svg>'
 const drop='<svg viewBox="0 0 10 14" aria-hidden="true"><path d="M5 0Q10 7 10 9.5A5 4.5 0 0 1 0 9.5Q0 7 5 0Z"/></svg>'
 const drops=n=>'<span class="tmDrops"><span class="vh">Difficulty '+n+' of 4</span>'+drop.repeat(n)+'</span>'
 const stars=[[92,922],[250,926],[330,938],[214,944],[20,980],[344,984],[150,1000],[214,1216],[24,1100],[336,1106]]
 const land=()=>'<svg class="tmLand" viewBox="0 0 '+W+' '+H+'" aria-hidden="true"><defs>'+places.map((p,i)=>'<linearGradient id="tmSky'+i+'" x2="0" y2="1"><stop stop-color="'+p.sky[0]+'"/><stop offset="1" stop-color="'+(places[i+1]?p.sky[1]:p.sky[1])+'"/></linearGradient>').join('')+'</defs>'+places.map((p,i)=>'<rect y="'+p.y+'" width="'+W+'" height="'+(p.h+1)+'" fill="url(#tmSky'+i+')"/>').join('')+
  '<circle cx="334" cy="20" r="26" fill="#ffd24d"/><g fill="#fff" opacity=".85"><ellipse cx="238" cy="26" rx="26" ry="8"/><ellipse cx="256" cy="20" rx="16" ry="9"/></g><circle cx="196" cy="626" r="20" fill="#e8703f"/><g fill="#fff" opacity=".35"><ellipse cx="150" cy="640" rx="50" ry="6"/><ellipse cx="236" cy="616" rx="34" ry="5"/></g>'+
  '<path d="M300 930a19 19 0 1 0 17 27a16 16 0 1 1-17-27z" fill="#fff3c4"/>'+stars.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="1.8" fill="#fff"/>').join('')+
  '<g transform="translate(250 1290)"><circle r="40" fill="#ffd24d"/></g>'+
  '<path d="'+road+'" fill="none" stroke="#fff" stroke-width="28" stroke-linecap="round"/><path d="'+road+'" fill="none" stroke="#a3b0c2" stroke-width="2.5" stroke-dasharray="8 9"/>'+
  tree(238,96,.8)+tree(346,170,.7)+tree(116,238,.8,'#6fa888')+tree(348,372,.7,'#6fa888')+tree(16,566,.7,'#a9b06a')+tree(236,470,.6,'#a9b06a')+tree(346,860,.9,'#6d7f86')+tree(230,860,.7,'#6d7f86')+tree(20,1360,.9,'#7fae6f')+tree(196,1360,.7,'#7fae6f')+'</svg>'
 const pc=(v,all)=>(v/all*100).toFixed(2)+'%'
 // items: {id, bed, lvl, state, say, js}. tally: [caught, all] for each place. won: every one caught.
 function draw(items,tally,next,won){
  return '<div class="taman">'+land()+places.map((p,i)=>{const [a,b]=tally[i],clean=b?a===b:won,y=p.y+(p.beds.length===4?30:p.beds.length===3?92:46)
    return '<p class="tmWhen'+(i===4?' night':'')+'" style="top:'+pc(p.y+8,H)+'" aria-hidden="true">'+p.when+'</p><button type="button" class="tmPlace'+(clean?' clean':'')+'" style="left:'+pc(p.x,W)+';top:'+pc(y,H)+'" onclick="nightWard.place('+i+')"><i aria-hidden="true">'+building(i)+'</i><b>'+p.name+'</b><span>'+(b?a+' of '+b+'<em> caught</em>':won?'All clear':'Finish here')+'</span></button>'}).join('')+
   '<i class="tmCik" style="left:'+pc(270,W)+';top:'+pc(1286,H)+'" aria-hidden="true">'+cik.bug(won?'furious':'smug')+'</i>'+
   items.map(x=>{const [cx,cy,k]=at[x.id],out=x.state==='out'
    return '<button type="button" class="tmSpot is-'+x.state+(x.id===next?' next':'')+(cy>908&&cy<1230?' night':'')+'" style="left:'+pc(cx,W)+';top:'+pc(cy,H)+'" onclick="'+x.js+'" aria-label="Bed '+x.bed+'. '+x.say+'"><i aria-hidden="true">'+holder(k,!out)+kin.draw(x.id,out?'shadow':x.state==='loose'||x.state==='rattle'?x.state:'')+(x.id===next?'<em>Next</em>':'')+'</i><b aria-hidden="true">Bed '+x.bed+(x.state==='kept'?' ✓':'')+drops(x.lvl)+'</b></button>'}).join('')+'</div>'
 }
 return {draw,at,places,building,drops,holders:Object.keys(box)}
})()
