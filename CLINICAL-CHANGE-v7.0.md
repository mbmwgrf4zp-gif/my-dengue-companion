# v7.0 The dengue journey: new clinical content for sign-off

Status: awaiting the owner's approval. Not live. No protected clinical file changed; no dose, rate or treatment question changed. New text is in `dist/journey.js`. Page numbers are printed CPG pages (PDF page = printed + 22).

| Where | What the app now says | Source |
|---|---|---|
| Home | Febrile: missing the turn. Critical: plasma leakage and shock. Recovery: too much fluid. | Table 9, p. 38; pp. 6, 40, 42 |
| Febrile | Oral fluids first. IV only if oral not tolerated or dehydrated. Reduce or stop once corrected. | Rec. 6, p. 42 |
| Febrile | Vitals 4–6 h, urine 6–8 h, FBC at least daily, warning signs daily and more often late | Table 10, pp. 38–39 |
| Febrile to Recovery | Not every patient enters the critical phase | p. 42 |
| Is leakage starting? | Rapid temperature drop; HCT up 20% or more; platelets below 100; fluid on ultrasound. Low-grade fever can persist. No score. | p. 42 |
| In between (first) | **App suggestion, not CPG:** use the critical phase schedule early (vitals 2–4 h, urine 2–4 h, FBC 4–12 h) | Intervals: Table 10. Early use: ours |
| In between (first) | Ultrasound can find early leakage that HCT alone may miss | p. 39 |
| Critical | Likely start chosen by the doctor, shown as a range marked Estimated. Peak about 24 h, usually resolves within 48 h, varies. | pp. 42–43, Figure 11 |
| Critical, start unknown | A patient in shock may already have been leaking for up to 24 h | p. 42 |
| Critical | Vitals 2–4 h; in shock 15–30 min until stable, then 1–2 h. Urine 2–4 h; in shock hourly. FBC 4–12 h; in shock before and after each fluid resuscitation. | Table 10, pp. 38–39 |
| Is leakage ending? | Condition and appetite improving; diuresis; HCT stable; platelets rising; organ function returning to normal | pp. 10–11 |
| In between (second) | **App suggestion, not CPG:** recheck perfusion, keep the critical schedule, review the need for IV fluid; with falling HCT and instability assess for bleeding before calling it recovery | Ours; overload risk pp. 6, 38, 40 |
| Recovery | Stop IV fluid no longer needed. Vitals 4–6 h, urine 6–8 h, FBC daily. | p. 40; Table 10 |

Rules the app follows
- The doctor chooses the phase. Four of four signs still does not move the patient.
- Looking at the next border does not move the patient.
- "Poor perfusion or low BP? Treat shock" is on Home and every journey page except Critical, which lists the shock pathways itself.
- Readings entered elsewhere are shown beside a sign and never tick it.
- The time is always a range, never a countdown. Reloading or New patient clears it.
