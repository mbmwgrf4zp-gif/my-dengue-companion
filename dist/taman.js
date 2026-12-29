// The taman: Dengue mastery as one map, from home to hospital. Thirteen small pools of still water, each hiding one of the Aedes family.
// The places are pictures only. The CPG says to eliminate breeding sites (p. 81) and to look for them in and around the home (p. 105); it does not list them.
const taman=(()=>{
 const W=360,H=972
 // Where each one hides, and the four areas, one for each level.
 const at={razif:[92,100,'pot'],mei:[214,74,'bath'],salmah:[306,158,'pail'],hashim:[184,191,'tyre'],kumar:[72,216,'can'],hidayah:[92,404,'vase'],bakar:[302,540,'drum'],mariam:[182,568,'nut'],lim:[68,598,'gutter'],vincent:[292,750,'tank'],rajan:[178,774,'tin'],osman:[66,822,'barrow'],amir:[200,896,'sheet']}
 const areas=[[0,320,'Front yard'],[320,150,'Inside the house'],[470,220,'Back lane'],[690,282,'Building site']],signs=[[278,292],[240,404],[232,666],[78,932]]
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
 const road='M60 42C150 26 346 60 322 148S96 158 60 236S190 318 262 300S352 372 250 398S60 380 58 440S190 470 292 500S260 566 170 584S20 610 60 668S230 640 300 712S230 780 160 800S22 836 60 900S210 948 306 916'
 const tree=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-3 0H3V18H-3Z" fill="#8a6440"/><circle cy="-6" r="15" fill="#7fb283"/><circle cx="-9" cy="2" r="9" fill="#7fb283"/><circle cx="9" cy="2" r="9" fill="#7fb283"/></g>'
 const land=()=>'<svg class="tmLand" viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+['#dcebd6','#efe8d8','#d9e5e6','#e9e2da'].map((c,i)=>'<rect y="'+areas[i][0]+'" width="'+W+'" height="'+areas[i][1]+'" fill="'+c+'"/>').join('')+
  '<path d="M0 320H360M0 470H360M0 690H360" stroke="#fff" stroke-width="5"/><path d="M0 368H360M0 420H360M60 322V468M150 322V468M330 322V468" stroke="#e0d6c1" stroke-width="2"/><path d="M0 676H360" stroke="#b9c9cb" stroke-width="9"/><path d="M0 676H360" stroke="#8fb9cc" stroke-width="4"/>'+
  '<path d="'+road+'" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="'+road+'" fill="none" stroke="#b4c0cf" stroke-width="2.5" stroke-dasharray="8 9"/>'+
  tree(336,42,.9)+tree(142,150,.8)+tree(338,250)+tree(24,164,.7)+'<g transform="translate(10 32)"><path d="M0 20L26 0L52 20V52H0Z" fill="#f6f1e6"/><path d="M-5 21L26 -4L57 21L52 26L26 6L0 26Z" fill="#b4502f"/><path d="M20 32H32V52H20Z" fill="#7b5634"/></g>'+
  '<g transform="translate(296 334)"><rect width="46" height="34" rx="3" fill="#bfe0f1"/><path d="M23 0V34M0 17H46" stroke="#fff" stroke-width="4"/></g><g transform="translate(136 432)"><rect width="66" height="22" rx="8" fill="#c98b6b"/><rect x="-6" y="8" width="12" height="20" rx="5" fill="#b67656"/><rect x="60" y="8" width="12" height="20" rx="5" fill="#b67656"/></g>'+
  '<g transform="translate(330 610)" fill="#a9b7b9"><rect x="-16" y="-22" width="32" height="40" rx="4"/><rect x="-20" y="-28" width="40" height="8" rx="3" fill="#8f9fa2"/></g>'+
  '<g stroke="#d08a1f" stroke-width="5" fill="none"><path d="M232 698V752M168 704H262M232 698L204 704"/><path d="M178 704V722" stroke-width="2.5"/></g><g fill="#c0714c"><rect x="318" y="826" width="24" height="10"/><rect x="306" y="838" width="24" height="10"/><rect x="332" y="838" width="24" height="10"/></g>'+
  '<g transform="translate(272 872)"><rect width="78" height="66" rx="5" fill="#fff" stroke="#8d9db5" stroke-width="2.5"/><path d="M39 9V35M26 22H52" stroke="#c8213b" stroke-width="8"/><path d="M31 44H47V66H31Z" fill="#bfd0e6"/><path d="M10 44H22V54H10ZM56 44H68V54H56Z" fill="#bfd0e6"/></g></svg>'
 const pc=(v,all)=>(v/all*100).toFixed(2)+'%'
 // items: {id, bed, state, say, js}. stops: [js, name]. tally: 'n of m' for each area.
 function draw(items,stops,levels,tally,next){
  return '<div class="taman">'+land()+areas.map(([y],i)=>'<p class="tmArea'+(tally[i][0]===tally[i][1]?' clean':'')+'" style="top:'+pc(y+(i?8:292),H)+'"><b>'+(i+1)+'. '+levels[i]+'</b> <span>'+(tally[i][0]===tally[i][1]?'All clean':tally[i][0]+' of '+tally[i][1])+'</span></p>').join('')+
   items.map(x=>{const [cx,cy,k]=at[x.id],held=!['out','loose'].includes(x.state),out=x.state==='out'
    return '<button type="button" class="tmSpot is-'+x.state+(x.id===next?' next':'')+'" style="left:'+pc(cx,W)+';top:'+pc(cy,H)+'" onclick="'+x.js+'" aria-label="Bed '+x.bed+'. '+x.say+'"><i aria-hidden="true">'+holder(k,!out)+kin.draw(x.id,out?'shadow':x.state==='loose'||x.state==='rattle'?x.state:'')+(x.id===next?'<em>Next</em>':'')+'</i><b aria-hidden="true">Bed '+x.bed+(x.state==='kept'?' ✓':'')+'</b></button>'}).join('')+
   stops.map(([js,name],i)=>'<button type="button" class="tmSign" style="left:'+pc(signs[i][0],W)+';top:'+pc(signs[i][1],H)+'" onclick="'+js+'">'+name+'</button>').join('')+'</div>'
 }
 return {draw,at,holders:Object.keys(box)}
})()
