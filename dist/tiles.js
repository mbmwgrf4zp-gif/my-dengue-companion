// Pictures for the Tools and Medications tiles, High-risk patients, and Heart and brain signs (owner's decision, 30 Dec 2026).
// Drawings only. No tile shows a number: a limit printed large could be read as the patient's result.
const tiles=(()=>{
 const cy='#7cc7f2',ye='#e8c86c',re='#d6455a',sk='#f2bda8',gr='#59c9a5',vi='#b79be8',dk='#0a2430'
 const svg=(x,box='0 0 48 40',cls='')=>'<svg class="ico art'+(cls?' '+cls:'')+'" viewBox="'+box+'" aria-hidden="true">'+x+'</svg>'
 const f=(d,c,s='none')=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'"/>',l=(d,c='#fff',w='')=>'<path d="'+d+'" stroke="'+c+'"'+(w?' stroke-width="'+w+'"':'')+'/>',c=(x,y,r,a='#fff',s='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+a+'" stroke="'+s+'"/>'
 const lung='M24 3v10M24 13l-5 4M24 13l5 4',lobes='M19 9Q8 12 6 33q10 5 14-3zM29 9q11 3 13 24-10 5-14-3z',brain='M23 8c-3-5-11-3-11 2-6 1-7 8-3 11-2 5 2 10 7 9 2 4 7 4 8 0V9zM25 8c3-5 11-3 11 2 6 1 7 8 3 11 2 5-2 10-7 9-2 4-7 4-8 0V9z',heart='M24 35C10 26 6 20 6 14a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 6-4 12-18 21z',liver='M4 14C14 5 32 4 44 10c1 9-9 12-16 14-6 2-7 10-14 10S3 24 4 14z',kidney='M22 4C11 4 8 12 8 20s5 16 12 16 8-8 6-12 7-5 7-11S29 4 22 4z',pill='M10 24L24 10a7.500 7.500 0 0 1 11 11L21 35A7.500 7.500 0 0 1 10 24z'
 const pics={
  // Tools
  bag:svg(f('M20 14h50v62q0 14-14 14H34q-14 0-14-14z',dk,'#fff')+'<clipPath id="mvBag"><path d="M21.500 15h47v61q0 13-13 13H35q-13 0-13-13z"/></clipPath><g clip-path="url(#mvBag)"><path class="mvLevel" d="M21.500 42q12-6 24 0t23 0v60h-47z" fill="'+cy+'" stroke="none"/></g>'+l('M45 4v10')+'<path class="mvLine" d="M45 90v26"/><circle class="mvDrop" cx="45" cy="98" r="4" fill="'+cy+'" stroke="none"/>'+l('M60 28h10M62 52h8M62 66h8','#fff',2),'0 0 90 120','thick'),
  pp:svg(l('M2 8h86M2 36h86','#9be7d8',1.500)+l('M2 36q8-34 16-26t10 14q5 9 16 12 8-34 16-26t10 14q5 9 16 12'),'0 0 90 44'),
  hct:svg(f('M8 3v32a7.500 7.500 0 0 0 15 0V3zM45 3v32a7.500 7.500 0 0 0 15 0V3z','#efe3b8','#fff')+f('M9.500 26v9a6 6 0 0 0 12 0v-9zM46.500 15v20a6 6 0 0 0 12 0V15z','#b22a40')+l('M29 26l10-10m0 7v-7h-7'),'0 0 68 46'),
  blood:svg(f('M9 6h28v26q0 8-8 8H17q-8 0-8-8z','#b22a40','#fff')+l('M23 40v5M23 1v5M17 23h12M23 17v12'),'0 0 46 46'),
  jug:svg(f('M6 4h38l-5 52H11z',dk)+'<clipPath id="mvJug"><path d="M6 4h38l-5 52H11z"/></clipPath><g clip-path="url(#mvJug)"><path class="mvFill" d="M4 30h42v28H4z" fill="'+ye+'" stroke="none"/></g><circle class="mvPee" cx="25" cy="6" r="2.800" fill="'+ye+'" stroke="none"/>'+l('M6 4h38l-5 52H11zM11 18h8M12 30h7M13 42h7'),'0 0 50 60'),
  io:svg(f('M6 12h13v23H6z',cy)+f('M29 22h13v13H29z',ye)+l('M5 4v32h15V4M28 4v32h15V4')),
  tap:svg(f('M24 4q11 13 11 20a11 11 0 0 1-22 0q0-7 11-20z',cy)+l('M9 36L39 5','#fff',3.200)),
  body:svg(f('M30 3a9 10 0 0 1 9 10q0 6-4 9v4q14 2 16 11l6 28H3l6-28q2-9 16-11v-4q-4-3-4-9a9 10 0 0 1 9-10z','#8fb3e6')+c(35,28,4.500,'#0c8a6c','#fff')+c(50,54,4.500,'#0c8a6c','#fff')+c(44,37,4.500,'#c8142a','#fff'),'0 0 60 66'),
  finger:svg(f('M15 40V14a8 8 0 0 1 16 0v26z',sk)+f('M18.500 19v-5a4.500 4.500 0 0 1 9 0v5q-4.500 3-9 0z','#fff')+l('M37 8q5 6 0 13M42 5q7 9 0 19','#fff',2)),
  ppv:svg(l('M2 35l6-29 6 29 5-24 6 24 6-29 6 29 5-22 5 22')),
  flow:svg(l('M3 31h26l28-19',cy,5.500)+c(8,21,4.500)+l('M15 24h13L51 9','#fff',4),'0 0 60 38'),
  lac:svg(f('M12 3h20v8l10 22q1 5-4 5H6q-5 0-4-5l10-22z',dk,'#fff')+f('M8 25h28l4 8q1 3-2 3H6q-3 0-2-3z',vi)+l('M9 3h26'),'0 0 44 40'),
  lung:svg(f(lobes,'#d9a6d6','#fff')+l(lung)),
  vent:svg(l('M2 34h8V7l7 9h15v18h14')),
  rox:svg(l('M6 31a18 18 0 0 1 36 0',gr,6)+l('M6 31A18 18 0 0 1 17 14.500','#ff7f90',6)+'<g class="mvNeedle">'+l('M24 31l-6-11','#fff',3)+'</g>'+c(24,31,3)),
  mask:svg(f('M12 9q12-7 24 0v10q-2 14-12 15-10-1-12-15z','#6f8fc4','#fff')+l('M12 13L2 9M36 13l10-4M19 20h10M21 25h6')),
  kidney:svg(f(kidney,'#c4687a','#fff')+l('M29 20q9 1 9 17')),
  clot:svg(f('M2 7h44v14H2z','#f2bda8')+l('M2 7h44M2 21h44')+f('M13 8.500q8-2 12 1t11 0q5 4 0 8t-12 2q-9 2-12-2-3-5 1-9z','#a3152f')+f('M15 25q5 6 5 9a5 5 0 0 1-10 0q0-3 5-9z',re)+f('M32 26q4 5 4 8a4 4 0 0 1-8 0q0-3 4-8z',re)),
  cell:svg(c(24,20,16,'#7f6bc0','#fff')+c(20,18,7.500,'#3c2a80')+c(33,24,4,re)+c(26,30,2.500,re)),
  belly:svg(l('M14 3q0 9-3 15t9 19h8q12-13 9-19T34 3')+l('M3 20h13M45 20H32M12 16l4 4-4 4M36 16l-4 4 4 4','#ffcf66')),
  ecg:svg(l('M0 25h6q4-6 8 0h5l3 4 5-26 5 32 4-10h6q7-11 14 0h14','#7fe3c4',2.600),'0 0 70 38'),
  phone:svg(f('M14 4l6 9-4 4q3 8 11 11l4-4 9 6q-1 7-8 7Q9 35 6 11q0-7 8-7z','#fff')),
  kit:svg(f('M14 2h20q4 0 4 4v28q0 4-4 4H14q-4 0-4-4V6q0-4 4-4z','#fff')+l('M17 10h14M17 17h14','#b3123b',3)+c(24,29,4,'none','#7b889d')),
  risk:svg(c(20,7,5.500)+f('M15 15h9q3 6 8 9 2 7-5 9v6H15z','#fff')+c(26,25,3.500,re)),
  warn:svg('<g class="mvBeat">'+f('M24 3l20 34H4z','#ffbe46')+l('M24 14v11M24 31v.5','#2a1b00',4)+'</g>'),
  home:svg(l('M5 20L24 4l19 16M10 17v20h28V17M20 37V25h8v12')),
  // Medications
  gauge:svg(f('M4 13h34v14H4z',dk,'#fff')+'<clipPath id="mvBarrel"><path d="M5 14.500h32v11H5z"/></clipPath><g clip-path="url(#mvBarrel)"><path class="mvPush" d="M5 14.500h20v11H5z" fill="'+cy+'" stroke="none"/></g>'+l('M4 20H-4M12 27v5M20 27v5')+'<g class="mvPush">'+l('M38 20h12M25 14v12M50 11v18')+l('M28 20h10','#fff',4)+'</g>','-5 4 60 32'),
  stop:svg(f(pill,'#fff')+l('M17 17l11 11','#8c1f38')+'<path class="mvStrike" d="M6 6l36 30" stroke="#ffc6cf" stroke-width="4"/>'),
  drop:svg(f(lobes,'#5f86c4','#fff')+'<clipPath id="mvLung"><path d="'+lobes+'"/></clipPath><g clip-path="url(#mvLung)"><path class="mvRise" d="M2 24q5.500-3 11 0t11 0 11 0 11 0v18H2z" fill="'+cy+'" stroke="none"/></g>'+l(lobes)+l(lung)),
  bleed:svg('<g class="mvBleed">'+f('M18 3q11 14 11 21a11 11 0 0 1-22 0Q7 17 18 3z',re,'#fff')+'</g><g class="mvBleed two">'+f('M38 20q6 8 6 12a6 6 0 0 1-12 0q0-4 6-12z',re,'#fff')+'</g>'),
  needle:svg(l('M6 5q22 0 24 14t10 17','#cfe6ff',6)+l('M6 5q22 0 24 14t10 17',dk,2)+f('M29 24l11-5 4 9-11 5z','#9fd6ff','#fff')),
  brain:svg(f(brain,'#f0a9b4','#fff')+f('M27 8l-9 13h7l-4 12 11-15h-7z','#ffd34d','#5a3b00')),
  liver:svg(f(liver,'#b8604a','#fff')+l('M26 7q-3 9-1 17')),
  bug:svg(f('M12 13h20a8 8 0 0 1 0 16H12a8 8 0 0 1 0-16z','#7ccf8b','#fff')+l('M12 13l-3-7M22 13V5M32 13l3-7M12 29l-3 7M22 29v8M32 29l3 7M40 21h6')+c(14,20,2,'#1d5a37')+c(24,23,2,'#1d5a37')+c(32,19,2,'#1d5a37')),
  salt:'<svg class="ico art" viewBox="0 0 48 40" aria-hidden="true">'+c(15,15,12,'#f2c14e','#fff')+c(34,26,11,'#9fd6ff','#fff')+'<g fill="#1c1400" stroke="none" font-weight="800" font-size="12" text-anchor="middle"><text x="15" y="19">Na⁺</text><text x="34" y="30">K⁺</text></g></svg>',
  sugar:svg(f('M10 3h20q4 0 4 4v26q0 4-4 4H10q-4 0-4-4V7q0-4 4-4z','#dfe8f5')+f('M11 8h18v11H11z','#173a4a')+l('M15 14q2-4 5 0t5 0','#8ff0d2',2)+c(20,28,3.500,'#7b8fb0')+f('M41 18q6 8 6 12a6 6 0 0 1-12 0q0-4 6-12z',re,'#fff'),'0 0 49 40'),
  heart:svg(f(heart,re,'#fff')+l('M9 19h8l3-6 5 12 3-6h9')),
  temp:svg(f('M19 6a5 5 0 0 1 10 0v17a8.500 8.500 0 1 1-10 0z','#fff')+c(24,30,5.500,re)+l('M24 29V12',re,3.500)+l('M35 8h6M35 15h4M35 22h6')),
  pill:svg(f(pill,'#fff')+f('M10 24l7-7 11 11-7 7A7.500 7.500 0 0 1 10 24z','#ffb84d')),
  // High-risk patients, in the page's own order
  r0:svg(c(20,7,5.500)+f('M15 15h9q3 6 8 9 2 7-5 9v6H15z','#fff')+c(26,25,3.500,re)),
  r1:svg(f(heart,re,'#fff')+l('M24 10v14M18 19l6 6 6-6')),r2:svg(f(kidney,'#c4687a','#fff')+l('M29 20q9 1 9 17')),
  r3:svg(f(liver,'#b8604a','#fff')+c(14,17,2.500,'#6f3224')+c(22,13,2.500,'#6f3224')+c(31,12,2.500,'#6f3224')+c(17,26,2.500,'#6f3224')+c(26,20,2.500,'#6f3224')),
  r5:svg(c(24,21,15,'#dfe8f5','#fff')+l('M14 27a11 11 0 1 1 20 0','#6b7d99',2.500)+l('M24 21l8-6','#b3123b',3)+c(24,21,2.500,'#1c2738')),
  r6:svg(c(20,7,5.500)+f('M17 14q7-1 9 5l4 6-3 2-5-5v5l4 12h-5l-5-11-4 11H7l5-17q1-7 5-8z','#fff')+l('M35 38V21q0-4-5-2','#ffcf66',3)),
  r7:svg(f('M8 8h32q3 0 3 3v23q0 3-3 3H8q-3 0-3-3V11q0-3 3-3z','#8fa6cf','#fff')+f('M15 12h18l-3 8H18z','#fff')+l('M24 19l3-5','#b3123b',2.500)),
  r8:svg(c(15,14,9,re,'#fff')+c(15,14,3.500,'#f7a3af')+f('M26 26q3-8 11-6 9 3 7 10-3 6-10 2-9 1-8-6z',re,'#fff')+c(33,8,4.500,re,'#fff')),
  r9:svg(f(pill,'#fff')+f('M10 24l7-7 11 11-7 7A7.500 7.500 0 0 1 10 24z','#8fd0ff')+l('M30 34h4l2-5 3 8 2-3h5','#ffcf66'))}
 pics.r4=pics.sugar

 // ---- Heart strips. Made from timed waves, so the rhythm is right: 1 second is 50 units across. Drawings, not real traces. ----
 const bump=(t,at,s,a)=>a*Math.exp(-(((t-at)/s)**2)/2)
 const beat=(t,at,o={})=>bump(t,at-.035,.012,-3)+bump(t,at,.014,26)+bump(t,at+.035,.013,-7)+bump(t,at+(o.t||.3),.06,o.th??6)
 const strips={
  slow:t=>[.45,2.05,3.65].reduce((y,b)=>y+bump(t,b-.16,.028,4)+beat(t,b),0),
  // Complete block: the P waves keep their own time and the beats keep theirs.
  block:t=>[.1,.8,1.5,2.2,2.9].reduce((y,p)=>y+bump(t,p,.028,4.500),0)+[.38,2.04].reduce((y,b)=>y+bump(t,b,.032,22)+bump(t,b+.09,.03,-7)+bump(t,b+.32,.07,6),0),
  af:t=>1.100*Math.sin(t*41)+.9*Math.sin(t*57+1)+[.25,.78,1.2,2.05,2.42,3.1].reduce((y,b)=>y+beat(t,b,{t:.24,th:4}),0),
  st:t=>[.4,1.2,2,2.8].reduce((y,b)=>y+bump(t,b-.16,.028,4)+beat(t,b,{t:.26,th:12})+bump(t,b+.13,.07,9),0)}
 const strip=k=>{let d='';for(let i=0;i<=320;i++){const t=i/100;d+=(i?'L':'M')+(t*50).toFixed(1)+' '+(34-strips[k](t)).toFixed(1)}return '<svg class="strip" viewBox="0 0 160 46" aria-hidden="true"><path d="'+d+'"/></svg>'}
 const pump='<svg class="strip pump" viewBox="0 0 160 46" aria-hidden="true"><path class="fillB" d="M14 4h26v24q0 8-8 8H22q-8 0-8-8z"/><path class="fillC" d="M15 15h24v13q0 7-7 7H22q-7 0-7-7z"/><path d="M27 36v8M52 23h20m-6-6l6 6-6 6M84 32q6-9 11-6t8 6q6-7 11-5t8 5q6-6 11-4t8 4h12"/></svg>'
 return {pic:k=>pics[k]||'',has:k=>!!pics[k],strip,pump}
})()
