// Pictures for the Tools and Medications tiles, High-risk patients, and Heart and brain signs (owner's decision, 30 Dec 2026).
// Drawings only. No tile shows a number: a limit printed large could be read as the patient's result.
// Blurring 26 panes costs real work, so the glass is only switched on where the phone says it has the room.
try{const n=navigator;if((n.deviceMemory||4)>=4&&(n.hardwareConcurrency||4)>=4)document.documentElement.classList.add('frostOk')}catch{}
const tiles=(()=>{
 const cy='#7cc7f2',ye='#e8c86c',re='#d6455a',sk='#f2bda8',gr='#59c9a5',vi='#b79be8',dk='#0a2430'
 const svg=(x,box='0 0 48 40',cls='')=>'<svg class="ico art'+(cls?' '+cls:'')+'" viewBox="'+box+'" aria-hidden="true">'+x+'</svg>'
 const f=(d,c,s='none')=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'"/>',l=(d,c='#fff',w='')=>'<path d="'+d+'" stroke="'+c+'"'+(w?' stroke-width="'+w+'"':'')+'/>',c=(x,y,r,a='#fff',s='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+a+'" stroke="'+s+'"/>'
 const lung='M24 3v10M24 13l-5 4M24 13l5 4',lobes='M19 9Q8 12 6 33q10 5 14-3zM29 9q11 3 13 24-10 5-14-3z',brain='M23 8c-3-5-11-3-11 2-6 1-7 8-3 11-2 5 2 10 7 9 2 4 7 4 8 0V9zM25 8c3-5 11-3 11 2 6 1 7 8 3 11 2 5-2 10-7 9-2 4-7 4-8 0V9z',heart='M24 35C10 26 6 20 6 14a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 6-4 12-18 21z',liver='M4 14C14 5 32 4 44 10c1 9-9 12-16 14-6 2-7 10-14 10S3 24 4 14z',kidney='M22 4C11 4 8 12 8 20s5 16 12 16 8-8 6-12 7-5 7-11S29 4 22 4z',pill='M10 24L24 10a7.500 7.500 0 0 1 11 11L21 35A7.500 7.500 0 0 1 10 24z'
 const pics={
  // Tools
  bag:svg(f('M20 14h50v60a16 16 0 0 1-16 16H36a16 16 0 0 1-16-16z','#f2f5fa')+'<clipPath id="mvBag"><path d="M20 14h50v60a16 16 0 0 1-16 16H36a16 16 0 0 1-16-16z"/></clipPath><g clip-path="url(#mvBag)"><path class="mvLevel" d="M20 44h50v58H20z" fill="'+cy+'" stroke="none"/></g>'+f('M41 2h8v12h-8zM41 90h8v14h-8z','#f2f5fa')+'<circle class="mvDrop" cx="45" cy="112" r="5" fill="'+cy+'" stroke="none"/>','0 0 90 120'),
  pp:svg(f('M2 34h86v2.6H2z','#9be7d8')+'<path class="mvTrace" d="M2 36q8-34 16-26t10 14q5 9 16 12 8-34 16-26t10 14q5 9 16 12" fill="none" stroke="#f2f5fa" stroke-width="3.4" stroke-linecap="round"/>','0 0 90 44'),
  hct:svg(f('M8 3h15v32a7.5 7.5 0 0 1-15 0z','#f2f5fa')+f('M45 3h15v32a7.5 7.5 0 0 1-15 0z','#f2f5fa')+
  '<clipPath id="tbA"><path d="M8 3h15v32a7.5 7.5 0 0 1-15 0z"/></clipPath><g clip-path="url(#tbA)">'+f('M8 25h15v20H8z','#b22a40')+'</g>'+
  '<clipPath id="tbB"><path d="M45 3h15v32a7.5 7.5 0 0 1-15 0z"/></clipPath><g clip-path="url(#tbB)"><g class="mvRiseS">'+f('M45 19h15v26H45z','#b22a40')+'</g></g>'+
  f('M29 24.6h7.6v-3.4l5.4 5-5.4 5v-3.4H29z','#7cc7f2'),'0 0 68 46'),
  blood:svg(f('M9 6h28v24a10 10 0 0 1-10 10h-8A10 10 0 0 1 9 30z','#f2f5fa')+
  '<clipPath id="bbg"><path d="M9 6h28v24a10 10 0 0 1-10 10h-8A10 10 0 0 1 9 30z"/></clipPath><g clip-path="url(#bbg)">'+f('M9 18h28v24H9z','#b22a40')+'</g>'+
  '<path class="mvDrop" d="M23 40c2.4 3 3.4 4.4 3.4 5.4a3.4 3.4 0 0 1-6.8 0c0-1 1-2.4 3.4-5.4z" fill="#b22a40" stroke="none"/>','0 0 46 46'),
  jug:svg(f('M6 4h38l-4.6 48A5 5 0 0 1 34.4 56H15.6A5 5 0 0 1 10.6 52z','#f2f5fa')+'<clipPath id="mvJug"><path d="M6 4h38l-4.6 48A5 5 0 0 1 34.4 56H15.6A5 5 0 0 1 10.6 52z"/></clipPath><g clip-path="url(#mvJug)"><path class="mvFill" d="M4 30h42v30H4z" fill="'+ye+'" stroke="none"/></g><circle class="mvPee" cx="25" cy="7" r="3" fill="'+ye+'" stroke="none"/>','0 0 50 60'),
  io:svg(f('M6 4h14a2 2 0 0 1 2 2v30a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z','#f2f5fa')+
  f('M28 4h14a2 2 0 0 1 2 2v30a2 2 0 0 1-2 2H28a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z','#f2f5fa')+
  '<clipPath id="ioA"><path d="M4 4h18v34H4z"/></clipPath><g clip-path="url(#ioA)"><g class="mvRiseS">'+f('M4 16h18v26H4z',cy)+'</g></g>'+
  '<clipPath id="ioB"><path d="M26 4h18v34H26z"/></clipPath><g clip-path="url(#ioB)"><g class="mvSink">'+f('M26 22h18v20H26z',ye)+'</g></g>'),
  tap:svg('<g class="mvHold">'+f('M24 5c7.5 9 11 14.5 11 19a11 11 0 0 1-22 0c0-4.5 3.5-10 11-19z',cy)+'</g>'+f('M36.6 3.6l3.8 3.8-29 29-3.8-3.8z','#f2f5fa')),
  body:svg(f('M30 4a8.6 8.6 0 1 1 0 17.2A8.6 8.6 0 0 1 30 4z','#f2f5fa')+f('M30 23.4c9.4 0 17 6 19.4 14.4l2.6 9.2a3.4 3.4 0 0 1-3.2 4.4H11.2A3.4 3.4 0 0 1 8 47l2.6-9.2C13 29.4 20.6 23.4 30 23.4z','#f2f5fa')+
  '<circle class="mvPulse p1" cx="21.4" cy="34" r="4.2" fill="'+re+'" stroke="none"/><circle class="mvPulse p2" cx="38.6" cy="34" r="4.2" fill="'+gr+'" stroke="none"/><circle class="mvPulse p3" cx="30" cy="44.6" r="4.2" fill="'+cy+'" stroke="none"/>','0 0 60 66'),
  finger:svg(f('M15 40V14a9 9 0 0 1 18 0v26z','#f2f5fa')+'<path class="mvBlanch" d="M19.4 19v-5a4.6 4.6 0 0 1 9.2 0v5q-4.6 3-9.2 0z" fill="'+re+'" stroke="none"/>'+f('M36.6 11.4l3.2-1.8q3.6 6 0 12l-3.2-1.8q2.4-4.2 0-8.4z','#f2f5fa')),
  ppv:svg('<path class="mvTrace" d="M2 35l6-29 6 29 5-24 6 24 6-29 6 29 5-22 5 22" fill="none" stroke="#f2f5fa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
  flow:svg(f('M3 28.4h26.6L56 10.4l3.4 4.8-28 19H3z','#f2f5fa')+'<circle class="mvTravel" cx="10" cy="22" r="4.6" fill="'+cy+'" stroke="none"/>','0 0 60 38'),
  lac:svg(f('M16 3h12v9.4l11.6 21.4A4 4 0 0 1 36 40H8a4 4 0 0 1-3.6-6.2L16 12.4z','#f2f5fa')+
  '<clipPath id="flk"><path d="M16 3h12v9.4l11.6 21.4A4 4 0 0 1 36 40H8a4 4 0 0 1-3.6-6.2L16 12.4z"/></clipPath><g clip-path="url(#flk)"><g class="mvRiseS">'+f('M2 24h40v22H2z',ye)+'</g></g>','0 0 44 40'),
  lung:svg(f('M22.4 3h3.2v13.4h-3.2z','#f2f5fa')+'<g class="mvBreathe">'+f('M21 16.6c-6.4 1.8-10.2 9-10.2 16.6 0 6.2 1.8 9 5.2 9 3 0 4.6-2 5.2-6 .8-4.8.8-13.2-.2-19.6z',cy)+f('M27 16.6c6.4 1.8 10.2 9 10.2 16.6 0 6.2-1.8 9-5.2 9-3 0-4.6-2-5.2-6-.8-4.8-.8-13.2.2-19.6z',cy)+'</g>'),
  vent:svg('<path class="mvTrace" d="M2 34h8V7l7 9h15v18h14" fill="none" stroke="#f2f5fa" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'),
  rox:svg(f('M24 9a19 19 0 0 1 19 19h-7.4A11.6 11.6 0 0 0 24 16.4z','#f2f5fa')+f('M24 9A19 19 0 0 0 5 28h7.4A11.6 11.6 0 0 1 24 16.4z','#f2f5fa')+'<g class="mvNeedle">'+f('M22.6 15h2.8v14h-2.8z',cy)+'</g>'+c(24,29.4,4.2,cy)),
  mask:svg(f('M12 10c8-5 16-5 24 0v9c-1.4 9.6-6.4 14.6-12 15.4C18.4 33.6 13.4 28.6 12 19z','#f2f5fa')+f('M12 13.6L2.6 9.8l1.4-3 9.4 3.8zM36 13.6l9.4-3.8 1.4 3-9.4 3.8z','#f2f5fa')+'<g class="mvFade">'+f('M18.6 20h10.8v3.2H18.6zM20.8 26h6.4v3.2h-6.4z',cy)+'</g>'),
  kidney:svg(f('M27 3c7.4 0 13 7.4 13 17s-5.6 17-13 17c-5 0-8-3.4-8-8.4 0-5.2 4.6-6.2 4.6-9.2S19 16 19 11.4C19 6.4 22 3 27 3z','#f2f5fa')+'<g class="mvFade">'+f('M8 18.4h13v3.2H8z',ye)+'</g>'+c(28.4,20,4.2,ye)),
  clot:svg(f('M2 7h44v14H2z','#f2f5fa')+f('M13 9c5.4-1.4 8.6.4 12 .8 3.4.4 7.4-.8 11-.2 3.6 3 1.6 7-2.4 8.4-4 1.4-8.6 1-12.6 1.6-4 .6-7-.4-8.4-2.6C11.2 14.6 11 11 13 9z',re)+'<g class="mvDrop2">'+f('M15 25c3.4 4.2 5 6 5 7.4a5 5 0 0 1-10 0c0-1.4 1.6-3.2 5-7.4zM32 26c2.8 3.4 4 5 4 6a4 4 0 0 1-8 0c0-1 1.2-2.6 4-6z',re)+'</g>'),
  cell:svg(c(24,20,16,'#f2f5fa')+c(20,18,7.5,cy)+'<g class="mvPulse p1">'+c(33,24,4,re)+'</g><g class="mvPulse p3">'+c(26,30,2.6,re)+'</g>'),
  belly:svg(f('M17 3h14a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H17a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6z','#f2f5fa')+c(24,19,4.6,'#c4687a')+'<g class="mvSqueeze">'+f('M2 16.4h7v5.2H2zM39 16.4h7v5.2h-7z','#ffcf66')+'</g>'),
  ecg:svg('<path class="mvTrace" d="M0 25h6q4-6 8 0h5l3 4 5-26 5 32 4-10h6q7-11 14 0h14" fill="none" stroke="#7fe3c4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>','0 0 70 38'),
  phone:svg('<g class="mvRing">'+f('M14 4l6 9-4 4c2 5.4 5.6 9 11 11l4-4 9 6c-.6 4.6-3.4 7-8 7C9 35 6 15.6 6 11c0-4.6 2.4-7 8-7z','#f2f5fa')+'</g>'),
  kit:svg(f('M13 2h22a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z','#f2f5fa')+f('M16 10h16v3.4H16z','#b3123b')+'<path class="mvFade" d="M16 17h16v3.4H16z" fill="#b3123b" stroke="none"/>'+f('M19.4 26h9.2v3.2h-9.2z','#c3ccd9')),
  risk:svg(f('M20 2a5.4 5.4 0 1 1 0 10.8A5.4 5.4 0 0 1 20 2z','#f2f5fa')+f('M12.6 15h11.8c1.8 4 4.6 6.8 8.2 8.6 1.6 5.4-1.2 8.8-5.6 9.8V38H12.6a2 2 0 0 1-2-2V17a2 2 0 0 1 2-2z','#f2f5fa')+c(31,25.6,4.4,re)),
  warn:svg('<g class="mvBeat">'+f('M20.6 5.4a4 4 0 0 1 6.8 0l16.4 28A4 4 0 0 1 40.4 39H7.6a4 4 0 0 1-3.4-5.6z','#ffbe46')+f('M22 14h4v11h-4zM22 29h4v4h-4z','#2a1b00')+'</g>'),
  home:svg(f('M24 3.4 44.6 20.8l-2.2 2.6L24 8 5.6 23.4 3.4 20.8z','#f2f5fa')+f('M10 19.6h3.4V37H10zM34.6 19.6H38V37h-3.4z','#f2f5fa')+f('M13.4 33.8h21.2V37H13.4z','#f2f5fa')+'<g class="mvFade">'+f('M19.4 24h9.2v13h-9.2z',gr)+'</g>'),
  // Medications
  gauge:svg(f('M4 13h34v14H4z',dk,'#fff')+'<clipPath id="mvBarrel"><path d="M5 14.500h32v11H5z"/></clipPath><g clip-path="url(#mvBarrel)"><path class="mvPush" d="M5 14.500h20v11H5z" fill="'+cy+'" stroke="none"/></g>'+l('M4 20H-4M12 27v5M20 27v5')+'<g class="mvPush">'+l('M38 20h12M25 14v12M50 11v18')+l('M28 20h10','#fff',4)+'</g>','-5 4 60 32'),
  stop:svg(f(pill,'#f2f5fa')+f('M10 24l7-7 11 11-7 7A7.5 7.5 0 0 1 10 24z','#ffb84d')+'<path class="mvStrike" d="M6 6l36 30" stroke="#ff6470" stroke-width="4.4" stroke-linecap="round"/>'),
  drop:svg(f('M22.4 3h3.2v13.4h-3.2z','#f2f5fa')+f('M21 16.6c-6.4 1.8-10.2 9-10.2 16.6 0 6.2 1.8 9 5.2 9 3 0 4.6-2 5.2-6 .8-4.8.8-13.2-.2-19.6zM27 16.6c6.4 1.8 10.2 9 10.2 16.6 0 6.2-1.8 9-5.2 9-3 0-4.6-2-5.2-6-.8-4.8-.8-13.2.2-19.6z','#f2f5fa')+
  '<clipPath id="mvLung"><path d="M21 16.6c-6.4 1.8-10.2 9-10.2 16.6 0 6.2 1.8 9 5.2 9 3 0 4.6-2 5.2-6 .8-4.8.8-13.2-.2-19.6zM27 16.6c6.4 1.8 10.2 9 10.2 16.6 0 6.2-1.8 9-5.2 9-3 0-4.6-2-5.2-6-.8-4.8-.8-13.2.2-19.6z"/></clipPath><g clip-path="url(#mvLung)"><path class="mvRise" d="M2 24h44v22H2z" fill="'+cy+'" stroke="none"/></g>'),
  bleed:svg('<g class="mvBleed">'+f('M18 4c7.4 9.6 11 15 11 19a11 11 0 0 1-22 0c0-4 3.6-9.4 11-19z',re)+'</g><g class="mvBleed two">'+f('M38 20c4 5.4 6 8.4 6 10.6a6 6 0 0 1-12 0c0-2.2 2-5.2 6-10.6z',re)+'</g>'),
  needle:svg(f('M6 2.4c13.4 0 21 6 24.6 17.4 1.4 4.4 4 9 8 13.6l-3 2.6c-4.6-5.2-7.6-10.6-9.2-15.8C23.4 10.4 17.4 6 6 6z','#f2f5fa')+'<g class="mvCuff">'+f('M29.6 23.4l11-5 4.4 9.6-11 5z',cy)+'</g>'),
  brain:svg(f(brain,'#f2f5fa')+'<g class="mvBolt">'+f('M27 7l-9.6 14h7.2l-4.2 12.6 11.6-15.6h-7.4z',ye)+'</g>'),
  liver:svg(f(liver,'#f2f5fa')+'<path d="M24.6 7.4h2.6c-2 6.4-2.4 12-1.2 17.2l-2.6.6c-1.2-5.6-.8-11.6 1.2-17.8z" fill="#0b0f14" opacity=".22" stroke="none"/><g class="mvFade2">'+f('M29.4 20.4c3.4 1 5.6 3.4 6.6 7.2l-3 .8c-.8-2.8-2.2-4.4-4.4-5z',ye)+'</g>'),
  bug:svg('<g class="mvWobble">'+f('M12 13h20a8 8 0 0 1 0 16H12a8 8 0 0 1 0-16z','#f2f5fa')+c(14,20,2.2,gr)+c(24,23,2.2,gr)+c(32,19,2.2,gr)+'</g>'+f('M10.6 12.2 8 5.8l3-1.2 2.6 6.4zM21 12V4.4h3.2V12zM31.4 11.2 34 4.8l3 1.2-2.6 6.4zM10.6 29.8 13 36.2l-3 1.2-2.4-6.4zM21 30h3.2v7.6H21zM31.4 30.8l2.6 6.4 3-1.2-2.6-6.4zM39.4 19.4H46v3.2h-6.6z','#f2f5fa')),
  salt:'<svg class="ico art" viewBox="0 0 48 40" aria-hidden="true">'+c(15,15,12,'#f2c14e')+c(34,26,11,'#9fd6ff')+'<g fill="#1c1400" stroke="none" font-weight="800" font-size="12" text-anchor="middle"><text x="15" y="19">Na\u207A</text><text x="34" y="30">K\u207A</text></g></svg>',
  sugar:svg(f('M10 3h20a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z','#f2f5fa')+f('M11 8h18v11H11z','#173a4a')+'<g class="mvFade2">'+f('M14.6 12.4h10.8v3.2H14.6z','#8ff0d2')+'</g>'+c(20,28,3.6,'#7b8fb0')+'<g class="mvDrop2">'+f('M41 18c4 5.4 6 8.4 6 10.6a6 6 0 0 1-12 0c0-2.2 2-5.2 6-10.6z',re)+'</g>','0 0 49 40'),
  heart:svg('<g class="mvBeat2">'+f(heart,'#f2f5fa')+'</g>'+f('M9 17.4h7.4l3-6 5 12 3-6H38v3.2h-8.6l-4.4 8.8-5-12-2 4h-9z',re)),
  temp:svg(f('M19 6a5 5 0 0 1 10 0v17a8.5 8.5 0 1 1-10 0z','#f2f5fa')+c(24,30,5.5,re)+
  '<clipPath id="thm"><path d="M21.4 9h5.2v19h-5.2z"/></clipPath><g clip-path="url(#thm)"><g class="mvRiseS">'+f('M21.4 11h5.2v20h-5.2z',re)+'</g></g>'+f('M35 6.4h6.4v3.2H35zM35 13.4h4.4v3.2H35zM35 20.4h6.4v3.2H35z','#f2f5fa')),
  pill:svg(f(pill,'#f2f5fa')+f('M10 24l7-7 11 11-7 7A7.5 7.5 0 0 1 10 24z','#ffb84d')),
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
