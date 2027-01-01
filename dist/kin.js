// The family of Cik Aedes. One is caught for each Dengue mastery bed passed. Each carries that bed's trick and its CPG page (bite: the page for the fact that males do not).
// Only females bite (CPG p. 2), so the one brother is harmless. The three cousins are Aedes albopictus: one white stripe.
// Original drawings. They are shown on the path, the shelf and the catch only: never beside a patient, a death or a learning point.
const kin=(()=>{
 const all=[
 {id:'jentik',who:'Si Jentik',role:'the one still in the water',nick:'The One You Never See',trick:'She is not in your ward at all. She is in the water outside it, and every patient you treat grew up as one of her.',tell:'Notify on the day you suspect it. What stops the next patient happens in the taman, not at the bedside.',p:16,larva:1,d:'#14343a',b:'#5aa0a8',w:'#cfe8ee'},
  {id:'razif',who:'Kak Long',role:'the eldest sister',nick:'The Squeezer',trick:'She narrows the pulse pressure and leaves the systolic BP alone.',tell:'Work out the pulse pressure every time.',p:12,prop:'belt',d:'#232a3a',b:'#c8213b',w:'#c9d9ee'},
  {id:'mei',who:'Abang Ngah',role:'the only brother',nick:'The False Alarm',trick:'He does nothing at all. Only female mosquitoes bite.',tell:'One low number with everything else steady: compare it with the column before.',p:38,bite:2,male:1,prop:'cap',d:'#33513f',b:'#a9c08a',w:'#dcead9'},
  {id:'salmah',who:'Mak Long',role:'an aunt',nick:'The Hidden Bleeder',trick:'She lets the HCT fall, so it looks like recovery.',tell:'When the HCT falls, ask: is the patient better, or worse?',p:55,prop:'shades',d:'#4a2338',b:'#a5122b',w:'#ecd3dc'},
  {id:'hashim',who:'Nenek',role:'the grandmother',nick:'The Normal BP',trick:'She hides shock behind a BP that is normal for you, but not for him.',tell:'Ask for the usual BP and the medicines.',p:76,prop:'specs',d:'#4b4f5c',b:'#b5485a',w:'#dfe3ea'},
  {id:'kumar',who:'Mak Su',role:'the youngest aunt',nick:'The Late Flood',trick:'She waits for recovery, when the leaked fluid comes back.',tell:'Count the breaths, and ask if IV fluid is still needed.',p:37,prop:'ring',d:'#1c4a57',b:'#d2543f',w:'#cfe8ee'},
  {id:'hidayah',who:'Kak Ngah',role:'the second sister',nick:'The Quick Change',trick:'She hides leakage behind an HCT that looks normal in pregnancy.',tell:'Compare her with her own booking results.',p:71,prop:'flower',d:'#5a2c50',b:'#c23a6b',w:'#f0d9ea'},
  {id:'bakar',who:'Cousin Bo',role:'Aedes albopictus',nick:'The Blood Thief',trick:'She steals blood where you cannot see it.',tell:'The HCT falls and the patient is worse: think blood, not more fluid.',p:55,albo:1,prop:'mask',d:'#14161b',b:'#8f1026',w:'#d5dae3'},
  {id:'mariam',who:'Adik',role:'the baby sister',nick:'The Fake Goodbye',trick:'The fever goes, and she packs her bag as if it is over.',tell:'The fever goes and she is vomiting: that is the time to keep her.',p:10,small:1,prop:'bag',d:'#2c3f6b',b:'#e0546a',w:'#d3e0f7'},
  {id:'lim',who:'Mak Ngah',role:'an aunt',nick:'The Thick Curtain',trick:'She thickens the blood first, so the bleeding does not show.',tell:'Black stool and shock: give blood, even when the HCT still looks high.',p:56,prop:'cape',d:'#38264f',b:'#b01c3a',w:'#ded6ee'},
  {id:'vincent',who:'Cousin Pik',role:'Aedes albopictus',nick:'The Weak Pump',trick:'She tires the heart, then waits for you to pour in more fluid.',tell:'Shock that does not match the HCT: look at the heart before the next bolus.',p:62,albo:1,prop:'heart',d:'#171a22',b:'#a5122b',w:'#d9dee8'},
  {id:'rajan',who:'Kak Uda',role:'the third sister',nick:'The Small Headache',trick:'She makes a bleed in the brain feel like any dengue headache.',tell:'Low platelets, an antiplatelet and a new headache: scan the brain.',p:59,prop:'ice',d:'#27384a',b:'#c8213b',w:'#cfe0ee'},
  {id:'osman',who:'Mak Cik',role:'an aunt',nick:'The Climber',trick:'She keeps the lactate climbing after the circulation looks better.',tell:'Look for the cause, not another bolus.',p:54,prop:'helmet',d:'#4c3524',b:'#c9502f',w:'#ecdfcf'},
  {id:'amir',who:'Cousin Tus',role:'Aedes albopictus',nick:'The Comeback',trick:'She leaves for two days, then comes back with the fever.',tell:'The fever comes back and the counts keep falling: think of HLH.',p:63,albo:1,prop:'gloves',d:'#101318',b:'#b8203a',w:'#d5dae3'}]
 const of=id=>all.find(k=>k.id===id)
 const glass='M30 230L42 26Q43 12 58 12H182Q197 12 198 26L210 230Q120 246 30 230Z'
 const legs=['M108 142L76 150L62 186L50 206','M132 142L164 150L178 186L190 206','M110 150L88 172L84 204L74 212','M130 150L152 172L156 204L166 212'],arms=['M106 128L78 126L58 102','M134 128L162 126L182 102']
 // What each one carries: behind her, on her body, on her head.
 const props={
  belt:{body:'<path d="M97 172H143V186H97Z" fill="#17468f"/><rect x="111" y="169" width="18" height="20" rx="3" fill="none" stroke="#ffd35c" stroke-width="5"/><path d="M66 179h20m-7-6l8 6-8 6M174 179h-20m7-6l-8 6 8 6" stroke="#17468f" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  cap:{head:'<path d="M82 74Q92 34 132 42Q170 46 176 84Q156 58 136 60Q108 58 82 74Z" fill="#17468f"/><path d="M80 78Q118 54 156 72" stroke="#f7f9fc" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="177" cy="88" r="9" fill="#f7f9fc"/>',lids:'M83 88a19 19 0 0 1 38 0ZM119 88a19 19 0 0 1 38 0Z'},
  shades:{head:'<path d="M80 74H160V82Q158 102 140 102Q124 102 122 84H118Q116 102 100 102Q82 102 80 82Z" fill="#0d0f14"/><path d="M90 80L102 80M130 80L142 80" stroke="#8d99b0" stroke-width="4" stroke-linecap="round"/>'},
  specs:{head:'<circle cx="120" cy="50" r="15" fill="#e7eaf0"/><path d="M84 78Q90 52 120 54Q150 52 156 78Q138 62 120 64Q102 62 84 78Z" fill="#e7eaf0"/><g fill="none" stroke="#ffd35c" stroke-width="5"><circle cx="102" cy="85" r="19"/><circle cx="138" cy="85" r="19"/></g>'},
  ring:{body:'<ellipse cx="120" cy="176" rx="38" ry="15" fill="none" stroke="#f7f9fc" stroke-width="14"/><ellipse cx="120" cy="176" rx="38" ry="15" fill="none" stroke="#f08a24" stroke-width="14" stroke-dasharray="22 21"/>',head:'<path d="M160 104V48Q160 34 172 34" stroke="#f08a24" stroke-width="8" fill="none" stroke-linecap="round"/>'},
  flower:{head:'<g transform="translate(152 58)"><g fill="#e4335c"><circle cx="0" cy="-13" r="10"/><circle cx="12" cy="-4" r="10"/><circle cx="8" cy="10" r="10"/><circle cx="-8" cy="10" r="10"/><circle cx="-12" cy="-4" r="10"/></g><circle r="6" fill="#ffd35c"/></g>'},
  mask:{head:'<path fill-rule="evenodd" d="M78 72Q120 62 162 72L160 98Q140 108 120 98Q100 108 80 98ZM102 73a12 12 0 1 0 .1 0ZM138 73a12 12 0 1 0 .1 0Z" fill="#c8213b"/>',body:'<path d="M184 196q-22 4-20-20q2-12 12-18l-4-10h24l-4 10q12 8 12 20q0 20-20 18Z" fill="#e6d3a8" stroke="#6d5a2e" stroke-width="3"/><path d="M184 164q-9 12-9 17a9 9 0 0 0 18 0q0-5-9-17Z" fill="#a5122b"/>'},
  bag:{body:'<path d="M172 168v-8q0-6 6-6h12q6 0 6 6v8" fill="none" stroke="#6d4a1e" stroke-width="5"/><rect x="156" y="167" width="56" height="38" rx="7" fill="#b9792f"/><path d="M168 167v38M200 167v38" stroke="#6d4a1e" stroke-width="5"/>'},
  cape:{back:'<path d="M94 116Q58 160 56 222Q120 236 184 222Q182 160 146 116Z" fill="#7a1f3d"/><path d="M78 160Q70 192 72 224M100 150Q92 190 94 228M162 160Q170 192 168 224M140 150Q148 190 146 228" stroke="#571328" stroke-width="4" fill="none"/>',body:'<path d="M94 120Q120 138 146 120L140 134Q120 146 100 134Z" fill="#ffd35c"/>'},
  heart:{head:'<path d="M84 72Q120 52 156 72L157 80Q120 62 83 80Z" fill="#f7f9fc"/><path d="M84 75Q120 56 156 75" stroke="#c8213b" stroke-width="3" fill="none"/>',body:'<path d="M120 200C82 172 94 146 110 150Q118 152 120 162Q122 152 130 150C146 146 158 172 120 200Z" fill="#f7f9fc"/><path d="M100 172h11l5-10 7 20 5-10h12" stroke="#a5122b" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  ice:{head:'<path d="M84 66Q78 40 106 40H134Q162 40 156 66Q120 54 84 66Z" fill="#7cc3ea"/><rect x="109" y="28" width="22" height="14" rx="4" fill="#f7f9fc"/><path d="M98 52h10M128 50h12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',lids:'M83 82a19 19 0 0 1 38 0ZM119 82a19 19 0 0 1 38 0Z'},
  helmet:{head:'<path d="M80 72Q82 36 120 36Q158 36 160 72Z" fill="#f2b21c"/><path d="M76 72H164" stroke="#c98a07" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="54" r="10" fill="#fff" stroke="#232a3a" stroke-width="4"/>',body:'<path d="M98 128Q120 178 142 128" stroke="#f08a24" stroke-width="6" fill="none"/><circle cx="120" cy="156" r="7" fill="none" stroke="#c3ccd9" stroke-width="4"/>'},
  gloves:{body:'<circle cx="57" cy="100" r="17" fill="#d6213d"/><circle cx="183" cy="100" r="17" fill="#d6213d"/><path d="M50 116h16M174 116h16" stroke="#f7f9fc" stroke-width="7" stroke-linecap="round"/>'}}
 // The drawing. out=true leaves her out: an empty glass.
 function draw(id,cls=''){
  const k=of(id),x=props[k.prop]||{},s=k.small?.84:1,W='#f7f9fc'
  if(k.larva)return larva(k,cls,W)
  const line=(a,w)=>a.map(d=>'<path d="'+d+'" stroke="'+k.d+'" stroke-width="'+w+'"/><path d="'+d+'" stroke="'+W+'" stroke-width="'+(w-1.6)+'" stroke-dasharray="5 15" stroke-dashoffset="-10"/>').join('')
  const wing=f=>'<g transform="translate(120 122) scale('+f+' 1) rotate(24)"><path d="M8 0C40-26 84-22 88-4C88 14 42 18 8 8Z" fill="'+k.w+'" stroke="#8ea3c0" stroke-width="2"/><path d="M14 2C40-8 62-9 80-5M16 5C40 4 58 5 72 3" stroke="#8ea3c0" stroke-width="1.5" fill="none"/></g>'
  const belly=k.male?'M108 142C102 168 106 202 120 214C134 202 138 168 132 142Z':k.prop==='belt'?'M103 142C92 160 108 170 108 179C104 194 104 206 120 212C136 206 136 194 132 179C132 170 148 160 137 142Z':'M104 142C94 166 98 200 120 212C142 200 146 166 136 142Z'
  // A male's antennae are feathery. A female's are plain.
  const feel=(k.male?'<path d="M104 62Q90 38 66 34M136 62Q150 38 174 34" stroke="'+k.d+'" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M97 50L104 36M88 42L92 26M78 37L79 20M95 52L82 56M85 44L72 50M143 50L136 36M152 42L148 26M162 37L161 20M145 52L158 56M155 44L168 50" stroke="'+k.d+'" stroke-width="3" stroke-linecap="round"/>':'<path d="M104 62Q92 40 74 38M136 62Q148 40 166 38" stroke="'+k.d+'" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M95 48L92 38M85 42L80 32M145 48L148 38M155 42L160 32" stroke="'+k.d+'" stroke-width="2.5" stroke-linecap="round"/>')
  const eye=c=>'<circle cx="'+c+'" cy="84" r="17.5" fill="'+W+'"/><circle cx="'+c+'" cy="87" r="8" fill="#a5122b"/><circle cx="'+c+'" cy="87" r="4.2" fill="#18060b"/><circle cx="'+(c+3)+'" cy="84" r="2" fill="#fff"/>'
  return '<svg class="kin '+cls+'" viewBox="0 0 240 250" aria-hidden="true"><ellipse cx="120" cy="232" rx="104" ry="13" fill="#cbd4e0"/><g class="kinBug"><g transform="translate('+(120-120*s).toFixed(1)+' '+(212-212*s).toFixed(1)+') scale('+s+')">'+(x.back||'')+wing(1)+wing(-1)+
   '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+line(legs,5)+'</g><path d="'+belly+'" fill="'+k.b+'"/><path d="M'+(k.male?'105 158Q120 166 135 158M106 174Q120 183 134 174M109 190Q120 198 131 190':'101 158Q120 168 139 158M100 174Q120 185 140 174M103 190Q120 200 137 190')+'" stroke="'+k.d+'" stroke-width="5" fill="none"/>'+
   '<ellipse cx="120" cy="130" rx="23" ry="20" fill="'+k.d+'"/>'+(k.albo?'<path d="M120 112V148" stroke="'+W+'" stroke-width="6" stroke-linecap="round"/>':'<path d="M108 116Q101 128 109 142M132 116Q139 128 131 142M117 121V139M123 121V139" stroke="'+W+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>')+
   '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+line(arms,6)+'</g>'+(x.body||'')+feel+'<ellipse cx="120" cy="86" rx="37" ry="31" fill="'+k.d+'"/>'+(k.albo?'<path d="M120 58V72" stroke="'+W+'" stroke-width="5" stroke-linecap="round"/>':'')+eye(102)+eye(138)+
   '<path d="'+(x.lids||'M83 77a19 19 0 0 1 38 0ZM119 77a19 19 0 0 1 38 0Z')+'" fill="'+k.d+'" stroke="'+W+'" stroke-opacity=".25" stroke-width="1.5"/>'+(x.head||'')+'<path d="M106 109Q113 104 117 108" stroke="'+W+'" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M120 102Q119 118 112 132" stroke="'+k.d+'" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M120 102Q119 118 112 132" stroke="#8d99b0" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>'+
   '<g class="kinGlass"><path d="'+glass+'" fill="#fff" fill-opacity=".12" stroke="#8d9db5" stroke-width="4"/><path d="M56 44L49 168" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-opacity=".8"/></g></svg>'
 }

 // Si Jentik. No wings, no legs, no proboscis: she cannot bite yet. The siphon at her tail holds her at the surface.
 function larva(k,cls,W){
  const seg=[[146,118],[141,134],[133,149],[122,162],[110,172]].map(([a,b],i)=>'<path d="M'+(a-11)+' '+(b-6)+'L'+(a+11)+' '+(b+6)+'" stroke="'+k.d+'" stroke-width="3" stroke-linecap="round" stroke-opacity=".55"/>').join('')
  return '<svg class="kin '+cls+'" viewBox="0 0 240 250" aria-hidden="true"><ellipse cx="120" cy="232" rx="104" ry="13" fill="#cbd4e0"/>'+
   '<path d="M37.6 100H202.4L210 230Q120 246 30 230Z" fill="'+k.b+'" fill-opacity=".22"/>'+
   '<path d="M37.6 100H202.4" stroke="'+k.b+'" stroke-width="3" stroke-opacity=".75"/>'+
   '<g class="kinBug">'+
   '<path d="M152 88V112" stroke="'+k.d+'" stroke-width="9" stroke-linecap="round"/>'+
   '<ellipse cx="152" cy="100" rx="15" ry="4" fill="none" stroke="'+k.b+'" stroke-width="2.5" stroke-opacity=".8"/>'+
   '<path d="M150 114C149 140 142 160 127 173C118 181 108 186 101 187" stroke="'+k.d+'" stroke-width="27" fill="none" stroke-linecap="round"/>'+
   '<path d="M150 114C149 140 142 160 127 173C118 181 108 186 101 187" stroke="'+k.b+'" stroke-width="20" fill="none" stroke-linecap="round"/>'+
   seg+
   '<ellipse cx="92" cy="188" rx="25" ry="22" fill="'+k.d+'"/>'+
   '<path d="M70 196q-11 3-14 11m14-3q-12 5-13 13m15-27q-13-1-18 5" stroke="'+k.d+'" stroke-width="4" fill="none" stroke-linecap="round"/>'+
   '<circle cx="86" cy="182" r="9" fill="'+W+'"/><circle cx="86" cy="184" r="4.6" fill="#a5122b"/><circle cx="86" cy="184" r="2.3" fill="#18060b"/>'+
   '<circle cx="104" cy="186" r="9" fill="'+W+'"/><circle cx="104" cy="188" r="4.6" fill="#a5122b"/><circle cx="104" cy="188" r="2.3" fill="#18060b"/>'+
   '<circle cx="163" cy="78" r="5" fill="'+k.b+'" fill-opacity=".5"/><circle cx="176" cy="60" r="3.4" fill="'+k.b+'" fill-opacity=".4"/>'+
   '</g>'+
   '<g class="kinGlass"><path d="'+glass+'" fill="#fff" fill-opacity=".12" stroke="#8d9db5" stroke-width="4"/><path d="M56 44L49 168" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-opacity=".8"/></g></svg>'
 }
 // What Cik Aedes says on the path.
 const says=n=>n===0?'You will never catch my family.':n===all.length?'My whole family. Rude.':n===1?'One of us. There are '+(all.length-1)+' more.':n+' of my family. '+(all.length-n)+' still flying.'
 return {all,of,draw,says}
})()
