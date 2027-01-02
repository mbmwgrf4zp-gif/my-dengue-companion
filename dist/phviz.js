// Teaching pictures for the public health case file. Drawn from the case's own fictional line list, never decorative.
// Four: find (how a case was found), ring (the radius), count (the premises inspection), curve (the epidemic curve).
// The curve is a case-count histogram, not a trend line, and it can be read by onset date or by notification date.
const phViz=(()=>{
 // One fictional line list of 23 cases. Each bucket holds [passive, active]. The same 23 cases appear in both views.
 const band=['Day −7 to −1','Day 0 to 6','Day 7 to 13','Day 14 to 20','Day 21 to 27','Day 28 to 34','Day 35 to 41','Day 42 to 48']
 // One fictional line list of 23 patients: [day symptoms started, day notified, how found].
 // Both views are counted from this, so the two curves can never drift apart.
 const list=[[-4,0,'P'],[1,5,'P'],[3,7,'P'],[5,9,'P'],[8,12,'P'],[11,15,'P'],[15,19,'P'],[18,22,'P'],[22,26,'P'],[29,33,'P'],
  [-2,5,'A'],[0,5,'A'],[2,6,'A'],[4,6,'A'],[6,8,'A'],[7,9,'A'],[9,11,'A'],[10,12,'A'],[12,14,'A'],[14,16,'A'],[17,19,'A'],[24,26,'A'],[36,38,'A']]
 const bandOf=d=>Math.max(0,Math.min(7,Math.floor((d+7)/7)))
 const tally=which=>{const r=Array.from({length:8},()=>[0,0])
  for(const c of list)r[bandOf(c[which])][c[2]==='A'?1:0]++
  return r}
 const byOnset=tally(0),byNotice=tally(1)
 const marks=[[1,'First case notified'],[1,'Second case notified'],[2,'Active case detection begins'],[2,'Breeding-site elimination and spraying'],[4,'Control widens to 400 m'],[5,'Repeat premises survey']]
 let view='onset'

 const sum=r=>r.reduce((a,b)=>a+b,0)
 const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;')

 // A proper histogram: equal bands on the x axis, case counts on the y axis, passive below and active above.
 function curve(){
  const rows=view==='onset'?byOnset:byNotice
  const top=Math.max(...rows.map(sum),1),W=336,H=186,L=30,B=54,bw=(W-L)/rows.length,unit=(H-B-18)/top
  const y=v=>H-B-v*unit
  const bars=rows.map(([p,a],i)=>{const x=L+i*bw+3,w=bw-6
   return (p?'<rect x="'+x+'" y="'+y(p).toFixed(1)+'" width="'+w+'" height="'+(p*unit).toFixed(1)+'" class="pvP"/>':'')+
    (a?'<rect x="'+x+'" y="'+y(p+a).toFixed(1)+'" width="'+w+'" height="'+(a*unit).toFixed(1)+'" class="pvA"/>':'')+
    (p+a?'<text x="'+(x+w/2).toFixed(1)+'" y="'+(y(p+a)-5).toFixed(1)+'" class="pvN">'+(p+a)+'</text>':'')}).join('')
  const ticks=[0,top].map(v=>'<text x="'+(L-6)+'" y="'+(y(v)+5).toFixed(1)+'" class="pvY">'+v+'</text><line x1="'+L+'" y1="'+y(v).toFixed(1)+'" x2="'+W+'" y2="'+y(v).toFixed(1)+'" class="pvRule"/>').join('')
  const foot=rows.map((r,i)=>i%2?'':'<text x="'+(L+i*bw+bw/2).toFixed(1)+'" y="'+(H-B+18)+'" class="pvX pvMid">'+band[i].replace('Day ','').split(' to ')[0]+'</text>').join('')
  return '<figure class="pvFig"><figcaption>Cases by '+(view==='onset'?'date symptoms started':'date notified')+'. Fictional outbreak, 23 cases.</figcaption>'+
   '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+rows.map((r,i)=>band[i]+': '+sum(r)+' cases, '+r[0]+' found passively and '+r[1]+' actively').join('. ')+'">'+
   ticks+bars+foot+'<text x="'+L+'" y="'+(H-4)+'" class="pvX">Days from the index notification</text></svg>'+
   '<p class="pvKey"><b class="pvKp">▄ Passive, '+sum(rows.map(r=>r[0]))+'</b><b class="pvKa">▄ Active, '+sum(rows.map(r=>r[1]))+'</b></p>'+
   '<ol class="pvMark">'+marks.map(([i,t])=>'<li><b>'+band[i].replace('Day ','')+'</b> '+esc(t)+'</li>').join('')+'</ol>'+
   '<button type="button" class="pvSwap" onclick="phViz.swap()">Show by '+(view==='onset'?'notification date':'onset date')+'</button></figure>'
 }
 function swap(){view=view==='onset'?'notice':'onset';const f=document.querySelector('.pvFig');if(f)f.outerHTML=curve()
  document.querySelector('.pvSwap')?.focus({preventScroll:true})}

 // The radius. Both rings are drawn to scale against each other: 400 m covers four times the area of 200 m.
 const ring=()=>'<figure class="pvFig"><figcaption>The index case at the centre, the second case 120 m away. Fictional taman.</figcaption>'+
  '<svg viewBox="0 0 336 206" role="img" aria-label="Two rings around the index case. The inner ring is 200 metres, used for a single-case locality and a controlled outbreak. The outer ring is 400 metres, used once an outbreak is uncontrolled or has become a hotspot, and it covers four times the area. A second case lies 120 metres away, inside the inner ring. A construction site lies about 330 metres away, inside the outer ring only.">'+
  '<circle cx="112" cy="110" r="78" class="pvR4"/><circle cx="112" cy="110" r="39" class="pvR2"/>'+
  '<circle cx="112" cy="110" r="5" class="pvIx"/><circle cx="136" cy="92" r="4.5" class="pvCase"/><rect x="172" y="132" width="15" height="11" class="pvSite"/>'+
  '<text x="122" y="126" class="pvLb">Index</text><text x="146" y="86" class="pvLb">2nd case</text><text x="192" y="143" class="pvLb">Site</text>'+
  '<text x="112" y="64" class="pvLb pvMid">200 m</text><text x="112" y="24" class="pvLb pvMid">400 m</text>'+'</svg>'+
  '<p class="pvNote">Two hundred metres is the flight range of the Aedes mosquito. The radius that defines an outbreak and the radius used for control work are separate ideas that share a number.</p></figure>'

 // The inspection. Five indices, five denominators, drawn as what was counted.
 const count=()=>'<figure class="pvFig"><figcaption>What the vector team counted. Fictional survey.</figcaption>'+
  '<table class="pvTab"><thead><tr><th scope="col">Counted</th><th scope="col">Inspected</th><th scope="col">Positive</th></tr></thead><tbody>'+
  [['Residential houses','100','8'],['All premises','160','12'],['Containers, all premises','240','18'],['Containers, in houses','—','14'],['Aedes pupae, in houses','—','22']]
   .map(r=>'<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+'</tbody></table>'+
  '<p class="pvNote">Five indices, and not one of them shares a denominator with all the others. Two of the five are counts per 100 houses, not percentages.</p></figure>'

 // Active or passive. Who went looking decides which it is.
 const find=()=>'<figure class="pvFig"><figcaption>Two ways the same outbreak is found.</figcaption>'+
  '<div class="pvFind"><div><b>Active</b><span>The health team goes to the taman and asks</span><i>Finds people who would not have attended</i></div>'+
  '<div><b>Passive</b><span>The patient comes to a klinik, a GP or a hospital</span><i>Starts the investigation in the first place</i></div></div>'+
  '<p class="pvNote">Neither one means testing well residents who have had no fever.</p></figure>'

 const all={curve,ring,count,find}
 return {draw:n=>all[n]?all[n]():'',swap,get view(){return view},reset(){view='onset'}}
})()
