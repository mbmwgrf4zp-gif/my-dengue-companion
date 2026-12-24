# v15 Pathway safety (rules agreed by the owner; build awaiting final approval, 24 Dec 2026)

Answers the external audit of v13.0. The findings were reproduced on v14 before any change. No fluid, blood or drug regimen changed. The rules decide whether a regimen may be shown.

| # | Rule | Basis |
|---|---|---|
| 1 | B2 and recovery pages stop if shock, major bleeding or poor perfusion is recorded, or any two of: systolic BP ≤90, pulse pressure <20, capillary refill >3 s. One sign alone shows a recheck note | Owner cut-offs. CPG Table 1 and Algorithms 1–3 list the signs and ask for them to be read together |
| 2 | Compensated shock doses are hidden at systolic BP ≤90 until switched to decompensated, confirmed as the usual BP, or marked wrong. A usual BP is asked again if it falls further | Owner cut-off. CPG: systolic pressure is maintained |
| 3 | B2 rate is hidden if the top of the range would pass the 48-hour quota. Shock pathways are never limited by it. Unknown intake shows "Quota not checked" | CPG Algorithm 1 table, p. 44, Appendix 11 |
| 4 | Age, onset, pregnancy, booking weight, renal and cardiac disease, other risk, measured weight, usual BP and critical-phase start are kept until New patient | Owner |
| 5 | A measured PLR below 10%, EEOT below 5%, or variation below threshold locks "Likely" unless a reason for an unreliable test is chosen. The result travels to the handover | CPG Figure 13 thresholds; the lock is the owner's |
| 6 | HCT falling by less than 20%, or change not entered, with persistent shock: one bleeding question before the second fluid | CPG p. 55 on occult bleeding. Algorithms 2 and 3 are kept |
| 7 | Treat shock works with no weight. mL/kg only | Owner. Replaces the compulsory weight for shock only |
| 8 | Pulse pressure 20–30 is flagged | CPG Table 1, Algorithm 2 |
| 9 | Oral question asks for at least 1–2 mL/kg/h | CPG p. 44 |

Details to review
- Quota time: 2 h for "1–2 h" regimens, 1 h for the rest, including "until reassessment". Weights between table rows use the Appendix 11 formula.
- An intake total from an earlier stage is used as a minimum, never as current.
- The fluid calculator follows rules 1 and 3 for B2, and rule 1 for febrile maintenance. A 70 kg table row is refused for a 60 kg patient.
- The copied handover says a dose is withheld and why. It never carries a held dose.

Not done: automatic tracking of boluses already given. The app still relies on the chosen treatment stage.

Not verified: real patients, a real iPhone, or an independent clinician. A second specialist should review this sheet and the app before it is described as clinically validated.

Tests: `pathway-safety-check.cjs`. Expected values are typed from the CPG, not taken from the app. Each rule was deliberately broken to confirm that the tests notice.
