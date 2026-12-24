// Cik Aedes, first layer: is anyone in danger? Runs before any topic is matched. Rules only: no AI, no network, nothing stored.
// 1 clean the text  2 read each measurement as value, unit and direction  3 recognise danger signs by meaning
// 4 list every emergency found  5 name treatments to hold. Limits and sources: V0.10.2-DANGER.md.
const cikDanger=(()=>{
 // Width, subscripts, dashes, quotes and arrows. Safe for every kind of question.
 const light=raw=>String(raw).normalize('NFKC').replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g,'').replace(/[‐‑‒–—―−]/g,'-').replace(/[’‘`´]/g,"'").replace(/[“”]/g,'"').replace(/→|⇒|➔|➜|->|=>/g,' to ').replace(/[⁄∕]/g,'/').replace(/×/g,'x').replace(/≥/g,'>=').replace(/≤/g,'<=')
  .replace(/\b(bp|b\/p|b\.p\.?|sbp|blood pressure|tekanan darah)([^\d]{0,12})(\d{2,3}) ?- ?(\d{2,3})\b/gi,(m,n,g,s,d)=>s-d>=8?n+g+s+'/'+d:m).replace(/\bpr(?=\s?[:=]?\s?\d{2,3}\b(?! ?(?:ms|msec|x|times)))/gi,'HR')
 // "Asthma since 5 years old" is not a five-year-old patient.
 const past=s=>s.replace(/\b(?:since|sejak|diagnosed at|from) (?:age |the age of |umur )?\d{1,2} ?(?:y ?\/? ?o|yo|yrs?|years?|tahun|thn)(?: old)?\b/gi,' since long ago ')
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
 const names={spo2:'spo2|(?:oxygen|o2) (?:level|reading)',rr:'rr|resp(?:iratory)? rate|breathing rate|respirations?|kadar (?:per)?nafas\\w*',hr:'hr|brady\\w*|tachycardi\\w*|heart rate|pulse rate|pulse(?! ?pressure)|nadi',gcs:'gcs',temp:'temp|temperature|suhu',sugar:'glucose|gluc|dxt|dextrosti\\w*|gula(?: darah)?|(?:blood )?sugar|bsl|bgl|rbs|fbs|cbs|cbg|reflo\\w*|hypo',k:'k\\+?|hyper ?-?k(?:al\\w*)?|potassium|kalium',ph:'(?<!(?:urine|gastric|pleural) )ph',hb:'hb|hgb|ha?emoglobin',hct:'hct|pcv|ha?ematocrit|hematokrit|hmt',plt:'plts?|platelets?|platlets?|plat|trombosit|tc'}
 // → [{now, was, unit}] for every place the name appears. Direction words decide which number is the present one.
 function values(q,key){
  const re=new RegExp('(?:^|[\\s,;(])(?:'+names[key]+')(?=[\\s:=<>~-]|$)'+gap+num+'\\s*(mg ?/? ?dl|mg%|mmol(?:/l)?|g ?/ ?l|g ?/ ?dl|%)?((?:\\s*(?:\\.{2,}|to|then|now|jadi|ke|,|-|/)\\s*(?:is |it is |now |dah )?\\d+(?:\\.\\d+)?(?![\\d.]*\\s*(?:h|hr|hrs|hours?|jam|ml|kg|l|litres?|days?|hari|years?|yo)\\b))*)(\\s*(?:\\(?\\s*(?:from|was|dari|previously|prev|before))\\s*(\\d+(?:\\.\\d+)?))?','g'),out=[]
  for(const m of q.matchAll(re)){
   const before=q.slice(Math.max(0,m.index-14),m.index+1);if(/\b(target|aim|aiming|keep|maintain|goal|usual|baseline|previous|old)\b[^,;]*$/.test(before)||/\b(target|goal|usual|baseline)\b/.test(m[0]))continue
   const chain=(m[3].match(/\d+(?:\.\d+)?/g)||[]).map(Number),first=+m[1]
   // "GCS 10/15" and "7.2/40/60" are one reading with its scale or partners, not a trend.
   const trend=!/^\s*[\/,]/.test(m[3])||key==='sugar'&&/to|now|jadi/.test(m[3])
   const now=chain.length&&trend?chain.at(-1):first,was=m[5]?+m[5]:chain.length&&trend?first:null
   out.push({now,was,unit:(m[2]||'').replace(/\s/g,''),text:m[0]})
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
  if(re(q,'\\b(?:cardiac arrest|cardiorespiratory arrest|arrested|arresting|pulseless|asystole|asystolic|flat ?line\\w*|cpr|(?:chest |started |starting |doing |on |during )compressions?|no output|rosc|jantung (?:dah )?(?:berhenti|terhenti|stop)|heart (?:has |just )?stopped|no cardiac output|no heart ?beat)\\b')&&!/\b(?:no|not|never|tak|tiada|without) (?:in |a |had |history of )?(?:cardiac arrest|arrested|arresting|cpr|pulseless|asystole)\b/.test(q))return true
  if(re(q,'\\b(?:not breathing|stopped breathing|no breathing|no respirat\\w* effort|tak bernafas|tak nafas|henti nafas|(?:berhenti|stop) (?:ber)?nafas|tiada (?:ber|per)?nafas\\w*|apno?eic)\\b(?! (?:well|properly|fast|comfortabl\\w*|laju|elok|dengan|selesa|difficult\\w*))')&&!/\btiada (?:sesak|masalah)\b/.test(q))return true
  const central='(?:carotids?|karotid|femorals?|central(?:ly)?|neck pulse|nadi leher)',gone='(?:absent|not (?:palpable|felt|present|detectable|there)|impalpable|tiada|hilang|gone|lost|negative|tak (?:rasa|boleh rasa|jumpa))'
  if(re(q,'\\b(?:no|absent|tiada|without|lost|impalpable|tak (?:boleh )?rasa|(?:cannot|could not|couldn not|unable to|not able to) (?:feel|palpate|find|detect|get))\\b(?:\\s+[a-z]+){0,3}\\s+'+central+'\\b')||re(q,'\\b'+central+'\\b(?:\\s+(?:pulses?|nadi))?(?:\\s+(?:is|are|was))?\\s+'+gone+'\\b')||re(q,'\\b(?:pulses?|nadi)\\b(?:\\s+[a-z]+){0,3}\\s+'+central+'\\b')&&re(q,gone))return true
  return !/\b(radial|peripher\w*|pedal|dorsalis|foot|leg|arm|wrist|kaki|tangan|brachial|popliteal)\b/.test(q)&&re(q,'\\b(?:no pulse|no palpable pulse|absent pulse|tiada nadi|nadi (?:dah )?(?:tiada|hilang)|pulse (?:is )?(?:absent|gone|lost)|without (?:a )?pulse)\\b(?! ?(?:pressure|deficit|oximet\\w*))')
 }
 const ageOf=q=>{const t=q.replace(/\b(?:since|at|from|when (?:he|she|i) was|sejak)(?: age| the age of| umur)?\s+\d{1,2} ?(?:y ?\/? ?o|yo|yrs?|years?|y|thn|tahun)?(?: old)?\b/g,' ').replace(/\b(?:for|since|past|last|x|x\/12|smok\w*|dm|hpt|htn|ckd|diabet\w*|hypertens\w*)\s+(?:the (?:past|last) )?\d{1,2} ?(?:y|yrs?|years?|tahun|thn)\b/g,' ').replace(/\b\d{1,2} ?(?:y|yrs?|years?|tahun|thn) (?:ago|lepas|lalu|history|duration|back)\b/g,' ')
  return [...[...t.matchAll(/\b(\d{1,2}) ?-? ?(?:y ?\/? ?o|yo|yrs?|years?|y|thn|tahun)\b\.?(?! ?(?:ago|history))/g)].map(m=>+m[1]),...[...t.matchAll(/\b(?:aged?|umur|berumur|usia|(?:son|daughter|boy|girl|brother|sister|anak|child|kid)(?: is| dah)?)\s*:?\s*(\d{1,2})\b(?! ?(?:%|mg|mmol|bulan|months?))/g)].map(m=>+m[1])]}
 const child=q=>ageOf(q).some(x=>x<18)||/\b(\d{1,2}) ?-?(?:months?|mths?|bulan|weeks?|minggu)[ -](?:old|baby|infant|boy|girl)\b|\b(?:adolescent|teenager|remaja|schoolboy|schoolgirl|toddler|infant|neonate|newborn|bayi|budak|kanak)\b/.test(q)&&!ageOf(q).some(x=>x>=18)

 const wake='(?:wake|wakes|woke|woken|waking|wakeable|awaken\\w*|rous(?:e|es|ed|able|ing)|arous(?:e|es|ed|able|ing)|open(?:s|ing)? (?:\\w+ )?eyes?|eyes? open(?:ing)?|sedar|bangun|kejut\\w*|jaga|buka mata|awake|alert|orient\\w*|answer\\w*|jawab|menjawab|sedarkan|buka|talk(?:s|ing)?|obey\\w*|follow\\w* commands?)'
 const wet=/\b(overload\w*|oedema|edema|effusions?|b ?-?lines?|crackles|creps|crepitations?|crepts|congest\w*|basah|wet lungs?|lungs? (?:\w+ )?wet|puffy|bengkak)\b/
 function signs(q){
  const f={},add=(id,why)=>{(f[id]??=[]).push(why)},teach=general(q)
  // Breathing
  for(const x of values(q,'spo2'))if(x.now>=0&&x.now<=94)add('breath','SpO₂ '+x.now+'%.'+(x.now<70?' If the trace is poor, recheck the probe while you assess.':''))
  for(const m of q.matchAll(/(?<![\d.\/-])(\d{2}) ?%? ?(?:on |at )?(?:room air|ra\b|nrbm|nrb|hfm|hfnc|nasal prongs?|np\b|face ?mask|vm\b|venturi|1[05] ?l\b)/g))if(/%/.test(m[0])&&+m[1]>=50&&+m[1]<=94&&!/\bfio2[^,;]*$/.test(q.slice(0,m.index)))add('breath','SpO₂ '+m[1]+'%.')
  for(const x of values(q,'rr'))if(x.now>=30&&x.now<=90)add('breath','Breathing rate '+x.now+'.');else if(x.now>=1&&x.now<=8)add('breath','Breathing rate only '+x.now+'.')
  if(!teach&&(re(q,'\\bspo2\\b(?:\\s+(?:is|are|keeps?|still|getting|now|dah|makin))*\\s+(?:falling|dropping|low|poor|turun|jatuh|worse\\w*|going down|terrible|unrecordable)\\b')||re(q,'\\b(?:cannot|unable to|not able to|tak boleh|too breathless to|hardly|barely)\\s+(?:complete|finish|speak|talk|cakap|habiskan)\\b')||re(q,'\\b(?:cannot|could not|couldn not|unable to|not able to|tak boleh|hardly|barely|can hardly|can barely|hard to|difficult to|difficulty|susah(?: nak)?|struggling to|struggling with|trouble)\\s+(?:to |in |with )?(?:breath\\w*|breathe|(?:ber)?nafas|tarik nafas)\\b')&&!/\b(?:no|tiada|without|denies) (?:difficulty|trouble|susah|problem)/.test(q)||has(q,'struggling (?:for air|to breathe)|fighting for breath|gasping|air hunger|silent chest|semput|sesak(?: nafas| dada)?|tercungap\\w*|termengah\\w*|mengah|lemas|cyanos\\w*|cyanotic|blue lips|lips (?:are |is |going |turning )?blue|bibir (?:\\w+ )?biru|turning blue|(?:is|are|looks?|going|gone) blue|(?:muka|badan|kuku) biru|(?:breathing|nafas) (?:is )?(?:(?:very|so|too|quite) )?(?:fast|rapid\\w*|shallow\\w*|laju|pendek|laboured|labored|heav\\w*)|choking|stridor|low spo2')||re(q,'\\bnot breathing (?:well|properly|comfortabl\\w*)\\b')))add('breath','')
  // Consciousness
  for(const x of values(q,'gcs'))if(x.now>=3&&x.now<15)add('brain','GCS '+x.now+'.')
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
  for(const x of values(q,'hb')){const g=v=>v>30?v/10:v,a=g(x.now),b=x.was==null?null:g(x.was);if(b!=null&&b-a>=2&&a>0)add('bleed','Hb fell from '+x.was+' to '+x.now+'.');else if(x.now>0&&a<7&&!(x.now<2&&b==null))add('bleed','Hb '+x.now+'.')}
  if(!teach&&(re(q,'\\b(?:vomit\\w*|throwing up|threw up|bring\\w* up|muntah\\w*|spitting|cough\\w*|batuk|berak|passed|passing|pass)\\b(?:\\s+[a-z]+){0,3}\\s+(?:blood|bloody|darah|hitam|black|tarry|clots?)\\b(?! (?:pressure|sugar|test|gas))')||re(q,'\\b(?:tahi|najis|stools?|poo|faeces)\\b(?:\\s+(?:is|are|warna|jadi|very|dah))*\\s+(?:hitam|black|tarry|bloody|berdarah|merah)\\b')||has(q,'ha?ematemesis|m[ae]la?ena|melaena|ha?ematochezia|(?:pr|pv|gi|rectal) bleed\\w*|torrential|exsanguinat\\w*')||re(q,'\\bbleed\\w*\\s+(?:is |has )?(?:will not|not|tak|tak boleh|cannot be|cannot|never)\\s+(?:stop\\w*|berhenti|control\\w*)')))add('bleed','')
  // Glucose, potassium, acid
  for(const x of values(q,'sugar')){const mg=/mg/.test(x.unit),mm=/mmol/.test(x.unit),v=mg?x.now/18:x.now
   if(x.now>0&&(mg?x.now<70:v<4))add('sugar',mg?x.now+' mg/dL is about '+v.toFixed(1)+' mmol/L.':'Glucose '+x.now+(mm?'':' mmol/L')+(mm?' mmol/L':'')+'.')
   else if(!mg&&!mm&&x.now>=34&&x.now<70)add('sugar',x.now+' with no unit. In mg/dL this is dangerously low (about '+(x.now/18).toFixed(1)+' mmol/L). In mmol/L it is dangerously high. Check the unit first.')}
  if(re(q,'\\b(?:'+names.sugar+')\\b\\s*[:=]?\\s*(?:is |reads? |reading |shows? |meter |machine )*(?:lo|low|too low|unrecordabl\\w*)\\b')&&!teach)add('sugar','The meter reads low.')
  const ecg=/\b(ecg|ekg|t ?-?waves?|tented|peaked|qrs|sine ?-?wave|arrhythmi\w*|brady\w*|vt|vf)\b/.test(q)&&!/\b(normal|no) (ecg|ekg)\b|\becg (?:is )?normal\b|\bno ecg changes?\b/.test(q)
  for(const x of values(q,'k'))if(x.now>=6.5&&x.now<=15||x.now>=6&&x.now<6.5&&ecg)add('potassium','Potassium '+x.now+'.')
  if(!teach&&/\bhyperkal\w*/.test(q)&&ecg)add('potassium','')
  for(const m of q.matchAll(/\b(?:abg|vbg|cbg|gas|blood gas)\b[^\d]{0,14}([67]\.\d{1,2})\b/g))if(+m[1]>=6.5&&+m[1]<=7.2)add('acid','pH '+m[1]+'.')
  for(const x of values(q,'ph'))if(x.now>=6.5&&x.now<=7.2)add('acid','pH '+x.now+'.')
  // Heart
  for(const x of values(q,'hr'))if(x.now>=131&&x.now<=300||x.now>=10&&x.now<=40)add('chest','Heart rate '+x.now+'.')
  if(!teach&&(has(q,'stemi|ventricular tachycardia|(?:run of|runs of|in|sustained|into|broad complex|polymorphic|pulseless|has|having|episode of) vt|(?:shows?|showing|monitor|ecg|rhythm)(?: is| now)? vt|vt (?:on|storm|now|arrest|rhythm|with)|complete heart block|third degree (?:heart )?block|chb|st[ -]elevations?|st(?: segment)?s? elevat\\w*|elevated st')||has(q,'chest pains?|sakit dada|dada sakit|chest tightness')))add('chest','')
  // Urine
  const dry=re(q,'\\b(?:no|nil|zero|tiada|tak|belum|not|hasn not|has not|haven not|did not|didn not|never)\\b(?:\\s+(?:passed|pass|passing|any|ada|had|been|made|making|produced|yet|dah))*\\s+(?:urine|urinat\\w*|uo|u\\/o|peed|pee|kencing|voided|void)\\b|\\banuri\\w*|\\b(?:urine|catheter|cbd) bag (?:is |still )?(?:empty|dry|kosong)'),long=[...q.matchAll(/(\d{1,2}) ?-?(?:h|hr|hrs|hours?|jam)\b/g)].some(m=>+m[1]>=4)||/\b(?:semalaman|overnight|today|hari ini|langsung|seharian)\b/.test(q)||/\b(since|from|sejak|dari|all|whole|the entire|sepanjang)\b(?:\s+(?:this|last|the|early))*\s*(?:yesterday|morning|last night|night|day|midnight|noon|admission|semalam|pagi|malam|tengah ?hari|hari|petang|kelmarin)\b/.test(q)
  const last=/\blast (?:passed urine|urine|voided|void|peed|kencing|urinated)\b.{0,18}\b(?:yesterday|last night|semalam|this morning|(\d{1,2}) ?(?:h|hr|hrs|hours?|jam))\b/.exec(q)
  if(dry&&long||last&&(!last[1]||+last[1]>=4))add('urine','')
  return f
 }
 // Readings that cannot be right. Only plain impossibilities, so a rare but real value is never waved away.
 function odd(q){
  const o=[],t=(key,name,lo,hi,say)=>{for(const x of values(q,key))if(x.now<lo||x.now>hi)o.push([name,x.now,say])}
  t('spo2','SpO₂',0,100);t('ph','pH',6.5,8);t('gcs','GCS',3,15,'GCS runs from 3 to 15.');t('hct','HCT',0,80);t('plt','Platelets',0,1e7);t('hb','Hb',0,250);t('sugar','Glucose',0,1500);t('k','Potassium',.5,15);t('temp','Temperature',20,45);t('hr','Heart rate',0,350)
  for(const [s,d,,named] of pressures(q))if(named&&s<=d&&s>=30)o.push(['BP',s+'/'+d,'The first number should be higher.'])
  return o
 }
 // What each finding means, what to do first, where to go. No doses.
 const cards={
  breath:{name:'Breathing',title:'Breathing is in danger',act:'Call for help. Give oxygen and check airway, breathing effort and circulation.',to:['rapid','resp','shock']},
  shock:{name:'Circulation',title:'This could be shock',act:'Assess perfusion and treat shock now. Do not wait to work out the phase.',to:['shock']},
  bleed:{name:'Bleeding',title:'This could be major bleeding',act:'Assess now, crossmatch and find the source. Do not wait for HCT to fall.',to:['bleed','rapid','shock']},
  brain:{name:'Consciousness',title:'Altered consciousness is an emergency',act:'Check airway, breathing, glucose, pupils and perfusion now. With low platelets, think of brain bleeding.',to:['rapid','neuro','bleed','shock']},
  sugar:{name:'Low glucose',title:'Low glucose needs treatment now',act:'Do not give insulin. Treat it now and repeat the reading. Check airway, GCS and liver function.',to:['=Dextrose','rapid','neuro'],src:'Limits: ADA, below 70 mg/dL (3.9 mmol/L)'},
  potassium:{name:'High potassium',title:'Dangerous potassium',act:'Start continuous ECG monitoring and treat now by your local protocol. A normal ECG does not make it safe. Call senior help and ICU.',to:['=Calcium gluconate','rapid','kdigo'],src:'Limits: UK Kidney Association, 6.5 or above, or ECG changes'},
  acid:{name:'Severe acidosis',title:'Severe acidosis',act:'Call ICU. Check perfusion, hidden bleeding, glucose and ketones, breathing, liver and kidneys now.',to:['rapid','shock','bleed','metabolic'],src:'Limit: CPG p. 54, pH 7.20 or below'},
  chest:{name:'Heart',title:'This could be a heart emergency',act:'Start cardiac monitoring, get a 12-lead ECG and call senior help now. Dengue myocarditis can also look like this. Blood thinners need a senior decision: they raise bleeding risk.',to:['rapid','cardiac','heart','shock'],src:'Heart rate limits: NEWS2, 40 or below, 131 or above'},
  urine:{name:'No urine',title:'No urine for hours needs assessment now',act:'Check perfusion now, then the bladder or catheter. No urine for 4–6 hours is a warning sign.',to:['rapid','shock','urine','kdigo'],src:'CPG p. 10'}}
 const order=['breath','shock','bleed','brain','sugar','potassium','acid','chest','urine']
 function hold(q,f){
  const o=[]
  if(f.sugar&&/\b(insulin|actrapid|glic\w*|gliben\w*|sulph?onylurea|glucose lowering)\b/.test(q))o.push('Stop insulin and glucose-lowering tablets.')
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
 function read(raw){
  const q=canon(raw)
  if(arrest(q))return {q,kind:'arrest',finds:[],odd:[]}
  if(child(q))return {q,kind:'child',finds:[],odd:[]}
  const f=signs(q),finds=order.filter(k=>f[k]).map(k=>({id:k,why:f[k].filter(Boolean)[0]||''}))
  return {q,kind:finds.length?f.shock?'shock':'rapid':'',finds,odd:odd(q),stop:hold(q,f)}
 }
 // Does this read like a question about someone in front of the doctor?
 const bedside=raw=>/\d|\b(patient|pt|he|she|him|her|his|my|bed|pesakit|dia|katil|now|today|sudden\w*|help|tolong|cepat|urgent|emergency|teruk|worse|bad)\b/.test(canon(raw))
 return {past,light,canon,values,read,cards,order,patient,hold,bedside,general}
})()
if(typeof module!=='undefined')module.exports=cikDanger
