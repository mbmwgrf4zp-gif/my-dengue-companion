# v14 The weight follows everywhere (awaiting the owner's approval, 24 Dec 2026)

## Clinical changes, owner decisions
| Where | Before | Now |
|---|---|---|
| Urine output (mL/kg/h) | Weight chosen by hand each time | Same weight as fluid: adjusted above BMI 27.5, otherwise actual |
| Fluid accumulation | Admission weight typed again | Entered weight filled in, with "Is this the admission weight?" Not filled in pregnancy, where a booking weight may be in use |
| First screen | Height optional | Height needed for Continue. Treat shock still works without it |

The Malaysian CPG names adjusted weight for fluid in obesity (Table 13, Recommendation 16) and gives a urine target of 0.5 mL/kg/h. It does not say which weight to use for urine. Using the fluid weight for urine is the owner's decision.

Effect in obesity: 95 kg, 165 cm, male, 100 mL in 2 h reads 0.67 mL/kg/h on adjusted weight and 0.53 on actual weight.

## Screens
- Every weight button opens the drip screen with the numbers already in it. The old form is removed.
- The bag shows which weight fluid uses, for example "Fluid uses 75.1 kg adjusted".
- The button says what is missing: "70 kg, add height".
- Cancel or Escape puts everything back. Changing the fluid weight clears an old rate and duration, as before.
- Transfusion weight is still confirmed by hand, and so is each medication's dosing weight.

## Protected files changed
`app.js`, `quick.js` (old form removed, two messages), `questions.js` (urine rule, message), `review.js` (admission weight), `meds.js` (listens to the new screen), `gate.js` (the screen). No fluid, blood or drug formula changed.
