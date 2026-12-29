// Cik Aedes, first layer: is anyone in danger? Runs before any topic is matched. Rules only: no AI, no network, nothing stored.
// 1 clean the text  2 read each measurement as value, unit and direction  3 recognise danger signs by meaning
// 4 list every emergency found  5 name treatments to hold. Limits and sources: V0.10.2-DANGER.md.
const cikDanger=(()=>{
 // Width, subscripts, dashes, quotes and arrows. Safe for every kind of question.
 const light=raw=>String(raw).normalize('NFKC').replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g,'').replace(/[‐‑‒–—―−]/g,'-').replace(/[’‘`´]/g,"'").replace(/[“”]/g,'"').replace(/→|⇒|➔|➜|->|=>/g,' to ').replace(/[⁄∕]/g,'/').replace(/×/g,'x').replace(/≥/g,'>=').replace(/≤/g,'<=')
  .replace(/\b(bp|b\/p|b\.p\.?|sbp|blood pressure|tekanan darah)([^\d]{0,12})(\d{2,3}) ?- ?(\d{2,3})\b/gi,(m,n,g,s,d)=>s-d>=8?n+g+s+'/'+d:m).replace(/\bpr(?=\s?[:=]?\s?\d{2,3}\b(?! ?(?:ms|msec|x|times)))/gi,'HR')
 // "Asthma since 5 years old" is not a five-year-old patient.
 // What was ruled out, denied, or happened months ago is not happening now. Anything less clear stays, so the alarm still shows.
 const thing='(?:cardiac arrest|arrest|shock|sepsis|seizures?|stroke|bleed\\w*|gi bleed\\w*|intracranial \\w+|ich|stemi|mi|pe|dka|tamponade|hypoglyc\\w*|meningitis)'
 const settled=s=>s.replace(/\b(?:urine|urinary|dipstick|ufeme) (?:glucose|sugar|sodium|na)\b\s*[:=]?\s*\d+(?:\.\d+)?\s*\+*|\b(?:glucose|sugar)\s*[:=]?\s*[1-4]\s?\++(?!\w)/gi,' ').replace(/\b(?:capillary )?blood (?=glucose|sugar)/gi,'').replace(new RegExp('(?<!\\b(?:not|never|cannot)(?: been| be)? )\\b'+thing+'(?: has been| have been| was| is| been)? (?:ruled out|excluded)\\b(?! ?\\?)','gi'),' ').replace(/\b(?:not in|no|never had(?: a)?|never in) cardiac arrest\b/gi,' ')
  .replace(/\b(?:no|not having|denies|denied|without|nil|tiada|tak ada)(?: any)?(?: more)? (?:(?:difficulty|trouble|problems?)(?: in| with)? (?:breathing|with breathing)|breathing (?:difficulty|problems?|trouble)|difficulties breathing)\b/gi,' ').replace(/\bno (?:more|longer|further) (?:vomiting|coughing|passing)(?: up)? blood\b/gi,' ')
  .replace(/\b(?:previous|past|prior|old|history of|h\/o|known)(?: a| an)? (?:[a-z]+ ){1,4}\d{1,2} ?(?:years?|yrs?|months?|tahun|bulan) (?:ago|back|lepas|lalu)\b/gi,' ').replace(/\b(?:previous|past|prior) (?:[a-z]+ ?){1,3},? (?:but )?now (?:well|fine|ok|okay|stable|resolved|normal)\b/gi,' ')
 // Someone else is confused, or it is over, or it was last year.
 const others=s=>s.replace(/\b(?:his|her|their|own)(?: own)? (?:child|children|kids)\b/gi,'family').replace(/\b(?:as a|when a|since|during) (?:child|kid|childhood|budak)\b/gi,'long ago').replace(/\b(?:history of|h\/o|past history of) (?:childhood |febrile )?(?:fits?|seizures?|epilepsy|strokes?)\b/gi,' ').replace(/\b(?:no|not|tiada|without|tak) (?:black|tarry|bloody|dark|hitam) (?:stools?|motions?|bo|najis)\b/gi,' ').replace(/\b(?:family|relatives?|wife|husband|mother|father|son|daughter|parents?|keluarga|waris|nurses?|i am|i'm|we are|students?|housem[ae]n)(?: (?:is|are|was|very|a bit|so|still|getting|also))* confused\b|\bconfus(?:ed|ing) (?:by|about|over|regarding|with) (?:the |his |her |this |which |what |how )?(?:medic\w*|chart|discharge|plan|dose|dosage|instructions?|form|bill|results?|guidelines?|cpg|algorithm|drug|which|what|how)\b/gi,' ').replace(/\b(?:no longer|not anymore|no more) (?:confus\w*|delirious|drowsy|agitated|restless|breathless|hypotensive|shocked|in shock|bleeding)\b/gi,' ').replace(/\b(?:chest pain|stroke|seizures?|fits?|bleed\w*|syncope|collapse) (?:last (?:year|month)|(?:in|since) (?:19|20)\d\d|years? ago|tahun lepas|bulan lepas)\b/gi,' ')
 const past=s=>others(settled(s)).replace(/\b(?:since|sejak|diagnosed at|from) (?:age |the age of |umur )?\d{1,2} ?(?:y ?\/? ?o|yo|yrs?|years?|tahun|thn)(?: old)?\b/gi,' since long ago ')
 const tens={twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90},ones={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9}
 // The names that matter most are read even when misspelt: one slip, or two in a long word.
 const keep=new Set('pressors pressor glucagon glucosuria breathes platelet bleeds seizures'.split(' ')),key='potassium saturation haemoglobin hemoglobin platelets glucose systolic breathing breathless unconscious unresponsive hypotensive bleeding vomiting confused seizure drowsy pulseless palpable carotid kencing bernafas berdarah pressure femoral'.split(' ')
 function apart(a,b){const d=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=0;j<=b.length;j++)d[0][j]=j
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}
  return d[a.length][b.length]}
 const mend=s=>s.replace(/[a-z]{6,}/g,w=>keep.has(w)||key.includes(w)?w:key.find(k=>k[0]===w[0]&&Math.abs(k.length-w.length)<3&&apart(w,k)<=(w.length>7&&k.length>7?2:1))||w)
 function canon(raw){
  let s=' '+mend(light(raw).toLowerCase())+' '
  s=s.replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/(\d),(\d{1,2})(?!\d)/g,'$1.$2').replace(/(\d)o(?=[\s\/.,-])/g,'$10')
   .replace(/\b(can|won|don|doesn|didn|couldn|isn|wasn|hasn|haven|aren|wouldn|shouldn)'?t\b/g,(_,w)=>({can:'cannot',won:'will not'})[w]||w+' not').replace(/\bcan not\b/g,'cannot')
   .replace(/\b(mg|mmol|g|ml|mls|cc) ?per ?(dl|l|litre|h|hr|hrs|hour|kg)\b/g,(_,a,b)=>({mls:'ml',cc:'ml'}[a]||a)+'/'+({litre:'l',hr:'h',hrs:'h',hour:'h'}[b]||b)).replace(/\bzero\b/g,'0')
   .replace(/\bb ?[.\/] ?p\b\.?/g,' bp ').replace(/\bh ?\. ?r\b\.?/g,' hr ').replace(/\bg ?\. ?c ?\. ?s\b\.?/g,' gcs ')
   .replace(/\bs ?p ?[o0] ?2\b|\bsa ?[o0] ?2\b|\b(?:o2|oxygen) ?sat\w*|\bsat(?:s|urat(?:ion|ing|es?))?\b/g,' spo2 ').replace(/\bdesat\w*/g,' low spo2 ')
   .replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[ -](one|two|three|four|five|six|seven|eight|nine))?\b/g,(_,a,b)=>tens[a]+(ones[b]||0)).replace(/\b(\d{2,3}) (?:over|per) (\d{2,3})\b/g,'$1/$2')
   .replace(/\bminus (?=\d)/g,'-').replace(/\bnegative (?=\d)/g,'-')
   // Malay and short forms of "not": x, xleh, tak leh, tidak, takde.
   .replace(/\bx ?(?=(?:boleh|leh|dapat|dpt|sedar|kencing|bangun|ada|rasa|nafas|bernafas|respon|jaga|buka)\w*)/g,' tak ').replace(/\b(?:tidak|tdk|tdak|tk)\b/g,'tak').replace(/\btak (?:leh|dapat|dpt|mampu)\b/g,'tak boleh').replace(/\b(?:takde|tkde|takda|xde|xda|tak ada|tak de|tak der)\b/g,'tiada')
   .replace(/[?!;]/g,' ; ').replace(/[^a-z0-9<>=%.\/+'",;:\s-]/g,' ').replace(/\.(?!\d)/g,' ').replace(/([a-z])(\d)/g,(m,a,b)=>m).replace(/\b(bp|sbp|spo2|hr|rr|gcs|map|ph|crt|hct|pcv|hb|plt|dxt|k\+?)(?=\d)/g,'$1 ').replace(/\b(\d+(?:\.\d+)?)(?=mg|mmol|g\/|bpm|%)/g,'$1 ')
  return mend(s.replace(/\b(\d+) ?(?:percent|peratus)\b/g,'$1%').replace(/\b(fif|six|seven|eigh)ties\b/g,(_,a)=>({fif:50,six:60,seven:70,eigh:80})[a]+'s').replace(/\s+/g,' '))
 }

 // ---- measurements ----
 // Words allowed between a name and its number. Anything else ends the reading, so "K+ sent, day 5" is not a potassium of 5.
 const gap='(?:\\s*[:=~<>]+)?(?:\\s*(?:is|are|was|were|at|of|the|a|only|now|just|about|around|approx|still|currently|today|level|levels|reading|reads?|result|count|value|serum|capillary|low|high|very|dah|gila|rendah|tinggi|teruk|dropping|dropped|drops?|fell|fallen|falling|falls?|down|up|went|gone|goes|rose|risen|rising|rises?|increased|increasing|decreased|jatuh|turun|naik|jadi|tinggal|from|dari|to|ke|came|back|repeat|shows?|measured|maintaining|holding|sitting|improved|worsened|unrecordable)){0,5}\\s*[:=~<>]*\\s*'
 const num='(-?\\d+(?:\\.\\d+)?)'
 const names={spo2:'spo2|(?:oxygen|o2) (?:level|reading)',rr:'rr|resp(?:iratory)? rate|breathing rate|respirations?|kadar (?:per)?nafas\\w*',hr:'hr|brady\\w*|tachycardi\\w*|heart rate|pulse rate|pulse(?! ?pressure)|nadi',gcs:'gcs',temp:'temp|temperature|suhu',sugar:'glucose|gluc|dxt|dextrosti\\w*|gula(?: darah)?|(?:blood )?sugar|bsl|bgl|rbs|fbs|cbs|cbg|reflo\\w*|hypo(?:glyc\\w*)?|hyperglyc\\w*|glucomet\\w*',na:'na\\+?|sodium|natrium|hyponat\\w*',k:'k\\+?|hyper ?-?k(?:al\\w*)?|potassium|kalium',ph:'(?<!(?:urine|gastric|pleural) )ph',hb:'hb|hgb|ha?emoglobin',hct:'hct|pcv|ha?ematocrit|hematokrit|hmt',plt:'plts?|platelets?|platlets?|plat|trombosit|tc'}
 const unit='(mg ?/? ?dl|mg%|mmol(?:/l)?|g ?/ ?l|g ?/ ?dl|%)'
 // → [{now, was, unit, wasUnit}] for every place the name appears. Direction words decide which number is the present one.
 function values(q,key){
  const re=new RegExp('(?:^|[\\s,;(])(?:'+names[key]+')(?=[\\s:=<>~-]|$)'+gap+num+'\\s*'+unit+'?((?:\\s*(?:\\.{2,}|(?:,? ?(?:corrected|improved|came|gone|went|dropped|fell|rose|up|down|and) )?to|then|now|jadi|ke|,|-|/)\\s*(?:is |it is |now |dah |then )?\\d+(?:\\.\\d+)?(?:\\s*'+unit.replace('(','(?:')+')?(?![\\d.]*\\s*(?:h|hr|hrs|hours?|jam|ml|kg|l|litres?|days?|hari|years?|yo)\\b))*)(\\s*(?:\\(?\\s*(?:from|was|dari|previously|prev|before))\\s*(\\d+(?:\\.\\d+)?)\\s*'+unit+'?)?','g'),out=[]
  for(const m of q.matchAll(re)){
   const before=q.slice(Math.max(0,m.index-14),m.index+1);if(/^(?:sugar|na)$/.test(key)&&(/\b(?:urine|urinary|dipstick|ufeme)\s*$/.test(before)||/^ ?\+/.test(q.slice(m.index+m[0].length))))continue // A urine result is not a blood level.
   if(/\b(target|aim|aiming|keep|maintain|goal|usual|baseline|previous|old)\b[^,;]*$/.test(before)||/\b(target|goal|usual|baseline)\b/.test(m[0]))continue
   const parts=[...m[3].matchAll(new RegExp('(\\d+(?:\\.\\d+)?)\\s*'+unit+'?','g'))],chain=parts.map(x=>+x[1]),first=+m[1],tidy=x=>(x||'').replace(/\s/g,'')
   // "GCS 10/15" and "7.2/40/60" are one reading with its scale or partners, not a trend.
   const trend=!/^\s*[\/,]/.test(m[3])||key==='sugar'&&/to|now|jadi/.test(m[3])
   const now=chain.length&&trend?chain.at(-1):first,was=m[5]?+m[5]:chain.length&&trend?first:null
   // Each number keeps its own unit. One with none takes the unit of the other reading in the same trend.
   const u1=tidy(m[2]),un=chain.length&&trend?tidy(parts.at(-1)[2]):u1,uw=m[5]?tidy(m[6]):was==null?'':u1
   out.push({now,was,unit:un||uw,wasUnit:uw||un,text:m[0]})
  }
  return out
 }
 const bpName='(?:bp|sbp|systolic|sys|blood pressure|tekanan darah|tekanan)'
 function pressures(q){
  const out=[]
  for(const m of q.matchAll(/(?<![\d.\/])(\d{2,3}) ?\/ ?(\d{2,3})(?![\d.\/])/g)){const pre=q.slice(Math.max(0,m.index-22),m.index);if(!/\b(hct|pcv|plt|platelets?|gcs|hb|pf|p\/f)\b[^,;]*$/.test(pre)&&!/\b(usual|baseline|target|normally|normal)\b[^,;]*$/.test(pre))out.push([+m[1],+m[2],m.index,/\bbp\b|pressure|tekanan/.test(pre)])}
  for(const m of q.matchAll(new RegExp('\\b'+bpName+'\\b'+gap+'(\\d{2,3}) ?- ?(\\d{2,3})\\b','g')))if(+m[1]>+m[2])out.push([+m[1],+m[2],m.index,true])
  return out
 }

 // ---- meaning ----
 const not='(?:no|not|tak|tiada|without|nil|denies|never|bukan|absent|lost|hilang)',cant='(?:cannot|could not|unable to|not able to|tak boleh|hard to|difficult to|difficulty|susah|struggling to|struggles to|trouble|failed to|fail to|will not|does not|did not|doesn not|didn not|couldn not|isn not|not|tak|never|no longer|hardly|barely|scarcely|stopped)'
 const few='(?:\\s+(?!but\\b|tapi\\b|,|;|and\\b|dan\\b)[a-z\']+){0,3}?\\s+'
 // A sign counts unless the words just before it deny it: "no seizures", "tiada sesak nafas", "not drowsy, no fits".
 const has=(q,words)=>[...q.matchAll(new RegExp('\\b(?:'+words+')\\b','g'))].some(m=>!new RegExp('\\b(?:no|not|tak|tiada|without|nil|denies|denied|never|bukan|no longer|no more|free of|rule out|ruled out)\\s+(?:any |further |more |new |obvious |sign of |signs of |evidence of |difficulty |history of |had |having )?(?:[a-z]+ (?:or|nor|and|atau) )?$').test(q.slice(Math.max(0,m.index-44),m.index))&&!/^\S*(?: \S+)?\s*(?:resolved|settled|gone|hilang|excluded|ruled out|stopped)\b/.test(q.slice(m.index,m.index+60)))
 const re=(q,s)=>new RegExp(s).test(q)
 const general=q=>/^\s*(?:what(?:'s| is| are)?|whats|define|definition|explain|meaning|why|when|which|how(?: to| do| does| can| common)?|who|causes?|types?|management|treatment|dose|dosage|difference|criteria|signs?|teach|apa itu|kenapa|bila|macam mana)\b/.test(q)&&!/\b(patient|pt|my|he|she|him|her|his|now|just|pesakit|dia|bed)\b/.test(q)&&!/\d/.test(q)

 function arrest(q){
  if(values(q,'rr').some(x=>x.now===0))return true
  if(re(q,'\\b(?:cardiac arrest|cardiorespiratory arrest|arrested|arresting|pulseless|asystole|asystolic|flat ?line\\w*|cpr|(?:chest |started |starting |doing |on |during )compressions?|no output|rosc|jantung (?:dah )?(?:berhenti|terhenti|stop)|heart (?:has |just )?stopped|no cardiac output|no heart ?beat)\\b')&&!/\b(?:no|not|never|tak|tiada|without) (?:in |a |had |history of )?(?:cardiac arrest|arrested|arresting|cpr|pulseless|asystole)\b/.test(q))return true
  if(re(q,'\\b(?:not breathing|stopped breathing|no breathing|no respirat\\w* effort|tak bernafas|tak nafas|henti nafas|(?:berhenti|stop) (?:ber)?nafas|tiada (?:ber|per)?nafas\\w*|apno?eic)\\b(?! (?:well|properly|fast|comfortabl\\w*|laju|elok|dengan|selesa|difficult\\w*))')&&!/\btiada (?:sesak|masalah)\b/.test(q))return true
  const central='(?:carotids?|karotid|femorals?|central(?:ly)?|neck pulse|nadi leher)',gone='(?:absent|not (?:palpable|felt|present|detectable|there)|impalpable|tiada|hilang|gone|lost|negative|tak (?:rasa|boleh rasa|jumpa))'
  if(re(q,'\\b(?:no|absent|tiada|without|lost|impalpable|tak (?:boleh )?rasa|(?:cannot|could not|couldn not|unable to|not able to) (?:feel|palpate|find|detect|get))\\b(?:\\s+[a-z]+){0,3}\\s+'+central+'\\b')||re(q,'\\b'+central+'\\b(?:\\s+(?:pulses?|nadi))?(?:\\s+(?:is|are|was))?\\s+'+gone+'\\b')||re(q,'\\b(?:pulses?|nadi)\\b(?:\\s+[a-z]+){0,3}\\s+'+central+'\\b')&&re(q,gone))return true
  return !/\b(radial|peripher\w*|pedal|dorsalis|foot|leg|arm|wrist|kaki|tangan|brachial|popliteal)\b/.test(q)&&re(q,'\\b(?:no pulse|no palpable pulse|absent pulse|tiada nadi|nadi (?:dah )?(?:tiada|hilang)|pulse (?:is )?(?:absent|gone|lost)|without (?:a )?pulse)\\b(?! ?(?:pressure|deficit|oximet\\w*))')
 }
 const ageOf=q=>{const t=q.replace(/\b(?:since|at|from|when (?:he|she|i) was|sejak)(?: age| the age of| umur)?\s+\d{1,2} ?(?:y ?\/? ?o|yo|yrs?|years?|y|thn|tahun)?(?: old)?\b/g,' ').replace(/\b(?:for|since|past|last|x|x\/12|smok\w*|dm|hpt|htn|ckd|diabet\w*|hypertens\w*)\s+(?:the (?:past|last) )?\d{1,2} ?(?:y|yrs?|years?|tahun|thn)\b/g,' ').replace(/\b\d{1,2} ?(?:y|yrs?|years?|tahun|thn) (?:ago|lepas|lalu|history|duration|back)\b/g,' ')
  return [...[...t.matchAll(/\b(\d{1,2}) ?-? ?(?:y ?\/? ?o|yo|yrs?|years?|y|thn|tahun)\b\.?(?! ?(?:ago|history))/g)].map(m=>+m[1]),...[...t.matchAll(/\b(?:aged?|umur|berumur|usia|(?:son|daughter|boy|girl|brother|sister|anak|child|kid)(?: is| dah)?)\s*:?\s*(\d{1,2})\b(?! ?(?:%|mg|mmol|bulan|months?))/g)].map(m=>+m[1])]}
 // Pregnant or just delivered. Weeks alone do not count: they may be weeks of illness.
 const expecting=q=>/\b(?:pregnan\w*|mengandung|hamil|antenatal|intrapartum|in labou?r|primigravida|multigravida|gravida|g\d+ ?p\d+\S*|post ?-?partum|post ?-?natal|puerper\w*|just delivered|post (?:lscs|caesar\w*|delivery)|gestation)\b/.test(q)&&!/\bnot (?:pregnant|mengandung)\b/.test(q)
 const child=q=>ageOf(q).some(x=>x<18)||/\b(\d{1,2}) ?-?(?:months?|mths?|bulan|weeks?|minggu)[ -](?:old|baby|infant|boy|girl)\b|\b(?:adolescent|teenager|remaja|schoolboy|schoolgirl|toddler|infant|neonate|newborn|bayi|budak|kanak)\b/.test(q)&&!ageOf(q).some(x=>x>=18)

 const wake='(?:wake|wakes|woke|woken|waking|wakeable|awaken\\w*|rous(?:e|es|ed|able|ing)|arous(?:e|es|ed|able|ing)|open(?:s|ing)? (?:\\w+ )?eyes?|eyes? open(?:ing)?|sedar|bangun|kejut\\w*|jaga|buka mata|awake|alert|orient\\w*|answer\\w*|jawab|menjawab|sedarkan|buka|talk(?:s|ing)?|obey\\w*|follow\\w* commands?)'
 const wet=/\b(overload\w*|oedema|edema|effusions?|b ?-?lines?|crackles|creps|crepitations?|crepts|congest\w*|basah|wet lungs?|lungs? (?:\w+ )?wet|puffy|bengkak)\b/
 // A low GCS under sedation cannot be read as coma, or as safe. Any sign that sedation does not explain keeps the alarm.
 const sedated=q=>/\bgcs\b/.test(q)&&/\b(?:sedat\w*|propofol|midaz\w*|dormicum|dexmed\w*|precedex|ketamine|fentanyl|remifentanil)\b/.test(q)&&!/\b(?:not sedated|un ?-?sedated|no sedation|without sedation|off sedation|sedation (?:is |was |has been )?(?:off|stopped|held|hold|weaned)|wore off|worn off|(?:off|stopped|after stopping) (?:propofol|midaz\w*|sedation)|pupils?|anisocor\w*|postur\w*|seiz\w*|fits?|fitting|sudden\w*|dropped|weakness|hemi\w*)\b/.test(q)
 function signs(q){
  const f={},add=(id,why)=>{(f[id]??=[]).push(why)},teach=general(q)
  // Breathing
  for(const x of values(q,'spo2'))if(x.now>=0&&x.now<=94)add('breath','SpO₂ '+x.now+'%.'+(x.now<70?' If the trace is poor, recheck the probe while you assess.':''))
  for(const m of q.matchAll(/(?<![\d.\/-])(\d{2}) ?%? ?(?:on |at )?(?:room air|ra\b|nrbm|nrb|hfm|hfnc|nasal prongs?|np\b|face ?mask|vm\b|venturi|1[05] ?l\b)/g))if(/%/.test(m[0])&&+m[1]>=50&&+m[1]<=94&&!/\bfio2[^,;]*$/.test(q.slice(0,m.index)))add('breath','SpO₂ '+m[1]+'%.')
  // A normal SpO₂ on a lot of oxygen is not normal. Limit: ratio 148 or less, severe in the 2023 global ARDS definition.
  const fi=/\bfio2\D{0,8}(\d{1,3}(?:\.\d+)?|\.\d+) ?(%)?/.exec(q)||/\b(\d{2,3}) ?(%) ?(?:oxygen|o2)\b/.exec(q),sat=values(q,'spo2').at(-1)?.now
  if(fi&&sat>94&&sat<=100&&!/\bpre ?-?oxygenat\w*/.test(q)){const f=fi[2]||+fi[1]>1?+fi[1]/100:+fi[1];if(f>=.21&&f<=1&&sat/f<=148)add('breath','SpO₂ '+sat+'% needs FiO₂ '+f.toFixed(f*100%10?2:1)+'. A normal SpO₂ on this much oxygen is still respiratory failure until proven otherwise.')}
  if(!teach&&re(q,'\\b(?:cannot|could not|unable to|not able to|tak boleh|not|failing to|struggling to)\\s+(?:maintain\\w*|protect\\w*|hold\\w*|keep\\w*|jaga)(?:\\s+[a-z]+){0,2}\\s+airway\\b|\\bairway\\s+(?:is |was |now |partially |completely )*(?:obstruct\\w*|compromis\\w*|block\\w*|lost|threatened|swelling|swollen|unprotected|not (?:patent|protected|maintained))\\b|\\b(?:obstructed|compromised|lost|losing|threatened|unprotected|blocked)(?:\\s+(?:the|his|her|their))?\\s+airway\\b'))add('breath','')
  for(const x of values(q,'rr'))if(x.now>=30&&x.now<=90)add('breath','Breathing rate '+x.now+'.');else if(x.now>=1&&x.now<=8)add('breath','Breathing rate only '+x.now+'.')
  if(!teach&&(re(q,'\\bspo2\\b(?:\\s+(?:is|are|keeps?|still|getting|now|dah|makin))*\\s+(?:falling|dropping|low|poor|turun|jatuh|worse\\w*|going down|terrible|unrecordable)\\b')||re(q,'\\b(?:cannot|unable to|not able to|tak boleh|too breathless to|hardly|barely)\\s+(?:complete|finish|speak|talk|cakap|habiskan)\\b')||re(q,'\\b(?:cannot|could not|couldn not|unable to|not able to|tak boleh|hardly|barely|can hardly|can barely|hard to|difficult to|difficulty|susah(?: nak)?|struggling to|struggling with|trouble)\\s+(?:to |in |with )?(?:breath\\w*|breathe|(?:ber)?nafas|tarik nafas)\\b')&&!/\b(?:no|tiada|without|denies) (?:difficulty|trouble|susah|problem)/.test(q)||has(q,'struggling (?:for air|to breathe)|fighting for breath|gasping|air hunger|silent chest|semput|sesak(?: nafas| dada)?|tercungap\\w*|termengah\\w*|mengah|lemas|cyanos\\w*|cyanotic|blue lips|lips (?:are |is |going |turning )?blue|bibir (?:\\w+ )?biru|turning blue|(?:is|are|looks?|going|gone) blue|(?:muka|badan|kuku) biru|(?:breathing|nafas) (?:is )?(?:(?:very|so|too|quite) )?(?:fast|rapid\\w*|shallow\\w*|laju|pendek|laboured|labored|heav\\w*)|choking|stridor|low spo2')||re(q,'\\bnot breathing (?:well|properly|comfortabl\\w*)\\b')))add('breath','')
  // Consciousness
  for(const x of values(q,'gcs'))if(x.now>=3&&x.now<15&&!sedated(q))add('brain','GCS '+x.now+'.')
  const e=/\be ?([1-4]) ?v ?([1-5t]) ?m ?([1-6])\b/.exec(q);if(e&&(e[2]==='t'||+e[1]+ +e[2]+ +e[3]<15))add('brain','GCS '+(e[2]==='t'?'with a tube in place':+e[1]+ +e[2]+ +e[3])+'.')
  if(!teach&&(re(q,'\\b'+cant+few.replace('{0,3}','{0,2}')+wake+'\\b')||re(q,'\\b'+cant+'\\s+'+wake+'\\b')||re(q,'\\b(?:not|tak|doesn not|does not|no longer|isn not|stopped)\\s+(?:respond\\w*|respon)\\b(?!\\s+(?:to|dengan|with)?\\s*(?:the |any )?(?:\\w+ )?(?:fluids?|bolus\\w*|treatment|steroids?|oxygen|diuretic\\w*|antibiotic\\w*|norad\\w*|resus\\w*|transfusion))(?!\\s*(?:to|,|;)?\\s*(?:fluids?|bolus\\w*))')&&!/\b(fluid|bolus|resus|diuretic|lasix|antibiotic|steroid)\w*\b/.test(q)||
   has(q,'unresponsive|unconscious|unrous\\w*|unarous\\w*|obtunded|comatose|coma|pengsan|drowsy|drowsiness|seizures?|seizing|fitting|fitted|having fits?|sawan|kejang|jerking|twitching|tonic|clonic|convuls\\w*|collapsed and not')||re(q,'\\bavpu\\W*(?:score |is )?[vpu]\\b|\\b(?:only )?respon(?:ds?|ding|sive) (?:only )?to (?:pain|voice)\\b')))add('brain','')
  // Circulation
  const P=pressures(q),low=P.filter(([s,d])=>s>d&&d>=15&&s>=35&&s<=260&&(s<=90||s-d<=20))
  if(low.length){const [s,d]=low.at(-1);add('shock','BP '+s+'/'+d+(s-d<=20&&s>90?', pulse pressure '+(s-d):'')+'.')}
  for(const m of q.matchAll(new RegExp('\\b'+bpName+'\\b'+gap+'(\\d{2,3})\\b(?! ?[\\/-] ?\\d| ?(?:%|kg|h\\b|hours?|jam|ml|years?|yo|min))','g')))if(+m[1]>=30&&+m[1]<=90&&!/\b(target|keep|usual|cuff)\b/.test(m[0]+q.slice(Math.max(0,m.index-12),m.index)))add('shock','Systolic '+m[1]+'.')
  if(re(q,'\\b'+bpName+'\\b[^,;]{0,20}\\b[5-8]0s\\b'))add('shock','Systolic below 90.')
  if(re(q,'\\b(?:no|absent|not palpable|tiada|cannot (?:feel|palpate)|unable to (?:feel|palpate))\\b(?:\\s+[a-z]+){0,2}\\s+(?:radials?|peripheral|pedal)\\b|\\b(?:radials?|peripheral|pedal)(?: pulses?)?(?: (?:is|are))? (?:absent|not (?:palpable|felt)|impalpable|tiada|hilang|gone)\\b'))add('shock','No peripheral pulse.')
  // Bleeding
  for(const x of values(q,'hb')){const g=(v,u)=>u==='g/l'||v>30?v/10:v,a=g(x.now,x.unit),b=x.was==null?null:g(x.was,x.wasUnit);if(b!=null&&b-a>=2&&a>0)add('bleed','Hb fell from '+x.was+' to '+x.now+'.');else if(x.now>0&&a<7&&!(x.now<2&&b==null))add('bleed','Hb '+x.now+(x.unit==='g/l'?' g/L is '+a.toFixed(1)+' g/dL':'')+'.')}
  if(!teach&&(re(q,'\\b(?:vomit\\w*|throwing up|threw up|bring\\w* up|muntah\\w*|spitting|cough\\w*|batuk|berak|passed|passing|pass)\\b(?:\\s+[a-z]+){0,3}\\s+(?:blood|bloody|darah|hitam|black|tarry|clots?)\\b(?! (?:pressure|sugar|test|gas))')||re(q,'\\b(?:tahi|najis|stools?|poo|faeces)\\b(?:\\s+(?:is|are|warna|jadi|very|dah))*\\s+(?:hitam|black|tarry|bloody|berdarah|merah)\\b')||has(q,'ha?ematemesis|m[ae]la?ena|melaena|ha?ematochezia|(?:pr|pv|gi|rectal) bleed\\w*|torrential|exsanguinat\\w*')||re(q,'\\bbleed\\w*\\s+(?:is |has )?(?:will not|not|tak|tak boleh|cannot be|cannot|never)\\s+(?:stop\\w*|berhenti|control\\w*)')))add('bleed','')
  // Glucose, potassium, acid
  for(const x of values(q,'sugar')){const mg=/mg/.test(x.unit),mm=/mmol/.test(x.unit),v=mg?x.now/18:x.now
   if(x.now>0&&(mg?x.now<70:v<4))add('sugar',mg?x.now+' mg/dL is about '+v.toFixed(1)+' mmol/L.':'Glucose '+x.now+(mm?'':' mmol/L')+(mm?' mmol/L':'')+'.')
   else if(!mg&&!mm&&x.now>=34&&x.now<70)add('sugar',x.now+' with no unit. In mg/dL this is dangerously low (about '+(x.now/18).toFixed(1)+' mmol/L). In mmol/L it is dangerously high. Check the unit first.')}
  if(re(q,'\\b(?:'+names.sugar+')\\b\\s*[:=]?\\s*(?:is |are |reads? |reading |shows? |showing |says? |saying |display\\w* |meter |machine |still |now |: ?)*(?:lo|low|too low|unrecordabl\\w*)\\b(?! ?(?:high|hi)\\b)')&&!teach)add('sugar','The meter reads low.')
  // Owner's limit, 25 Dec 2026: above 15 mmol/L (270 mg/dL). With no unit, 34 to 69 is unclear and is handled above; 70 or more can only be mg/dL.
  for(const x of values(q,'sugar')){const mg=/mg/.test(x.unit)||!x.unit&&x.now>=70,v=mg?x.now/18:x.now;if(v>15&&(mg||x.unit||x.now<34)&&x.now<1500)add('highsugar',mg?x.now+' mg/dL is about '+v.toFixed(1)+' mmol/L.':'Glucose '+x.now+' mmol/L.')}
  if(!teach&&!f.sugar&&re(q,'\\b(?:'+names.sugar+'|meter)\\b\\s*[:=]?\\s*(?:is |reads? |reading |shows? |showing |says? |display\\w* |machine |still |now |: ?)*(?:hi|high|too high|unrecordabl\\w* high)\\s*(?:$|[;,.])'))add('highsugar','The meter reads high.')
  // Owner's limit, 25 Dec 2026: sodium below 125. The European guideline calls this profound.
  for(const x of values(q,'na'))if(x.now>=90&&x.now<125)add('lowna','Sodium '+x.now+'.')
  const ecg=/\b(ecg|ekg|t ?-?waves?|tented|peaked|qrs|sine ?-?wave|arrhythmi\w*|brady\w*|vt|vf)\b/.test(q)&&!/\b(normal|no) (ecg|ekg)\b|\becg (?:is )?normal\b|\bno ecg changes?\b/.test(q)
  for(const x of values(q,'k'))if(x.now>=6.5&&x.now<=15||x.now>=6&&x.now<6.5&&ecg)add('potassium','Potassium '+x.now+'.')
  // Low potassium: below 2.5, below 3 with a rhythm or ECG problem, or not above 3.5 when insulin is the plan.
  const drive=/\b(insulin|actrapid|dka|hhs|ketoacidosis)\b/.test(q),rhythm=/\b(vt|vf|torsades\w*|arrhythmi\w*|ectopics?|bigemin\w*|u ?-?waves?|qtc?|ecg changes?|paralys\w*|palpitation\w*)\b/.test(q)
  for(const x of values(q,'k'))if(x.now>=.5&&(x.now<2.5||x.now<3&&rhythm||x.now<=3.5&&drive&&!/\blow (?:k|potassium) diet/.test(q)))add('lowk','Potassium '+x.now+'.')
  if(f.lowk&&/\b(vt|vf|torsades\w*)\b/.test(q))add('chest','')
  if(!teach&&/\bhyperkal\w*/.test(q)&&ecg)add('potassium','')
  for(const m of q.matchAll(/\b(?:abg|vbg|cbg|gas|blood gas)\b[^\d]{0,14}([67]\.\d{1,2})\b/g))if(+m[1]>=6.5&&+m[1]<=7.2)add('acid','pH '+m[1]+'.')
  for(const x of values(q,'ph'))if(x.now>=6.5&&x.now<=7.2)add('acid','pH '+x.now+'.')
  // Heart
  for(const x of values(q,'hr'))if(x.now>=131&&x.now<=300||x.now>=10&&x.now<=40)add('chest','Heart rate '+x.now+'.')
  if(!teach&&(has(q,'stemi|ventricular tachycardia|(?:run of|runs of|in|sustained|into|broad complex|polymorphic|pulseless|has|having|episode of) vt|(?:shows?|showing|monitor|ecg|rhythm)(?: is| now)? vt|vt (?:on|storm|now|arrest|rhythm|with)|complete heart block|third degree (?:heart )?block|chb|st[ -]elevations?|st(?: segment)?s? elevat\\w*|elevated st')||has(q,'chest pains?|sakit dada|dada sakit|chest tightness')))add('chest','')
  // Urine: read the volume and the hours, not only the words.
  const hoursIn=s=>{const h=[...s.matchAll(/(\d{1,3}) ?-?(?:h|hr|hrs|hours?|jam|hourly)\b/g)].map(m=>+m[1]),d=[...s.matchAll(/(?<!\bday )(?<!\bhari )\b(\d{1,2}) ?(?:days?|hari|d)\b/g)].map(m=>24*m[1]);return Math.max(0,...h,...d)}
  const clock=(a,p)=>+a%12+(/pm|petang|malam/.test(p)?12:0),span=/\b(?:since|from|sejak|dari) (\d{1,2})(?:[:.]\d\d)? ?(am|pm|pagi|petang|malam)\b(?:.{0,30}?\b(?:now|sekarang|skrg|skang)(?: is| it is| dah)? ?(\d{1,2})(?:[:.]\d\d)? ?(am|pm|pagi|petang|malam)\b)?/.exec(q)
  const sinceH=span?((span[3]?clock(span[3],span[4]):new Date().getHours())-clock(span[1],span[2])+24)%24:0
  for(const c of q.split(/[;]|,(?! ?(?:now|sekarang|skrg))/)){
   if(!/\b(?:urine|uo|u\/o|anuri\w*|kencing|pee|peed|voided)\b/.test(c)||/ml\/kg/.test(c))continue
   const h=Math.max(hoursIn(c),/\banuri|\b(?:since|sejak|from|dari)\b/.test(c)?sinceH:0),rate=/\b(\d+(?:\.\d+)?) ?ml ?\/ ?(?:h|hr|hour|jam)\b/.exec(c),vol=/\b(\d+(?:\.\d+)?) ?(?:ml|mls|cc)\b(?! ?\/)/.exec(c)
   const none=/\b(?:uo|u\/o|urine(?: output)?)\s*(?:is |was |of |: ?|= ?)?(?:0(?:\.0)?(?![.\d])|nil|none|tiada|zero)\b|\banuri\w*|\b(?:no|nil|zero|0|tiada|tak|belum|not)\b(?:\s+(?:passed|pass|passing|any|had|been|made|yet|dah))*\s+(?:urine|uo|u\/o|kencing|pee|peed|urinat\w*|voided)\b/.test(c)
   const per=rate?+rate[1]:vol&&h?+vol[1]/h:none?0:NaN
   if(h>=4&&per<20)add('urine',per===0?'No urine for '+h+' hours.':'About '+(+per.toFixed(1))+' mL an hour for '+h+' hours. That is below 0.5 mL/kg/h for anyone over 40 kg.')
  }
  const dry=re(q,'\\b(?:no|nil|zero|0|tiada|tak|belum|not|hasn not|has not|haven not|did not|didn not|never)\\b(?:\\s+(?:passed|pass|passing|any|ada|had|been|made|making|produced|yet|dah))*\\s+(?:urine|urinat\\w*|uo|u\\/o|peed|pee|kencing|voided|void)\\b|\\banuri\\w*|\\b(?:urine|catheter|cbd) bag (?:is |still )?(?:empty|dry|kosong)'),long=[...q.matchAll(/(\d{1,2}) ?-?(?:h|hr|hrs|hours?|jam)\b/g)].some(m=>+m[1]>=4)||/\b(?:semalaman|overnight|today|hari ini|langsung|seharian)\b/.test(q)||/\b(since|from|sejak|dari|all|whole|the entire|sepanjang)\b(?:\s+(?:this|last|the|early))*\s*(?:yesterday|morning|last night|night|day|midnight|noon|admission|semalam|pagi|malam|tengah ?hari|hari|petang|kelmarin)\b/.test(q)
  const last=/\blast (?:passed urine|urine|voided|void|peed|kencing|urinated)\b.{0,18}\b(?:yesterday|last night|semalam|this morning|(\d{1,2}) ?(?:h|hr|hrs|hours?|jam))\b/.exec(q)
  if(!f.urine&&(dry&&long||last&&(!last[1]||+last[1]>=4)))add('urine','')
  // Pregnancy: emergencies the dengue pages do not cover.
  const mum=expecting(q),highBP=P.filter(([s,d])=>s>d&&(s>=160||d>=110)&&s<=300).at(-1)
  if(!teach){
   if(mum&&highBP)add('mother','BP '+highBP[0]+'/'+highBP[1]+' in pregnancy or after delivery.')
   if(re(q,'\\b(?:cord prolapse|prolapsed cord|eclampsia|eclamptic|placental abruption|abruptio\\w*|uterine rupture|ruptured uterus|shoulder dystocia)\\b')&&!/\bpre ?-?eclampsia (?:screen|risk|prophylaxis)\b/.test(q)||mum&&(re(q,'\\b(?:fetal|foetal|fetus|foetus|baby|bayi)\\b(?:\\s+[a-z]+){0,2}\\s+(?:distress|brady\\w*|deceleration\\w*|demise|not moving|not move\\w*|stopped moving|tak gerak|tak bergerak|kurang gerak|less movement\\w*)\\b|\\b(?:no|reduced|less|absent|decreased|kurang)\\s+(?:fetal|foetal|baby|bayi)\\s+(?:movements?|heart\\w*|gerak\\w*)\\b|\\b(?:abnormal|pathological|suspicious) ctg\\b|\\bctg (?:is )?(?:abnormal|pathological|suspicious)\\b|\\b(?:leaking|broken|ruptured) (?:liquor|waters?|membranes?)\\b|\\bwaters? broke\\b|\\b(?:vaginal|pv) bleed\\w*|\\bbleeding pv\\b')||/\b(?:headache|epigastric|sakit kepala)\b/.test(q)&&/\b(?:visual|vision|flashing|pandangan kabur)\b/.test(q)))add('mother','')
  }
  if(!teach)meaning(q,f,add,mum)
  return f
 }
 // The same dangers in other words: a part of the body or an action, next to something wrong with it. No new limits: every number here is one already used above.
 // “Then and now” for Hb, whichever way round it is said: “14 last night now 10.5”, “was 13, today 9.8”, “10 today, 13.5 semalam”.
 const before='(?:last night|yesterday|semalam|earlier|before|previously|prev|was|tadi|baseline|on admission|masa masuk|initially|this morning|pagi tadi)',after_='(?:now|today|currently|latest|repeat|hari ini|sekarang|skrg|skang|this morning|pagi ini|just now)'
 function hbThenNow(q){
  const m=new RegExp('\\b(?:hb|hgb|ha?emoglobin)\\b([^\\d,;]{0,24})(\\d{1,2}(?:\\.\\d+)?)(?!\\.?\\d)(?! ?(?:kg|ml|hours?|h\\b|jam|days?|hari|units?|pints?|/))([^\\d;]{1,34})(\\d{1,2}(?:\\.\\d+)?)(?!\\.?\\d)(?! ?(?:kg|ml|hours?|h\\b|jam|days?|hari(?! ini)|units?|pints?|/|%|years?|months?))([^\\d;]{0,18})').exec(q)
  if(!m||/\b(?:year|month|tahun|bulan|target|aim|plt|platelets?|hct|pcv|bp|sbp|map|pp|hr|rr|pulse|crt|spo2|temp|day|hari ke|lactate|wbc|twc|inr|gcs|k|na|ph|kg|bed|give|need|transfuse)\b/.test(m[3])||/\b(?:years?|months?|tahun|bulan) (?:ago|lepas|lalu)\b/.test(m[5]))return null
  const a=+m[2],b=+m[4],old=x=>new RegExp('\\b'+before+'\\b').test(x),now=x=>new RegExp('\\b'+after_+'\\b').test(x)
  if(old(m[5])&&(now(m[1])||now(m[3]))||old(m[5])&&!old(m[1])&&!now(m[3]))return {was:b,now:a}
  if(/\b(?:was|from|dari|before|previously)[ :,]*$/.test(m[3])&&!old(m[1]))return {was:b,now:a}
  // Said in order, first to last. A range or a target goes up, so it is never read as a fall.
  return a>b||old(m[1])||old(m[3])||now(m[3])||now(m[5])?{was:a,now:b}:null
 }
 function meaning(q,f,add,mum){
  const kin='(?:family|relatives?|wife|husband|mother|father|son|daughter|parents?|keluarga|waris|nurses?|i am|we are|houseman|student)'
  // Consciousness: speech, knowing people and places, behaviour, sleep, one side of the body.
  if(!f.brain&&!new RegExp('\\b'+kin+'\\b(?: \\w+){0,2} (?:confus|mumbl|shout|not making)').test(q)&&(
   re(q,'\\b(?:talk\\w*|speak\\w*|speech|say(?:s|ing)?|mutter\\w*|mumbl\\w*|bercakap|cakap)\\b(?:\\s+[a-z]+){0,3}\\s+(?:nonsense|rubbish|gibberish|incoheren\\w*|irrelevant\\w*|jumbled|garbled|merapu|merepek|meracau|bukan ?-?bukan|to (?:himself|herself)|inappropriate\\w*)\\b')||
   re(q,'\\b(?:not|never|no longer|does not|doesn not) (?:making|make|makes) (?:any |much )?sense\\b|\\bincoheren\\w*|\\bmeracau\\b|\\bslurr?(?:ed|ing|s)?\\b|\\bpelat tiba\\b|\\b(?:disorient\\w*|hallucinat\\w*)\\b')||
   re(q,'\\b(?:cannot|could not|does not|doesn not|did not|didn not|no longer|not|tak|tak boleh|lupa|forgot|forgets)\\s+(?:able to |even )?(?:know|knows|recogni[sz]\\w*|remember|kenal|tahu|ingat|cam)\\b(?:\\s+[a-z]+){0,3}\\s*(?:where|who|what day|the day|the date|the year|own name|his name|her name|nama|family|wife|husband|son|daughter|mother|anak|isteri|suami|mak|orang|people|place|me)\\b')&&!/\bpatient\b.{0,12}\bdo not know\b|\bi do not know\b|\bnot know (?:what|which|when) to\b/.test(q)||
   re(q,'\\b(?:wrong|different|another) (?:name|person|place|year|date)\\b')&&re(q,'\\b(?:call\\w*|thinks?|says?|keeps?|gives?|gave|panggil)\\b')||
   re(q,'\\b(?:pull\\w*|cabut|tarik|rip\\w*)\\b(?:\\s+[a-z]+){0,3}\\s+(?:lines?|iv|tubes?|cannulas?|branula|drip|catheter|mask|ett)\\b')&&re(q,'\\b(?:shout\\w*|scream\\w*|aggressive\\w*|combative|jerit\\w*|agitat\\w*|mengamuk|climb\\w*|restless\\w*|fighting)\\b')||
   re(q,'\\b(?:only|just|hanya)\\s+(?:grunt\\w*|moan\\w*|groan\\w*|mengerang)\\b|\\b(?:sleep\\w*|tidur)\\s+(?:all day|whole day|all the time|the whole day|sepanjang (?:hari|masa)|je|saja|sahaja)\\b|\\basyik tidur\\b|\\bstar(?:es|ing) (?:blankly|into space|at (?:the )?(?:wall|ceiling))\\b')||
   re(q,'\\b(?:left|right|one|1|kiri|kanan|sebelah)\\s+(?:side|arm|leg|hand|half|upper limb|lower limb|badan|tangan|kaki|face)(?:\\s+[a-z]+){0,2}\\s+(?:weak\\w*|lemah|numb\\w*|paralys\\w*|not mov\\w*|droop\\w*|tak (?:boleh )?gerak)\\b|\\b(?:weak\\w*|lemah|numb\\w*|paralys\\w*)(?:\\s+(?:of|on|in|over|the|badan|his|her))*\\s+(?:left|right|one|kiri|kanan|sebelah)\\b|\\b(?:mouth|face|mulut|muka) (?:is )?(?:droop\\w*|crooked|senget|herot)\\b')||
   re(q,'\\b(?:talk\\w*|speak\\w*|shout\\w*|bercakap) (?:to|with|dengan) (?:people|someone|somebody|persons?|orang|the wall|dinding|himself|herself|nobody|sorang)\\b.{0,16}(?:not there|not here|not real|tiada|isn not there|himself|herself|nobody|wall|dinding|sorang)|\\b(?:see|sees|seeing|hear|hears|hearing|nampak|dengar)\\b(?:\\s+[a-z]+){0,2}\\s+(?:things?|voices?|insects|ghosts?|hantu|people)\\b(?:.{0,14}not there)?')||
   re(q,'\\b(?:thinks?|says?|insists?|believes?)\\b(?:\\s+(?:it|that|this|he|she|is|its|we|are|in|the|year|at))*\\s+(?:19\\d\\d|20[01]\\d|at home|in school|at work)\\b')||
   re(q,'\\b(?:aggressive|combative|violent|mengamuk|thrashing)\\b(?! (?:fluid\\w*|resus\\w*|treatment|hydration|management|bolus\\w*|therapy|diuresis|transfusion|monitoring))')&&!teachy(q)||
   re(q,'\\b(?:having|has|had|got|having had|another|started|in) (?:a |another )?(?:fits?|seizure|sawan)\\b')&&!/\bhad (?:a )?fits? (?:as|when|in|before|years?)|\bhistory\b|\bepilep\w*/.test(q)||
   re(q,'\\b(?:repeat\\w*|asks?|asking|ulang)\\b(?:\\s+[a-z]+){0,2}\\s+same\\s+(?:question|thing|words?|sentence|soalan)\\b|\\bcannot (?:move|lift|raise|feel) (?:(?:his|her|the) )?(?:left|right|one) (?:arm|leg|hand|side|limb)\\b')||
   re(q,'\\bclimb\\w*\\b(?:\\s+[a-z]+){0,2}\\s+(?:bed|katil|rails?)\\b|\\beyes?\\b(?:\\s+[a-z]+){0,2}\\s+(?:roll\\w*|deviat\\w*|upward)\\b|\\bmata (?:naik|juling|terbeliak)\\b')||
   re(q,'\\b(?:whole body|body|badan|limbs?|arms?|legs?)\\b(?:\\s+(?:is|are|both|started|keeps?|suddenly))*\\s+(?:shak\\w*|jerk\\w*|stiff\\w*|kejang)\\b')&&!/\b(?:chills?|rigors?|menggigil|cold|sejuk|fever)\b/.test(q)||
   re(q,'\\b(?:left|right|one|kiri|kanan|sebelah)\\s+(?:side|arm|leg|hand|half|limb|tangan|kaki)\\b(?:\\s+(?:suddenly|now|is|can|also))*\\s+(?:cannot|not|tak|tak boleh|unable to)\\s*(?:able to |boleh )?(?:move|lift|raise|gerak|angkat|moving)\\b')||
   re(q,'\\b(?:answer\\w*|repl\\w*|respond\\w*|jawab)\\b(?:\\s+[a-z]+){0,2}\\s+(?:wrong\\w*|inappropriate\\w*|irrelevant\\w*|salah|merapu|slow\\w*|off point)\\b(?! ?(?:test|kit))')||
   re(q,'\\b(?:severe|worst|thunderclap|sudden|teruk)\\s+(?:headache|sakit kepala)\\b|\\b(?:headache|sakit kepala) (?:is |very )?(?:severe|teruk|worst)\\b')&&re(q,'\\b(?:vomit\\w*|muntah\\w*)\\b')&&values(q,'plt').some(x=>x.now>0&&x.now<100)))add('brain','')
  // Bleeding.
  const h=hbThenNow(q);if(h&&!f.bleed&&h.was<=20&&h.now>=2&&h.was-h.now>=2)add('bleed','Hb fell from '+h.was+' to '+h.now+'.')
  if(!f.bleed&&(re(q,'\\b(?:bleed\\w*|epistaxis|berdarah)\\b.{0,24}\\b(?:cannot stop|not stop\\w*|will not stop|does not stop|tak berhenti|tak stop|non ?-?stop|continuous\\w*|persist\\w*|for (?:an|one|1|2|two|\\d+) hours?|(?:one|1|2|two|\\d+) hours? already|despite (?:pack\\w*|pressure))\\b')&&!/\bnot bleed/.test(q)||
   re(q,'\\b(?:blood|darah)\\b(?:\\s+[a-z]+){0,3}\\s+(?:from|dari|in|dalam|out of|via)(?:\\s+(?:the|his|her))?\\s+(?:ngt?|ryles?|tube|ett|drain|mouth|mulut|ear|telinga|rectum|anus|vagina|suction)\\b')&&!/\b(?:no|tiada|without) (?:[a-z]+ ){0,2}(?:blood|darah)\b/.test(q)||
   re(q,'\\b(?:black|dark|hitam|tarry)\\b(?:\\s+[a-z]+){0,2}\\s+(?:stools?|motions?|bo|najis|berak|tahi)\\b')&&!/\b(?:iron|ferrous|hematinic\w*|no|not|tiada)\b/.test(q)))add('bleed','')
  const source='(?:ngt?|ryles?(?: tube)?|gastric|tube|aspirates?|aspirated|vomit\\w*|muntah\\w*)'
  if(!f.bleed&&(re(q,'\\bmaroon\\b(?:\\s+[a-z]+){0,2}\\s*(?:stools?|motions?|pr\\b)|\\b(?:stools?|motions?|najis)\\b(?:\\s+[a-z]+){0,2}\\s+maroon\\b')||
   re(q,'\\b'+source+'\\b(?:\\s+[a-z]+){0,3}\\s+(?:coffee|kopi|maroon|blood\\w*|darah|altered blood)\\b(?! (?:test|gas|sugar|pressure|result))')&&!/\b(?:no|not|without|tiada|tak) (?:[a-z]+ ){0,2}(?:blood\w*|coffee|darah)/.test(q)||
   re(q,'\\b(?:blood|darah|bleed\\w*)\\b(?:\\s+[a-z]+){0,2}\\s+(?:soak\\w*|pouring|gushing|spurting|dripping|oozing (?:non|continuous\\w*)|tembus|mencurah)\\b|\\bsoak\\w* (?:through|with blood)\\b')||
   re(q,'\\b(?:blood )?clots?\\b(?:\\s+[a-z]+){0,3}\\s+(?:vagina\\w*|pv|per vagina)\\b|\\b(?:vagina\\w*|pv|passing|passed)\\b(?:\\s+[a-z]+){0,2}\\s+(?:blood )?clots?\\b')||
   re(q,'\\b(?:hb|ha?emoglobin)\\b(?:\\s+(?:is|also|now|dah|keeps?|still))*\\s+(?:fall\\w*|drop\\w*|down|turun|going down)\\b')&&re(q,'\\b(?:belly|abdom\\w*|tummy|perut|flank|bruis\\w*|haematoma|hematoma|thigh|groin|back pain|distend\\w*|pale|pucat|dizzy|giddy)\\b')||
   /\bblood loss\D{0,12}(\d+(?:\.\d+)?) ?(l|litres?|liters?|ml|cc)\b/.test(q)&&(m=>/^l/.test(m[2])?+m[1]>=.5:+m[1]>=500)(/\bblood loss\D{0,12}(\d+(?:\.\d+)?) ?(l|litres?|liters?|ml|cc)\b/.exec(q))))add('bleed','')
  // Circulation.
  if(!f.shock&&(re(q,'\\b(?:cold|cool|sejuk|icy|clammy)\\b(?:\\s+[a-z]+){0,1}\\s+(?:legs?|arms?|toes?|fingers?|knees?|feet|hands?|limbs?|kaki|tangan|jari)\\b|\\b(?:legs?|arms?|toes?|fingers?|knees?|kaki|tangan|jari)(?:\\s+(?:is|are|feels?|very|dah|getting|so|both|still))*\\s+(?:cold|cool|sejuk|icy|clammy)\\b')&&!/\b(?:not|no longer|no|tak|tidak) (?:cold|cool|sejuk|icy|clammy)\b/.test(q)||
   re(q,'\\b(?:nadi|pulse|radial)\\b(?:\\s+(?:is|laju|rapid|fast|and|dan|tapi|but|very|dah|\\d{2,3}))*\\s+(?:lemah|weak|halus|thready|feeble|faint)\\b')))add('shock','')
  // “BP dropped” already raises the alarm. So does the same fall given as numbers, when it is 40 or more.
  const d=new RegExp('\\b'+bpName+'\\b(?:\\s+(?:was|is|dropped|fell|down|went|dari|from|semalam|yesterday|earlier|just now))*\\s+(\\d{2,3})(?:\\s+(?:to|now|ke|jadi|then|today|dropped|down|it is|is|and))+\\s+(\\d{2,3})\\b(?! ?(?:\\/|kg|ml|min|h\\b|hours?))').exec(q);if(d&&!f.shock&&+d[1]<=250&&+d[2]>=30&&d[1]-d[2]>=40&&+d[2]<110)add('shock','Systolic fell from '+d[1]+' to '+d[2]+'.')
  if(!f.shock&&re(q,'\\b(?:lost|losing|lose)\\b(?:\\s+(?:the|his|her))?\\s+(?:radials?|peripheral|pedal)\\b'))add('shock','No peripheral pulse.')
  // Breathing.
  for(const m of q.matchAll(/\b(?:breath\w*|respirations?|nafas)\b[^\d,;]{0,12}(\d{2}) ?(?:\/|per|a|x|times)? ?(?:min\w*|minit)\b/g))if(!f.breath&&+m[1]>=30&&+m[1]<=90)add('breath','Breathing rate '+m[1]+'.')
  const o2=/\b(?:oxygen|o2)\b[^\d,;]{0,26}(\d{1,2}) ?(?:l|litres?|liters?)?\b (?:to|ke) (\d{1,2}) ?(?:l|litres?|liters?|lpm)\b/.exec(q);if(o2&&!f.breath&&+o2[2]>=10&&+o2[2]>+o2[1])add('breath','')
  if(!f.breath&&(re(q,'\\bpink(?:ish)? (?:froth\\w*|foam\\w*|sputum)|\\bfroth\\w* (?:pink|sputum|secretion\\w*)')||re(q,'\\b(?:needs?|needing|requir\\w*|started|put|escalat\\w*|now|on)\\b(?:\\s+(?:on|to|a|the|him|her))*\\s+(?:nrbm|nrb|nrm|non ?-?rebreath\\w*|reservoir mask|high flow mask|hfm)\\b')||
   re(q,'\\b(?:breathing|nafas|breath|respiration)\\b(?:\\s+(?:is|getting|becoming|more|and more|makin|much|a lot|dah))*\\s+(?:harder|worse\\w*|difficult|labou?red|heavy|heavier|teruk|susah|faster and faster)\\b')||re(q,'\\b(?:say|says|speak\\w*|talk\\w*|manage|cakap)\\b(?:\\s+(?:only|just|in|a|few))*\\s+(?:one|two|three|single|couple of|1|2|3|few)\\s+(?:words?|perkataan)\\b')||
   re(q,'\\b(?:neck|accessory|shoulder|stomach|tummy) muscles?\\b')&&re(q,'\\b(?:breath\\w*|nafas|using|use)\\b')||
   re(q,'\\b(?:10|12|15) ?(?:l|litres?|liters?|lpm|l\\/min)\\b(?:\\s+(?:of|via|on|per|min\\w*))*\\s*(?:o2|oxygen|mask|nrbm|hfm|reservoir)\\b')))add('breath','')
  // Urine, said the other way round.
  if(!f.urine&&re(q,'\\b(?:kencing|urine|pee)\\b(?:\\s+[a-z]+){0,2}\\s*\\b(?:tak|not|tiada|no)\\b(?:\\s+[a-z]+){0,1}\\s*(?:keluar|coming|come|out|ada|passed)\\b')&&([...q.matchAll(/(\d{1,2}) ?-?(?:h|hr|hrs|hours?|jam)\b/g)].some(m=>+m[1]>=4)||/\b(?:semalam|malam tadi|last night|overnight|yesterday)\b/.test(q)))add('urine','')
  // A baby of 20 weeks or more that is not moving is an obstetric emergency, not a child.
  if(late(q))add('mother','')
 }
 const teachy=q=>general(q)
 const late=q=>/\b(?:baby|bayi|fetus|fetal|foetal)\b(?:\s+[a-z]+){0,2}\s+(?:not mov\w*|not kick\w*|stopped mov\w*|tak (?:ber)?gerak|kurang gerak|mov\w* less|less mov\w*)\b|\b(?:reduced|less|decreased|no|kurang) (?:fetal|foetal|baby|bayi) (?:mov\w*|kick\w*|gerak\w*)|\bnot feel\w* (?:the )?baby\b/.test(q)&&/\b(?:2\d|3\d|4[0-2]) ?(?:\/40|weeks?|wks?|minggu|w)\b/.test(q)
 // Readings that cannot be right. Only plain impossibilities, so a rare but real value is never waved away.
 function odd(q){
  const o=[],t=(key,name,lo,hi,say)=>{for(const x of values(q,key))if(x.now<lo||x.now>hi)o.push([name,x.now,say])}
  t('spo2','SpO₂',0,100);t('ph','pH',6.5,8);t('gcs','GCS',3,15,'GCS runs from 3 to 15.');t('hct','HCT',0,80);t('plt','Platelets',0,1e7);t('hb','Hb',0,250);t('sugar','Glucose',0,1500);t('k','Potassium',.5,15);t('na','Sodium',0,250);t('temp','Temperature',20,45);t('hr','Heart rate',0,350)
  for(const [s,d,,named] of pressures(q))if(named&&s<=d&&s>=30)o.push(['BP',s+'/'+d,'The first number should be higher.'])
  return o
 }
 // What each finding means, what to do first, where to go. No doses.
 const cards={
  breath:{name:'Breathing',title:'Breathing is in danger',act:'Call for help. Give oxygen and check airway, breathing effort and circulation.',to:['rapid','resp','shock']},
  shock:{name:'Circulation',title:'This could be shock',act:'Assess perfusion and treat shock now. Do not wait to work out the phase. No better after fluid? Consider blood transfusion.',to:['shock']},
  bleed:{name:'Bleeding',title:'This could be major bleeding',act:'Assess now, crossmatch and find the source. Do not wait for HCT to fall.',to:['bleed','rapid','shock']},
  brain:{name:'Consciousness',title:'Altered consciousness is an emergency',act:'Check airway, breathing, glucose, pupils and perfusion now. With low platelets, think of brain bleeding.',to:['rapid','neuro','bleed','shock']},
  sugar:{name:'Low glucose',title:'Low glucose needs treatment now',act:'Do not give insulin. Treat it now and repeat the reading. Check airway, GCS and liver function.',to:['=Dextrose','rapid','neuro'],src:'Limits: ADA, below 70 mg/dL (3.9 mmol/L)'},
  potassium:{name:'High potassium',title:'Dangerous potassium',act:'Start continuous ECG monitoring and treat now by your local protocol. A normal ECG does not make it safe. Call senior help and ICU.',to:['=Calcium gluconate','rapid','kdigo'],src:'Limits: UK Kidney Association, 6.5 or above, or ECG changes'},
  lowk:{name:'Low potassium',title:'Dangerously low potassium',act:'Start continuous ECG monitoring and call senior help and ICU. Check magnesium. Replace potassium now by your local protocol, never as an IV push. Do not start insulin until potassium is above 3.5 mmol/L.',to:['=Potassium chloride','rapid','metabolic','cardiac'],src:'Limits: NHS Specialist Pharmacy Service, below 2.5 mmol/L. Insulin: 2024 ADA/EASD consensus'},
  lowna:{name:'Low sodium',title:'Very low sodium',act:'Check GCS and look for seizures now, and call senior help or ICU. Repeat the sample. Stop hypotonic fluid. With drowsiness, seizures or coma it needs urgent specialist treatment. Do not correct it fast: a rise of more than 10 mmol/L in 24 hours can injure the brain.',to:['rapid','neuro','metabolic'],src:'Limit: set by the app owner, below 125 mmol/L. Correction: European hyponatraemia guideline 2014. Not from the dengue CPG'},
  highsugar:{name:'High glucose',title:'High glucose: look for DKA or HHS now',act:'Check ketones, blood gas and potassium, and assess perfusion now. High glucose makes urine look good while the patient is dry. Check potassium before insulin: no insulin until it is above 3.5 mmol/L.',to:['rapid','metabolic','others','shock'],src:'Limit: set by the app owner, above 15 mmol/L. Dengue with DKA or HHS: CPG pp. 75–76'},
  mother:{name:'Pregnancy',title:'Call the obstetric team now',act:'Call obstetrics and senior help now. Check the mother first: airway, breathing, BP and perfusion. A BP of 160/110 or more needs urgent treatment, as soon as possible within 30–60 minutes. This app has no obstetric emergency guide.',to:['rapid','preg'],src:'BP limit: ACOG Committee Opinion 767. Not from the dengue CPG'},
  acid:{name:'Severe acidosis',title:'Severe acidosis',act:'Call ICU. Check perfusion, hidden bleeding, glucose and ketones, breathing, liver and kidneys now.',to:['rapid','shock','bleed','metabolic'],src:'Limit: CPG p. 54, pH 7.20 or below'},
  chest:{name:'Heart',title:'This could be a heart emergency',act:'Start cardiac monitoring, get a 12-lead ECG and call senior help now. Dengue myocarditis can also look like this. Blood thinners need a senior decision: they raise bleeding risk.',to:['rapid','cardiac','heart','shock'],src:'Heart rate limits: NEWS2, 40 or below, 131 or above'},
  urine:{name:'Little or no urine',title:'Little or no urine needs assessment now',act:'Check perfusion now, then the bladder or catheter. No urine for 4–6 hours is a warning sign.',to:['rapid','shock','urine','kdigo'],src:'CPG p. 10'}}
 const order=['breath','shock','bleed','brain','mother','sugar','potassium','lowk','lowna','highsugar','acid','chest','urine']
 function hold(q,f){
  const o=[]
  if(f.sugar&&/\b(insulin|actrapid|glic\w*|gliben\w*|sulph?onylurea|glucose lowering)\b/.test(q))o.push('Stop insulin and glucose-lowering tablets.')
  if(f.lowk&&/\b(insulin|actrapid|dka|hhs|ketoacidosis)\b/.test(q))o.push('Do not start insulin yet. Replace potassium first, until it is above 3.5 mmol/L.')
  if(f.lowk&&/\b(furosemide|frusemide|lasix|diuretic\w*|thiazide\w*|salbutamol)\b/.test(q))o.push('Diuretics and salbutamol lower potassium further.')
  if((f.shock||f.bleed)&&/\b(furosemide|frusemide|lasix|diuretic\w*|amlodipine|antihypertensive\w*|beta ?-?blocker\w*|bisoprolol|metoprolol|atenolol|perindopril|enalapril|losartan|telmisartan|ace ?i?|arb|nifedipine|gtn|labetalol)\b/.test(q))o.push('Hold diuretics and blood pressure medicines while perfusion is poor.')
  if(f.bleed&&/\b(warfarin|heparin|clexane|enoxaparin|fondaparinux|doac|noac|rivaroxaban|apixaban|dabigatran|aspirin|clopidogrel|plavix|ticagrelor|nsaids?|ibuprofen|diclofenac)\b/.test(q))o.push('Hold blood thinners and NSAIDs, and discuss reversal with a senior now.')
  if(wet.test(q)&&(f.breath||f.shock)&&/\b(bolus\w*|fluids?|drip|saline|hartmann\w*|crystalloid|\d ?l\b)\b/.test(q))o.push('Do not give another bolus until heart and lungs are checked.')
  return o
 }
 // A change of patient, by words or by a different bed.
 const change=/\b(?:(?:this is |now |its |it is |it's |for )?(?:a |an |the |my )?(?:different|another|other|next|new|second) (?:patients?|pts?|case|person)|(?:patients?|pts?|pesakit|kes) (?:lain|baru|seterusnya|kedua)|(?:next|new|another|different) bed|bed (?:lain|sebelah)|(?:tukar|ganti|change|changed|switch\w*)(?: to)?(?: a| the)? (?:patients?|pts?|pesakit))\b(?: (?:now|pula|please|is|a|an))*/
 const bed=q=>(/\b(?:bed|katil) ?(?:no\.? ?)?(\d{1,3}[a-z]?)\b/.exec(q)||[])[1]
 function patient(raw,lastBed){
  const q=light(raw).toLowerCase(),m=change.exec(q),b=bed(q),moved=!!b&&lastBed!==undefined&&b!==lastBed
  const about=/\b(?:how|when|what|admit|monitor|manage)\b.{0,20}\bnew (?:patient|case)\b/.test(q)
  if(!(m&&!about)&&!moved)return {fresh:false,bed:b,rest:raw}
  const rest=(m&&!about?q.replace(change,' '):q).replace(/\b(?:bed|katil) ?(?:no\.? ?)?\d{1,3}[a-z]?\b/,' ').replace(/^[\s,.:;?!-]+|[\s,.:;!-]+$/g,'').replace(/\s+/g,' ')
  return {fresh:true,bed:b,rest:rest.replace(/^(?:is|now|ok|okay|this|a|for|with|then|pula)\s+/,'')}
 }
 // How far treatment has gone, from the doctor's own words. Only fluid that is said to be given counts. null: not said.
 function stage(raw){
  const q=canon(raw),B='(?:fluid |crystalloid |colloid |saline |hartmann\\w* )?(?:bolus\\w*|crystalloids?|colloids?|resus\\w*)',done='(?:given|done|completed?|finished|in|over|habis|siap|dah bagi|received|running)',did='(?:after|post|despite|s/p|given|gave|had|received|completed|finished|got|dah(?: bagi| dapat)?|lepas|selepas|following|walaupun)'
  if(/\b(?:no|not|without any|belum) (?:fluid|bolus|fluids|bolus\w*|resus\w*)(?: yet| given| so far)?\b|\bbefore (?:the |any )?(?:first )?bolus\b|\bbolus not (?:yet )?(?:given|started)\b/.test(q))return {n:0}
  const said=w=>re(q,'\\b'+did+'(?:\\s+(?:the|a|dah|bagi|his|her|already))*\\s+'+w+'\\s+'+B)||re(q,'\\b'+w+'\\s+'+B+'(?:\\s+(?:is|was|were|already|dah|has been|have been|just))*\\s+'+done+'\\b'),kg=[...q.matchAll(/(\d{2,3}) ?ml\/kg\b(?! ?\/)/g)].map(m=>+m[1])
  const many=re(q,'\\b'+did+'\\b[^,;]{0,14}\\b(?:3|4|5|three|four|third|3rd|multiple|several|tiga)\\s+'+B)||said('(?:3|4|5|three|four|third|3rd|multiple|several|tiga)'),two=many||said('(?:2|two|both|second|2nd|dua|kedua)')||re(q,'\\b(?:persistent|refractory|recurrent|resistant) shock\\b')||new RegExp(did).test(q)&&Math.max(0,...kg)>=40
  if(two)return {n:many?3:2}
  if(said('(?:1|one|a|the|first|1st|satu|pertama|initial)')||re(q,'\\b'+did+'\\s+bolus\\b')||new RegExp(did).test(q)&&Math.max(0,...kg)>=10&&/\bbolus/.test(q))return {n:1}
  return null
 }
 // Lungs already wet, or bleeding named: both change what comes after a bolus.
 const wetLungs=raw=>{const q=canon(raw);return wet.test(q)&&!/\b(?:no|without|tiada) (?:[a-z]+ ){0,2}(?:overload|oedema|edema|effusions?|crackles|creps|congestion)\b/.test(q)}
 function read(raw){
  const q=others(settled(canon(raw)))
  if(arrest(q))return {q,kind:'arrest',finds:[],odd:[]}
  if(child(expecting(q)||late(q)?q.replace(/\b(?:baby|bayi|fetus|foetus)\b/g,' fetal '):q))return {q,kind:'child',finds:[],odd:[]}
  const f=signs(q),finds=order.filter(k=>f[k]).map(k=>({id:k,why:f[k].filter(Boolean)[0]||''}))
  const S=values(q,'sugar'),H=values(q,'hb');return {q,hbOk:H.length>0&&!f.bleed&&H.every(x=>x.was!=null&&(x.now>30?x.now/10:x.now)>=7),sugarOk:S.length>0&&!f.sugar&&S.every(x=>x.now>=4),sedated:sedated(q)&&!f.brain,mum:expecting(q)||late(q),kind:finds.length?f.shock?'shock':'rapid':'',finds,odd:odd(q),stop:hold(q,f)}
 }
 // Does this read like a question about someone in front of the doctor?
 const bedside=raw=>/\d|\b(patient|pt|he|she|him|her|his|my|bed|pesakit|dia|katil|now|today|sudden\w*|help|tolong|cepat|urgent|emergency|teruk|worse|bad)\b/.test(canon(raw))
 return {past,settled,expecting,stage,wetLungs,light,canon,values,read,cards,order,patient,hold,bedside,general}
})()
if(typeof module!=='undefined')module.exports=cikDanger
