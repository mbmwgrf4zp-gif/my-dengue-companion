// Teaching drawings for the illustrated lessons. Original drawings, no real patient, nothing saved.
// Each has: note (what is and is not from the CPG), start (state), controls, scene (picture), say (words).
const vis=(()=>{
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ramp=(x,a,b)=>clamp((x-a)/(b-a),0,1),mixN=(a,b,t)=>a+(b-a)*t
 const svg=(h,body)=>'<svg viewBox="0 0 360 '+h+'" aria-hidden="true">'+body+'</svg>'
 const txt=(x,y,s,c='',a='')=>'<text x="'+x+'" y="'+y+'" class="'+c+'"'+(a?' text-anchor="'+a+'"':'')+'>'+s+'</text>'
 const arrow=(x1,y1,x2,y2,w,c)=>{const a=Math.atan2(y2-y1,x2-x1),h=w*1.5+4,bx=x2-h*Math.cos(a),by=y2-h*Math.sin(a),p=(d)=>(bx+d*Math.sin(a)).toFixed(1)+' '+(by-d*Math.cos(a)).toFixed(1);return '<path class="'+c+'" fill="none" stroke-width="'+w+'" d="M'+x1+' '+y1+'L'+bx.toFixed(1)+' '+by.toFixed(1)+'"/><path class="'+c+' tip" d="M'+p(h*.75)+'L'+x2+' '+y2+'L'+p(-h*.75)+'Z"/>'}
 const cell=(x,y,r=11)=>'<g class="rbc"><ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+r*.72+'"/><ellipse class="in" cx="'+x+'" cy="'+y+'" rx="'+r*.45+'" ry="'+r*.28+'"/></g>'
 const virus=(x,y,c='v1',r=11)=>'<g class="vir '+c+'">'+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return '<path d="M'+(x+r*Math.cos(a)).toFixed(1)+' '+(y+r*Math.sin(a)).toFixed(1)+'l'+(5*Math.cos(a)).toFixed(1)+' '+(5*Math.sin(a)).toFixed(1)+'"/>'}).join('')+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/></g>'
 const anti=(x,y,a=0,c='')=>'<path class="ab '+c+'" transform="translate('+x+' '+y+') rotate('+a+')" d="M0 16V4M0 4L-8 -6M0 4L8 -6"/>'
 // Smooth line through points.
 const slopes=P=>{const n=P.length,d=P.slice(1).map((p,i)=>(p[1]-P[i][1])/(p[0]-P[i][0])),m=P.map((_,i)=>!i?d[0]:i===n-1?d[n-2]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));return m}
 const curve=P=>{const m=slopes(P);return P.map((p,i)=>{if(!i)return 'M'+p[0].toFixed(1)+' '+p[1].toFixed(1);const q=P[i-1],h=(p[0]-q[0])/3;return 'C'+[q[0]+h,q[1]+h*m[i-1],p[0]-h,p[1]-h*m[i],p[0],p[1]].map(v=>v.toFixed(1)).join(' ')}).join('')}
 const valueAt=(pts,d)=>{if(d<=pts[0][0])return pts[0][1];for(let i=1;i<pts.length;i++)if(d<=pts[i][0]){const m=slopes(pts),[a,b]=pts[i-1],[c,e]=pts[i],h=c-a,t=(d-a)/h;return b*(1+2*t)*(1-t)**2+h*m[i-1]*t*(1-t)**2+e*t*t*(3-2*t)+h*m[i]*t*t*(t-1)}return pts.at(-1)[1]}
 // Controls
 const tabs=(k,list,label)=>'<div class="visTabs" role="group" aria-label="'+label+'">'+list.map(([v,t])=>'<button type="button" data-k="'+k+'" data-v="'+v+'" onclick="vis.set(\''+k+'\',\''+v+'\')">'+t+'</button>').join('')+'</div>'
 const flips=(list,label)=>'<div class="visTabs" role="group" aria-label="'+label+'">'+list.map(([k,t])=>'<button type="button" data-k="'+k+'" data-v="true" onclick="vis.flip(\''+k+'\')">'+t+'</button>').join('')+'</div>'
 const slide=(k,min,max,step,label,ends)=>'<label class="visSlide"><span>'+label+'</span><output id="visOut"></output><input type="range" id="visRange" data-k="'+k+'" min="'+min+'" max="'+max+'" step="'+step+'" oninput="vis.set(\''+k+'\',+this.value)">'+(ends?'<i>'+ends[0]+'</i><i>'+ends[1]+'</i>':'')+'</label>'
 const player='<button type="button" class="visPlay" id="visPlay" onclick="vis.play()">Play</button>'
 const h=(t,...p)=>'<h4>'+t+'</h4>'+p.map(x=>'<p>'+x+'</p>').join('')
 const near=(x,list)=>list.reduce((a,b)=>x>=b[0]?b:a)

 // ---- 1. Epidemiology: guess first, then see.
 const ill=[['Hypertension',27],['Diabetes',23],['Obesity',23],['High lipids',8],['Heart disease',7],['Kidney disease',6]]
 const epi={note:'Figures from the CPG, p. 2. One dot is one of every 100 people who died of dengue in 2023.',start:{g:10,seen:false},
  controls:s=>slide('g',0,100,1,'Your guess',['0','100'])+'<button type="button" class="visGo" id="visGo" onclick="vis.set(\'seen\',true)">Show the answer</button>',
  out:s=>s.g+' of 100',
  scene:s=>{const n=s.seen?30:s.g;let d='';for(let i=0;i<100;i++){const x=30+(i%20)*15.8,y=20+Math.floor(i/20)*24;d+='<circle cx="'+x.toFixed(1)+'" cy="'+y+'" r="6.2" class="'+(i<n?s.seen?'hot':'pick':'dot')+'"/>'}
   if(s.seen){d+=txt(22,160,'Illness recorded in those who died','b');ill.forEach(([t,v],i)=>{const y=184+i*26;d+=txt(22,y+5,t)+'<rect x="160" y="'+(y-9)+'" width="'+v*5+'" height="17" rx="4" class="bar"/>'+txt(166+v*5,y+5,v+'%','b')})}
   else d+=txt(180,160,'How many had no other illness?','b','middle')
   return svg(s.seen?345:172,d)},
  say:s=>s.seen?h('30 of 100 had no other illness',(Math.abs(s.g-30)<=5?'Good guess. ':'You said '+s.g+'. ')+'The CPG uses this figure to make one point: any healthy person can die of dengue.','The bars show the illnesses recorded most often. High blood pressure, diabetes and obesity lead. One person can have several, so the bars do not add up to 100. They also do not tell you the risk of each illness, because these illnesses are common in people who never had dengue.'):
   h('Guess before you look','Move the slider to your guess, then tap the button. Guessing first helps the real number stick.')}

 // ---- 2. Serotypes and ADE
 const vir={note:'A simplified drawing. The CPG names antibody-dependent enhancement; the step where antibody helps the virus into the cell is the usual textbook explanation and is not described in the CPG.',start:{m:'one'},
  controls:()=>tabs('m',[['one','First infection'],['same','Same type again'],['other','A different type']],'Choose an infection'),
  scene:s=>{const o=s.m,c=o==='other'?'v2':'v1';let g='<rect x="196" y="24" width="146" height="152" rx="60" class="cellB"/><circle cx="276" cy="100" r="26" class="nuc"/>'+txt(269,196,'Immune cell','','middle')
   const spots=[[52,54],[106,92],[50,138],[118,40],[116,152]];spots.forEach(([x,y],i)=>{g+=virus(x,y,c);if(o==='same')g+=anti(x-17,y-12,-45)+anti(x+17,y-12,45)+anti(x,y+20,180);if(o==='other'&&i<4)g+=anti(x+20,y-4,70,'old')})
   if(o==='one')g+=virus(214,78,'v1',8)+virus(222,128,'v1',8)
   if(o==='other'){g+=[[216,66],[214,96],[222,128],[238,50],[242,150],[312,60],[318,130]].map(([x,y])=>virus(x,y,'v2',8)).join('')+arrow(142,96,190,96,7,'flow in')}
   if(o==='same')g+='<path class="stop" d="M150 72l34 56M184 72l-34 56"/>'
   g+=txt(84,196,o==='other'?'New serotype':'Virus','','middle')+(o==='one'?'':txt(84,216,o==='same'?'Blocked':'Not blocked','b','middle'));return svg(226,g)},
  say:s=>({one:h('The first infection','No antibodies yet, so the virus enters cells and multiplies. Many people have few symptoms; some become very ill. Over the next days the body makes IgM and then IgG.','At the end the patient keeps lifelong protection, but only against this one serotype.'),
   same:h('The same serotype again','The old antibodies fit this virus. They cover it and stop it from entering cells. This is why the same serotype does not cause dengue twice.','For a short time there is also some protection against the other three. It is partial and it fades.'),
   other:h('A different serotype','The old antibodies recognise this virus but do not block it. The virus uses them as a handle to get into immune cells, so more cells are infected and the immune reply is stronger. This is antibody-dependent enhancement.','The CPG says a second infection with a different serotype significantly raises the risk of severe dengue. It does not mean that a first infection is safe.')})[s.m]}

 // ---- 3. Glycocalyx
 const eglText=[[0,'Healthy lining','The fuzzy coat covers the cells and the joints between them. Water passes slowly. Protein stays in the blood and holds water with it.','At this point the patient may only have fever and aches. Blood pressure and haematocrit are normal.'],
  [22,'NS1 and cytokines arrive','The virus releases NS1. NS1 switches on enzymes that cut the coat away, and the immune reply adds cytokines. Bare patches appear.','This is happening while the patient is still febrile. There may be nothing to see yet except falling white cells and platelets.'],
  [48,'Leaking','The coat is mostly gone and the joints have opened. Water and protein pour into the tissue. The red cells are too big to follow, so the blood that is left is thicker and the haematocrit rises.','This is the critical phase, usually as the fever settles. Look for a narrow pulse pressure, cool hands, less urine, and fluid around the lungs or in the abdomen.'],
  [78,'Healing','The coat grows back and the joints close. The leak stops by itself. The fluid in the tissue drains back through the lymphatics.','Appetite returns and the patient passes more urine. IV fluid that is still running now adds to the fluid coming back.']]
 const egl={note:'An original drawing of the process described on pp. 5–6. Sizes and speeds are not to scale. The original figures are below.',start:{t:0},sweep:['t',0,100,7000],
  controls:()=>slide('t',0,100,1,'Move through the illness',['Early fever','Recovery'])+player,out:s=>near(s.t,eglText)[1],
  scene:s=>{const t=s.t,g=t<20?1:t<58?mixN(1,.1,ramp(t,20,58)):t<74?.1:mixN(.1,.92,ramp(t,74,100)),L=1-g,pool=t<40?0:t<76?ramp(t,40,76):1-ramp(t,76,102)*.75;let b=''
   b+='<rect width="360" height="126" class="plasma"/><rect y="150" width="360" height="110" class="tissue"/><rect y="'+(250-62*pool).toFixed(1)+'" width="360" height="'+(62*pool+10).toFixed(1)+'" class="pool"/>'
   const crowd=L>.55?1:0;[[44,40],[118,66],[196,36],[272,64],[330,34],[80,84],[232,88],[160,20]].slice(0,6+2*crowd).forEach(([x,y],i)=>b+=cell(x,y,13))
   // Protein: large, violet. It stays until the coat is gone.
   ;[[20,74],[92,24],[150,92],[212,60],[300,96],[346,70],[250,20]].forEach(([x,y],i)=>{const out=L>.6&&i%2;b+='<circle class="prot" cx="'+(out?46+i*48:x)+'" cy="'+(out?176+i*5:y)+'" r="6"/>'})
   // NS1
   if(t>16&&t<72)[[36,98],[108,104],[176,96],[246,104],[318,98]].slice(0,Math.ceil(ramp(t,16,34)*5)).forEach(([x,y])=>b+='<path class="ns1" d="M'+x+' '+(y-8)+'l7 4v8l-7 4l-7 -4v-8z"/>')
   const gap=2+13*L,w=72;for(let i=0;i<5;i++){const x=i*w+gap/2;b+='<rect x="'+x.toFixed(1)+'" y="128" width="'+(w-gap).toFixed(1)+'" height="22" rx="10" class="endo"/><ellipse cx="'+(i*w+w/2)+'" cy="139" rx="11" ry="5" class="nuc2"/>'}
   for(let i=0;i<60;i++){const k=.55+.45*Math.abs(Math.sin(i*2.4)),keep=g>.98||((i*37)%60)/60<g+.05,len=keep?22*k*Math.max(g,.3):2.5,x=3+i*6;b+='<path class="fuzz" d="M'+x+' 128q'+(i%2?3:-3)+' '+(-len*.5).toFixed(1)+' '+(i%2?-1:1)+' '+(-len).toFixed(1)+'"/>'}
   const drops=Math.round(1+L*9);for(let i=0;i<drops;i++)b+='<path class="drop" style="animation-delay:'+(-i*.37).toFixed(2)+'s;animation-duration:'+(3.2-1.4*L).toFixed(2)+'s" d="M'+(72*(1+i%4)+(i>3?(i%3-1)*3:0))+' 118c5 7 6 9 6 12a6 6 0 0 1-12 0c0-3 1-5 6-12z"/>'
   b+='<rect x="-10" y="262" width="380" height="30" rx="15" class="lymph"/>'+txt(180,283,'Lymphatic','lt','middle');if(t>76)b+=arrow(110,234,110,264,5,'flow lym')+arrow(250,234,250,264,5,'flow lym')
   return svg(292,b)},
  key:'<span><i class="k rbcK"></i>Red cell</span><span><i class="k protK"></i>Protein</span><span><i class="k ns1K"></i>NS1</span><span><i class="k dropK"></i>Water</span>',
  say:s=>{const x=near(s.t,eglText);return h(x[1],x[2],'<b>In the patient:</b> '+x[3])}}

 // ---- 4. Starling
 const star={note:'After Figure 6 of the CPG. The 10%, 90% and 100% are printed on that figure. Other sizes are not to scale.',start:{m:'old'},
  controls:()=>tabs('m',[['old','Old model'],['new','Revised model'],['cryst','Dengue + crystalloid'],['coll','Dengue + colloid']],'Choose a model'),
  scene:s=>{const o=s.m,d=o==='cryst'||o==='coll';let b='<rect y="96" width="360" height="104" class="tissue"/>'+(d?'<rect y="120" width="360" height="80" class="pool"/>':'')
   b+='<rect x="0" y="40" width="360" height="56" class="plasma"/><path class="wall'+(d?' torn':'')+'" d="M0 40H360M0 96H360"/>'+(o!=='old'?'<path class="coat'+(d?' torn':'')+'" d="M0 47H360M0 89H360"/>':'')
   b+=[[60,68],[140,62],[222,72],[300,64]].map(p=>cell(...p,12)).join('')+txt(8,28,'Artery side')+txt(352,28,'Vein side','','end')
   if(d)b+=Array.from({length:16},(_,i)=>{const inn=i<5,x=inn?30+i*70:24+(i-5)*31,y=inn?50+(i%2)*34:132+(i*17)%40;return o==='coll'?'<circle class="coll" cx="'+x+'" cy="'+y+'" r="6"/>':'<circle class="salt" cx="'+x+'" cy="'+y+'" r="3.5"/>'}).join('')
   if(o==='old')b+=arrow(74,98,74,176,18,'flow out')+'<path class="flow back" fill="none" stroke-width="15" d="M112 104C130 180 240 180 266 122"/><path class="flow back tip" d="M250 124L272 98L286 128Z"/>'+txt(190,186,'about 90% back','b','middle')+arrow(30,120,30,204,4,'flow lym')+txt(40,196,'10%','b')
   if(o==='new')b+=arrow(180,98,180,200,13,'flow out')+txt(200,146,'All returns by','')+txt(200,166,'the lymphatics','')
   if(d)b+=arrow(90,98,90,186,24,'flow out')+arrow(270,98,270,186,24,'flow out')+txt(180,194,'Fluid collects','b','middle')
   b+='<rect x="-10" y="206" width="380" height="34" rx="17" class="lymph"/>'+txt(180,229,o==='old'?'Lymphatic':d?'Lymphatic: returns it later':'Lymphatic: 100%','lt','middle');return svg(242,b)},
  say:s=>({old:h('The old model','Fluid is pushed out where the pressure is high and pulled back by protein where it is low. The figure shows about 90% returning to the capillary and only about 10% leaving by the lymphatics.','This made it seem safe to keep giving fluid: most would come back at once. The CPG says this model does not fully explain dengue.'),
   new:h('The revised model','The glycocalyx, not the protein in the tissue, controls the flow. Hardly any fluid is taken back by the veins. What leaves returns through the lymphatics.','So fluid that has left the vessel is not lost, but it is slow. You should expect it back, only not now.'),
   cryst:h('Dengue, giving a crystalloid','The coat is damaged and the joints are open. Salt water passes through almost as fast as it arrives. It supports the circulation for a while, then collects in the tissues, the chest and the abdomen.','This is why you give what the patient needs, reassess, and decide again. A fixed IV rate that nobody reviews keeps filling the tissue.'),
   coll:h('Dengue, giving a colloid','Many of us were taught that the large molecules stay inside. With the coat gone, they leak too. The CPG states that both crystalloids and colloids leak and add to fluid accumulation.','The choice of fluid in shock is a separate question with its own steps. This picture only shows that no fluid can plug the leak.')})[s.m]}

 // ---- 5. The shock loop
 const loop=[['Plasma leaks','Fluid leaves the vessels. The patient may look puffy and still be short of blood volume.','Haematocrit starts to climb.'],['Volume falls','Less blood returns to the heart. The body tightens the skin vessels to protect the brain and heart.','Cool hands, slow capillary refill, fast pulse, diastolic up, pulse pressure narrow. The systolic can still be normal. This is compensated shock.'],['Tissues starve','Organs get too little blood and oxygen.','Less urine, restlessness, abdominal pain and vomiting, fast breathing.'],['Lactate rises','Cells without oxygen make lactic acid.','Lactate and base deficit go up. The patient may breathe fast and deep.'],['The heart weakens','Acid blood depresses the heart muscle, so it pumps less just when more is needed.','Shock now responds less to fluid. Look at the heart with ultrasound.'],['Pressure falls','Hypotension reduces flow even more, and the loop starts again.','Decompensated shock. Prolonged shock leads to DIC and multiorgan failure.']]
 const spiral={note:'The chain is from pp. 7–8 and 12 of the CPG. The circle is an original drawing.',start:{t:1},sweep:['t',1,6,9000],
  controls:()=>slide('t',1,6,1,'Follow the chain',['Leak','Collapse'])+player,out:s=>'Step '+s.t+' of 6',
  scene:s=>{const X=180,Y=132,R=96;let b='';loop.forEach((x,i)=>{const a=-Math.PI/2+i*Math.PI/3,px=X+R*1.25*Math.cos(a),py=Y+R*Math.sin(a),a2=a+Math.PI/3,qx=X+R*1.25*Math.cos(a2),qy=Y+R*Math.sin(a2),on=i<s.t,m=(u)=>[(px+(qx-px)*u).toFixed(1),(py+(qy-py)*u).toFixed(1)]
    if(i<5)b+=arrow(...m(.3),...m(.72),on&&i+1<s.t?7:4,on&&i+1<s.t?'flow heat':'flow faint')
    b+='<circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="'+(i+1===s.t?25:21)+'" class="node'+(on?' on':'')+(i+1===s.t?' now':'')+'"/>'+txt(px.toFixed(1),(py+6).toFixed(1),i+1,'nn'+(on?' on':''),'middle')})
   if(s.t===6)b+=arrow(108,82,268,168,6,'flow heat')
   const w=loop[s.t-1][0].split(' ');b+=s.t===6?'':txt(X,Y-2,w.length>2?w.slice(0,2).join(' '):w[0],'big','middle')+txt(X,Y+22,w.length>2?w[2]:w[1]||'','big','middle');return svg(264,b)},
  say:s=>{const x=loop[s.t-1];return h(s.t+'. '+x[0],x[1],'<b>In the patient:</b> '+x[2],s.t<4?'<b>Refilling the circulation early breaks the chain here.</b>':'Fluid alone may no longer be enough. Look for bleeding, cardiac dysfunction and another source of shock.')}}

 // ---- 6. Bleeding
 const faults={few:['Few platelets','Thrombocytopenia. There are not enough platelets to cover the gap.'],bad:['Weak platelets','Qualitative platelet dysfunction. The number may be fair but they do not stick well. A platelet count cannot show this.'],clot:['Poor clotting','Coagulopathy. The mesh that holds the plug together is thin. Check PT, APTT and fibrinogen when the patient bleeds.'],lysis:['Clot dissolves','Enhanced fibrinolysis. The mesh is made and then cut up too fast.'],wall:['Injured wall','Endothelial injury. The gap itself is wider and there are more of them.'],liver:['Injured liver','Hepatic impairment. The liver makes most clotting factors, so a sick liver means a weaker mesh.']}
 const bleed={note:'The six faults are listed on p. 7. The drawing shows how each one weakens a plug. It does not measure risk.',start:{few:false,bad:false,clot:false,lysis:false,wall:false,liver:false,last:''},
  controls:()=>flips(Object.entries(faults).map(([k,x])=>[k,x[0]]),'Switch faults on and off'),
  scene:s=>{const n=Object.keys(faults).filter(k=>s[k]).length,g=s.wall?96:62,l=180-g/2,r=180+g/2;let b='<rect y="0" width="360" height="96" class="plasma"/><rect y="124" width="360" height="100" class="tissue"/>'+[[40,34],[110,58],[250,30],[322,60],[182,24]].map(p=>cell(...p,13)).join('')
   b+='<rect x="-10" y="98" width="'+(l+10)+'" height="24" rx="11" class="endo"/><rect x="'+r+'" y="98" width="'+(370-r)+'" height="24" rx="11" class="endo"/>'
   const P=[[158,104],[174,98],[190,104],[204,98],[166,116],[182,114],[198,116],[150,94],[212,110]];(s.few?P.slice(0,3):P).forEach(([x,y],i)=>b+='<ellipse class="plt'+(s.bad?' dull':'')+'" cx="'+(s.bad?x+(i%2?4:-4):x)+'" cy="'+(s.bad?y-6-(i%3)*5:y)+'" rx="8" ry="6"/>')
   const m=Math.max(0,6-(s.clot?3:0)-(s.liver?2:0));for(let i=0;i<m;i++){const y=95+i*5;b+='<path class="fib'+(s.lysis?' cut':'')+'" d="M'+(l-6)+' '+(y+(i%2)*6)+'Q180 '+(y-10+i*3)+' '+(r+6)+' '+(y+6-(i%2)*6)+'"/>'}
   const D=n?1+n*2:0;for(let i=0;i<D;i++)b+='<path class="blood" style="animation-delay:'+(-i*.41).toFixed(2)+'s" d="M'+(180+((i*29)%g-g/2)*.7).toFixed(1)+' 128c6 9 8 11 8 15a8 8 0 0 1-16 0c0-4 2-6 8-15z"/>'
   b+='<path class="liv'+(s.liver?' sick':'')+'" d="M270 172c22-14 56-10 74 0c4 18-20 34-38 30c-14 6-40-2-36-30z"/>'+txt(307,192,'Liver','lt','middle')+txt(12,212,n?n+' of 6 faults on':'Plug holds','b');return svg(224,b)},
  say:s=>{const on=Object.keys(faults).filter(k=>s[k]),last=on.includes(s.last)?s.last:on.at(-1);if(!on.length)return h('A working plug','Platelets fill the gap and a mesh of fibrin holds them. Switch faults on, one at a time, and watch what happens.','Start with “Few platelets” alone. Then switch it off and try three of the others.')
   return h(faults[last][0],faults[last][1],on.length===1&&last==='few'?'This is the only fault the platelet count shows. One fault on its own may not cause bleeding, which is part of the reason why a low count does not predict it.':on.length>=3?'Several faults together. This is what severe bleeding in dengue looks like, and giving platelets would correct only one of them.':'Add another and see how the faults build on each other.')}}

 // ---- 7. Clinical course
 const course={note:'Lengths of the phases are from Figure 7 and p. 10 of the CPG.',start:{m:'leak',f:4},
  controls:()=>tabs('m',[['plain','No plasma leakage'],['leak','With plasma leakage']],'Choose a course')+slide('f',2,7,1,'Days of fever',['2','7']),out:s=>s.f+' days',
  scene:s=>{const x=d=>16+d*25,leak=s.m==='leak',c=leak?2:0;let b='';const bar=(a,z,cls,t,t2)=>'<rect x="'+x(a)+'" y="34" width="'+(z-a)*25+'" height="62" rx="9" class="'+cls+'"/>'+txt(x((a+z)/2),62,t,'lt s','middle')+(t2?txt(x((a+z)/2),82,t2,'lt s','middle'):'')
   b+=bar(0,s.f,'pF',s.f>2?'Febrile':'Fever','')+(leak?'<rect x="'+x(s.f)+'" y="34" width="50" height="62" rx="9" class="pC"/>':'')+bar(s.f+c,s.f+c+5,'pR','Recovery','2 to 5 days')
   for(let d=0;d<=13;d++)b+='<path class="tick" d="M'+x(d)+' 102v6"/>'+(d%2?'':txt(x(d),126,d,'','middle'));b+=txt(180,148,'Days since the fever began','','middle')
   b+=leak?txt(clamp(x(s.f+1),70,290),22,'Critical, 24 to 48 h','b red','middle'):txt(clamp(x(s.f),70,290),22,'Fever settles','b','middle');return svg(156,b)},
  say:s=>s.m==='leak'?h('With plasma leakage','The critical phase starts when the fever settles, usually between days 3 and 7, and lasts 24 to 48 hours. With '+s.f+' days of fever, look hardest from about day '+s.f+' to day '+(s.f+2)+' of illness.','A longer fever only moves the critical phase later. It does not remove it. Shock, bleeding and organ injury are most likely here, and a normal temperature is not a sign of safety.','The CPG quotes 43 studies in which 36.8% of patients in hospital with dengue developed plasma leakage.'):
   h('No plasma leakage','The fever settles and the patient simply gets better. Recovery takes about 2 to 5 days.','On the day the fever goes you cannot know which road the patient is on. That is why everyone is reviewed then. Overall, 0.5 to 5.0% of dengue becomes severe.')}

 // ---- 8. Warning signs in context
 const warn={note:'Fictional patient. The rule is on p. 15 of the CPG and the signs are on p. 10.',start:{d:'early'},
  controls:()=>tabs('d',[['early','Day 2, still 39.2°C'],['late','Day 5, fever gone since morning']],'Choose the day'),
  scene:s=>{const late=s.d==='late',X=d=>30+d*52,T=[[0,37.2],[.6,39],[1.5,39.4],[2.2,39.2],[3,39.3],[3.8,38.8],[4.4,37.4],[5,36.9],[6,36.8]],y=t=>150-(t-36.5)*38,pts=T.map(([d,t])=>[X(d),y(t)]);let b='<rect x="'+X(4.2)+'" y="16" width="'+(360-X(4.2))+'" height="146" class="zoneC"/>'+txt((X(4.2)+356)/2,34,'Critical','b','middle')
   b+='<path class="fever" d="'+curve(pts)+'"/>'+txt(8,26,'Temperature')
   for(let d=1;d<=6;d++)b+=txt(X(d),182,d,'','middle');const px=X(late?5:2),py=y(late?36.9:39.25);b+='<path class="pin" d="M'+px+' 162V'+py+'"/><circle class="pinDot" cx="'+px+'" cy="'+py.toFixed(1)+'" r="9"/>'
   b+=txt(180,212,'She has vomited 4 times today','b','middle');return svg(222,b)},
  say:s=>s.d==='early'?h('Not a warning sign yet','The CPG says persistent vomiting in the febrile phase should not be read as a warning sign. It is common while the virus is in the blood. Counting it leads to over-triage.','She still needs care. Can she drink? Is she dry? Has she passed urine? Give fluid if she cannot drink, and tell her exactly when to come back.','<b>Always check for shock,</b> on any day. Cold hands or a narrow pulse pressure change everything.'):
   h('Now it is a warning sign','Same patient, same vomiting, different day. The fever has settled and she is not better, so more than three vomits a day counts. Warning signs predict severe dengue best in this phase.','Read it with four other things: blood pressure and pulse, haematocrit trend, urine output, and perfusion such as capillary refill above 3 seconds. Several signs together mean more than one.','<b>The CPG’s other warning signs:</b> no improvement or getting worse as fever settles, severe abdominal pain or tenderness, drowsiness, restlessness or confusion, fluid accumulation, postural hypotension, liver enlarged by more than 2 cm, little or no urine for 4 to 6 hours, bleeding, and rising haematocrit with fast-falling platelets.')}

 // ---- 9. Differential: sort them, then see the table
 const bins=['Viral','Bacterial','Parasitic','Other'],mimic=[['Leptospirosis',1],['Chikungunya',0],['Malaria',2],['Typhoid',1],['Acute HIV',0],['Lupus (SLE)',3],['Rickettsia',1],['Influenza',0]]
 const table2=[['Viral','Influenza, measles, rubella, chikungunya, Zika, Covid-19, viral haemorrhagic fevers, infectious mononucleosis, acute HIV seroconversion, viral gastroenteritis, hepatitis',''],['Bacterial','Leptospirosis, typhoid, rickettsial infections, meningococcal infection, scarlet fever, syphilis, bacterial gastroenteritis','Sepsis, severe leptospirosis'],['Parasitic','Malaria','Severe malaria'],['Other','Systemic lupus erythematosus','Disseminated intravascular coagulation, other blood disorders, acute abdomen']]
 const ddx={note:'The groups are from Table 2 of the CPG, p. 13.',start:{i:0,ok:0,hit:null,list:''},live:true,
  controls:()=>'',
  scene:s=>s.i<mimic.length?'<div class="sortIt"><small>'+(s.i+1)+' of '+mimic.length+'</small><p>'+mimic[s.i][0]+'</p></div><div class="visTabs four" role="group" aria-label="Which group?">'+bins.map((t,i)=>'<button type="button" onclick="vis.sort('+i+')">'+t+'</button>').join('')+'</div>':
   '<dl class="mimics">'+table2.map(([t,a,b])=>'<div><dt>'+t+'</dt><dd><b>In the febrile phase:</b> '+a+'.</dd>'+(b?'<dd><b>If it looks severe:</b> '+b+'.</dd>':'')+'</div>').join('')+'</dl><button type="button" class="visGo" onclick="vis.again()">Sort them again</button>',
  say:s=>!s.i?h('Which group is it in?','Tap the group. After eight you see the whole CPG table.'):h(s.hit?'Correct':'Not that one',mimic[s.i-1][0]+' is '+['viral','bacterial','parasitic','neither an infection of these kinds nor dengue: it is an autoimmune disease'][mimic[s.i-1][1]]+'. '+['Most viral mimics need support, but acute HIV and hepatitis need follow-up and testing.','Bacterial mimics have their own antibiotics. Missing one is the costly mistake.','Ask about travel and forest work, and send a blood film. It can kill quickly and it is treatable.','Think of it when fever and low counts do not settle as dengue should.'][mimic[s.i-1][1]],s.i===mimic.length?'You had '+s.ok+' of '+mimic.length+' right. The full CPG table is above.':'')}

 // ---- 10. Biomarkers over time
 const marks={first:{RNA:[[-2,0],[0,.62],[1.8,1],[4,.7],[6,.2],[7,0]],NS1:[[0,0],[2,.72],[3.7,1],[6,.62],[8,.2],[9,0]],IgM:[[2.6,0],[4.5,.22],[6,.6],[8,.86],[11,.9]],IgG:[[4,0],[5.5,.12],[7.5,.55],[9,.88],[11,1]]},
  second:{RNA:[[-2,0],[0,.8],[.8,1],[2,.75],[3.6,.2],[4.5,0]],NS1:[[0,0],[1.5,.22],[3.5,.36],[5,.27],[7,0]],IgM:[[2.6,0],[5,.17],[7.7,.34],[9.3,.2],[10.6,0]],IgG:[[-5,.12],[-2,.12],[0,.4],[2,.78],[5,.96],[8,1],[11,.95]]}}
 const bio={note:'Shapes traced from Figure 9 of the CPG (WHO 2025). They show order and direction, not measured levels.',start:{m:'first',d:3},
  controls:()=>tabs('m',[['first','First infection'],['second','Second infection']],'Choose an infection')+slide('d',0,10,1,'Day of illness',['0','10']),out:s=>'Day '+s.d,
  scene:s=>{const M=marks[s.m],x=d=>18+(d+2)*26.5,y=v=>196-v*164,cls={RNA:'cRNA',NS1:'cNS1',IgM:'cIgM',IgG:'cIgG'};let b='<rect x="'+x(3.1)+'" y="20" width="'+(x(6.8)-x(3.1))+'" height="176" class="zoneC"/>'+txt(x(4.95),15,'Shock, bleeding','s b','middle')+'<path class="axis" d="M18 196H356"/>'
   for(const k in M)b+='<path class="cv '+cls[k]+'" d="'+curve(M[k].filter(p=>p[0]>=-2).map(([d,v])=>[x(d),y(v)]))+'"/>'
   for(let d=0;d<=10;d+=2)b+=txt(x(d),218,d,'','middle');b+='<path class="pin" d="M'+x(s.d)+' 196V24"/>'
   let n=0;for(const k in M){const v=valueAt(M[k],s.d);if(v>.02&&s.d<=M[k].at(-1)[0])b+='<circle class="pt '+cls[k]+'" cx="'+x(s.d)+'" cy="'+y(v).toFixed(1)+'" r="7"/>'}return svg(226,b)},
  key:'<span><i class="k cRNA"></i>Viral RNA (PCR)</span><span><i class="k cNS1"></i>NS1</span><span><i class="k cIgM"></i>IgM</span><span><i class="k cIgG"></i>IgG</span>',
  say:s=>{const d=s.d,f=s.m==='first';if(f)return d<3?h('Day '+d+', first infection','Virus and NS1 are in the blood, so PCR or NS1 can find it. IgM and IgG have not appeared. An antibody test alone would be negative and would mislead you.'):d<=5?h('Day '+d+', first infection','NS1 is still strong. IgM begins to show from about days 3 to 5. The combined rapid test does well here because one marker covers for another.','Note the shaded band: the danger comes at the same time as the change-over in tests.'):d<=8?h('Day '+d+', first infection','Viral RNA lasts up to about day 7, and NS1 up to about day 9 or a little longer. IgM is now rising and IgG starts to show at about day 8. Several lines may be positive.'):h('Day '+d+', first infection','The virus and NS1 are leaving. IgM is high; it peaks at about two weeks and fades by three months. IgG stays for life.','A negative NS1 now says very little.')
   return d<3?h('Day '+d+', second infection','IgG climbs within 1 to 2 days because the body has seen dengue before. NS1 is lower than in a first infection, because old IgG binds and hides it.','A negative NS1 does not rule out dengue here.'):d<=5?h('Day '+d+', second infection','Viral RNA and NS1 clear quickly. IgM is low or absent. IgG is high, but a rapid test cannot tell you how high.','The test is at its weakest while the patient is at their highest risk. Trust the bedside.'):d<=7?h('Day '+d+', second infection','NS1 usually stops being found by about day 6 to 7. IgM may be faint or missing. If only IgG shows, send a high-titre IgG test.'):h('Day '+d+', second infection','NS1 is gone. IgG stays high. A single positive rapid IgG can also be from years ago, so use the history and a high-titre or paired test.')}}

 // ---- 11. Rapid test reader. Every row of Table 5; nothing else is interpreted.
 const t5={early:{'100':'Acute dengue infection','110':'Acute dengue infection','101':'Acute dengue infection or secondary infection','000':'Not dengue, but if history suggestive of dengue, repeat RDT'},late:{'110':'Acute dengue infection. High risk for severe dengue','010':'Acute or recent dengue infection','011':'Acute, recent or secondary dengue','001':'Unable to rule out secondary dengue, proceed with dengue IgG high-titre','000':'Not dengue infection'}}
 const why5={'early100':'NS1 comes first. No antibodies yet is what you expect.','early110':'NS1 and early IgM together. Reading both makes a true positive more likely.','early101':'IgG this early may be from an old infection, or a fast rise in a second one. The rapid line cannot tell you which. Watch closely.','early000':'It is early, or NS1 is hidden in a second infection. A negative test does not close the case.','late110':'NS1 is still present after 5 days while IgM rises. The CPG marks this pattern as high risk for severe dengue.','late010':'IgM fades by about three months, so a recent infection can still show. Fit it to the story.','late011':'Three possibilities. The day of illness, past dengue and a high-titre IgG test help to separate them.','late001':'It may be old IgG, or a second infection in which IgM never rose. Do not stop here.','late000':'Look for another cause. If the picture is still strongly dengue, discuss further testing with the laboratory.'}
 const rdt={note:'Interpretations are the words of Table 5, p. 20. Lines are for teaching; read a real kit by its own insert.',start:{w:'early',n:true,m:false,g:false},
  controls:()=>tabs('w',[['early','Fever under 5 days'],['late','Fever over 5 days']],'How long has the fever lasted?')+flips([['n','NS1'],['m','IgM'],['g','IgG']],'Which lines are positive?'),
  scene:s=>{const win=(x,w,l)=>'<rect x="'+x+'" y="52" width="'+w+'" height="64" rx="10" class="win"/><path class="line" d="M'+(x+22)+' 60v48"/>'+txt(x+22,44,'C','s','middle')+l.map(([dx,on,t])=>'<path class="line'+(on?' lit':' off')+'" d="M'+(x+dx)+' 60v48"/>'+txt(x+dx,44,t,'s b','middle')).join('')
   return svg(168,'<rect x="8" y="12" width="344" height="144" rx="22" class="kit"/>'+win(28,112,[[74,s.n,'NS1']])+win(166,166,[[74,s.m,'IgM'],[124,s.g,'IgG']])+txt(84,142,'Antigen','','middle')+txt(249,142,'Antibodies','','middle'))},
  say:s=>{const k=''+ +s.n+ +s.m+ +s.g,r=t5[s.w][k],lines=[s.n&&'NS1',s.m&&'IgM',s.g&&'IgG'].filter(Boolean).join(' and ')||'No line';return r?h('CPG: '+r+(r.endsWith('.')?'':'.'),why5[s.w+k]):h('Not in the CPG table',lines+(lines.includes('and')?' are':' is')+' positive with fever '+(s.w==='early'?'under':'over')+' 5 days. Table 5 does not list this pattern, so this app does not guess.','Go by the patient and the day of illness, treat as possible dengue, and repeat the test or ask the laboratory.')},
  foot:'The table covers fever for less than 5 days and more than 5 days. It does not say what to do on day 5 exactly, so read both. After a dengue vaccine in the last 30 days, do not use the IgM and IgG lines.'}

 // ---- 12. Sensitivity
 const tests={one:['NS1, first infection',94.7,98.3,'p. 20'],two:['NS1, second infection',67.1,77.3,'p. 20'],kit:['NS1 + IgM + IgG kit',91,91,'p. 17','96.0%'],pcr:['PCR, day 0 to 4',95,95,'p. 18','89%'],igm:['Rapid IgM alone',53.8,53.8,'p. 18','80.9%']}
 const trust={note:'Each figure is sensitivity as quoted in the CPG on the page shown. They come from different studies and cannot be ranked against each other.',start:{k:'one'},
  controls:()=>tabs('k',Object.entries(tests).map(([k,x])=>[k,x[0]]),'Choose a test'),
  scene:s=>{const [t,a,z]=tests[s.k],lo=Math.round(a),hi=Math.round(z);let b='';for(let i=0;i<100;i++){const x=30+(i%20)*15.8,y=22+Math.floor(i/20)*25;b+='<circle cx="'+x.toFixed(1)+'" cy="'+y+'" r="6.4" class="'+(i<lo?'found':i<hi?'maybe':'missed')+'"/>'}
   return svg(196,b+txt(22,164,'Found: '+(lo===hi?lo:lo+' to '+hi),'b')+txt(338,164,'Missed: '+(lo===hi?100-lo:(100-hi)+' to '+(100-lo)),'b red','end')+txt(180,188,'of 100 people who have dengue','','middle'))},
  say:s=>{const x=tests[s.k];return h(x[0]+': '+(x[1]===x[2]?x[1]:x[1]+' to '+x[2])+'% (CPG '+x[3]+')',({one:'Very few first infections are missed. NS1 is at its best here.',two:'About a quarter to a third are missed. Old IgG binds to NS1 and hides it. These patients are also the ones more likely to become very ill, so a negative result is least useful exactly when you want it most.',kit:'This is why the CPG puts the combined kit first. When NS1 fades, IgM or IgG can take over.',pcr:'Strong in the first days. It needs a laboratory, and the result does not come back in time to decide on today’s fluid.',igm:'Just over half. IgM needs days to appear, so alone it is a poor early test.'})[s.k],x[4]?'Of 100 people without dengue, the same study found '+x[4].replace('%','')+' correctly negative (specificity '+x[4]+').':'')}}

 // ---- 13. After the vaccine
 const vax={note:'From section 7.3 and Recommendation 1 of the CPG, p. 21.',start:{d:12},
  controls:()=>slide('d',1,60,1,'Days since the vaccine',['1','60']),out:s=>'Day '+s.d,
  scene:s=>{const x=d=>16+(d/60)*328,inn=s.d<=30,mark=(y,t,good,w)=>'<g><circle cx="30" cy="'+y+'" r="13" class="'+(good===2?'yes':good?'half':'no')+'"/>'+(good===2?'<path class="gl" d="M24 '+y+'l5 5l8 -10"/>':good?'<path class="gl" d="M24 '+y+'h12"/>':'<path class="gl" d="M25 '+(y-5)+'l10 10M35 '+(y-5)+'l-10 10"/>')+txt(54,y+6,t,'b')+txt(340,y+6,w,'','end')+'</g>'
   return svg(226,'<rect x="16" y="34" width="328" height="22" rx="11" class="track"/><rect x="16" y="34" width="164" height="22" rx="11" class="pV"/>'+txt(180,24,'30 days','b','middle')+'<path class="tick" d="M180 30v32"/><circle cx="'+x(s.d).toFixed(1)+'" cy="45" r="14" class="pinDot"/>'+
    mark(98,'PCR',2,inn?'Preferred':'Can be used')+mark(142,'NS1',inn?1:2,inn?'If no PCR':'Usual reading')+mark(186,'IgM and IgG',inn?0:2,inn?'Do not confirm':'Usual reading'))},
  say:s=>s.d<=30?h('Within 30 days of the vaccine','Send PCR on serum taken within 5 days of the first symptom. If PCR is not available, NS1 may be used. Do not use IgM or IgG to confirm dengue, because the vaccine makes the same antibodies.','A positive PCR or NS1 may be from natural dengue, from the vaccine virus, or both. In severe cases, deaths or clusters, consider sequencing. A negative NS1 does not fully exclude either.','Treat the patient by phase and perfusion whatever the test says.'):
   h('More than 30 days after the vaccine','The CPG’s special rule covers the first 30 days. After that, read the combined rapid test as usual.','Vaccine IgG can last much longer than a month. So a rapid IgG on its own is even less useful in a vaccinated patient. Write the vaccine date on the form.')}

 // ---- 14. Samples (Appendix 3)
 const tubes={rapid:['Rapid test','plain','Blood, 1 mL','Plain or EDTA tube, as the kit insert says','As the kit or laboratory handbook says','Bedside, or your laboratory','Minutes at the bedside; laboratory: see handbook'],elisa:['IgM/IgG ELISA','plain','Blood, 3 to 5 mL','Plain tube without anticoagulant','Let it clot at room temperature','See laboratory handbook','See laboratory handbook'],surv:['PCR, surveillance','gel','Serum, 2 to 4 mL','Plain tube with serum separator','Send at once. If delayed, 2 to 8°C for up to 48 hours; beyond that, -70°C','MKAK, form MKAK-BPU-U01/Rev2018','14 days'],diag:['PCR, diagnosis','edta','Serum or plasma, 1 to 3 mL','Plain or EDTA tube','With ice','IMR, through SMIS','1 to 5 days'],csf:['CSF for PCR','csf','CSF, 1 to 3 mL','Sterile leakproof container','Freezer at -70°C; transport on ice','IMR, through SMIS','1 to 5 days'],tissue:['Tissue after death','tissue','1.5 cm cubes from several parts of affected organs','Sterile container with viral transport medium, or normal saline to keep the tissue moist','4°C, or a cold box with ice','IMR, through SMIS','1 to 5 days']}
 const tube={note:'From Appendix 3 of the CPG, p. 100. Check your own laboratory handbook before sending.',start:{k:'rapid'},
  controls:()=>tabs('k',Object.entries(tubes).map(([k,x])=>[k,x[0]]),'Choose a test'),
  scene:s=>{const x=tubes[s.k],c=x[1],pot=c==='tissue'||c==='csf',ice=/ice|-70|2 to 8/.test(x[4]);let b=ice?'<path class="iceB" d="M52 150h256l-14 60H66z"/>'+Array.from({length:7},(_,i)=>'<rect class="cube" x="'+(66+i*34)+'" y="'+(144+(i%2)*10)+'" width="26" height="22" rx="5" transform="rotate('+(i*13%30-15)+' '+(79+i*34)+' 155)"/>').join(''):''
   b+=pot?'<rect x="138" y="58" width="84" height="104" rx="10" class="glassT"/><rect x="138" y="'+(c==='csf'?112:96)+'" width="84" height="'+(c==='csf'?50:66)+'" rx="10" class="'+(c==='csf'?'csfF':'medF')+'"/>'+(c==='tissue'?[[152,124],[180,118],[176,142],[200,136]].map(([a,d])=>'<rect x="'+a+'" y="'+d+'" width="15" height="15" rx="3" class="organ"/>').join(''):'')+'<rect x="130" y="40" width="100" height="24" rx="7" class="capG"/>':
    '<path class="glassT" d="M156 60h48v90a24 24 0 0 1-48 0z"/><path class="bloodF" d="M156 '+(c==='gel'?116:92)+'h48v58a24 24 0 0 1-48 0z"/>'+(c==='gel'?'<rect x="156" y="84" width="48" height="24" class="serumF"/><rect x="156" y="106" width="48" height="11" class="gelF"/>':'')+'<rect x="150" y="34" width="60" height="30" rx="7" class="'+(c==='edta'?'capE':'capP')+'"/>'
   return svg(ice?216:186,b+txt(180,24,x[2].length<26?x[2]:'1.5 cm cubes','b','middle'))},
  say:s=>{const x=tubes[s.k];return '<h4>'+x[0]+'</h4><dl class="send">'+[['Sample',x[2]],['Container',x[3]],['Keep and move',x[4]],['Send to',x[5]],['Result in',x[6]]].map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>'},
  foot:'Cap colours in the drawing are not a guide. Hospitals use different ones.'}

 // ---- 15. ICD-11
 const codes={'1D20':['Dengue without warning signs','pF','Fever with the usual aches, and no warning signs. Confirm the class again at every review, above all as the fever settles.'],'1D21':['Dengue with warning signs','pC','One or more warning signs near or in the critical phase, but no severe leakage, severe bleeding or severe organ involvement.'],'1D22':['Severe dengue','pS','Severe leakage with shock or breathing distress, severe bleeding, or severe organ involvement. Any one is enough.'],'1D2Z':['Dengue fever, unspecified','pU','The class was not recorded. Use it only when you really cannot tell. It hides severity from the national figures.']}
 const code={note:'Table 4 and p. 16 of the CPG.',start:{k:'1D20'},
  controls:()=>tabs('k',Object.entries(codes).map(([k,x])=>[k,x[0]]),'Choose the diagnosis'),
  scene:s=>{const x=codes[s.k];return svg(168,'<rect x="22" y="10" width="316" height="148" rx="12" class="paper"/>'+txt(42,40,'Notification','b')+'<path class="tick" d="M42 54H318"/>'+txt(42,82,'ICD-11')+'<rect x="42" y="92" width="150" height="52" rx="12" class="'+x[1]+'"/>'+txt(117,128,s.k,'lt huge','middle')+'<circle cx="266" cy="104" r="38" class="clock"/><path class="hand" d="M266 104V78M266 104l18 10"/>'+txt(310,146,'24 h','b','middle'))},
  say:s=>{const x=codes[s.k];return h(s.k+': '+x[0],x[2],'Notify the nearest health office within 24 hours of the diagnosis. Suspected dengue counts.')}}

 // ---- 16. Haematocrit
 const base={m:['Man up to 60',46],o:['Man over 60',42],w:['Woman',40],k:['Known: 38%',38]}
 const hct={note:'A fictional patient for practice. Medians are from p. 17 of the CPG. For a real patient, use HCT change in Tools.',start:{b:'k',x:41},
  controls:()=>tabs('b',Object.entries(base).map(([k,x])=>[k,x[0]]),'Choose a baseline')+slide('x',28,62,1,'Haematocrit now',['28%','62%']),out:s=>s.x+'%',
  scene:s=>{const B=base[s.b][1],r=(s.x-B)/B*100,y=v=>200-(v-0)*2.6,col=(cx,v,t)=>'<rect x="'+(cx-28)+'" y="26" width="56" height="176" rx="10" class="glassT"/><rect x="'+(cx-28)+'" y="40" width="56" height="'+(162)+'" rx="8" class="serumF"/><path class="bloodF" d="M'+(cx-28)+' '+y(v).toFixed(1)+'h56V192a10 10 0 0 1-10 10h-36a10 10 0 0 1-10-10z"/>'+txt(cx,y(v)+24,v+'%','lt b','middle')+txt(cx,224,t,'','middle')
   const y20=y(B*1.2);return svg(232,col(84,B,s.b==='k'?'Baseline':'Median')+col(200,s.x,'Now')+'<path class="lim" d="M160 '+y20.toFixed(1)+'H352"/>'+txt(352,y20-8,'+20%: '+(B*1.2).toFixed(1),'b','end')+txt(300,150,(r>0?'+':r<0?'−':'')+Math.abs(r).toFixed(1)+'%','huge'+(r>=20?' red':''),'middle')+txt(300,172,'from baseline','','middle'))},
  say:s=>{const B=base[s.b][1],r=(s.x-B)/B*100,m=s.b==='k'?'':' This baseline is only a population median. Look for an old result.';return r>=20?h('A rise of 20% or more: a marker of plasma leakage','('+s.x+' − '+B+') ÷ '+B+' = '+r.toFixed(1)+'%. Now check perfusion, pulse pressure and urine. The haematocrit tells you there is a leak. It does not tell you how much fluid to give.'+m):r>=0?h(r<1?'No change':'Rising, below 20%','('+s.x+' − '+B+') ÷ '+B+' = '+r.toFixed(1)+'%. This does not exclude a leak: the patient may have just had fluid, or may also be bleeding. Repeat it and follow the direction.'+m):h('Below baseline','Three reasons, and they need opposite actions: fluid returning in recovery, dilution by IV fluid, or bleeding. If the patient looks worse as the haematocrit falls, think of bleeding first.'+m)}}

 // ---- 17. Predictors
 const odds={sev:['Severe dengue',[['Two or more illnesses',10.15,3.53,29.23,'23'],['Poorly controlled diabetes',6.207,2.464,15.636,'23'],['Gallbladder wall above 3 mm',2.74,1.71,4.41,'24'],['Pleural fluid or enlarged organ',2.62,1.63,4.20,'24'],['Ascites',2.04,1.20,3.43,'24'],['BMI above 25',1.784,1.040,3.057,'23'],['Prolonged PT',1.745,1.26,2.40,'24'],['High white cells',1.52,1.21,1.90,'24']]],
  die:['Death',[['Platelets below 50',15.70,5.65,43.53,'24'],['Altered mental state',8.591,2.914,25.330,'23'],['ALT above 1000',5.324,2.199,12.889,'24'],['Kidney injury in hospital',2.627,1.373,5.028,'23'],['High white cells',2.504,1.124,5.578,'24'],['Pneumonia in hospital',2.250,1.054,4.802,'23'],['Gut bleeding',1.939,1.037,3.626,'23'],['Older age',1.037,1.009,1.066,'23']]]}
 const tips={'Two or more illnesses':'The widest bar of its group: the true figure could be anywhere from about 3.5 to 29. The CPG also links it with a higher risk of death.','Poorly controlled diabetes':'It is the poor control that counts. Check glucose and HbA1c, and watch for DKA and HHS.','Gallbladder wall above 3 mm':'It can appear before the haematocrit rises. Thickness also goes up with severity.','Pleural fluid or enlarged organ':'Fluid around the lung means plasma has already left the vessels.','Ascites':'As for pleural fluid. A thin layer may only show on ultrasound.','BMI above 25':'A modest effect, but common. Fluid is calculated on an adjusted weight when BMI is above 27.5.','Prolonged PT':'It reflects the liver and clotting, not only bleeding.','High white cells':'Dengue usually lowers white cells. A high count deserves a reason, such as bacterial infection.','Platelets below 50':'A very wide bar. It is linked to death, but it does not tell you who will bleed. It is not a reason to transfuse.','Altered mental state':'Restless, drowsy or confused. Check glucose, perfusion, liver and brain at once.','ALT above 1000':'Severe hepatitis. Look for liver failure and stop medicines that hurt the liver.','Kidney injury in hospital':'It often follows shock. Review fluid balance and drugs.','Pneumonia in hospital':'A new fever or more oxygen after the critical phase needs a search for infection.','Gut bleeding':'Black stool, vomiting blood, or a falling haematocrit in a patient who gets worse.','Older age':'The figure is small because it is for a small step in age. The CPG does not print the size of the step.'}
 const risk={note:'Odds ratios with 95% confidence intervals from pp. 23–24. They come from different studies: do not rank, add or multiply them.',start:{k:'sev',i:0},live:true,
  controls:()=>tabs('k',[['sev','Linked to severe dengue'],['die','Linked to death']],'Choose an outcome'),
  scene:s=>{const x=v=>(Math.log(v)-Math.log(.9))/(Math.log(50)-Math.log(.9))*100;return '<div class="forest"><div class="scale" aria-hidden="true">'+[1,2,5,10,20,40].map(v=>'<i style="left:'+x(v).toFixed(1)+'%">'+v+'</i>').join('')+'</div>'+odds[s.k][1].map(([t,o,a,z],i)=>'<button type="button" data-i="'+i+'" aria-pressed="'+(s.i===i)+'" onclick="vis.row('+i+')"><span>'+t+'</span><span class="lane" aria-hidden="true"><u style="left:'+x(1).toFixed(1)+'%"></u><s style="left:'+x(a).toFixed(1)+'%;width:'+(x(z)-x(a)).toFixed(1)+'%"></s><b style="left:'+x(o).toFixed(1)+'%"></b></span></button>').join('')+'</div>'},
  say:s=>{const [t,o,a,z,p]=odds[s.k][1][s.i];return h(t+': odds ratio '+o,'95% confidence interval '+a+' to '+z+' (CPG p. '+p+'). '+tips[t],'The line at 1 means no link. A long bar means the study is unsure of the size, not that the danger is greater.')}}

 // ---- 18. Leak score, for understanding only
 const score={note:'Specificities are from p. 25 of the CPG. For teaching only: neither score is endorsed by WHO, and this must not be used to decide on admission, fluid or discharge.',start:{a:false,b:false,c:false},
  controls:()=>flips([['a','BMI above 25'],['b','Platelets below 100'],['c','AST or ALT 100 or more']],'Fictional patient, day 3 to 4'),
  scene:s=>{const n=+s.a+ +s.b+ +s.c,sp=[null,29.8,77.7,93.4][n];let b=txt(180,22,'100 patients who will not have severe dengue','s','middle');for(let i=0;i<100;i++){const x=30+(i%20)*15.8,y=44+Math.floor(i/20)*24;b+='<circle cx="'+x.toFixed(1)+'" cy="'+y+'" r="6.2" class="'+(sp==null?'dot':i<100-Math.round(sp)?'missed':'found')+'"/>'}
   return svg(196,b+txt(180,184,sp==null?'Score 0: switch something on':'Cut-off '+n+': '+(100-Math.round(sp))+' false alarms','b','middle'))},
  say:s=>{const n=+s.a+ +s.b+ +s.c;return n?h('If you act at a score of '+n+(n<3?' or more':''),['','Specificity 29.8%. About 70 of 100 people who never become severe would still be flagged. A score of 1 is almost no information.','Specificity 77.7%. Better, but about 22 of 100 are still false alarms.','Specificity 93.4%. Few false alarms, but the CPG text does not tell us how many severe patients a score of 3 would miss.'][n],'A high score is a reason to look again. A low score is not a reason to relax.'):h('A score of 0 is not an all-clear','The CPG gives specificity for scores of 1, 2 and 3, and nothing that lets you use 0 to rule out severe dengue. Switch the items on to see how the false alarms fall.')}}

 const all={epi,vir,egl,star,spiral,bleed,course,warn,ddx,bio,rdt,trust,vax,tube,code,hct,risk,score}
 const S={};let id=null,raf=0,from=0
 const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
 const el=x=>document.getElementById(x)
 function html(k,label){
  stop();id=k;S[k]={...all[k].start};const d=all[k]
  return '<figure class="vis v-'+k+'" id="vis" aria-label="Interactive drawing: '+label+'"><div class="visPic'+(d.live?' live':'')+'" id="visPic"></div>'+(d.key?'<div class="visKey" aria-hidden="true">'+d.key+'</div>':'')+'<div class="visCtl">'+d.controls(S[k])+'</div><div class="visSay" id="visSay" aria-live="polite"></div>'+(d.foot?'<p class="visFoot">'+d.foot+'</p>':'')+'<p class="visNote">'+d.note+'</p></figure>'
 }
 function paint(){
  if(!id||!el('vis'))return
  const d=all[id],s=S[id];el('visPic').innerHTML=d.scene(s);const words=d.say(s);if(el('visSay').innerHTML!==words)el('visSay').innerHTML=words
  for(const b of el('vis').querySelectorAll('.visCtl [data-v]'))b.setAttribute('aria-pressed',String(String(s[b.dataset.k])===b.dataset.v))
  const r=el('visRange');if(r){r.value=s[r.dataset.k];el('visOut').textContent=d.out(s);r.setAttribute('aria-valuetext',d.out(s))}
  if(el('visGo'))el('visGo').hidden=!!s.seen
  const p=el('visPlay');if(p){const [k,a,z]=d.sweep;p.textContent=raf?'Pause':s[k]>=z?'Replay':s[k]>a?'Continue':'Play'}
 }
 function stop(){if(raf){clearTimeout(raf);raf=0}}
 const set=(k,v)=>{stop();S[id][k]=v;if(id==='risk'&&k==='k')S[id].i=0;paint()}
 const flip=k=>{S[id][k]=!S[id][k];if('last' in S[id])S[id].last=k;paint()}
 // Play moves the slider. With reduced motion it goes from one stage to the next, one tap at a time.
 function play(){
  const [k,a,z,ms]=all[id].sweep,s=S[id];if(raf){stop();paint();return}
  if(s[k]>=z)s[k]=a
  if(still()){const next=id==='egl'?[0,30,62,95,100].find(x=>x>s[k]):s[k]+1;s[k]=Math.min(z,next??z);paint();return}
  const mine=id,step=z-a>10?1:1,wait=ms/((z-a)/step)
  const go=()=>{raf=0;if(id!==mine||!el('vis'))return;s[k]=Math.min(z,s[k]+step);if(s[k]<z)raf=setTimeout(go,wait);paint()}
  raf=setTimeout(go,z-a>10?0:wait*.4);paint()
 }
 function sort(i){const s=S[id],L=all[id].quiz||mimic;if(s.i>=L.length)return;s.hit=L[s.i][1]===i;if(s.hit)s.ok++;s.i++;paint();el('visPic').querySelector('button')?.focus({preventScroll:true})}
 const again=()=>{S[id]={...all[id].start};paint();el('visPic').querySelector('button')?.focus({preventScroll:true})}
 const row=i=>{S.risk.i=i;paint();el('visPic').querySelector('[data-i="'+i+'"]').focus({preventScroll:true})}
 // Step-by-step algorithms: path keeps what was chosen, so one tap goes back one step.
 const step=i=>{const s=S[id],n=all[id].nodes[s.at];s.path=[...s.path,[s.at,n.to[i][0]]];s.at=n.to[i][1];paint();el('visStep')?.focus({preventScroll:true})}
 const undo=()=>{const s=S[id],[at]=s.path.at(-1)||[];if(!at)return;s.at=at;s.path=s.path.slice(0,-1);paint();el('visStep')?.focus({preventScroll:true})}
 const pick=i=>{S[id].i=i;paint();el('visPic').querySelector('[data-i="'+i+'"]').focus({preventScroll:true})}
 // Ultrasound lessons: the CPG's picture first, the drawing one tap away.
 const swap=()=>{const s=S[id];s.p=s.p==='cpg'?'draw':'cpg';paint();el('visSwap')?.focus({preventScroll:true})}
 return {swap,kit:{clamp,ramp,mixN,svg,txt,arrow,cell,curve,valueAt,tabs,flips,slide,player,h,near},step,undo,pick,html,paint,set,flip,play,stop,sort,again,row,all,get state(){return S[id]},t5,odds,tubes}
})()
