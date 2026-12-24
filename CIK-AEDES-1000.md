# 0.10 Cik Aedes against 1,000 questions (approved by the owner, 24 Dec 2026)

Published as 0.10 after owner approval. No pathway, algorithm, calculator, quota, weight or safety rule was changed.
Protected files touched: `dist/ask.js` and `dist/intent.js` (edited), `dist/answers.js` (new). Functions changed in ask.js: `urgent`, `reply`, `suggest`, `draw`, `alarm`, `render`, `put`, plus new `dress`, `subject`, `followUp`, `show`, `pick`, `todo`, `unwell`.

## 1. The result that matters most
| | 0.9.4 (live) | 0.10 |
|---|---|---|
| Main bank, 960 new questions | 63.0% | 98.6% |
| Emergencies in the bank | 138 of 172 | 172 of 172 |
| Calculator requests in the bank | 28 of 44 | 44 of 44 |
| False alarms in the bank | 14 of 406 | 2 of 406 |
| Your first 100 phrases | 100 | 100 |
| **Wording never seen before (three fresh sets, 287 questions, first run)** | **70%** | **86%** |
| **Emergencies in never-seen wording, first run** | **79 of 117** | **94 of 117** |

The bank scores are high because I fixed the finder until the bank passed. **The fresh sets are the honest estimate for real ward use: about 6 in 7 right, and about 4 in 5 emergencies.** The 95% target is met on the test bank, not on unseen wording. The three fresh sets are now fixed too, and are part of the permanent tests.

First-run figures, in order: held-out quarter of the bank 89.8%, then 91.4% before I opened its failures; fresh set 1, 87.9%; set 2, 86.3%; set 3, 84.9%. The emergencies were made harder each time (30 of 35, 35 of 43, 29 of 39). In the last set, 32 of 39 raised an alarm. All 7 that did not still opened Start rapid assessment, Treat shock or Suspected bleeding as the first button.

Because of this, every Cik Aedes page now has a permanent **Patient unwell? Assess now** link.

## 2. How the test was kept fair
- All 958 questions and expected answers were committed to Git before the finder was run on them (commit `607b1eb`). Two more were added before the first run to complete a category.
- No expected answer was changed afterwards. Sixteen misses remain and are listed below.
- One in four questions was held out: failures were not read until the finder was finished on the rest.
- Each fresh set was committed before it was run, and run once for the figure above.
- Limit: I wrote both the questions and the answers. A second doctor should write the next set.

## 3. Audit of the 0.9.4 finder
- 355 misses: 210 wrong page, 104 no match, 26 emergencies with no alarm, 14 false alarms, 1 wrong alarm. Eight more emergencies raised an alarm but opened a less exact page.
- Weakest areas: special populations 39%, ultrasound and haemodynamics 49%, disease course 51%.
- It could not follow a question such as "how much?". It answered with a general dose page.
- Medicine brand and ward names (levophed, sux, coversyl, clexane) were mostly unknown.
- Low glucose, shock with overload, and most Malay danger words raised no alarm.

## 4. How it now works, in order
1. **Tidy**: arrows, units, spelling slips, Malay and short forms become one plain word.
2. **Negation and doubt**: "no bleeding" is removed; "cannot rule out shock" is not.
3. **Emergency check**: vital signs by their latest value, combinations of signs, and danger words. The alarm opens the matching page.
4. **Follow-up**: only the subject of the last answer is kept, for 30 minutes. Numbers are never reused. If unsure, it asks "About what?".
5. **Particular answers**: rules that need several findings together. The most specific wins. A second problem in the same question is offered under "Also in your question".
6. **Medicines**: any name opens the exact card.
7. **Lessons**, then **closest match**: rare words weigh more. It asks "Did you mean one of these?" instead of guessing.
8. **No match**: says so, and offers rapid assessment and the CPG.

Fixed rules, offline, no AI, nothing sent or stored.

## 5. Each answer now has
Interpretation, **Do now**, **Recheck**, source page, and a button to the exact page. Labels: CPG, MOH, ICU (supplementary), CALC (tool), APP (rule of this app), JUDGEMENT (the CPG does not cover it).

## 6. New alarm triggers, confirmed by the owner on 24 Dec 2026
These cut-offs are mine, not the CPG's. They only decide when an alarm shows.
1. Glucose below 4.0 mmol/L
2. A single Hb below 7 g/dL
3. P/F ratio below 150, or PaO2 below 60
4. Noradrenaline running or rising, as a statement and not a question: persistent shock
5. HCT in the 30s, or "only" or "not high", with shock: opens bleeding first
6. Major bleeding together with low BP: opens Suspected bleeding first, then Treat shock
7. Subject of the last answer is forgotten after 30 minutes

## 7. Gaps in the CPG, said plainly in the answers
HIV and weak immunity; ITP, haemophilia and aplastic anaemia; draining effusions; G6PD; proning; peripheral noradrenaline; tramadol and opioids; days of medical leave; haemoglobin target; day by which platelets must recover; rhabdomyolysis fluid target.

## 8. Known misses, left as they are
Ten keep an alarm on purpose, because the question contains a danger sign: PPI infusion for GI bleed; Na 118 confused; VTI up but SpO2 dropping; large effusion breathless; overloaded with SpO2 94; urea 45 drowsy; anuric 12 h needs RRT; 85-year-old with delirium; tak kencing 5 jam; restless and vomiting.
Six open a related page, not the expected one: papaya leaf for platelets; pleural effusion on lung scan; ascites chronic or leak; urine good but sugar 30; bradycardia in recovery; stays far away with plt 90.

## 9. Safety concerns that remain
- Unusual wording of an emergency can still be missed. This is a finder, not a monitor.
- 128 new answers and 64 follow-up answers have been reviewed only by me against the CPG text. They need your reading, then a second specialist's.
- Rows marked APP and JUDGEMENT are not guideline advice.
- Pregnancy weight answers still need an obstetric review.
- Not tested on a real iPhone or by a real MO under time pressure.

## 10. Tests run
- Bank: 1,247 questions, 39 follow-up conversations, all answers checked for a source, a next step, a working button and no dose.
- Earlier finder tests, your first 100 with 392 variations and 99 context phrases: all pass.
- All existing suites pass: integrity and ten regression checks including 7,400 pathway safety checks, weight, screens, the comparison of clinical text with the original app, and offline use.
- Rules broken on purpose: 8. Six caught at once. Two were missed, so I added tests, and both are now caught.
- Full record of every question, before and after: `ux/bank/results-0.10.csv`.

## New answers (128), word for word

- **Early fever and cannot drink** (earlyvomit) Vomiting in the febrile phase is not by itself a warning sign. If the patient cannot drink enough, give IV maintenance and cut back as drinking improves. Total is oral plus IV by Holliday–Segar, with a 70 kg limit.
  Do now: Check hydration and perfusion. Recheck: Intake, urine, vomits, day of illness.
  *§5 · p. 15 · §9.3.2, pp. 40–41*
- **Types of shock in dengue** (shocktypes) Compensated: systolic holds, but pulse is fast, skin cool, refill over 3 seconds, or pulse pressure 20–30. Decompensated: hypotension with poor perfusion. Persistent shock may be from volume loss, vasoplegia, heart or tamponade, or a mix.
  Do now: If this is a patient, check perfusion now. Recheck: BP and pulse pressure, refill, pulse, skin, urine.
  *Algorithms 2–4 · pp. xv–xvii · Table 1, p. 12*
- **What counts as significant bleeding** (signif) Bleeding that needs treatment, or that upsets the circulation. Severe examples: gut bleeding, heavy vaginal bleeding, a nose bleed needing treatment, brain or lung bleeding, or a large soft-tissue haematoma.
  Do now: Decide this first. It decides on blood. Recheck: Bleeding, perfusion, Hb, HCT.
  *§9.4.2(c) · p. 55*
- **Capillary refill time** (crt) How long colour takes to return after pressing the skin. Over 3 seconds suggests reduced perfusion. Read it with pulse, skin temperature, pulse pressure and urine. Cold surroundings can slow it.
  Do now: Press a warm fingertip and count. Recheck: BP and pulse pressure, refill, pulse, skin, urine.
  *Algorithms 2–3 · pp. xv–xvi*
- **Static and dynamic measures** (dynwhy) Static numbers such as CVP show one moment and predict fluid response poorly. Dynamic tests, such as leg raise or PPV, show whether flow rises. The CPG prefers dynamic assessment in shock.
  Do now: Confirm poor perfusion before testing. Recheck: Flow, perfusion, lungs.
  *§9.3.2 · pp. 49–52 · Recommendation 8, p. 53*
- **Why dengue patients bleed** (whybleed) Fragile vessels, low and weak platelets, and clotting changes, made worse by long shock and acidosis. Risk is higher with NSAIDs, antiplatelets, anticoagulants, ulcer disease, kidney or liver failure, injury and IM injection.
  Do now: Review medicines and past ulcer. Recheck: Bleeding, Hb, perfusion.
  *§9.4.2(a)–(b) · pp. 54–55*
- **Fluid tolerance** (tolwhat) How much fluid a patient can take without congestion harming an organ. Clues to poor tolerance: rising oxygen need, breathlessness, raised neck veins, B-lines. A patient can respond to fluid and still be harmed by it.
  Do now: Check lungs and oxygen need before fluid. Recheck: Oxygen need, lungs, perfusion.
  *§9.3.2 · pp. 52–53*
- **Shock improving: step fluid down** (stepdown) Algorithms 2 and 3 reduce IV crystalloid in steps, with a clinical check before each change. Shock can come back while leakage continues, so do not cut and walk away. Consider stopping at 48 hours of leakage.
  Do now: Assess, then reduce one step. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT; watch for relapse.
  *Algorithms 2–3 · pp. xv–xvi · §9.3.2, p. 47*
- **Weight not known** (bolusweight) Use your best estimate and mark it as estimated. Shock treatment should not wait for a weight. Measure or confirm it as soon as you can.
  Do now: Enter an estimate and continue. Recheck: True weight when possible.
  *APP, NOT CPG. App rule, not in the dengue CPG · the CPG does not cover estimated weight*
- **Which weight for fluid** (bolusobese) Use adjusted body weight if BMI is above 27.5, including for shock. Otherwise use actual weight. Maintenance and quota are capped at 70 kg.
  Do now: Enter weight and height. Recheck: BP and pulse pressure, refill, pulse, skin, urine after each step.
  *Table 13 · p. 48 · §9.3.2, p. 44 · Recommendation 16, p. 79*
- **Which weight after delivery** (ppwt) The dengue CPG does not name a dosing weight in pregnancy or after delivery. The app labels which weight you used. A weight taken before delivery overestimates. Confirm with the obstetric team.
  Do now: Record which weight you used. Recheck: Bleeding, lungs, perfusion.
  *APP, NOT CPG. App rule, not in the dengue CPG · awaiting obstetric review*
- **Yes, count it** (bloodcount) Fluid given before arrival, oral intake and blood products all belong in the total. The CPG quota is oral plus IV, and transfused volume is added to the cumulative fluid.
  Do now: Add it to the 48-hour record. Recheck: Running total against the quota.
  *§9.3.2 · pp. 43–44 · §9.4.2(e), p. 56*
- **Read the balance with the patient** (inout) A positive balance does not prove the vessels are full, because leaked fluid still counts as intake. Compare it with perfusion, oxygen need and signs of congestion.
  Do now: Check perfusion and lungs, not only the total. Recheck: Oxygen need, urine, perfusion.
  *§9.3.2 · pp. 43–44, 52–53*
- **Before another bolus** (reqnext) Recheck perfusion and HCT first. Algorithms 2 and 3 allow a second bolus. If shock continues after that, go to Algorithm 4: look for bleeding, use ultrasound, check responsiveness and tolerance, and consider noradrenaline. Call ICU early.
  Do now: Repeat HCT and look for bleeding. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT, lungs.
  *Algorithms 2–4 · pp. xv–xvii · Recommendation 8, p. 53*
- **Adding a second agent** (press2) If hypotension persists or noradrenaline needs keep rising, add a second agent rather than only increasing noradrenaline. Vasopressin suits vasoplegia. Dobutamine or adrenaline suits poor heart function. Use ultrasound to tell them apart.
  Do now: Scan the heart before choosing. Recheck: MAP, refill, lactate, rhythm.
  *§9.5.2 · p. 66*
- **When to start noradrenaline** (press1) For shock that persists despite adequate fluid. Noradrenaline is the preferred vasopressor and dopamine is not first line. Look for bleeding, poor heart function and other causes at the same time. The CPG does not say which line to use.
  Do now: Look for bleeding, then start and call ICU. Recheck: MAP, refill, urine, lactate.
  *§9.5.2 · pp. 65–66 · Recommendation 10, p. 69*
- **Which crystalloid** (crystalloid) Balanced crystalloid such as Hartmann’s or Sterofundin, or 0.9% saline. Trials show no clear difference in death or kidney injury, but saline raises chloride more. Use an isotonic fluid.
  Do now: Choose one isotonic fluid. Recheck: Chloride, pH, perfusion.
  *§9.3.2 · pp. 40, 47*
- **First fluid for shock** (firstbolus) Start crystalloid straight away and take HCT, lactate and crossmatch first if that causes no delay. The amount and speed depend on whether shock is compensated or decompensated. The pathway works it out from the weight.
  Do now: Start now. Do not wait for ICU transfer. Recheck: BP and pulse pressure, refill, pulse, skin, urine at the end of the first bolus.
  *Algorithms 2–3 · pp. xv–xvi · §9.3.2, p. 47*
- **Why pulse pressure narrows** (whypp) Low circulating volume tightens the vessels, so diastolic pressure rises while systolic is held. The gap narrows before hypotension appears.
  Do now: If this is a patient, check perfusion now. Recheck: BP and pulse pressure, refill, pulse, skin, urine.
  *§4.3.1 · p. 12*
- **One normal value does not clear the patient** (onenormal) BP can be normal in compensated shock. HCT can look normal with bleeding, anaemia or no baseline. Platelets do not predict bleeding. Read pulse pressure, refill, pulse, skin, urine and the trend together.
  Do now: Assess perfusion now. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT trend.
  *Algorithm 2 · p. xv · §7.1, p. 17 · §9.4.2(c), p. 55*
- **One worrying sign: look for the rest now** (onesign) A single sign can be the first clue to compensated shock. Check pulse pressure, refill, pulse volume, skin, urine and mental state together. Do not give fluid for one sign alone.
  Do now: Complete a perfusion check now. Recheck: BP and pulse pressure, refill, pulse, skin, urine, lactate.
  *Algorithm 2 · p. xv · §9.3.2, p. 40*
- **Calculate the HCT change** (hctcalc) The change is relative to baseline: subtract baseline, divide by baseline, times 100. A rise of 20% or more marks leakage. Use the same unit for both.
  Do now: Read the result with perfusion. Recheck: HCT trend, perfusion.
  *§7.1 · p. 17*
- **No baseline HCT** (hctbase) Median HCT in Malaysian adults: men up to 60 years 46%, men over 60 years 42%, women 40%. Use an old result if there is one. Pregnancy, kidney disease, thalassaemia and other anaemias run lower, so follow the trend and the patient.
  Do now: Look for an old FBC. Recheck: HCT trend, perfusion.
  *§7.1 · p. 17 · §10.3, p. 75 · §10.9, p. 79*
- **How often to repeat FBC and HCT** (fbcfreq) Critical phase: every 4–12 hours by clinical status. After compensated shock every 4–6 hours, after decompensated shock every 2–4 hours. In shock, repeat before and after each fluid resuscitation. Febrile phase: at least daily.
  Do now: Set the next time now. Recheck: HCT, platelets, perfusion.
  *Table 10 · p. 39 · Algorithms 2–3, pp. xv–xvi*
- **Two HCT results that disagree** (hctsample) Compare like with like: same method each time. A sample from the arm with a running drip is unreliable. Repeat from another site before acting, unless the patient is unstable: then treat the patient.
  Do now: Repeat from the other arm. Recheck: HCT by the same method, perfusion.
  *APP, NOT CPG. App rule, not in the dengue CPG*
- **Low platelets with minor bleeding** (pltsick) Gum bleeding, a nose bleed that stops and petechiae are common and usually settle. Use local pressure. Platelets are not recommended for these. Bleeding is still a warning sign, so check perfusion and HCT.
  Do now: Apply local pressure and check perfusion. Recheck: Bleeding, HCT, perfusion.
  *§9.4.2(c) and (e) · pp. 55, 57*
- **Platelets not recovering** (pltlate) Platelets should rise in recovery. If they stay low, look for HLH, secondary infection, DIC and medicines. The CPG gives no day by which they must recover.
  Do now: Screen for HLH and infection. Recheck: Counts, ferritin, fibrinogen, fever.
  *§4.2.3 · p. 11 · §9.4.3(c), pp. 62–63*
- **Platelets recovering** (pltback) Platelets rise after the white cells in recovery. The rising trend matters more than any number. Also check fever, perfusion, intake, urine and a stable HCT off IV fluid before discharge.
  Do now: Go through the discharge check. Recheck: Platelet trend, HCT off fluid.
  *§7.1 · p. 17 · §13, p. 84*
- **Clues to hidden bleeding** (occult) Suspect it when HCT falls without clinical improvement, when acidosis and organ dysfunction persist despite adequate fluid, or when HCT is lower than the shock would explain.
  Do now: Compare HCT with the severity of shock. Crossmatch. Recheck: Hb, HCT, lactate, perfusion, stool.
  *§9.4.2(c) · p. 55*
- **Minor bleeding** (minorbleed) Gum bleeding, mild nose bleeds, petechiae and light vaginal bleeding are common and usually settle. It becomes significant if it needs treatment or affects circulation. Bleeding is a warning sign in the critical phase.
  Do now: Apply local pressure and check perfusion. Recheck: Bleeding, HCT, perfusion.
  *§9.4.2(c) · p. 55 · §4.2.2, p. 10*
- **Packed red cells** (prbcvol) For clinically significant bleeding, start promptly without waiting for HCT to fall. The calculator gives the CPG volume for this patient’s weight. Count it in the fluid total.
  Do now: Treat the source and call for blood. Recheck: Bleeding, perfusion, HCT after transfusion, lungs.
  *§9.4.2(e) · p. 56 · Recommendation 9, p. 57*
- **No rise after transfusion** (transfused) Think of continuing blood loss. The CPG says to consider repeating the transfusion if there is further loss, or if HCT does not rise as it should. Find the source.
  Do now: Look for the source and reassess for shock. Recheck: Hb, HCT, perfusion, lactate.
  *§9.4.2(e) · p. 56*
- **Transfusion and overload** (taco) Blood adds to the fluid load. If breathless during or after transfusion, check for overload and a transfusion reaction. Weigh this against ongoing bleeding: do not stop needed blood without a plan.
  Do now: Give oxygen and check for overload or reaction. Recheck: Breathing, BP, temperature, lungs.
  *§9.4.2(e) · p. 56*
- **When to transfuse red cells** (whentransfuse) For significant bleeding: bleeding that needs treatment or upsets circulation. Do not wait for HCT to fall. Packed red cells, not whole blood. The dengue CPG gives no haemoglobin target.
  Do now: Decide if bleeding is significant. Crossmatch. Recheck: Bleeding, perfusion, HCT.
  *§9.4.2(c) and (e) · pp. 55–57 · Recommendation 9*
- **Abnormal clotting without bleeding** (coagcalm) Do not correct the numbers alone. FFP or cryoprecipitate is for clinically significant bleeding. A planned procedure is decided case by case.
  Do now: Do not transfuse for the number. Recheck: Bleeding, repeat clotting.
  *§9.4.2(e) · p. 56 · Recommendation 9, p. 57*
- **Overt DIC score (ISTH)** (dicmix) Uses platelets, PT, fibrinogen and D-dimer. Score only when the clinical picture fits, and repeat it as results change. The dengue CPG does not include this score.
  Do now: Enter the four results in the calculator. Recheck: Platelets, PT, fibrinogen, D-dimer.
  *CALC, NOT CPG. ISTH overt DIC score*
- **Low platelets before a procedure** (proc) Platelets are considered when the procedure has a high bleeding risk. For neurosurgery or eye surgery, the CPG figure is 100 or below. It gives no figure for other procedures, so decide with the operator. If it can wait, wait for recovery.
  Do now: Ask if it can wait. Recheck: Platelets, INR, bleeding after.
  *§9.4.2(e) · p. 57 · Recommendation 9 · §9.5.5, p. 68*
- **Other treatments for bleeding** (adjunct) Eltrombopag, IVIG, IL-11 and factor VIIa should not be used routinely. Tranexamic acid has not improved bleeding in dengue, though some guidelines use it for heavy periods. Vitamin K may be needed in cirrhosis with a prolonged PT or INR.
  Do now: Treat the source and use blood products first. Recheck: Bleeding, perfusion.
  *§9.4.2(f) · pp. 57–58 · §10.4, p. 75*
- **Stomach protection** (ppi) The CPG lists a proton pump inhibitor for gut bleeding. It does not advise one routinely in dengue. Continue it if the patient already needs it, or with an ulcer history.
  Do now: Ask about ulcer, black stool and blood thinners. Recheck: Hb, stool.
  *§9.4.2(g) · p. 58*
- **Gut bleeding: PPI and endoscopy** (gibleed) For gut bleeding the CPG lists resuscitation, red cells, correction of clotting problems and a proton pump inhibitor. Consider endoscopy if bleeding is significant or continues. It does not advise a routine PPI without bleeding.
  Do now: Resuscitate and crossmatch first. Recheck: Hb, HCT, stool, perfusion.
  *§9.4.2(g) · p. 58*
- **Blood thinners in dengue** (ddac) Patients on anticoagulants need close monitoring and may need hospital care. In heart failure, stop temporarily if platelets are below 100, if bleeding, or for a few days in the critical phase. Discuss mechanical valves and recent clots with cardiology or haematology.
  Do now: Find the reason for it and the last dose. Recheck: Bleeding, platelets, INR.
  *§9.1 · p. 32 · §10.2, p. 74*
- **Not on full ventilation: use leg raise** (dynspont) PPV and SVV need passive mechanical ventilation. The CPG points to passive leg raise with direct cardiac output or stroke volume.
  Do now: Use leg raise with a flow measurement. Recheck: Cardiac output, VTI.
  *§9.3.2 · pp. 50–52 · Figure 13*
- **Calculate the flow change** (flowcalc) After a leg raise, a rise of at least 10% in cardiac output or stroke volume suggests fluid responsiveness. It does not show that fluid is needed or safe.
  Do now: Compare the same signal, before and after. Recheck: Flow, perfusion, lungs.
  *§9.3.2 · pp. 50–53 · Figure 13*
- **Not fluid responsive** (plrneg) More fluid is unlikely to help. Look for other causes of shock: heart function, bleeding, vasoplegia, tamponade. Check that the test was done properly.
  Do now: Scan the heart and look for bleeding. Recheck: MAP, refill, lactate, HCT.
  *Appendix 12 · p. 116 · Algorithm 4, p. xvii*
- **Responsive, but not tolerating fluid** (respwet) Do not give fluid just because the test is positive. Congestion, rising oxygen need or a strained right heart means fluid may harm. Consider a vasopressor or treating the heart, and decide with ICU.
  Do now: Hold more fluid and call ICU. Recheck: Oxygen need, lungs, perfusion.
  *§9.3.2 · pp. 52–53*
- **Signs of venous congestion** (veins) Raised neck veins, B-lines and venous Doppler (VExUS) point to reduced fluid tolerance. The CPG names VExUS but gives no cut-off. Review whether IV fluid should be reduced or stopped, once perfusion is adequate.
  Do now: Check perfusion, then review IV fluid. Recheck: Oxygen need, urine, lungs.
  *§9.3.2 · pp. 52–53*
- **Does this patient need more fluid?** (needfluid) Ask three things in order. Is perfusion poor? Will flow rise with fluid? Can the patient tolerate it? Give more only if all three say yes, then recheck. A raised HCT or fast pulse alone is not a reason for a bolus.
  Do now: Check perfusion first. Recheck: BP and pulse pressure, refill, pulse, skin, urine, lungs.
  *§9.3.2 · pp. 40, 50–53*
- **Pericardial fluid** (tamp) Tamponade is a cause of shock in Algorithm 4. If BP is low, pulse pressure narrow or the right heart collapses, call for expert help about drainage now. A small effusion without this can be watched.
  Do now: Check BP and pulse pressure. Call for expert echo. Recheck: BP, pulse pressure, neck veins.
  *Algorithm 4 · p. xvii · §9.3.2, p. 53*
- **Reading the echo in dengue** (echo) Look at both ventricles, pericardium and volume status. A small, vigorous LV suggests low filling. Global or regional weakness suggests heart involvement. A dilated RV means fluid may harm. EF changes with volume status, so repeat it.
  Do now: Read it with perfusion and lungs. Recheck: Repeat echo after each change.
  *§9.4.3(b) · p. 62 · §9.3.2, pp. 52–53*
- **Fluid on the scan means leakage** (leakscan) Fluid around the gallbladder, in the abdomen or the chest is objective evidence of leakage. It can appear before HCT rises. Check perfusion now and follow the critical phase closely.
  Do now: Check perfusion now. Recheck: HCT, perfusion, repeat scan.
  *§8.1.3 · p. 24 · §9.3.2, p. 42 · Table 10, p. 39*
- **Arterial line check** (artline) Level the transducer at the heart, zero it and do a fast flush. A damped or resonant trace gives a false systolic and pulse pressure. If it disagrees with the cuff, check the line and the patient’s perfusion before treating.
  Do now: Level, zero and flush. Recheck: Cuff BP, waveform, perfusion.
  *ICU, NOT CPG. Bedside arterial line guide*
- **Reading cardiac output numbers** (comon) Low flow with high resistance suggests low filling or a weak heart. High flow with low resistance suggests vasoplegia. No single number decides fluid. Read it with echo, lactate and perfusion.
  Do now: Check the waveform, then look at the heart. Recheck: Lactate, refill, echo.
  *ICU, NOT CPG. Haemodynamic monitoring, supplementary ICU guidance*
- **Ready to go home?** (dischx) The CPG asks for all of these: 24–48 hours without fever, clinical improvement, stable circulation, good intake and urine, no bleeding or breathing difficulty, rising platelets and a stable HCT off IV fluid. It sets no minimum platelet count.
  Do now: Go through every item on the discharge check. Recheck: Fever, intake, urine, platelets, HCT off fluid.
  *§13 · p. 84*
- **Draining an effusion or ascites** (drainq) The dengue CPG gives no advice on drainage. Leaked fluid usually returns by itself in recovery, and a needle can bleed with low platelets. Discuss with ICU if breathing is compromised.
  Do now: Support breathing and call ICU. Recheck: Breathing, oxygen need, platelets.
  *JUDGEMENT, NOT CPG. Not covered by the dengue CPG · clinical judgement*
- **HFNC and NIV** (hfnc) Either may be used in selected patients. Do not use NIV with vomiting, aspiration risk, an unprotected airway or unstable circulation. HFNC is also unsuitable in severe instability or upper airway obstruction. ROX and HACOR help spot failure.
  Do now: Check airway and circulation first. Recheck: ROX or HACOR, breathing effort, gas.
  *§9.5.1 · pp. 64–65 · Recommendation 10, p. 69*
- **ROX index** (roxcalc) SpO₂ over FiO₂, divided by breathing rate. A falling or low value on HFNC warns of failure. Do not wait for a score if the patient is tiring.
  Do now: Enter the readings. Recheck: Trend over hours, breathing effort.
  *§9.5.1 · p. 65 · Appendix 13, p. 117*
- **HACOR score** (hacorcalc) Heart rate, pH, GCS, oxygenation and breathing rate, taken about one hour into NIV. A high score warns of NIV failure. Do not wait for it if the patient is tiring.
  Do now: Enter the readings at one hour. Recheck: Breathing effort, gas, GCS.
  *§9.5.1 · p. 65 · Appendix 13, p. 117*
- **P/F ratio** (pfcalc) PaO₂ divided by the fraction of oxygen. Use a gas and an FiO₂ taken at the same time.
  Do now: Enter a paired gas and FiO₂. Recheck: Trend after each change.
  *CALC, NOT CPG. Bedside calculator*
- **When to intubate** (intub) Reduced consciousness or unprotected airway, increasing work of breathing, persistent shock, worsening respiratory failure, or failure of HFNC or NIV. Induction can drop the BP, so prepare for it. The CPG does not choose an induction drug.
  Do now: Call the most experienced person. Recheck: BP during induction, oxygen.
  *§9.5.1 · p. 65*
- **Ventilator settings** (ventset) Tidal volume about 4–8 per kg of predicted body weight, plateau below 30 cmH₂O, and suitable PEEP. High peak with normal plateau points to airway resistance: tube, secretions or bronchospasm. The dengue CPG does not cover proning.
  Do now: Set by predicted weight. Recheck: Plateau, driving pressure, gas.
  *§9.5.1 · p. 65*
- **Fluid overload** (overload) Most common when IV fluid continues into recovery. Check perfusion first. If adequate, reduce or stop IV fluid, give oxygen if needed and scan heart and lungs. If perfusion is poor, this is mixed shock: call ICU.
  Do now: Check perfusion, then cut back fluid. Recheck: Oxygen need, lungs, urine, BP.
  *Tables 9–10 · pp. 38–39 · §9.3.2, pp. 40, 52–53*
- **Calculate urine output** (oligcalc) Volume, divided by weight, divided by hours. The CPG looks for 0.5–1 mL for each kg every hour in the critical phase. Check the catheter and the collection time.
  Do now: Enter volume, hours and weight. Recheck: Hourly urine, perfusion.
  *§9.3.2 · p. 44*
- **Dengue or another infection, or both** (coinf) A positive dengue test does not exclude a second infection, and a negative one needs another explanation. Ask about travel, water, animals and contacts. Test for what fits. The CPG gives no list, so use local guidance.
  Do now: Test for what fits the exposure. Recheck: Cultures, liver, kidney, perfusion.
  *§7.2 · p. 21*
- **Kidney injury in dengue** (aki) Common causes are prolonged shock, direct viral injury, immune injury and rhabdomyolysis. Restore perfusion but avoid overload, stop kidney-toxic drugs and correct electrolytes. A normal BP does not exclude earlier shock.
  Do now: Check perfusion, bladder and medicines. Recheck: Urine, creatinine, potassium, pH.
  *§9.5.3 · pp. 66–67*
- **When to start kidney replacement** (krtwhen) Refractory acidosis with pH below 7.20, life-threatening high potassium, refractory overload, or symptomatic uraemia. Continuous therapy is recommended if unstable, where available. Not for creatinine or AKI stage alone. Avoiding heparin is a bedside decision with nephrology.
  Do now: Call nephrology and ICU. Recheck: pH, potassium, balance, mental state.
  *§9.5.3 · p. 67*
- **High potassium** (highk) Get an ECG now and repeat the sample if it does not fit. With ECG changes, treat at once by local protocol. Look for kidney injury, muscle breakdown and acidosis. Life-threatening high potassium is a reason for kidney replacement.
  Do now: ECG now. Recheck: Repeat potassium, ECG, urine.
  *§9.5.3–9.5.4 · p. 67*
- **Low electrolytes** (lowk) Correct them promptly by the local ICU protocol, then repeat the level. Low calcium weakens the heart and the response to vasopressors. Low sodium can cause confusion.
  Do now: Correct by local protocol. Recheck: Repeat level, ECG, GCS.
  *§9.5.4 · pp. 67–68 · §9.4.3(d), p. 64*
- **Metabolic acidosis** (acid) Most often lactic acidosis from shock. If it persists despite fluid, think of hidden bleeding, liver or kidney injury, sepsis, heart dysfunction, medicines, saline or ketones. Bicarbonate is not routine.
  Do now: Look for shock and hidden bleeding. Recheck: pH, lactate, HCT, perfusion.
  *§9.4.1 · pp. 53–54*
- **Interpreting lactate** (lacmid) Below 2 usually means adequate perfusion. A raised lactate is not always shock: liver dysfunction and some medicines raise it too. Recheck refill, pulse pressure and urine. Do not chase the number with fluid.
  Do now: Check perfusion and look for bleeding. Recheck: Lactate trend, refill, urine.
  *§9.4.1 · p. 54*
- **Liver injury** (liverinj) AST or ALT of 1000 or more is severe liver involvement. Check INR, glucose, lactate and mental state. INR of 1.5 or more with encephalopathy is acute liver failure. Stop liver-toxic drugs and review paracetamol. If INR rises, call a liver centre early.
  Do now: Check INR, glucose and GCS now. Recheck: INR, glucose, GCS, AST trend.
  *§9.4.3(a) · pp. 61–62*
- **Nerve and brain complications** (neurolate) Dengue can cause encephalitis, Guillain–Barré, transverse myelitis and others, sometimes 1–2 weeks later. Check breathing strength and swallowing first. LP if no contraindication, and platelets matter here. Involve neurology.
  Do now: Check breathing strength and call neurology. Recheck: Vital capacity, swallowing, power.
  *§9.4.3(d) · pp. 63–64*
- **Heart involvement** (heartsign) Slow sinus rhythm is the commonest ECG change and is often brief. Heart block, AF and ST or T changes also occur. Get an ECG, echo and troponin, and correct electrolytes. Normal markers do not exclude it. Call cardiology if unstable or ST elevation.
  Do now: ECG now. Check perfusion. Recheck: Rhythm, BP, electrolytes, echo.
  *§9.4.3(b) · p. 62*
- **Muscle injury** (musclex) Ranges from a raised CK to rhabdomyolysis and severe weakness. Check strength, breathing, potassium, creatinine and urine. Keep perfusion and urine flowing but avoid overload. The dengue CPG gives no rhabdomyolysis fluid target.
  Do now: Check potassium and creatinine now. Recheck: CK, potassium, urine, strength.
  *§9.4.3(e) · p. 64 · §9.5.3, pp. 66–67*
- **Could this be HLH?** (hlhsus) Suspect it with unexplained persistent fever, or fever that returns, falling counts, high ferritin and organ dysfunction. HScore supports the diagnosis. Bone marrow is not needed if enough criteria are met. Early tests can miss it, so repeat.
  Do now: Screen and call haematology. Recheck: Ferritin, counts, triglycerides, fibrinogen.
  *§9.4.3(c) · pp. 62–63*
- **Sepsis on top of dengue** (sepsis) Look for a source, take cultures and treat promptly by the local antibiotic guide. In older patients, fever beyond 5 days, kidney injury and a raised white count suggest it. Septic shock is one cause in Algorithm 4. Keep checking for leakage and bleeding.
  Do now: Cultures, then antibiotics if likely. Recheck: Perfusion, lactate, cultures.
  *Algorithm 4 · p. xvii · §10.7, p. 78*
- **When to call ICU** (icuref) Dengue shock, significant bleeding, severe organ impairment (breathing, liver, brain, heart, kidney), or major illness such as end-stage kidney disease or severe heart failure. Start treatment while you wait. Call early.
  Do now: Call now and keep treating. Recheck: BP and pulse pressure, refill, pulse, skin, urine, GCS, oxygen need.
  *§9.5 · p. 64 · §9.3.2, p. 47*
- **More than one organ failing** (mof) Fix perfusion, oxygen and bleeding first: prolonged shock drives most organ failure. Then work through brain, liver, kidney, heart, clotting, infection and HLH. This needs ICU.
  Do now: Assess shock and bleeding first. Call ICU. Recheck: Perfusion, lactate, GCS, urine, gas.
  *§9.5 · p. 64 · Algorithm 4, p. xvii*
- **Pain and fever relief** (painq) Paracetamol, at the lowest dose that works, with care if the liver is involved. Avoid NSAIDs and aspirin for pain. The CPG does not discuss tramadol or opioids. A new severe headache with low platelets needs assessment, not just a painkiller.
  Do now: Check for warning signs. Recheck: Pain, liver enzymes, total paracetamol.
  *§9.1.2 · pp. 31–32*
- **Blood pressure medicines** (antihpt) Consider holding them in acute dengue, especially in the critical phase. Restart gradually in recovery when stable. Calcium channel blockers can cause a fast pulse, and beta-blockers can hide one.
  Do now: Hold if BP is falling or phase is critical. Recheck: BP against usual, pulse pressure.
  *§10.6 · pp. 76–77 · Recommendation 14*
- **Oral diabetes medicines** (oha) In hospital, stop them during acute illness: poor intake raises the risk of low glucose. Use insulin if needed. Check glucose and ketones often.
  Do now: Stop in hospital and check glucose. Recheck: Glucose, ketones, intake.
  *§10.5 · p. 76 · Recommendation 13*
- **Statins** (statin) May be continued in acute dengue if there is no contraindication. Review it if liver enzymes are very high or CK is raised.
  Do now: Check liver enzymes and CK. Recheck: AST, CK, muscle pain.
  *§9.1 · p. 33*
- **Remedies without proof in dengue** (antiviral) Papaya leaf may raise platelets a little but has not reduced bleeding, severity or deaths, so the CPG does not support it. It names no antiviral or supplement that treats dengue. Ask what the patient is taking, and keep monitoring.
  Do now: Do not let it delay monitoring. Recheck: FBC, warning signs.
  *§11 · p. 80*
- **Avoid IM injections** (iminj) Injection into muscle is a listed cause of bleeding in dengue. In pregnancy with low platelets, the CPG says to avoid it. Use another route.
  Do now: Use IV or oral instead. Recheck: Swelling at the site.
  *§9.4.2(b) · p. 55 · Recommendation 11, p. 73*
- **Dengue with cirrhosis or chronic liver disease** (chronicbig) Higher risk of severe dengue and gut bleeding. Fluid must be individual, with close monitoring. Use paracetamol cautiously. Low platelets and ascites may be old, so compare with previous results. Vitamin K may be needed if PT or INR is prolonged.
  Do now: Compare with old results. Admit. Recheck: INR, Hb, GCS, perfusion.
  *§10.4 · p. 75 · Recommendation 12*
- **Dengue in pregnancy** (pregx) Admit every pregnant patient with confirmed dengue. Fluid is as for other adults but more cautious, because of pulmonary oedema. Paracetamol is safe; avoid NSAIDs, aspirin and IM injections. Baseline HCT is lower in pregnancy.
  Do now: Call obstetrics early. Recheck: Perfusion, HCT, platelets, baby.
  *§10.1 · pp. 71–73 · Recommendation 11*
- **Dengue in older adults** (older) Fever may be absent. Lethargy, poor appetite, a fall or confusion may be the only sign. Low white cells are an early clue, and HCT may rise little. Admit if other illness or poor support. Give fluid cautiously.
  Do now: Think of dengue early and consider admission. Recheck: GCS, perfusion, white cells, lungs.
  *§10.7 · pp. 77–78*
- **High blood pressure patients: normal may be low** (hpt) A “normal” reading can be relative hypotension and early shock. Ask for the usual BP and compare. Follow pulse pressure, refill, skin, pulse and urine. Beta-blockers can hide a fast pulse.
  Do now: Find the usual BP. Recheck: BP and pulse pressure, refill, pulse, skin, urine against usual.
  *§10.6 · pp. 76–77 · Recommendation 14*
- **Dengue with heart disease** (hf) Admit early even without warning signs. Reduce the fluid volume to avoid overload. Involve cardiology early in the critical phase. Loop diuretics only if overloaded and stable. Review antiplatelets and anticoagulants.
  Do now: Admit and call cardiology. Recheck: Lungs, oxygen need, perfusion, rhythm.
  *§10.2 · pp. 73–74*
- **Dengue with chronic kidney disease** (esrd2) Admit early even without warning signs. Reduce the fluid volume. Use the patient’s own baseline Hb and HCT. Urine cannot show perfusion if anuric, so rely on refill, pulse pressure and lactate. Plan dialysis early with nephrology.
  Do now: Admit and call nephrology. Recheck: Own baseline HCT, lungs, refill, lactate.
  *§10.3 · pp. 74–75*
- **Dengue with diabetes** (dm) Check glucose, ketones and blood gas early and often. High glucose makes urine look good while the patient is dry. In hospital, stop oral drugs and consider insulin. If DKA or HHS, fluid follows that regimen, not the dengue quota.
  Do now: Check glucose and ketones now. Recheck: Glucose, ketones, gas, potassium, perfusion.
  *§10.5 · pp. 75–76 · Recommendation 13*
- **Dengue with obesity** (obesex) Consider admission. Signs are harder to read, so rely on trends. More liver injury, breathlessness and low platelets are reported. Use adjusted weight for shock fluid if BMI is above 27.5. Screen for diabetes and sleep apnoea.
  Do now: Enter weight and height. Recheck: BP and pulse pressure, refill, pulse, skin, urine, AST, oxygen need.
  *§10.8 · pp. 78–79 · Recommendation 16*
- **Dengue with thalassaemia or haemolysis** (thal) Do not rely on HCT to find leakage. Haemolysis can cause falling Hb. Use ultrasound and perfusion instead. Consider early red cells for symptoms, a rapid Hb fall, or poor perfusion. The CPG does not discuss G6PD.
  Do now: Use scan and perfusion, not HCT. Recheck: Hb trend, perfusion, scan.
  *§10.9 · pp. 79–80*
- **Dengue with a blood disorder** (blooddis) The dengue CPG gives no advice for this. Platelet counts and clotting may be abnormal at baseline, and bleeding risk is higher. Call haematology early and compare with old results.
  Do now: Call haematology. Recheck: Bleeding, Hb, platelets, clotting.
  *JUDGEMENT, NOT CPG. Not covered by the dengue CPG · clinical judgement*
- **Dengue with a weak immune system** (immuno) The dengue CPG gives no advice for this. Look harder for other infections and HLH, and do not blame every low count on dengue. Ask the treating specialist before stopping immune treatment.
  Do now: Look for other infection. Call the specialist. Recheck: Cultures, counts, perfusion.
  *JUDGEMENT, NOT CPG. Not covered by the dengue CPG · clinical judgement*
- **Dengue with asthma or COPD** (lung) Asthma and COPD are reasons for referral and possible observation. Breathlessness may be leakage or overload, not only the airway. The CPG does not cover treatment, and steroids for an attack are an individual decision.
  Do now: Assess breathing and look for overload. Recheck: Oxygen need, breathing rate, lungs.
  *Table 6 · p. 28 · §9.1.2, p. 32*
- **History of ulcer or gastritis** (pud) A listed risk factor for bleeding and a reason for referral. Watch for black stool or a falling Hb. Avoid NSAIDs. Review steroids, antiplatelets and anticoagulants.
  Do now: Ask about black stool. Recheck: Hb, stool, perfusion.
  *§9.4.2(b) · p. 54 · Table 6, p. 28*
- **Dengue with recent surgery or injury** (surg) Injury raises the bleeding risk, and hidden loss can look like leakage. Compare HCT with perfusion and re-examine the site. Postpone what can wait until platelets recover. Plan with the surgeon.
  Do now: Examine the wound and call the surgeon. Recheck: Hb, HCT, perfusion, drain.
  *§9.4.2(b) · p. 55*
- **Referral for other illness or social risk** (social) Consider referral for hypertension, diabetes, asthma or COPD, kidney, liver or blood disease, ulcer, blood thinners, pregnancy, age 65 or over, obesity, living alone, far from care or no transport. Unstable illness must be referred.
  Do now: Refer if review cannot be guaranteed. Recheck: Perfusion, intake, FBC.
  *Table 6 · p. 28*
- **Warning signs in the critical phase** (warnlist) No improvement as fever settles, severe abdominal pain, vomiting more than three times a day, lethargy or restlessness, fluid accumulation, postural hypotension, liver over 2 cm, no urine for 4–6 hours, bleeding, or HCT rising with platelets falling fast.
  Do now: Check perfusion if any is present. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT.
  *§4.2.2 · p. 10*
- **Enlarged liver is a warning sign** (liversize) Liver enlargement of more than 2 cm is a warning sign in the critical phase. Look for leakage and check perfusion now.
  Do now: Check perfusion, AST and INR. Recheck: BP and pulse pressure, refill, pulse, skin, urine, AST, INR.
  *§4.2.2 · p. 10 · Table 6, p. 28*
- **A warning sign** (letharg) Lethargy, restlessness and clinical fluid accumulation are warning signs in the critical phase. They can also mean poor perfusion with a normal BP. Check perfusion, glucose and GCS now.
  Do now: Check perfusion, glucose and GCS now. Recheck: BP and pulse pressure, refill, pulse, skin, urine, GCS.
  *§4.2.2 · p. 10 · §4.3.1, p. 12*
- **Not passing urine** (nourine) Reduced or absent urine for 4–6 hours is a warning sign, even with a normal BP. Check perfusion now, then the bladder and catheter.
  Do now: Check perfusion, then the bladder. Recheck: BP and pulse pressure, refill, pulse, skin, urine, lactate.
  *§4.2.2 · p. 10 · §9.3.2, p. 44*
- **Signs that leakage is ending** (endsigns) Better appetite and general condition, more urine, itchy rash with pale islands, platelets rising and HCT stable. This is the time to cut back IV fluid, because leaked fluid returns to the circulation.
  Do now: Reduce or stop IV fluid if stable. Recheck: Oxygen need, urine, HCT, platelets.
  *§4.2.3 · pp. 10–11 · Tables 9–10, p. 38*
- **When to stop IV fluid** (stopiv) Stop when perfusion is stable and the patient drinks enough. In recovery, reduce quickly: extra fluid now causes overload. After shock, consider stopping at 48 hours of leakage.
  Do now: Confirm perfusion and drinking. Recheck: Oxygen need, urine, HCT off fluid.
  *Algorithms 1–3 · pp. xiv–xvi · §9.3.2, pp. 40–44*
- **Working out the day and phase** (countday) Count from the first day of fever. Febrile phase usually lasts 2–7 days. The critical phase starts around days 3–7 as fever settles and lasts 24–48 hours. If onset is unclear, judge by temperature, HCT, platelets and perfusion.
  Do now: Record the first day of fever. Recheck: Temperature, HCT, platelets.
  *§4.2 · pp. 10–11*
- **Fever beyond a week** (fever12) Dengue fever usually lasts 2–7 days. Look for secondary infection and HLH now, repeat counts and ferritin, and question the diagnosis.
  Do now: Take cultures and send ferritin. Recheck: Counts, ferritin, perfusion.
  *§4.2.1 · p. 10 · §9.4.3(c), pp. 62–63*
- **After discharge** (afterdc) Drink enough, restart usual medicines as told, and avoid strenuous activity until fully recovered. Repeat bloods at the clinic as needed. Give written and spoken advice. The CPG gives no fixed number of days for leave or sport.
  Do now: Give written advice. Recheck: FBC if needed, return of fever.
  *§13 · p. 84*
- **Outpatient follow-up** (outpt) See every outpatient daily in the febrile and critical phases, and update the monitoring record. Check fluids, urine at least every 6 hours and warning signs. Tell them to return at once if they feel worse, especially as fever settles.
  Do now: Book tomorrow’s review. Recheck: FBC, intake, urine, warning signs.
  *§9.1.1–9.1.2 · pp. 30–31*
- **How often to check vital signs** (vitals) Critical phase: every 2–4 hours. In shock: every 15–30 minutes until stable, then 1–2 hourly. Febrile and recovery: every 4–6 hours. Urine: 2–4 hourly in the critical phase, hourly in shock.
  Do now: Set the next check now. Recheck: BP and pulse pressure, refill, pulse, skin, urine.
  *Table 10 · p. 38*
- **Notify dengue** (noti) Notify the nearest health office of suspected dengue within 24 hours of diagnosis. It is required by law. Use your facility’s form or online system.
  Do now: Notify today. Recheck: Your facility’s record.
  *§6 · p. 16*
- **Which bloods to send** (baseline) FBC in everyone, at least daily. Add liver, kidney, clotting, lactate and gas as the illness needs: at least daily kidney and liver tests in the critical phase. Troponin and CK only if heart or muscle injury is suspected.
  Do now: Send FBC now. Recheck: HCT, platelets, liver, kidney.
  *§7.1 · p. 17 · Table 10, p. 39*
- **Sending the sample** (sampleq) Appendix 3 of the CPG lists the sample, tube and transport for each test. Follow your laboratory’s instructions. Do not wait for the result to treat.
  Do now: Check with the laboratory. Recheck: FBC, warning signs.
  *Appendix 3 · p. 100*
- **A positive result that may mislead** (crossre) IgG can come from past dengue or a related virus. IgM usually fades by three months. NS1 is highly specific. Read the test with the day of fever, and repeat if the line is doubtful.
  Do now: Manage by the clinical picture. Recheck: FBC, repeat test.
  *§7.2 · pp. 19–21*
- **A test does not show severity** (severtest) NS1, IgM and IgG tell you whether it is dengue, not how sick the patient is. Decide on admission and treatment from warning signs, perfusion, HCT and organ function. Do not wait for the result.
  Do now: Assess perfusion and warning signs now. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT.
  *§7.2 · pp. 20–21 · Table 6, p. 28*
- **Negative test, but it looks like dengue** (negq) A negative early test does not exclude dengue. If fever is under 5 days and the story fits, repeat the rapid test. Falling white cells and platelets support it. Monitor and treat as dengue while you look for other causes.
  Do now: Repeat the test and monitor. Recheck: FBC, warning signs, perfusion.
  *Table 5 · p. 20 · §7.2, p. 21*
- **Which dengue test** (whichtest) The combined rapid test (NS1, IgM, IgG) is first line at any day. NS1 and viral RNA are found early, IgM from days 3–5, IgG later, or within 1–2 days in a second infection. Serotyping and viral culture are not for bedside care.
  Do now: Send the combined rapid test. Recheck: FBC, warning signs.
  *§7.2 · pp. 17–21 · Recommendation 1*
- **How dengue is classified** (classq) Since 2009: dengue without warning signs, dengue with warning signs, and severe dengue. Severe means severe leakage with shock or breathing distress, severe bleeding, or severe organ involvement. DF, DHF and DSS are the older names.
  Do now: Classify by the sickest finding. Recheck: Perfusion, bleeding, organs.
  *§6 · p. 16 · §4.3, p. 11 · Table 6, p. 28*
- **If it is not dengue** (ddx) The CPG says a negative test needs a differential diagnosis but gives no list. Think of other local infections, sepsis, blood disorders and medicines, guided by exposure and examination.
  Do now: Take a travel and exposure history. Recheck: Cultures, FBC, liver, kidney.
  *§7.2 · p. 21*
- **What the counts are telling you** (leakwhy) White cells fall first, then platelets. HCT rises when plasma leaks, and 20% or more above baseline marks leakage. Platelets do not predict bleeding. In recovery white cells return first, then platelets.
  Do now: Follow the trend, not one value. Recheck: HCT, platelets, perfusion.
  *§7.1 · p. 17*
- **Haemoconcentration** (haemocon) Plasma has left the vessels, so the blood is thicker and HCT rises. A rise of 20% or more from baseline marks leakage. Check perfusion now.
  Do now: Check perfusion now. Recheck: HCT, perfusion.
  *§7.1 · p. 17 · §9.3.2, p. 42*
- **HCT rising: leakage has probably started** (hctup) A rise of 20% or more from baseline marks leakage. If perfusion is good, this is a time to watch closely, not to give a bolus. Check warning signs and whether the patient can drink enough.
  Do now: Check perfusion and oral intake. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT.
  *§7.1 · p. 17 · §9.3.2, pp. 40, 42*
- **HCT falling: recovery or bleeding?** (hctdown) If the patient is warm, drinking and passing urine, fluid is returning to the circulation: reduce IV fluid. If perfusion is poor, pulse is fast or acidosis persists, suspect bleeding. HCT alone cannot tell you which.
  Do now: Look at the patient before the number. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT, lactate.
  *§4.2.3 · p. 11 · §9.4.2(c), p. 55*
- **HCT falling: check for bleeding** (hctdrop) A fall without clinical improvement suggests significant bleeding, which may be hidden. If perfusion is improving after fluid, it may be dilution. Look at the patient first.
  Do now: Check perfusion, look for bleeding, crossmatch. Recheck: BP and pulse pressure, refill, pulse, skin, urine, repeat HCT, lactate.
  *§9.4.2(c) · p. 55*
- **Reading HCT and platelets together** (mixwell) Compare both with earlier results. Falling platelets with rising HCT is a warning sign and suggests leakage. A well patient still needs repeat counts and perfusion checks, especially as fever settles.
  Do now: Set the next FBC time. Recheck: HCT, platelets, perfusion.
  *§4.2.2 · p. 10 · §7.1, p. 17*
- **Warning signs without shock: fluid** (b2fluid) If the patient cannot drink enough, a short IV crystalloid start, then step down after review. If they drink enough, IV is not needed. All of it, oral and IV, stays within the 48-hour quota.
  Do now: Check it is not shock, then count intake. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT, total intake.
  *Algorithm 1 · p. xiv · §9.3.2, p. 44*
- **Critical phase** (leaking) Often begins as fever settles, around days 3–7, and lasts 24–48 hours. Check perfusion, HCT, platelets and warning signs. Feeling cooler is not recovery.
  Do now: Start critical phase monitoring. Recheck: HCT, platelets, perfusion, urine.
  *§4.2.2 · p. 10 · §9.3.2, p. 42*
- **Fever settling: the risky time** (afeb) Leakage often begins as fever settles, around days 3–7. Feeling cooler is not recovery. Check perfusion, HCT, platelets and warning signs now.
  Do now: Start critical phase monitoring. Recheck: HCT, platelets, perfusion, urine.
  *§4.2.2 · p. 10*
- **Fluid in the febrile phase** (febfluid) Encourage drinking first. Give IV only if the patient cannot drink enough or is dehydrated. Work out the total, oral plus IV, with Holliday–Segar and a 70 kg limit. No boluses for fever alone.
  Do now: Encourage oral fluid. Recheck: Intake, urine, hydration.
  *§9.3.2 · pp. 40–41*

## Follow-up answers (64), word for word

- **shock, How much?** The pathway works out the volume from the weight and the type of shock. Open it, choose the shock, and check the weight.
  *Algorithms 2–3 · pp. xv–xvi*
- **blood, How much?** Open the calculator. It gives the CPG volume for the confirmed weight.
  *§9.4.2(e) · p. 56*
- **ffp, How much?** Open the calculator. The dengue CPG gives no FFP dose; it uses the MOH blood handbook range.
  *§9.4.2(e) · p. 56*
- **cryo, How much?** Open the reference page. The dengue CPG gives no dose; it uses the MOH blood handbook.
  *§9.4.2(e) · p. 56*
- **plt, How much?** Open the reference page. First confirm there is significant bleeding or a high-risk procedure: a low count alone is not a reason.
  *§9.4.2(e) · pp. 56–57*
- **hct, How much?** HCT alone does not give a volume. Assess perfusion first, then use the matching pathway.
  *§9.3.2 · p. 40*
- **quota, How much?** The pathway shows the 48-hour quota and rate for the weight, less what has been given.
  *Algorithm 1 · p. xiv*
- **press, How much?** Open the Meds card for the dose and pump rate.
  *§9.5.2 · p. 66*
- **resp, How much?** The test does not give a volume. If fluid is needed, use the pathway that matches the shock.
  *§9.3.2 · pp. 50–53*
- **hlh, How much?** Open the Meds card. This is a specialist decision.
  *§9.4.3(c) · p. 63*
- **dka, How much?** Fluid and insulin follow the DKA or HHS regimen, not the dengue quota. Open the card.
  *§10.5 · p. 76*
- **over, How much?** Open the Meds card for the dose.
  *§10.2 · p. 74*
- **sick, How much?** Assess first. If this is bleeding, the red cell calculator gives the volume. If it is shock, use the pathway.
  *§9.4.2(e) · p. 56 · Algorithms 2–3*
- **shock, For how long?** Compensated shock: the first bolus runs over 1 hour. Decompensated: over 15–30 minutes. Reassess at the end of each, not only at the end of the day. Fluid is then stepped down, and usually stops by 48 hours of leakage.
  *Algorithms 2–3 · pp. xv–xvi*
- **blood, For how long?** The CPG gives no fixed time. In major bleeding give it fast, with a blood warmer. Otherwise follow your transfusion policy and watch for overload.
  *§9.4.2(e) · p. 56*
- **quota, For how long?** The quota covers 48 hours from the start of the critical phase. Many patients need IV fluid for much less.
  *§9.3.2 · pp. 43–44*
- **hlh, For how long?** The CPG describes a short course of 3–4 days. Confirm with haematology.
  *§9.4.3(c) · p. 63*
- **over, For how long?** The CPG gives no fixed duration. Continue until overload, potassium and acidosis are controlled, and review daily with nephrology.
  *§9.5.3 · p. 67*
- **shock, If there is no improvement** Repeat HCT and give the second bolus while waiting if there is no sign of overload. If shock still persists, go to Algorithm 4: bleeding, heart, sepsis, tamponade. Call ICU.
  *Algorithms 2–4 · pp. xv–xvii*
- **blood, If there is no improvement** Think of continuing loss. Find the source, check PT, aPTT and fibrinogen, and consider repeating the transfusion.
  *§9.4.2(e) · p. 56*
- **ffp, If there is no improvement** If still bleeding, recheck fibrinogen first: below 1 g/L points to cryoprecipitate.
  *§9.4.2(e) · p. 56*
- **cryo, If there is no improvement** Recheck fibrinogen, PT and platelets, and look for the source.
  *§9.4.2(e) · p. 56*
- **plt, If there is no improvement** If bleeding continues, look for the source and check fibrinogen and clotting. Do not chase the count.
  *§9.4.2(e) · pp. 56–57*
- **hct, If there is no improvement** If perfusion is not improving, treat it as persistent shock and look for hidden bleeding.
  *§9.4.2(c) · p. 55 · Algorithm 4, p. xvii*
- **quota, If there is no improvement** If perfusion worsens, the quota no longer applies. Reassess for shock now.
  *§9.3.2 · p. 44*
- **press, If there is no improvement** Add a second agent rather than only increasing noradrenaline. Scan the heart to choose, and look again for bleeding.
  *§9.5.2 · p. 66*
- **resp, If there is no improvement** If flow does not rise, more fluid is unlikely to help. Look for heart dysfunction, bleeding, vasoplegia or tamponade.
  *Appendix 12 · p. 116 · Algorithm 4, p. xvii*
- **hlh, If there is no improvement** IVIG is considered if steroids are not enough. Etoposide is a rescue option. Call haematology.
  *§9.4.3(c) · p. 63*
- **dka, If there is no improvement** Recheck gas, ketones and potassium, and look for dengue shock or bleeding alongside.
  *§10.5 · pp. 75–76*
- **home, If there is no improvement** Not improving after fever settles is a warning sign. Look for leakage, infection and HLH. Do not discharge.
  *§4.2.2 · p. 10 · §13, p. 84*
- **over, If there is no improvement** If oxygen need keeps rising, support breathing and call ICU. Refractory overload is a reason for kidney replacement.
  *§9.5.3 · p. 67*
- **sick, If there is no improvement** Call ICU now. Reassess airway, perfusion and bleeding, and look for more than one cause.
  *Algorithm 4 · p. xvii*
- **shock, If HCT drops** If HCT drops and the patient is not better, suspect significant bleeding, even if none is seen. Crossmatch and prepare red cells. If perfusion is improving, it may be dilution.
  *Algorithms 2–3 · pp. xv–xvi · §9.4.2(c), p. 55*
- **blood, If HCT drops** A further drop means continuing loss until proven otherwise. Reassess for shock and consider repeating red cells.
  *§9.4.2(e) · p. 56*
- **hct, If HCT drops** If HCT drops without clinical improvement, suspect bleeding. If the patient is warm, drinking and passing urine, it may be recovery.
  *§9.4.2(c) · p. 55*
- **quota, If HCT drops** If HCT drops and the patient is not better, suspect bleeding. If warm and passing urine, leakage may be ending.
  *§9.4.2(c) · p. 55*
- **shock, If HCT rises** A rise of 20% or more with poor perfusion suggests ongoing leakage and supports continuing the second bolus. Check the lungs first.
  *Algorithms 2–3 · pp. xv–xvi*
- **hct, If HCT rises** A rise of 20% or more from baseline marks leakage. Check perfusion before thinking of fluid.
  *§7.1 · p. 17*
- **quota, If HCT rises** Check perfusion first. If in shock, use the shock pathway. If not, review the rate and oral intake.
  *Algorithm 1 · p. xiv*
- **shock, Before repeating** A second bolus is part of Algorithms 2 and 3. Before it: repeat HCT, look for bleeding, and check the lungs. If shock continues after the second, change plan: Algorithm 4, not a third by habit.
  *Algorithms 2–4 · pp. xv–xvii*
- **blood, Before repeating** Yes, consider it if there is further blood loss or HCT does not rise as it should. Check the lungs first.
  *§9.4.2(e) · p. 56*
- **ffp, Before repeating** Only if significant bleeding continues and clotting is still more than 1.5 times normal. Recheck first.
  *§9.4.2(e) · p. 56*
- **cryo, Before repeating** Only if significant bleeding continues with fibrinogen still below 1 g/L.
  *§9.4.2(e) · p. 56*
- **plt, Before repeating** Decide on bleeding, not on the count.
  *§9.4.2(e) · pp. 56–57*
- **hct, Before repeating** Only for poor perfusion, after repeating HCT and looking for bleeding.
  *Algorithms 2–3 · pp. xv–xvi*
- **quota, Before repeating** There are no routine boluses without shock. Assess perfusion first.
  *§9.3.2 · p. 40*
- **resp, Before repeating** Only if perfusion is still poor, flow rose last time and the lungs are clear.
  *§9.3.2 · pp. 50–53*
- **test, Before repeating** Yes, if fever is under 5 days, all three are negative and dengue still fits. The CPG gives no fixed interval.
  *Table 5 · p. 20*
- **sick, Before repeating** Reassess first. Repeat blood if loss continues, and fluid only for poor perfusion.
  *§9.4.2(e) · p. 56*
- **shock, When to stop** Step down as perfusion improves, with a check before each change. Consider stopping at 48 hours of leakage. Shock can recur, so keep monitoring.
  *Algorithms 2–3 · pp. xv–xvi*
- **blood, When to stop** When bleeding is controlled and perfusion is stable. The CPG gives no haemoglobin target.
  *§9.4.2(e) · p. 56*
- **hct, When to stop** Reduce or stop IV fluid when perfusion is stable, HCT is steady and the patient drinks enough.
  *§9.3.2 · pp. 44–45*
- **quota, When to stop** Stop when the patient is stable and can drink enough. You do not have to finish the quota.
  *§9.3.2 · p. 44 · Algorithm 1*
- **press, When to stop** Wean as perfusion holds. The dengue CPG gives no weaning rate, so follow ICU practice.
  *§9.5.2 · pp. 65–66*
- **resp, When to stop** Stop when perfusion is adequate, flow no longer rises, or congestion appears.
  *§9.3.2 · pp. 50–53*
- **dka, When to stop** By the DKA protocol: when ketones and acidosis resolve. Then return to the dengue plan.
  *§10.5 · p. 76*
- **over, When to stop** When oxygen need falls and perfusion holds.
  *§9.3.2 · pp. 52–53*
- **shock, Other tests** HCT, lactate and gas, crossmatch, clotting, glucose, kidney and liver tests, CK. If shock persists: ultrasound of heart, lungs and abdomen, and ECG.
  *Algorithms 2–4 · pp. xv–xvii*
- **blood, Other tests** Hb and HCT, crossmatch, PT, aPTT, fibrinogen, platelets, lactate. Endoscopy if gut bleeding continues, brain scan if any neurological sign.
  *§9.4.2 · pp. 56–58*
- **hct, Other tests** Lactate and gas, crossmatch, clotting, and a scan for leakage or bleeding.
  *§9.4.2(c) · p. 55*
- **hlh, Other tests** Ferritin, triglycerides, fibrinogen, FBC, AST, spleen size and cultures. Bone marrow is not needed if enough criteria are met.
  *§9.4.3(c) · p. 63*
- **test, Other tests** FBC trend first. Repeat the combined rapid test if under 5 days and negative. High-titre IgG or PCR if the answer still matters, and test for other infections that fit.
  *§7.2 · pp. 17–21*
- **home, Other tests** FBC off IV fluid, and liver or kidney tests if they were abnormal.
  *§13 · p. 84*
- **sick, Other tests** Hb and HCT, crossmatch, PT, aPTT, fibrinogen, glucose, gas and lactate now. Then imaging for what you find.
  *§9.4.2 · pp. 56–58 · Algorithms 2–3*

## Next step and recheck lines added to the 85 answers you approved in 0.9.4

- **Algorithm 1** Do now: Work out the 48-hour quota and count what is already given. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT.
- **Algorithm 2: compensated shock** Do now: Start resuscitation from the pathway and crossmatch. Recheck: BP and pulse pressure, refill, pulse, skin, urine and HCT after the first hour.
- **Algorithm 3: decompensated shock** Do now: Resuscitate now and call ICU. Recheck: BP and pulse pressure, refill, pulse, skin, urine and HCT after 15–30 minutes.
- **Algorithm 4: persistent shock** Do now: Call ICU, scan the heart and lungs, look for bleeding. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT, lactate.
- **HCT falling after fluid: think bleeding** Do now: Check perfusion, look for bleeding, crossmatch. Recheck: BP and pulse pressure, refill, pulse, skin, urine, repeat HCT, lactate.
- **HCT rising after a bolus: ongoing leakage** Do now: Assess perfusion and lungs before more fluid. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT, oxygen need.
- **HCT unchanged after resuscitation** Do now: Reassess for shock and hidden bleeding. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT, lactate.
- **Albumin in dengue** Do now: Confirm shock persists after adequate crystalloid. Recheck: BP and pulse pressure, refill, pulse, skin, urine, lungs, HCT.
- **No response to a bolus** Do now: Repeat HCT and look for bleeding now. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT, lungs.
- **Tidal volume challenge** Do now: Confirm passive ventilation and a regular rhythm. Recheck: PPV before and after, then return the volume.
- **End-expiratory occlusion test (EEOT)** Do now: Watch cardiac output during the pause. Recheck: Cardiac output or stroke volume.
- **Not reliable without sinus rhythm** Do now: Use leg raise with a flow measurement. Recheck: Cardiac output, VTI.
- **Not reliable while breathing spontaneously** Do now: Use leg raise with a flow measurement. Recheck: Cardiac output, VTI.
- **Passive leg raise** Do now: Move the bed, not the legs by hand, and measure flow. Recheck: Cardiac output or VTI at 30–90 seconds.
- **LVOT VTI** Do now: Average several beats at the same angle. Recheck: VTI before and after.
- **PPV and SVV** Do now: Check the conditions before trusting the number. Recheck: Waveform, rhythm, tidal volume.
- **IVC: do not use it alone** Do now: Combine with a dynamic test. Recheck: Perfusion, lungs, heart.
- **VExUS** Do now: Review whether fluid should be cut back. Recheck: Oxygen need, lungs, urine.
- **Lung ultrasound: B-lines** Do now: Compare with earlier scans and oxygen need. Recheck: Oxygen need, breathing rate, perfusion.
- **Responsive is not the same as tolerant** Do now: Confirm poor perfusion before giving fluid. Recheck: BP and pulse pressure, refill, pulse, skin, urine, lungs.
- **Low platelets before a central line** Do now: Choose a compressible site and an experienced operator. Recheck: Platelets, INR, bleeding at the site.
- **Low platelets before an arterial line** Do now: Choose a compressible site. Recheck: Bleeding at the site.
- **Platelets and epidural or spinal** Do now: Call the anaesthetist early. Recheck: Platelet trend, clotting, bleeding.
- **Low platelets without bleeding** Do now: Do not transfuse for the number. Keep monitoring. Recheck: Bleeding, HCT, perfusion, platelet trend.
- **Packed red cells** Do now: Treat the source and call for blood. Recheck: Bleeding, perfusion, HCT after transfusion, lungs.
- **FFP** Do now: Confirm significant bleeding, fibrinogen and clotting. Recheck: PT, aPTT, bleeding, overload.
- **Cryoprecipitate** Do now: Confirm significant bleeding and fibrinogen. Recheck: Fibrinogen, bleeding.
- **Platelet transfusion** Do now: Confirm bleeding or a planned procedure. Recheck: Bleeding, platelet count.
- **Fibrinogen and bleeding** Do now: Ask: is there significant bleeding? Recheck: Fibrinogen, PT, bleeding.
- **PT or aPTT ratio and bleeding** Do now: Ask: is there significant bleeding? Recheck: PT, aPTT, fibrinogen, bleeding.
- **TEG and ROTEM** Do now: Use it only if bleeding is significant or refractory. Recheck: Bleeding, repeat trace, fibrinogen.
- **Overt DIC score (ISTH)** Do now: Enter the four results in the calculator. Recheck: Platelets, PT, fibrinogen, D-dimer.
- **Crossmatch early** Do now: Send it now if shock or bleeding is suspected. Recheck: HCT, bleeding, perfusion.
- **Dengue tests after vaccination** Do now: Ask for the date of vaccination. Recheck: Perfusion, FBC, warning signs.
- **First or second dengue** Do now: Read all three results with the day of fever. Recheck: FBC, warning signs.
- **When to send dengue PCR** Do now: Send early if it will change care. Recheck: FBC, warning signs.
- **NS1 positive, IgM negative** Do now: Manage as dengue. Recheck: FBC, warning signs, perfusion.
- **Reading NS1, IgM and IgG together** Do now: Match the result to the day of fever. Recheck: FBC, warning signs, perfusion.
- **Only IgG positive** Do now: Ask about past dengue. Send high-titre IgG if it matters. Recheck: FBC, warning signs.
- **When to repeat the rapid test** Do now: Repeat if the story still fits dengue. Recheck: FBC, warning signs.
- **Results that do not agree** Do now: Manage by the clinical picture. Recheck: FBC, perfusion, repeat test.
- **NS1 and day of illness** Do now: Read IgM and IgG with it. Recheck: FBC, warning signs.
- **Confirmed dengue in pregnancy: admit** Do now: Admit and call obstetrics. Recheck: Perfusion, HCT, platelets, baby.
- **Metformin** Do now: Hold it in hospital and check lactate and kidneys. Recheck: Lactate, pH, creatinine, perfusion.
- **SGLT2 inhibitors: hold** Do now: Hold it and check ketones. Recheck: Ketones, pH, glucose, intake.
- **DKA or HHS with dengue** Do now: Start the DKA or HHS regimen and assess for leakage too. Recheck: Glucose, ketones, pH, potassium, perfusion.
- **ACE inhibitors and ARBs** Do now: Hold if BP or kidneys are a concern. Recheck: BP trend, creatinine, potassium.
- **Furosemide** Do now: Confirm good perfusion and overload first. Recheck: BP, urine, potassium, oxygen need.
- **Steroids for HLH** Do now: Call haematology before starting. Recheck: Ferritin, counts, fibrinogen, infection.
- **Antibiotics in dengue** Do now: Look for a source and take cultures. Recheck: Fever, white count, culture results.
- **HScore** Do now: Enter what you have. Send what is missing. Recheck: Ferritin, triglycerides, fibrinogen, counts.
- **HLH-2004 criteria** Do now: Count the criteria and call haematology if likely. Recheck: Ferritin, triglycerides, fibrinogen, counts.
- **High ferritin with fever: screen for HLH** Do now: Screen for HLH and infection together. Recheck: Counts, triglycerides, fibrinogen, AST.
- **NAC in dengue liver injury** Do now: Confirm INR and mental state. Recheck: INR, glucose, GCS, fluid balance.
- **Acute liver failure** Do now: Check glucose now and call ICU and a liver centre. Recheck: GCS, INR, glucose, lactate.
- **AST or ALT of 1000 or more** Do now: Check INR, glucose and GCS now. Recheck: INR, glucose, GCS, lactate.
- **Myocarditis or poor pump function** Do now: Get ECG and echo, limit fluid, call cardiology. Recheck: Rhythm, perfusion, lungs, echo.
- **Intra-abdominal pressure** Do now: Measure lying flat, at the end of a breath out. Recheck: Urine, airway pressures, repeat reading.
- **Kidney replacement therapy** Do now: Call nephrology if an urgent reason is present. Recheck: pH, potassium, balance, mental state.
- **Dengue with kidney failure** Do now: Admit and call nephrology. Recheck: Own baseline HCT, perfusion, oxygen need.
- **Lactate clearance** Do now: Check perfusion before giving fluid for lactate. Recheck: Lactate trend, refill, urine.
- **Fever-free is not enough to go home** Do now: Go through every item on the discharge check. Recheck: Fever, intake, urine, platelets, HCT off fluid.
- **Stable HCT off IV fluid** Do now: Complete the rest of the discharge check. Recheck: Fever, intake, urine, platelets.
- **Holliday–Segar** Do now: Work out the total, then subtract what is drunk. Recheck: Oral intake, urine, hydration.
- **Which weight in pregnancy** Do now: Record which weight you used. Recheck: Lungs, oxygen need, perfusion.
- **Weight when there is oedema** Do now: Record where the weight came from. Recheck: Lungs, oxygen need, perfusion.
- **Which weight for fluid** Do now: Enter weight and height. Recheck: BP and pulse pressure, refill, pulse, skin, urine after each step.
- **Which weight for fluid** Do now: Enter weight and height. Recheck: BP and pulse pressure, refill, pulse, skin, urine after each step.
- **Quota exceeded: stop and reassess** Do now: Check for shock, then for congestion. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT, oxygen need.
- **Remaining quota is a limit, not an order** Do now: Give only what the patient needs now. Recheck: Oral intake, HCT, urine, perfusion.
- **Fluid quota: maintenance plus 5% deficit** Do now: Calculate it at the start of the critical phase. Recheck: Total intake, HCT, urine, perfusion.
- **Count oral and IV together** Do now: Add up everything already given. Recheck: Running total against the quota.
- **Critical phase beyond 48 hours** Do now: Recheck when leakage began. Recheck: HCT, perfusion, oxygen need, urine.
- **When to admit without warning signs** Do now: Check for warning signs and other illness. Recheck: Perfusion, intake, FBC.
- **Platelets falling with HCT rising** Do now: Check perfusion now. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT, platelets.
- **Gallbladder wall thickening** Do now: Check perfusion and look for other fluid. Recheck: HCT, perfusion, repeat scan.
- **Postural hypotension is a warning sign** Do now: Check perfusion lying and standing. Recheck: BP and pulse pressure, refill, pulse, skin, urine.
- **Intense abdominal pain or tenderness is a warning sign** Do now: Examine the abdomen and check perfusion. Recheck: BP and pulse pressure, refill, pulse, skin, urine, HCT, Hb.
- **Persistent vomiting is a warning sign** Do now: Check hydration and perfusion. Recheck: Number of vomits, intake, urine, perfusion.
- **Liver enlargement of more than 2 cm is a warning sign** Do now: Check perfusion, AST and INR. Recheck: BP and pulse pressure, refill, pulse, skin, urine, AST, INR.
- **Fever that comes back** Do now: Take cultures and send ferritin. Recheck: Counts, ferritin, perfusion.
- **Still febrile late in the illness** Do now: Look for infection and HLH. Recheck: Counts, ferritin, perfusion.
- **Fever not settling yet** Do now: Keep checking for early leakage. Recheck: HCT, platelets, perfusion.
- **Fever settling: the risky time** Do now: Start critical phase monitoring. Recheck: HCT, platelets, perfusion, urine.
- **A normal BP does not exclude shock** Do now: Assess for compensated shock now. Recheck: BP and pulse pressure, refill, pulse, skin, urine, lactate.
